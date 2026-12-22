import test from "node:test";
import assert from "node:assert/strict";
import { mergeProgress } from "../js/auth.js";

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
