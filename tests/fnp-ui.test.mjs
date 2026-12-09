import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"..");
class FakeClassList {
  constructor(element){this.element=element;this.values=new Set();}
  add(name){this.values.add(name);}
  remove(name){this.values.delete(name);}
  contains(name){return this.values.has(name);}
  toggle(name,force){const next=force===undefined?!this.values.has(name):Boolean(force);next?this.values.add(name):this.values.delete(name);return next;}
}
class FakeElement {
  constructor(tag="div"){this.tagName=tag;this.children=[];this.listeners={};this.dataset={};this.classList=new FakeClassList(this);this.value="";this.text="";this.hidden=false;this.disabled=false;this.style={};}
  set className(value){this.classList.values=new Set(String(value).split(/\s+/).filter(Boolean));}
  get className(){return [...this.classList.values].join(" ");}
  set textContent(value){this.text=String(value??"");this.children=[];}
  get textContent(){return this.text+this.children.map(child=>child.textContent).join("");}
  append(...items){for(const item of items){if(item&&typeof item==="object")this.children.push(item);}}
  replaceChildren(...items){this.children=[];this.text="";this.append(...items);}
  addEventListener(type,handler){(this.listeners[type]??=[]).push(handler);}
  dispatch(type){for(const handler of this.listeners[type]||[])handler({target:this,currentTarget:this});}
  click(){if(!this.disabled&&!this.hidden)this.dispatch("click");}
  scrollIntoView(){}
}
test("FNP browser module loads the bank and runs a persisted quiz and mock exam",async t=>{
  const previous={document:globalThis.document,window:globalThis.window,fetch:globalThis.fetch,localStorage:globalThis.localStorage,setInterval:globalThis.setInterval,clearInterval:globalThis.clearInterval};
  t.after(()=>{for(const [key,value] of Object.entries(previous)){if(value===undefined)delete globalThis[key];else globalThis[key]=value;}});
  const elements=new Map();
  const get=id=>{if(!elements.has(id))elements.set(id,new FakeElement());return elements.get(id);};
  const modes=["daily","quick","timed","missed","weakest","level","mock","bookmarks","concept"].map(mode=>{const el=new FakeElement("button");el.dataset.mode=mode;return el;});
  globalThis.document={
    getElementById:get,
    createElement:tag=>new FakeElement(tag),
    querySelectorAll(selector){if(selector==="[data-mode]")return modes;if(selector===".option")return get("options").children;return [];}
  };
  const windowListeners={};
  globalThis.window={location:{search:"?preview=drafts"},prompt:()=>null,addEventListener(type,handler){(windowListeners[type]??=[]).push(handler);}};
  const values=new Map();
  globalThis.localStorage={getItem:key=>values.has(key)?values.get(key):null,setItem:(key,value)=>values.set(key,value),removeItem:key=>values.delete(key)};
  globalThis.fetch=async url=>{
    const file=path.join(root,String(url).replace(/^\.\//,""));
    return{ok:true,json:async()=>JSON.parse(fs.readFileSync(file,"utf8"))};
  };
  let timerId=0;
  globalThis.setInterval=()=>++timerId;
  globalThis.clearInterval=()=>{};
  get("examSelect").value="aanpcb-fnp-c";
  get("customCount").value="10";
  get("customSubject").value="";
  get("bankCount").textContent="—";
  await import("../js/fnp-app.js?ui-test=1");
  for(let i=0;i<30&&get("bankCount").textContent==="—";i++)await new Promise(resolve=>setTimeout(resolve,0));
  assert.equal(get("bankCount").textContent,"333");
  assert.match(get("status").textContent,/DEVELOPMENT PREVIEW/);

  modes.find(mode=>mode.dataset.mode==="quick").click();
  assert.equal(get("position").textContent,"1 / 10");
  assert.equal(get("options").children.length,4);
  const firstOrder=get("options").children.map(option=>option.textContent);
  get("bookmark").click();
  assert.equal(get("bookmark").textContent,"★ Bookmarked");
  get("options").children[0].click();
  get("submit").click();
  assert.ok(get("feedback").classList.contains("show"));
  assert.equal(get("options").children.length,4);
  assert.deepEqual(get("options").children.map(option=>option.textContent),firstOrder,"answer order stays fixed after submission");
  assert.match(get("feedback").textContent,/Clinical pearl:/);
  assert.match(get("progressDetails").textContent,/1 bookmarked/);

  for(let i=0;i<9;i++){
    get("next").click();
    get("options").children[0].click();
    get("submit").click();
  }
  get("next").click();
  assert.ok(get("results").classList.contains("show"));
  assert.match(get("resultSummary").textContent,/10/);
  assert.equal(get("attemptCount").textContent,"10");

  get("examSelect").value="ancc-fnp-bc";
  get("examSelect").dispatch("change");
  modes.find(mode=>mode.dataset.mode==="mock").click();
  assert.equal(get("position").textContent,"1 / 175");
  assert.match(get("timer").textContent,/210:00/);
  for(const handler of windowListeners.beforeunload||[])handler();
});
