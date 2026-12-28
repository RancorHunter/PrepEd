import { SUPABASE_CONFIG } from "./supabase-config.js";
import { clearStoredState, exportStoredState, importStoredState, SYNC_META_KEY } from "./storage.js";

const CLOUD_USER_MARKER="preped:cloud-user-id";
const AUTH_EMAIL_DOMAIN="users.preped.invalid";

export function claimProgressSyncOwner(storage,previousUserId,userId){
  const accountChanged=Boolean(previousUserId&&previousUserId!==userId);
  if(!accountChanged)storage.setItem(CLOUD_USER_MARKER,userId);
  return accountChanged;
}

export function normalizeUsername(value){
  const username=String(value??"").trim().toLowerCase();
  if(!/^[a-z0-9][a-z0-9_]{2,23}$/.test(username)){
    throw new Error("Choose a username with 3–24 letters, numbers, or underscores. It must start with a letter or number.");
  }
  return username;
}

export function usernameToAuthEmail(value){
  return normalizeUsername(value)+"@"+AUTH_EMAIL_DOMAIN;
}

export function mergeProgress(localState, cloudState) {
  const merged={...(cloudState||{}),...(localState||{})};
  const keys=new Set([...Object.keys(localState||{}),...Object.keys(cloudState||{})]);
  for(const key of keys){
    const local=localState?.[key],cloud=cloudState?.[key];
    if(key===SYNC_META_KEY&&local&&cloud){
      const metadata={...(cloud||{})};
      for(const [changedKey,entry] of Object.entries(local||{})){
        const previous=metadata[changedKey];
        if(!previous||Number(entry.updatedAt)>=Number(previous.updatedAt))metadata[changedKey]=entry;
      }
      merged[key]=metadata;
    }else if(key.includes(":progress:")&&local&&cloud){
      const attempts=new Map();
      for(const item of [...(cloud.attempts||[]),...(local.attempts||[])])attempts.set([item.questionId,item.attemptedAt,item.selectedOptionId].join("|"),item);
      merged[key]={attempts:[...attempts.values()].sort((a,b)=>String(a.attemptedAt).localeCompare(String(b.attemptedAt)))};
    }else if(key.includes(":bookmarkChanges:")&&local&&cloud){
      const changes={...(cloud||{})};
      for(const [questionId,entry] of Object.entries(local||{})){
        const previous=changes[questionId];
        if(!previous||Number(entry.updatedAt)>=Number(previous.updatedAt))changes[questionId]=entry;
      }
      merged[key]=changes;
    }else if(key.includes(":bookmarks:")&&local&&cloud){
      merged[key]=[...new Set([...(cloud||[]),...(local||[])])];
    }else if(key.includes(":examHistory:")&&local&&cloud){
      const items=new Map();
      for(const item of [...(cloud||[]),...(local||[])])items.set([item.completedAt,item.mode,item.total].join("|"),item);
      merged[key]=[...items.values()].sort((a,b)=>String(a.completedAt).localeCompare(String(b.completedAt)));
    }else if(key.includes(":activeSession:")&&local&&cloud){
      merged[key]=(Number(local.savedAt)||0)>=(Number(cloud.savedAt)||0)?local:cloud;
    }else if(local===undefined)merged[key]=cloud;
    else if(cloud!==undefined){
      const localUpdated=Number(localState?.[SYNC_META_KEY]?.[key]?.updatedAt)||0;
      const cloudUpdated=Number(cloudState?.[SYNC_META_KEY]?.[key]?.updatedAt)||0;
      if(cloudUpdated>localUpdated)merged[key]=cloud;
    }
  }
  for(const key of keys){
    if(!key.includes(":bookmarkChanges:"))continue;
    const bookmarksKey=key.replace(":bookmarkChanges:",":bookmarks:");
    const bookmarks=new Set([...(cloudState?.[bookmarksKey]||[]),...(localState?.[bookmarksKey]||[])]);
    for(const [questionId,change] of Object.entries(merged[key]||{})){
      if(change?.bookmarked)bookmarks.add(questionId);else bookmarks.delete(questionId);
    }
    merged[bookmarksKey]=[...bookmarks].sort();
  }
  const metadata=merged[SYNC_META_KEY]||{};
  for(const [key,change] of Object.entries(metadata))if(change?.deleted)delete merged[key];
  return merged;
}

export function mergeProgressForUser(localState,cloudState,{previousUserId=null,userId=null}={}){
  if(previousUserId&&userId&&previousUserId!==userId)return mergeProgress({},cloudState||{});
  return mergeProgress(localState,cloudState);
}

function usernameFromUser(user){
  return user?.app_metadata?.username||user?.user_metadata?.username||"Learner";
}

export async function initializeUsernameAuth({
  documentRef=globalThis.document,
  windowRef=globalThis.window,
  config=SUPABASE_CONFIG,
  fetchRef=globalThis.fetch,
  createClientRef=null,
  onUserChange=()=>{}
}={}){
  const byId=id=>documentRef.getElementById(id);
  const openButton=byId("accountOpen"),dialog=byId("authDialog"),form=byId("authForm");
  const usernameInput=byId("authUsername"),passwordInput=byId("authPassword");
  const message=byId("authMessage"),submitButton=byId("authSubmit"),modeButton=byId("authModeToggle");
  const signedControls=byId("signedInControls"),signedUsername=byId("signedInUsername");
  const closeButton=byId("authClose"),signOutButton=byId("signOut");
  const recoveryToggle=byId("authRecoveryToggle"),recoveryFields=byId("recoveryFields"),recoverySubmit=byId("recoverySubmit");
  const deleteToggle=byId("deleteAccountToggle"),deleteFields=byId("deleteAccountFields"),deleteConfirm=byId("deleteAccountConfirm");
  const issueRecoveryToggle=byId("issueRecoveryToggle"),issueRecoveryFields=byId("issueRecoveryFields"),issueRecoverySubmit=byId("issueRecoverySubmit");
  const recoveryCodeNotice=byId("recoveryCodeNotice"),recoveryCodeValue=byId("recoveryCodeValue"),recoveryCodeDismiss=byId("recoveryCodeDismiss");
  const learnerApp=byId("learnerApp"),authGate=byId("authGate"),gateOpen=byId("authGateOpen"),headerControls=byId("learnerHeaderControls");
  const title=byId("authTitle"),description=byId("authDescription");
  let client=null,user=null,syncTimer=null,syncInFlight=false,syncPending=false,mode="signin";

  const setMessage=(value,kind="")=>{if(message){message.textContent=value;message.className=kind;}};
  const showRecoveryCode=code=>{
    if(recoveryCodeValue)recoveryCodeValue.textContent=code||"";
    if(recoveryCodeNotice)recoveryCodeNotice.hidden=!code;
  };
  recoveryCodeDismiss?.addEventListener("click",()=>showRecoveryCode(""));
  const legacyAuthFragment=/(?:^|[&#])type=magiclink(?:&|$)/i.test(windowRef.location?.hash||"") || /(?:^|[&#])(?:access_token|refresh_token)=/i.test(windowRef.location?.hash||"");
  if(legacyAuthFragment){
    windowRef.history?.replaceState(null,documentRef.title,windowRef.location.pathname+windowRef.location.search);
    setMessage("This is an old email sign-in link and cannot sign you in to the new username/password system. Open PrepEd and sign in with your username and password instead.","error");
  }
  const openDialog=()=>{
    if(typeof dialog?.showModal==="function"&&!dialog.open)dialog.showModal();
    if(!config?.url||!config?.publishableKey)setMessage("Account sign-in is not connected. The Supabase project configuration is missing.");
  };
  const setMode=next=>{
    mode=next==="signup"?"signup":"signin";
    if(title)title.textContent=mode==="signup"?"Create your PrepEd account":"Welcome back";
    if(description)description.textContent=mode==="signup"?"Choose a username and password. No email address is needed.":"Sign in with your PrepEd username and password.";
    if(submitButton)submitButton.textContent=mode==="signup"?"Create account":"Sign in";
    if(modeButton)modeButton.textContent=mode==="signup"?"Already have an account? Sign in":"New to PrepEd? Create an account";
    if(passwordInput)passwordInput.autocomplete=mode==="signup"?"new-password":"current-password";
    if(recoveryToggle)recoveryToggle.hidden=mode!=="signin";
    if(recoveryFields)recoveryFields.hidden=true;
    if(byId("authFields"))byId("authFields").hidden=Boolean(user);
    setMessage("");
  };
  const showUser=nextUser=>{
    user=nextUser||null;
    const username=usernameFromUser(user);
    if(openButton)openButton.textContent=user?username:"Sign in";
    if(signedControls)signedControls.hidden=!user;
    if(signedUsername)signedUsername.textContent=user?"Signed in as "+username:"";
    if(byId("authFields"))byId("authFields").hidden=Boolean(user);
    if(submitButton)submitButton.hidden=Boolean(user);
    if(modeButton)modeButton.hidden=Boolean(user);
    if(learnerApp)learnerApp.hidden=!user;
    if(headerControls)headerControls.hidden=!user;
    if(authGate)authGate.hidden=Boolean(user);
    const syncNote=byId("progressSyncNote");
    if(syncNote)syncNote.textContent=user?"Signed in · checking cloud progress…":"Sign in to access the learner application and sync progress across devices.";
    onUserChange(user);
  };

  openButton?.addEventListener("click",openDialog);
  gateOpen?.addEventListener("click",openDialog);
  closeButton?.addEventListener("click",()=>dialog?.close());
  modeButton?.addEventListener("click",()=>setMode(mode==="signup"?"signin":"signup"));

  if(!config?.url||!config?.publishableKey){
    setMessage("Account sign-in is not configured. Contact the PrepEd administrator.");
    openButton&&(openButton.disabled=true);
    gateOpen&&(gateOpen.disabled=true);
    return {configured:false,getUser:()=>null};
  }

  const {createClient}=createClientRef?{createClient:createClientRef}:await import("https://esm.sh/@supabase/supabase-js@2.89.0");
  client=createClient(config.url,config.publishableKey,{
    auth:{autoRefreshToken:true,persistSession:true,detectSessionInUrl:false,flowType:"pkce"}
  });

  recoveryToggle?.addEventListener("click",()=>{
    const opening=recoveryFields?.hidden??true;
    if(recoveryFields)recoveryFields.hidden=!opening;
    if(byId("authFields"))byId("authFields").hidden=opening;
    if(submitButton)submitButton.hidden=opening;
    if(modeButton)modeButton.hidden=opening;
    setMessage("");
  });
  recoverySubmit?.addEventListener("click",async()=>{
    const username=byId("recoveryUsername")?.value||"";
    const recoveryCode=byId("recoveryCode")?.value||"";
    const newPassword=byId("recoveryNewPassword")?.value||"";
    if(newPassword.length<10||new TextEncoder().encode(newPassword).length>72){
      setMessage("Use at least 10 characters and no more than 72 UTF-8 bytes.","error");return;
    }
    recoverySubmit.disabled=true;
    try{
      const response=await fetchRef(config.url+"/functions/v1/recover-account",{
        method:"POST",headers:{"Content-Type":"application/json","apikey":config.publishableKey},
        body:JSON.stringify({username,recoveryCode,newPassword})
      });
      const payload=await response.json().catch(()=>({}));
      if(!response.ok)throw new Error(payload.error||"Account recovery failed.");
      if(recoveryFields)recoveryFields.hidden=true;
      if(byId("recoveryCode"))byId("recoveryCode").value="";
      if(byId("recoveryNewPassword"))byId("recoveryNewPassword").value="";
      if(byId("authFields"))byId("authFields").hidden=false;
      if(submitButton)submitButton.hidden=false;
      if(modeButton)modeButton.hidden=false;
      if(recoveryToggle)recoveryToggle.hidden=false;
      setMessage("Password reset. Sign in with your new password.","good");
    }catch(error){setMessage(error.message||"Account recovery failed.","error");}
    finally{recoverySubmit.disabled=false;}
  });
  issueRecoveryToggle?.addEventListener("click",()=>{
    if(issueRecoveryFields)issueRecoveryFields.hidden=!(issueRecoveryFields.hidden??true);
  });
  issueRecoverySubmit?.addEventListener("click",async()=>{
    const password=byId("issueRecoveryPassword")?.value||"";
    if(!password){setMessage("Enter your current password to generate a recovery code.","error");return;}
    issueRecoverySubmit.disabled=true;
    try{
      const {data:sessionData,error:sessionError}=await client.auth.getSession();
      if(sessionError||!sessionData.session)throw new Error("Sign in again to generate a recovery code.");
      const response=await fetchRef(config.url+"/functions/v1/issue-recovery-code",{
        method:"POST",
        headers:{"Content-Type":"application/json","apikey":config.publishableKey,"Authorization":"Bearer "+sessionData.session.access_token},
        body:JSON.stringify({password})
      });
      const payload=await response.json().catch(()=>({}));
      if(!response.ok)throw new Error(payload.error||"Could not generate a recovery code.");
      if(issueRecoveryFields)issueRecoveryFields.hidden=true;
      if(byId("issueRecoveryPassword"))byId("issueRecoveryPassword").value="";
      showRecoveryCode(payload.recoveryCode);
      setMessage("Save the one-time recovery code shown above. It will not be shown again.","good");
    }catch(error){setMessage(error.message||"Could not generate a recovery code.","error");}
    finally{issueRecoverySubmit.disabled=false;}
  });
  deleteToggle?.addEventListener("click",()=>{
    if(deleteFields)deleteFields.hidden=!(deleteFields.hidden??true);
  });
  deleteConfirm?.addEventListener("click",async()=>{
    const password=byId("deleteAccountPassword")?.value||"";
    if(!password){setMessage("Enter your current password to confirm account deletion.","error");return;}
    deleteConfirm.disabled=true;
    try{
      const {data:sessionData,error:sessionError}=await client.auth.getSession();
      if(sessionError||!sessionData.session)throw new Error("Sign in again to delete your account.");
      const response=await fetchRef(config.url+"/functions/v1/delete-account",{
        method:"POST",
        headers:{"Content-Type":"application/json","apikey":config.publishableKey,"Authorization":"Bearer "+sessionData.session.access_token},
        body:JSON.stringify({password})
      });
      const payload=await response.json().catch(()=>({}));
      if(!response.ok)throw new Error(payload.error||"Account deletion failed.");
      // The server already revoked every session before deleting the Auth user.
      // Clear the local session without a second network sign-out request.
      const {error:localSignOutError}=await client.auth.signOut({scope:"local"});
      if(localSignOutError)console.warn("Local auth cleanup after account deletion:",localSignOutError.message);
      clearStoredState(windowRef.localStorage);
      windowRef.localStorage.removeItem(CLOUD_USER_MARKER);
      if(byId("deleteAccountPassword"))byId("deleteAccountPassword").value="";
      showUser(null);
      if(deleteFields)deleteFields.hidden=true;
      setMessage("Your account and cloud progress have been deleted.","good");
    }catch(error){setMessage(error.message||"Account deletion failed.","error");}
    finally{deleteConfirm.disabled=false;}
  });

  async function syncProgress(){
    const syncUser=user;
    if(!syncUser)return;
    if(syncInFlight){syncPending=true;return;}
    syncInFlight=true;
    try{
      const storageRef=windowRef.localStorage;
      if(!storageRef)throw new Error("Browser storage is unavailable for account-specific progress.");
      const previousUserId=storageRef.getItem(CLOUD_USER_MARKER);
      const accountChanged=claimProgressSyncOwner(storageRef,previousUserId,syncUser.id);
      const local=exportStoredState(storageRef);
      const {data,error}=await client.from("user_progress").select("payload").eq("user_id",syncUser.id).maybeSingle();
      if(error)throw error;
      if(user?.id!==syncUser.id)return;
      const merged=mergeProgressForUser(local,data?.payload||{},{previousUserId,userId:syncUser.id});
      if(accountChanged&&!clearStoredState(storageRef))throw new Error("Could not clear the previous account's local progress.");
      if(!importStoredState(merged,storageRef))throw new Error("Could not restore saved progress on this device.");
      if(accountChanged)storageRef.setItem(CLOUD_USER_MARKER,syncUser.id);
      if(user?.id!==syncUser.id)return;
      const {data:savedRows,error:saveError}=await client.rpc("merge_user_progress",{p_incoming:merged});
      if(saveError)throw saveError;
      if(user?.id!==syncUser.id)return;
      const savedPayload=Array.isArray(savedRows)?savedRows[0]?.payload:savedRows?.payload;
      if(savedPayload&&!importStoredState(savedPayload,storageRef))throw new Error("Could not apply the latest merged cloud progress.");
      if(accountChanged){windowRef.location.reload();return;}
      const syncNote=byId("progressSyncNote");
      if(syncNote)syncNote.textContent="Signed in · progress is syncing across devices.";
      setMessage("Your progress is synced to your PrepEd account.","good");
    }catch(error){
      if(user?.id===syncUser.id){
        const syncNote=byId("progressSyncNote");
        if(syncNote)syncNote.textContent="Signed in, but progress sync needs attention.";
        setMessage("Progress sync error: "+error.message,"error");
      }
    }finally{
      syncInFlight=false;
      if(syncPending){syncPending=false;if(user)scheduleSync();}
    }
  }
  function scheduleSync(){
    if(!user)return;
    syncPending=true;
    clearTimeout(syncTimer);
    syncTimer=windowRef.setTimeout(()=>{
      if(!user)return;
      if(syncInFlight)return;
      syncPending=false;
      void syncProgress();
    },700);
  }
  windowRef.addEventListener("preped:storage-change",scheduleSync);
  windowRef.addEventListener("storage",event=>{
    if(event.key?.startsWith("preped:fnp:v1:"))scheduleSync();
  });

  form?.addEventListener("submit",async event=>{
    event.preventDefault();
    if(user)return;
    let username;
    try{username=normalizeUsername(usernameInput?.value);}
    catch(error){setMessage(error.message,"error");return;}
    const password=String(passwordInput?.value||"");
    if(password.length<10||new TextEncoder().encode(password).length>72){
      setMessage("Use at least 10 characters and no more than 72 UTF-8 bytes.","error");return;
    }
    submitButton.disabled=true;
    setMessage(mode==="signup"?"Creating your account…":"Signing in…");
    try{
      const email=usernameToAuthEmail(username);
      let recoveryCode=null;
      if(mode==="signup"){
        const response=await fetchRef(config.url+"/functions/v1/username-register",{
          method:"POST",
          headers:{"Content-Type":"application/json","apikey":config.publishableKey},
          body:JSON.stringify({username,password})
        });
        const payload=await response.json().catch(()=>({}));
        if(!response.ok)throw new Error(payload.error||"Unable to create this account.");
        recoveryCode=payload.recoveryCode||null;
        if(!recoveryCode)throw new Error("Account created, but a recovery code was not returned. Contact PrepEd support before signing out.");
      showRecoveryCode(recoveryCode);
      }
      const {data,error}=await client.auth.signInWithPassword({email,password});
      if(error)throw error;
      if(!data?.session||!data?.user)throw new Error("Sign-in completed without an authenticated session. Please try again.");
      showUser(data.user);
      dialog?.close();
      if(passwordInput)passwordInput.value="";
      setMessage(recoveryCode
        ? "Save the one-time recovery code shown above. It will not be shown again."
        : "Welcome to PrepEd.","good");
      scheduleSync();
    }catch(error){
      setMessage(error.message||"Unable to authenticate. Check your username and password.","error");
    }finally{submitButton.disabled=false;}
  });

  signOutButton?.addEventListener("click",async()=>{
    clearTimeout(syncTimer);syncPending=false;
    signOutButton.disabled=true;
    try{
      const {error}=await client.auth.signOut({scope:"local"});
      if(error)throw error;
      showUser(null);setMode("signin");setMessage("You have been signed out.");
      if(typeof dialog?.showModal==="function"&&!dialog.open)dialog.showModal();
    }catch(error){setMessage("Unable to sign out: "+error.message,"error");}
    finally{signOutButton.disabled=false;}
  });

  client.auth.onAuthStateChange((_event,session)=>{
    const nextUser=session?.user||null;
    const previousId=user?.id||null;
    showUser(nextUser);
    if(nextUser&&previousId!==nextUser.id)scheduleSync();
    else if(!nextUser){clearTimeout(syncTimer);syncPending=false;}
  });
  const {data,error}=await client.auth.getSession();
  if(error)setMessage("Unable to restore sign-in session: "+error.message,"error");
  showUser(data?.session?.user||null);
  if(data?.session?.user)await syncProgress();
  else openDialog();
  return {configured:true,client,getUser:()=>user,syncProgress};
}
