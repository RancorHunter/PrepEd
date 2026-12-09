import assert from "node:assert/strict";
import { chromium } from "playwright";

const baseURL=process.env.PREPED_URL||"http://127.0.0.1:4173";
const browser=await chromium.launch({headless:true});
const context=await browser.newContext({viewport:{width:1365,height:900}});
const page=await context.newPage();
const pageErrors=[];
page.on("pageerror",error=>pageErrors.push(error.message));
context.on("page",openedPage=>{if(openedPage!==page)openedPage.on("pageerror",error=>pageErrors.push(error.message));});

try{
  await page.goto(baseURL+"/fnp.html?preview=drafts",{waitUntil:"networkidle"});
  await page.waitForFunction(()=>document.querySelector("#status")?.textContent.includes("DEVELOPMENT PREVIEW"));
  const actual=Number(await page.locator("#bankCount").textContent());
  const expected=await page.evaluate(async()=>{
    const metadata=await(await fetch("./data/fnp/metadata.json")).json();
    return metadata.categories.reduce((sum,category)=>sum+category.authoredCount,0);
  });
  assert.equal(actual,expected,"all authored FNP questions load in the development preview");
  assert.ok(actual>=1);

  await page.locator('[data-mode="quick"]').click();
  assert.equal(await page.locator("#position").textContent(),"1 / 10");
  await page.locator("#bookmark").click();
  assert.match(await page.locator("#bookmark").textContent(),/Bookmarked/);
  for(let index=0;index<10;index++){
    await page.locator(".option").first().click();
    await page.locator("#submit").click();
    await page.locator("#feedback.show").waitFor();
    const feedback=await page.locator("#feedback").textContent();
    assert.match(feedback,/Correct answer/);
    assert.match(feedback,/Clinical pearl:/);
    assert.match(feedback,/References/);
    assert.equal(await page.locator("#feedback ul li").count(),3,"each incorrect option receives an explanation");
    await page.locator("#next").click();
  }
  await page.locator("#results.show").waitFor();
  assert.match(await page.locator("#resultSummary").textContent(),/across 10 questions/);
  const saved=await page.evaluate(()=>JSON.parse(localStorage.getItem("preped:fnp:v1:progress")||"{\"attempts\":[]}"));
  assert.equal(saved.attempts.length,10,"each answered question is persisted");

  await page.reload({waitUntil:"networkidle"});
  await page.waitForFunction(()=>document.querySelector("#status")?.textContent.includes("DEVELOPMENT PREVIEW"));
  assert.equal(await page.locator("#attemptCount").textContent(),"10","progress survives a real browser reload");
  assert.match(await page.locator("#progressDetails").textContent(),/1 bookmarked/,"bookmarks survive a real browser reload");

  await page.locator("#examSelect").selectOption("ancc-fnp-bc");
  await page.locator('[data-mode="mock"]').click();
  await page.waitForFunction(()=>document.querySelector("#position")?.textContent==="1 / 175");
  assert.match(await page.locator("#timer").textContent(),/210:00/);
  assert.equal(await page.locator("#examSelect").isDisabled(),true,"certification is locked during an active mock exam");
  await page.close();

  const mobile=await context.newPage();
  await mobile.setViewportSize({width:390,height:844});
  await mobile.goto(baseURL+"/fnp.html?preview=drafts",{waitUntil:"networkidle"});
  await mobile.waitForFunction(()=>document.querySelector("#status")?.textContent.includes("DEVELOPMENT PREVIEW"));
  await mobile.locator('[data-mode="quick"]').click();
  const dimensions=await mobile.evaluate(()=>{
    const offenders=[...document.querySelectorAll("body *")].map(element=>({tag:element.tagName,id:element.id,className:typeof element.className==="string"?element.className:"",left:Math.round(element.getBoundingClientRect().left),right:Math.round(element.getBoundingClientRect().right),width:Math.round(element.getBoundingClientRect().width),text:(element.textContent||"").trim().slice(0,60)})).filter(element=>element.right>window.innerWidth+1||element.left< -1).slice(0,12);
    return {viewport:document.documentElement.clientWidth,document:document.documentElement.scrollWidth,offenders};
  });
  assert.ok(dimensions.document<=dimensions.viewport+1,"mobile layout should not overflow horizontally: "+JSON.stringify(dimensions));

  const release=await context.newPage();
  await release.goto(baseURL+"/fnp.html",{waitUntil:"networkidle"});
  await release.waitForFunction(()=>document.querySelector("#status")?.textContent.includes("none are approved for release yet"));
  assert.equal(await release.locator("#bankCount").textContent(),"0","draft questions are excluded from release mode");

  assert.deepEqual(pageErrors,[],"the application should not throw browser runtime errors");
} finally {
  await browser.close();
}
