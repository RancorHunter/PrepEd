import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { claimProgressSyncOwner, mergeProgress, mergeProgressForUser } from "../js/auth.js";
import { clearStoredState, SYNC_META_KEY } from "../js/storage.js";

test("cloud progress merges attempts, bookmarks, history, and newest active section without dropping remote-only state",()=>{
  const local={
    "preped:fnp:v1:progress:aanpcb-fnp-c":{attempts:[
      {questionId:"FNP-CV-0001",attemptedAt:"2026-12-22T10:00:00.000Z",selectedOptionId:"A",correct:true}
    ]},
    "preped:fnp:v1:bookmarks:aanpcb-fnp-c":["FNP-CV-0001"],
    "preped:fnp:v1:examHistory:aanpcb-fnp-c":[{completedAt:"2026-12-22T10:00:00.000Z",mode:"Quick 10",total:10}],
    "preped:fnp:v1:activeSession:aanpcb-fnp-c:section:cardiovascular":{savedAt:200,index:3},
    "preped:fnp:v1:theme":"dark"
  };
  const cloud={
    "preped:fnp:v1:progress:aanpcb-fnp-c":{attempts:[
      {questionId:"FNP-CV-0002",attemptedAt:"2026-12-22T09:00:00.000Z",selectedOptionId:"B",correct:false},
      {questionId:"FNP-CV-0001",attemptedAt:"2026-12-22T10:00:00.000Z",selectedOptionId:"A",correct:true}
    ]},
    "preped:fnp:v1:bookmarks:aanpcb-fnp-c":["FNP-CV-0002"],
    "preped:fnp:v1:examHistory:aanpcb-fnp-c":[{completedAt:"2026-12-22T09:00:00.000Z",mode:"Timed Quiz",total:10}],
    "preped:fnp:v1:activeSession:aanpcb-fnp-c:section:cardiovascular":{savedAt:100,index:1},
    "preped:fnp:v1:theme":"light",
    "preped:fnp:v1:lastActiveSessionScope:aanpcb-fnp-c":"section:cardiovascular"
  };
  const merged=mergeProgress(local,cloud);
  assert.equal(merged["preped:fnp:v1:progress:aanpcb-fnp-c"].attempts.length,2,"attempts from both devices merge and duplicate attempts collapse");
  assert.deepEqual(merged["preped:fnp:v1:bookmarks:aanpcb-fnp-c"],["FNP-CV-0002","FNP-CV-0001"]);
  assert.equal(merged["preped:fnp:v1:examHistory:aanpcb-fnp-c"].length,2);
  assert.deepEqual(merged["preped:fnp:v1:activeSession:aanpcb-fnp-c:section:cardiovascular"],{savedAt:200,index:3});
  assert.equal(merged["preped:fnp:v1:theme"],"dark","local device settings take precedence");
  assert.equal(merged["preped:fnp:v1:lastActiveSessionScope:aanpcb-fnp-c"],"section:cardiovascular","cloud-only keys survive");
});

test("progress merge keeps certification namespaces isolated and preserves both local-only and cloud-only keys",()=>{
  const local={
    "preped:fnp:v1:progress:aanpcb-fnp-c":{attempts:[{questionId:"FNP-CV-0001",attemptedAt:"2026-12-22T10:00:00Z",selectedOptionId:"A"}]},
    "preped:fnp:v1:bookmarks:cmc":["CMC-0001"],
    "preped:fnp:v1:localOnly":{device:"desktop"}
  };
  const cloud={
    "preped:fnp:v1:progress:ancc-fnp-bc":{attempts:[{questionId:"FNP-CV-0001",attemptedAt:"2026-12-22T10:00:00Z",selectedOptionId:"A"}]},
    "preped:fnp:v1:bookmarks:cmc":["CMC-0002"],
    "preped:fnp:v1:cloudOnly":{device:"tablet"}
  };
  const merged=mergeProgress(local,cloud);
  assert.equal(merged["preped:fnp:v1:progress:aanpcb-fnp-c"].attempts.length,1);
  assert.equal(merged["preped:fnp:v1:progress:ancc-fnp-bc"].attempts.length,1);
  assert.deepEqual(merged["preped:fnp:v1:bookmarks:cmc"],["CMC-0002","CMC-0001"]);
  assert.deepEqual(merged["preped:fnp:v1:localOnly"],{device:"desktop"});
  assert.deepEqual(merged["preped:fnp:v1:cloudOnly"],{device:"tablet"});
  assert.equal(local["preped:fnp:v1:bookmarks:cmc"].length,1);
  assert.equal(cloud["preped:fnp:v1:bookmarks:cmc"].length,1);
});

test("switching email accounts never merges the previous account's local progress into the new account",()=>{
  const local={"preped:fnp:v1:progress:aanpcb-fnp-c":{attempts:[{questionId:"FNP-CV-0001",attemptedAt:"2026-12-22T10:00:00Z",selectedOptionId:"A"}]}};
  const cloud={"preped:fnp:v1:progress:aanpcb-fnp-c":{attempts:[{questionId:"FNP-CV-0002",attemptedAt:"2026-12-22T11:00:00Z",selectedOptionId:"B"}]}};
  const switched=mergeProgressForUser(local,cloud,{previousUserId:"user-a",userId:"user-b"});
  assert.deepEqual(switched,cloud,"a different account receives only its own cloud snapshot");
  const same=mergeProgressForUser(local,cloud,{previousUserId:"user-a",userId:"user-a"});
  assert.equal(same["preped:fnp:v1:progress:aanpcb-fnp-c"].attempts.length,2,"the same account still merges local and cloud attempts");
  const staleSessionKey="preped:fnp:v1:activeSession:aanpcb-fnp-c:section:cardiovascular";
  const cloudWithTombstone={...cloud,[SYNC_META_KEY]:{[staleSessionKey]:{deleted:true,updatedAt:300}},[staleSessionKey]:{savedAt:100,index:2}};
  const isolated=mergeProgressForUser({},cloudWithTombstone,{previousUserId:"user-a",userId:"user-b"});
  assert.equal(Object.hasOwn(isolated,staleSessionKey),false,"the new account snapshot also applies its own deletion tombstones");
});

test("clearing account-scoped progress preserves non-progress settings and the account marker",()=>{
  const values=new Map([
    ["preped:fnp:v1:progress:aanpcb-fnp-c","{}"],
    ["preped:fnp:v1:bookmarks:aanpcb-fnp-c","[]"],
    ["preped:cloud-user-id","user-a"],
    ["preped-theme","dark"]
  ]);
  const storage={
    get length(){return values.size;},
    key(index){return [...values.keys()][index]??null;},
    getItem(key){return values.has(key)?values.get(key):null;},
    setItem(key,value){values.set(key,String(value));},
    removeItem(key){values.delete(key);}
  };
  assert.equal(clearStoredState(storage),true);
  assert.equal(storage.getItem("preped:fnp:v1:progress:aanpcb-fnp-c"),null);
  assert.equal(storage.getItem("preped:fnp:v1:bookmarks:aanpcb-fnp-c"),null);
  assert.equal(storage.getItem("preped:cloud-user-id"),"user-a");
  assert.equal(storage.getItem("preped-theme"),"dark");
});

test("cloud sync propagates deleted sessions and per-question bookmark removals",()=>{
  const sessionKey="preped:fnp:v1:activeSession:aanpcb-fnp-c:section:cardiovascular";
  const bookmarkKey="preped:fnp:v1:bookmarks:aanpcb-fnp-c";
  const changesKey="preped:fnp:v1:bookmarkChanges:aanpcb-fnp-c";
  const local={
    [SYNC_META_KEY]:{[sessionKey]:{deleted:true,updatedAt:200}},
    [bookmarkKey]:["FNP-CV-0002"],
    [changesKey]:{"FNP-CV-0001":{bookmarked:false,updatedAt:200}}
  };
  const cloud={
    [SYNC_META_KEY]:{[sessionKey]:{deleted:false,updatedAt:100}},
    [sessionKey]:{savedAt:100,index:4},
    [bookmarkKey]:["FNP-CV-0001","FNP-CV-0002"],
    [changesKey]:{
      "FNP-CV-0001":{bookmarked:true,updatedAt:100},
      "FNP-CV-0002":{bookmarked:true,updatedAt:100}
    }
  };
  const merged=mergeProgress(local,cloud);
  assert.equal(Object.hasOwn(merged,sessionKey),false,"a newer local deletion prevents a cleared session from reappearing");
  assert.deepEqual(merged[bookmarkKey],["FNP-CV-0002"],"a newer unbookmark action overrides the stale cloud bookmark");
});

test("username authentication normalizes usernames and creates deterministic internal Auth identifiers", async()=>{
  const {normalizeUsername,usernameToAuthEmail}=await import("../js/auth.js");
  assert.equal(normalizeUsername("  PrepEd_Student  "),"preped_student");
  assert.equal(usernameToAuthEmail("PrepEd_Student"),"preped_student@users.preped.invalid");
  assert.throws(()=>normalizeUsername("ab"),/3–24/);
  assert.throws(()=>normalizeUsername("has spaces"),/3–24/);
  assert.throws(()=>normalizeUsername("@invalid"),/3–24/);
  assert.throws(()=>normalizeUsername("a".repeat(25)),/3–24/);
});

test("account switching uses only the destination account cloud snapshot",()=>{
  const local={"preped:fnp:v1:progress:aanpcb-fnp-c":{attempts:[{questionId:"FNP-CV-0001"}]}};
  const cloud={"preped:fnp:v1:progress:aanpcb-fnp-c":{attempts:[{questionId:"FNP-CV-0002"}]}};
  assert.deepEqual(mergeProgressForUser(local,cloud,{previousUserId:"learner-a",userId:"learner-b"}),cloud);
});

test("username registration keeps Supabase secret credentials server-side and exposes only the public registration endpoint",async()=>{
  const edge=await readFile(new URL("../supabase/functions/username-register/index.ts",import.meta.url),"utf8");
  const browserAuth=await readFile(new URL("../js/auth.js",import.meta.url),"utf8");
  const config=await readFile(new URL("../supabase/config.toml",import.meta.url),"utf8");
  assert.match(edge,/auth\.admin\.createUser/);
  assert.match(edge,/email_confirm:\s*true/);
  assert.match(edge,/SUPABASE_SECRET_KEYS/);
  assert.match(config,/\[functions\.username-register\][\s\S]*verify_jwt\s*=\s*false/);
  assert.doesNotMatch(browserAuth,/SUPABASE_SECRET_KEYS|SUPABASE_SERVICE_ROLE_KEY|service_role/i);
});

test("claims the first account's progress marker before sync so a failed sync cannot leak it to another account",()=>{
  const values=new Map();
  const storage={
    getItem(key){return values.has(key)?values.get(key):null;},
    setItem(key,value){values.set(key,String(value));}
  };
  const marker="preped:cloud-user-id";
  const firstPrevious=storage.getItem(marker);
  assert.equal(claimProgressSyncOwner(storage,firstPrevious,"user-a"),false);
  assert.equal(storage.getItem(marker),"user-a","first account ownership is recorded before the cloud request");
  // Simulate the first account's cloud request failing: the marker remains user-a.
  const secondPrevious=storage.getItem(marker);
  assert.equal(claimProgressSyncOwner(storage,secondPrevious,"user-b"),true);
  assert.equal(storage.getItem(marker),"user-a","a different account does not inherit the previous marker before its local state is cleared");
  // The sync flow changes the marker only after restoring the destination account's cloud snapshot.
  storage.setItem(marker,"user-b");
  assert.equal(claimProgressSyncOwner(storage,storage.getItem(marker),"user-b"),false);
  assert.equal(storage.getItem(marker),"user-b");
});
