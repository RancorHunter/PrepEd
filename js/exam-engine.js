import { filterQuestions, shuffle, scoreAttempt, mappingKeyForCertification, domainKeyForCertification } from "./question-engine.js";

export function allocateDomainQuotas(domains, total) {
  if (!Array.isArray(domains) || !domains.length || !Number.isInteger(total) || total < 0) {
    throw new Error("Invalid domains or total");
  }
  const weight = domains.reduce((sum, domain) => sum + domain.scoredItems, 0);
  if (weight <= 0) throw new Error("Domain weights must total above zero");
  const shares = domains.map((domain, index) => {
    const exact = total * domain.scoredItems / weight;
    return { id: domain.id, count: Math.floor(exact), remainder: exact - Math.floor(exact), index };
  });
  let remaining = total - shares.reduce((sum, item) => sum + item.count, 0);
  [...shares].sort((a, b) => b.remainder - a.remainder || a.index - b.index)
    .slice(0, remaining).forEach(item => { shares[item.index].count += 1; });
  return Object.fromEntries(shares.map(({ id, count }) => [id, count]));
}

/**
 * Build a fixed-length Barkley practice exam using the question bank's
 * actual subject distribution. Largest-remainder allocation guarantees an
 * exact total while keeping each subject as close as possible to its share.
 */
export function buildProportionalMockExam(questions, subjects, {
  totalItems = 100,
  random = Math.random
} = {}) {
  if (!Array.isArray(questions) || !Array.isArray(subjects) || !subjects.length ||
      !Number.isInteger(totalItems) || totalItems < subjects.length) {
    throw new Error("Invalid questions, subjects, or mock-exam length");
  }
  const subjectIds = new Set(subjects.map(subject => subject.id));
  if (subjectIds.size !== subjects.length || subjects.some(subject => !subject.id)) {
    throw new Error("Mock-exam subjects must have unique IDs");
  }
  const seen = new Set();
  const pools = new Map(subjects.map(subject => [subject.id, []]));
  for (const question of questions) {
    const id = question.questionId;
    const subjectId = question.taxonomy?.subjectId;
    if (!id || seen.has(id)) throw new Error("Question bank contains a missing or duplicate question ID");
    seen.add(id);
    if (!subjectIds.has(subjectId)) throw new Error("Question " + id + " has an unrecognized subject: " + subjectId);
    pools.get(subjectId).push(question);
  }
  const counts = subjects.map(subject => ({
    id: subject.id,
    label: subject.label || subject.id,
    count: pools.get(subject.id).length
  }));
  if (counts.some(subject => subject.count === 0)) {
    throw new Error("Every Barkley subject must have eligible questions to be represented");
  }
  const bankTotal = questions.length;
  if (bankTotal < totalItems) throw new Error("The eligible Barkley bank contains fewer than " + totalItems + " questions");
  const allocation = counts.map((subject, index) => {
    const exact = totalItems * subject.count / bankTotal;
    const count = Math.floor(exact);
    return { ...subject, index, exact, allocated: count, remainder: exact - count };
  });
  let remaining = totalItems - allocation.reduce((sum, item) => sum + item.allocated, 0);
  [...allocation].sort((a, b) => b.remainder - a.remainder || a.index - b.index)
    .slice(0, remaining).forEach(item => { allocation[item.index].allocated += 1; });
  if (allocation.some(item => item.allocated < 1)) {
    throw new Error("The " + totalItems + "-question allocation cannot represent every Barkley subject");
  }
  const selected = [];
  for (const subject of allocation) {
    selected.push(...shuffle(pools.get(subject.id), random).slice(0, subject.allocated)
      .map(question => ({ question, scoring: "scored" })));
  }
  const items = shuffle(selected, random).map((item, index) => ({ ...item, position: index + 1 }));
  return {
    certificationId: "barkley-prep",
    totalItems,
    durationMinutes: 100,
    scoredItems: totalItems,
    simulatedPretestItems: 0,
    items,
    subjectDistribution: allocation.map(({ id, label, count, allocated }) => ({
      id, label, bankCount: count,
      percentage: Math.round(count / bankTotal * 10000) / 100,
      mockCount: allocated
    })),
    notice: "100-question proportional Barkley practice exam. Subject weights reflect the current eligible question bank."
  };
}

function allocateAANPCBMarginals(eligible, blueprint, domainQuotas, ageQuotas, random) {
  const domainIds = blueprint.domains.map(domain => domain.id);
  const ageIds = blueprint.ageDistribution.map(age => age.id);
  const pools = new Map();
  const domainAvailable = Object.fromEntries(domainIds.map(id => [id, 0]));
  const ageAvailable = Object.fromEntries(ageIds.map(id => [id, 0]));

  for (const question of eligible) {
    const domain = question.examMappings?.aanpcbFnpC?.practiceDomain;
    if (!domainIds.includes(domain)) continue;
    const matchingAges = (question.taxonomy?.ageGroups || []).filter(age => ageIds.includes(age));
    // AANPCB age quotas use one explicit age-group classification per question.
    // Generic "adult" or multi-age tags are not silently assigned to a guessed group.
    if (matchingAges.length !== 1) continue;
    const age = matchingAges[0];
    const key = domain + "::" + age;
    if (!pools.has(key)) pools.set(key, []);
    pools.get(key).push(question);
    domainAvailable[domain] += 1;
    ageAvailable[age] += 1;
  }

  const source = 0;
  const domainStart = 1;
  const ageStart = domainStart + domainIds.length;
  const sink = ageStart + ageIds.length;
  const graph = Array.from({ length: sink + 1 }, () => []);
  const pairEdges = new Map();
  const addEdge = (from, to, capacity) => {
    const forward = { to, rev: graph[to].length, cap: capacity, initialCap: capacity };
    const reverse = { to: from, rev: graph[from].length, cap: 0, initialCap: 0 };
    graph[from].push(forward);
    graph[to].push(reverse);
    return forward;
  };

  domainIds.forEach((domain, index) => addEdge(source, domainStart + index, domainQuotas[domain] || 0));
  for (let d = 0; d < domainIds.length; d++) {
    for (let a = 0; a < ageIds.length; a++) {
      const key = domainIds[d] + "::" + ageIds[a];
      const capacity = (pools.get(key) || []).length;
      pairEdges.set(key, addEdge(domainStart + d, ageStart + a, capacity));
    }
  }
  ageIds.forEach((age, index) => addEdge(ageStart + index, sink, ageQuotas[age] || 0));

  let flow = 0;
  while (true) {
    const parentNode = Array(graph.length).fill(-1);
    const parentEdge = Array(graph.length).fill(-1);
    const queue = [source];
    parentNode[source] = source;
    for (let cursor = 0; cursor < queue.length && parentNode[sink] === -1; cursor++) {
      const node = queue[cursor];
      for (let edgeIndex = 0; edgeIndex < graph[node].length; edgeIndex++) {
        const edge = graph[node][edgeIndex];
        if (edge.cap <= 0 || parentNode[edge.to] !== -1) continue;
        parentNode[edge.to] = node;
        parentEdge[edge.to] = edgeIndex;
        queue.push(edge.to);
        if (edge.to === sink) break;
      }
    }
    if (parentNode[sink] === -1) break;
    let amount = Infinity;
    for (let node = sink; node !== source; node = parentNode[node]) {
      amount = Math.min(amount, graph[parentNode[node]][parentEdge[node]].cap);
    }
    for (let node = sink; node !== source; node = parentNode[node]) {
      const edge = graph[parentNode[node]][parentEdge[node]];
      edge.cap -= amount;
      graph[node][edge.rev].cap += amount;
    }
    flow += amount;
  }

  const required = Object.values(domainQuotas).reduce((sum, value) => sum + value, 0);
  if (flow !== required) {
    const domainShortages = domainIds
      .filter(id => domainAvailable[id] < domainQuotas[id])
      .map(id => ({ domain: id, needed: domainQuotas[id], available: domainAvailable[id] }));
    const ageShortages = ageIds
      .filter(id => ageAvailable[id] < ageQuotas[id])
      .map(id => ({ ageGroup: id, needed: ageQuotas[id], available: ageAvailable[id] }));
    const error = new Error("AANPCB scored questions cannot satisfy both the published domain and age-group marginal distributions");
    error.domainShortages = domainShortages;
    error.ageShortages = ageShortages;
    error.jointAllocation = { required, allocated: flow };
    throw error;
  }

  const selected = [];
  for (const [key, pool] of pools) {
    const edge = pairEdges.get(key);
    const count = edge.initialCap - edge.cap;
    if (count > 0) selected.push(...shuffle(pool, random).slice(0, count));
  }
  if (selected.length !== required) throw new Error("AANPCB marginal allocator returned an unexpected question count");
  return selected;
}

export function buildBlueprintPracticeSet(questions, blueprint, {
  examId = blueprint.certificationId,
  scoredItemCount = blueprint.exam.scoredItems,
  random = Math.random,
  reviewStatuses = ["approved_for_release"]
} = {}) {
  const quotas = allocateDomainQuotas(blueprint.domains, scoredItemCount);
  const eligible = filterQuestions(questions, { examId, reviewStatuses });
  const mappingKey = mappingKeyForCertification(examId);
  const domainKey = domainKeyForCertification(examId);
  let selected = [];
  if (mappingKey === "aanpcbFnpC" && Array.isArray(blueprint.ageDistribution) && blueprint.ageDistribution.length) {
    const ageQuotas = allocateDomainQuotas(blueprint.ageDistribution, scoredItemCount);
    selected = allocateAANPCBMarginals(eligible, blueprint, quotas, ageQuotas, random);
  } else {
    const shortages = [];
    for (const domain of blueprint.domains) {
      const pool = shuffle(eligible.filter(q => q.examMappings[mappingKey][domainKey] === domain.id), random);
      selected.push(...pool.slice(0, quotas[domain.id]));
      if (pool.length < quotas[domain.id]) shortages.push({ domain: domain.id, needed: quotas[domain.id], available: pool.length });
    }
    if (shortages.length) {
      const error = new Error("Not enough approved questions to fill the requested scored blueprint distribution");
      error.shortages = shortages;
      throw error;
    }
  }
  return shuffle(selected, random).map((question, index) => ({ position: index + 1, question, scoring: "scored" }));
}

/**
 * Builds a full-length exam simulation. Randomly selected practice items are
 * labelled simulated-pretest; they are not actual secured board pretest items.
 */
export function buildMockExam(questions, blueprint, {
  examId = blueprint.certificationId,
  random = Math.random,
  reviewStatuses = ["approved_for_release"]
} = {}) {
  const scored = buildBlueprintPracticeSet(questions, blueprint, { examId, random, reviewStatuses });
  const used = new Set(scored.map(item => item.question.questionId));
  const eligible = filterQuestions(questions, { examId, reviewStatuses })
    .filter(question => !used.has(question.questionId));
  const pretestCount = blueprint.exam.pretestItems;
  if (eligible.length < pretestCount) {
    const error = new Error("Not enough additional questions to simulate the exam's pretest length");
    error.shortage = { needed: pretestCount, available: eligible.length };
    throw error;
  }
  const simulatedPretest = shuffle(eligible, random).slice(0, pretestCount)
    .map(question => ({ question, scoring: "simulated-pretest" }));
  const items = shuffle([...scored, ...simulatedPretest], random)
    .map((item, index) => ({ ...item, position: index + 1 }));
  return {
    certificationId: examId,
    totalItems: blueprint.exam.totalItems,
    durationMinutes: blueprint.exam.durationMinutes,
    scoredItems: scored.length,
    simulatedPretestItems: simulatedPretest.length,
    items,
    notice: "Pretest items in this practice simulation are randomly designated from PrepEd's bank. They are not actual or known board-exam pretest items."
  };
}

export function scoreMockExam(mockExam, responses) {
  const scoredItems = mockExam.items.filter(item => item.scoring === "scored").map(item => item.question);
  return scoreAttempt(scoredItems, responses);
}



/**
 * Build a 300-item PANCE simulation with exact medical-content and clinical-task
 * marginals. A bipartite max-flow allocator preserves both published dimensions.
 * Pediatric and general-surgery tags are overlapping constraints.
 */
export function buildPanceMockExam(questions, blueprint, {
  random = Math.random,
  reviewStatuses = ["independently_clinically_verified", "approved_for_release"]
} = {}) {
  if (!Array.isArray(questions) || !blueprint?.medicalContent?.domains ||
      !blueprint?.clinicalTasks?.domains || blueprint.exam?.totalItems !== 300) {
    throw new Error("Invalid PANCE question bank or blueprint");
  }
  const eligible = filterQuestions(questions, { examId: "pance", reviewStatuses });
  if (eligible.length < 300) {
    const error = new Error("PANCE requires at least 300 eligible, independently reviewed questions; " + eligible.length + " are currently eligible.");
    error.shortage = { needed: 300, available: eligible.length };
    throw error;
  }
  const subjects = blueprint.medicalContent.domains;
  const tasks = blueprint.clinicalTasks.domains;
  const subjectIds = new Set(subjects.map(x => x.id));
  const taskIds = new Set(tasks.map(x => x.id));
  const pools = new Map();
  const seen = new Set();
  for (const question of eligible) {
    if (!question.questionId || seen.has(question.questionId)) throw new Error("PANCE bank contains a missing or duplicate question ID");
    seen.add(question.questionId);
    const mapping = question.examMappings?.pance;
    const subject = mapping?.contentDomain || question.taxonomy?.subjectId;
    const task = mapping?.clinicalTask;
    if (!subjectIds.has(subject) || !taskIds.has(task)) throw new Error("PANCE question " + question.questionId + " has an invalid blueprint mapping");
    if ((subject === "professional-practice") !== (task === "professional-practice")) {
      throw new Error("PANCE Professional Practice subject/task classifications must be paired");
    }
    const key = subject + "::" + task;
    if (!pools.has(key)) pools.set(key, []);
    pools.get(key).push(question);
  }
  const source = 0, subjectStart = 1, taskStart = subjectStart + subjects.length;
  const sink = taskStart + tasks.length;
  const graph = Array.from({ length: sink + 1 }, () => []);
  const pairEdges = new Map();
  const addEdge = (from, to, capacity) => {
    const forward = { to, rev: graph[to].length, cap: capacity, initialCap: capacity };
    const reverse = { to: from, rev: graph[from].length, cap: 0, initialCap: 0 };
    graph[from].push(forward); graph[to].push(reverse); return forward;
  };
  subjects.forEach((item, index) => addEdge(source, subjectStart + index, item.examItems));
  for (let s = 0; s < subjects.length; s++) {
    for (let t = 0; t < tasks.length; t++) {
      const key = subjects[s].id + "::" + tasks[t].id;
      const capacity = (pools.get(key) || []).length;
      pairEdges.set(key, addEdge(subjectStart + s, taskStart + t, capacity));
    }
  }
  tasks.forEach((item, index) => addEdge(taskStart + index, sink, item.examItems));
  let flow = 0;
  while (true) {
    const parentNode = Array(graph.length).fill(-1), parentEdge = Array(graph.length).fill(-1);
    const queue = [source]; parentNode[source] = source;
    for (let cursor = 0; cursor < queue.length && parentNode[sink] === -1; cursor++) {
      const node = queue[cursor];
      for (let edgeIndex = 0; edgeIndex < graph[node].length; edgeIndex++) {
        const edge = graph[node][edgeIndex];
        if (edge.cap <= 0 || parentNode[edge.to] !== -1) continue;
        parentNode[edge.to] = node; parentEdge[edge.to] = edgeIndex; queue.push(edge.to);
        if (edge.to === sink) break;
      }
    }
    if (parentNode[sink] === -1) break;
    let amount = Infinity;
    for (let node = sink; node !== source; node = parentNode[node]) amount = Math.min(amount, graph[parentNode[node]][parentEdge[node]].cap);
    for (let node = sink; node !== source; node = parentNode[node]) {
      const edge = graph[parentNode[node]][parentEdge[node]];
      edge.cap -= amount; graph[node][edge.rev].cap += amount;
    }
    flow += amount;
  }
  if (flow !== 300) {
    const subjectShortages = subjects.filter(x => eligible.filter(q => (q.examMappings.pance.contentDomain || q.taxonomy.subjectId) === x.id).length < x.examItems)
      .map(x => ({ category: x.id, needed: x.examItems, available: eligible.filter(q => (q.examMappings.pance.contentDomain || q.taxonomy.subjectId) === x.id).length }));
    const taskShortages = tasks.filter(x => eligible.filter(q => q.examMappings.pance.clinicalTask === x.id).length < x.examItems)
      .map(x => ({ task: x.id, needed: x.examItems, available: eligible.filter(q => q.examMappings.pance.clinicalTask === x.id).length }));
    const error = new Error("The PANCE bank cannot satisfy both NCCPA blueprint dimensions.");
    error.shortages = { subjectShortages, taskShortages, allocated: flow, required: 300 };
    throw error;
  }
  const selected = [];
  for (const [key, pool] of pools) {
    const edge = pairEdges.get(key), count = edge.initialCap - edge.cap;
    if (count) selected.push(...shuffle(pool, random).slice(0, count));
  }
  const minPediatric = Math.ceil(300 * blueprint.crossCategory.pediatric.minimumPercent / 100);
  const maxPediatric = Math.floor(300 * blueprint.crossCategory.pediatric.maximumPercent / 100);
  const minSurgery = Math.ceil(300 * blueprint.crossCategory.generalSurgery.minimumPercent / 100);
  const maxSurgery = Math.floor(300 * blueprint.crossCategory.generalSurgery.maximumPercent / 100);
  const selectedIds = new Set(selected.map(q => q.questionId));
  const groups = new Map();
  for (const subject of subjects) for (const task of tasks) {
    const key = subject.id + "::" + task.id;
    groups.set(key, { chosen: selected.filter(q => (q.examMappings.pance.contentDomain || q.taxonomy.subjectId) === subject.id && q.examMappings.pance.clinicalTask === task.id),
      remaining: shuffle((pools.get(key) || []).filter(q => !selectedIds.has(q.questionId)), random) });
  }
  const violation = list => {
    const pediatric = list.filter(q => q.taxonomy.pediatric).length;
    const surgery = list.filter(q => q.taxonomy.generalSurgery).length;
    return Math.max(0, minPediatric - pediatric) + Math.max(0, pediatric - maxPediatric) +
      Math.max(0, minSurgery - surgery) + Math.max(0, surgery - maxSurgery);
  };
  // Swap only within a subject/task cell, preserving both blueprint marginals.
  let pediatricCount = selected.filter(q => q.taxonomy.pediatric).length;
  let surgeryCount = selected.filter(q => q.taxonomy.generalSurgery).length;
  const penalty = (pediatric, surgery) =>
    Math.max(0, minPediatric - pediatric) + Math.max(0, pediatric - maxPediatric) +
    Math.max(0, minSurgery - surgery) + Math.max(0, surgery - maxSurgery);
  for (let iteration = 0; iteration < 300; iteration++) {
    let best = null, bestGain = 0;
    const before = penalty(pediatricCount, surgeryCount);
    for (const group of groups.values()) {
      for (let i = 0; i < group.chosen.length; i++) {
        const outgoing = group.chosen[i];
        for (let j = 0; j < group.remaining.length; j++) {
          const incoming = group.remaining[j];
          const nextPediatric = pediatricCount - Number(outgoing.taxonomy.pediatric) + Number(incoming.taxonomy.pediatric);
          const nextSurgery = surgeryCount - Number(outgoing.taxonomy.generalSurgery) + Number(incoming.taxonomy.generalSurgery);
          const gain = before - penalty(nextPediatric, nextSurgery);
          if (gain > bestGain) { bestGain = gain; best = { group, i, j, outgoing, incoming, nextPediatric, nextSurgery }; }
        }
      }
    }
    if (!best || bestGain <= 0) break;
    const { group, i, j, outgoing, incoming, nextPediatric, nextSurgery } = best;
    group.chosen[i] = incoming; group.remaining[j] = outgoing;
    selected[selected.indexOf(outgoing)] = incoming;
    pediatricCount = nextPediatric; surgeryCount = nextSurgery;
  }
  if (pediatricCount < minPediatric || pediatricCount > maxPediatric || surgeryCount < minSurgery || surgeryCount > maxSurgery) {
    const error = new Error("PANCE bank cannot meet the NCCPA pediatric and general-surgery coverage ranges while preserving both blueprint dimensions.");
    error.crossCategoryShortages = { pediatric: { minimum: minPediatric, maximum: maxPediatric, availableSelected: pediatricCount }, generalSurgery: { minimum: minSurgery, maximum: maxSurgery, availableSelected: surgeryCount } };
    throw error;
  }
  const items = shuffle(selected, random).map((question, index) => ({
    question, scoring: "scored", position: index + 1,
    blockNumber: Math.floor(index / 60) + 1,
    blockPosition: (index % 60) + 1
  }));
  return {
    certificationId: "pance", totalItems: 300, scoredItems: 300, durationMinutes: 300,
    blocks: Array.from({ length: 5 }, (_, index) => ({ blockNumber: index + 1, itemCount: 60, durationMinutes: 60 })),
    breakMinutesTotal: 45, tutorialMinutes: 15, items,
    medicalContentDistribution: subjects.map(x => ({ id: x.id, target: x.examItems, actual: items.filter(item => item.question.taxonomy.subjectId === x.id).length })),
    clinicalTaskDistribution: tasks.map(x => ({ id: x.id, target: x.examItems, actual: items.filter(item => item.question.examMappings.pance.clinicalTask === x.id).length })),
    pediatricCount, generalSurgeryCount: surgeryCount,
    notice: "PrepEd PANCE simulation; raw practice performance is not an official NCCPA scaled score."
  };
}
