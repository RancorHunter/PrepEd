import { SUPABASE_CONFIG } from "./supabase-config.js";
import { clearStoredState, exportStoredState, importStoredState, SYNC_META_KEY } from "./storage.js";

const CLOUD_USER_MARKER="preped:cloud-user-id";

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

export async function initializeEmailAuth({
  documentRef=globalThis.document,
  windowRef=globalThis.window,
  config=SUPABASE_CONFIG,
  onUserChange=()=>{}
}={}){
  const openButton=documentRef.getElementById("accountOpen");
  const dialog=documentRef.getElementById("authDialog");
  const form=documentRef.getElementById("authForm");
  const emailInput=documentRef.getElementById("authEmail");
  const message=documentRef.getElementById("authMessage");
  const sendButton=documentRef.getElementById("sendMagicLink");
  const signedControls=documentRef.getElementById("signedInControls");
  const signedEmail=documentRef.getElementById("signedInEmail");
  const closeButton=documentRef.getElementById("authClose");
  const signOutButton=documentRef.getElementById("signOut");
  let client=null,user=null,syncTimer=null,syncInFlight=false,syncPending=false;

  const setMessage=(value,kind="")=>{message.textContent=value;message.className=kind;};
  const showUser=nextUser=>{
    user=nextUser||null;
    openButton.textContent=user?user.email:"Sign in with email";
    signedControls.hidden=!user;
    sendButton.hidden=Boolean(user);
    emailInput.closest("label").hidden=Boolean(user);
    signedEmail.textContent=user?"Signed in as "+user.email:"";
    const syncNote=documentRef.getElementById("progressSyncNote");
    if(syncNote)syncNote.textContent=user?"Signed in · checking cloud progress…":"Progress is saved on this device. Sign in with email to sync it across devices.";
    onUserChange(user);
  };
  openButton.addEventListener("click",()=>{
    if(typeof dialog.showModal==="function")dialog.showModal();
    if(!config?.url||!config?.publishableKey)setMessage("Email sign-in is not connected yet. The secure backend must be configured before accounts can be created.");
  });
  closeButton.addEventListener("click",()=>dialog.close());
  if(!config?.url||!config?.publishableKey){
    sendButton.disabled=true;
    form.addEventListener("submit",event=>{event.preventDefault();setMessage("Email sign-in is not configured yet.");});
    return {configured:false,getUser:()=>null};
  }

  const {createClient}=await import("https://esm.sh/@supabase/supabase-js@2.89.0");
  client=createClient(config.url,config.publishableKey,{
    auth:{autoRefreshToken:true,persistSession:true,detectSessionInUrl:true,flowType:"implicit"}
  });

  async function syncProgress(){
    const syncUser=user;
    if(!syncUser)return;
    if(syncInFlight){syncPending=true;return;}
    syncInFlight=true;
    try{
      const storageRef=windowRef.localStorage;
      if(!storageRef)throw new Error("Browser storage is unavailable for account-specific progress.");
      const local=exportStoredState(storageRef);
      const previousUserId=storageRef.getItem(CLOUD_USER_MARKER);
      const {data,error}=await client.from("user_progress").select("payload").eq("user_id",syncUser.id).maybeSingle();
      if(error)throw error;
      if(user?.id!==syncUser.id)return;
      const accountChanged=Boolean(previousUserId&&previousUserId!==syncUser.id);
      const merged=mergeProgressForUser(local,data?.payload||{},{previousUserId,userId:syncUser.id});
      if(accountChanged&&!clearStoredState(storageRef))throw new Error("Could not clear the previous account's local progress.");
      if(!importStoredState(merged,storageRef))throw new Error("Could not restore saved progress on this device.");
      if(user?.id!==syncUser.id)return;
      const {error:saveError}=await client.from("user_progress").upsert({user_id:syncUser.id,payload:merged},{onConflict:"user_id"});
      if(saveError)throw saveError;
      if(user?.id!==syncUser.id)return;
      storageRef.setItem(CLOUD_USER_MARKER,syncUser.id);
      if(accountChanged){windowRef.location.reload();return;}
      const syncNote=documentRef.getElementById("progressSyncNote");
      if(syncNote)syncNote.textContent="Signed in · progress is syncing across devices.";
      setMessage("Your progress is synced to your email account.","good");
    }catch(error){
      if(user?.id===syncUser.id){
        const syncNote=documentRef.getElementById("progressSyncNote");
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
  form.addEventListener("submit",async event=>{
    event.preventDefault();
    const email=emailInput.value.trim();
    if(!email)return;
    sendButton.disabled=true;setMessage("Sending your secure sign-in link…");
    try{
      const {error}=await client.auth.signInWithOtp({
        email,
        options:{emailRedirectTo:windowRef.location.origin+windowRef.location.pathname,shouldCreateUser:true}
      });
      if(error)throw error;
      setMessage("Check your email. Open the one-time sign-in link to return to PrepEd.");
    }catch(error){setMessage("Unable to send sign-in email: "+error.message,"error");}
    finally{sendButton.disabled=false;}
  });
  signOutButton.addEventListener("click",async()=>{
    clearTimeout(syncTimer);syncPending=false;
    const {error}=await client.auth.signOut();
    if(error)setMessage("Unable to sign out: "+error.message,"error");
    else{showUser(null);setMessage("You have been signed out.");}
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
  return {configured:true,client,getUser:()=>user,syncProgress};
}
