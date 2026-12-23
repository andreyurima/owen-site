import test from "node:test";
import assert from "node:assert/strict";
import worker from "./worker.mjs";
import {makeEnv} from "./local.mjs";

const env=makeEnv(1);
const call=(method,code,body,client="instatotem")=>worker.fetch(new Request(`http://x/v1/${client}`,{method,headers:code?{Authorization:"Bearer "+code}:{},body:body&&JSON.stringify(body)}),env);
const answer={post:"2027-01-06-xv",status:"ajuste",note:"trocar foto",version:"abc"};

test("no code or wrong code cannot write",async()=>{
  assert.equal((await call("POST","",answer)).status,401);
  assert.equal((await call("POST","nope",answer)).status,401);
});
test("a code from one client does not work for another",async()=>{
  assert.equal((await call("POST","test-gustavo",answer,"outro")).status,401);
  assert.equal((await call("POST","test-gustavo",answer,"constructor")).status,401);
});
test("answers persist, latest wins, notes need a code",async()=>{
  assert.equal((await call("POST","test-gustavo",answer)).status,200);
  await call("POST","test-gustavo",{...answer,status:"sim",note:""});
  await call("POST","test-gustavo",{...answer,post:"2027-01-08-casamento"});
  const open=await (await call("GET")).json(), mine=await (await call("GET","test-andre")).json();
  assert.equal(open.items["2027-01-06-xv"].status,"sim");
  assert.equal(open.items["2027-01-06-xv"].by,"Gustavo");
  assert.equal(open.items["2027-01-08-casamento"].note,"");
  assert.equal(mine.items["2027-01-08-casamento"].note,"trocar foto");
  assert.equal(mine.you,"André");
});
test("bad input is refused",async()=>{
  for(const bad of [{...answer,status:"talvez"},{...answer,post:"../x"},{...answer,version:""},null])
    assert.equal((await call("POST","test-gustavo",bad)).status,400);
});
