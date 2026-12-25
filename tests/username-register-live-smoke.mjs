import assert from "node:assert/strict";
import { SUPABASE_CONFIG } from "../js/supabase-config.js";

const endpoint=SUPABASE_CONFIG.url+"/functions/v1/username-register";
const origin="https://preped.onrender.com";
const commonHeaders={
  apikey:SUPABASE_CONFIG.publishableKey,
  "Content-Type":"application/json",
  Origin:origin
};

const preflight=await fetch(endpoint,{
  method:"OPTIONS",
  headers:{
    Origin:origin,
    "Access-Control-Request-Method":"POST",
    "Access-Control-Request-Headers":"apikey,content-type"
  }
});
assert.equal(preflight.status,200,"the deployed registration function accepts browser preflight requests");
assert.equal(preflight.headers.get("access-control-allow-origin"),origin);
assert.match(preflight.headers.get("access-control-allow-headers")||"",/apikey/i);

const rejectedOrigin=await fetch(endpoint,{
  method:"POST",
  headers:{...commonHeaders,Origin:"https://not-preped.invalid"},
  body:JSON.stringify({username:"ci_validation",password:"valid-password-for-ci"})
});
assert.equal(rejectedOrigin.status,403,"unapproved origins are rejected before account creation");

const invalidUsername=await fetch(endpoint,{
  method:"POST",
  headers:commonHeaders,
  body:JSON.stringify({username:"invalid username",password:"valid-password-for-ci"})
});
assert.equal(invalidUsername.status,400,"invalid usernames are rejected");
assert.match((await invalidUsername.json()).error,/username/i);

const invalidPassword=await fetch(endpoint,{
  method:"POST",
  headers:commonHeaders,
  body:JSON.stringify({username:"preped_ci_smoke",password:"short"})
});
assert.equal(invalidPassword.status,400,"short passwords are rejected");
assert.match((await invalidPassword.json()).error,/password/i);

const wrongMethod=await fetch(endpoint,{headers:{apikey:SUPABASE_CONFIG.publishableKey,Origin:origin}});
assert.equal(wrongMethod.status,405,"the registration endpoint rejects unsupported methods");

const invalidLogin=await fetch(SUPABASE_CONFIG.url+"/auth/v1/token?grant_type=password",{
  method:"POST",
  headers:{"Content-Type":"application/json",apikey:SUPABASE_CONFIG.publishableKey},
  body:JSON.stringify({email:"preped_ci_nonexistent@users.preped.invalid",password:"not-a-real-password"})
});
assert.equal(invalidLogin.status,400,"the live password-auth endpoint rejects unknown credentials without creating a user");

process.stdout.write("Live Supabase username-registration and password-auth smoke checks passed; no accounts were created.\\n");
