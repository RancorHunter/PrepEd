import { SUPABASE_CONFIG } from "./supabase-config.js";
import { exportStoredState, importStoredState } from "./storage.js";

export function mergeProgress(localState, cloudState) {
  const merged={...(cloudState||{}),...(localState||{})};
  const keys=new Set([...Object.keys(localState||{}),...Object.keys(cloudState||{})]);
  for(const key of keys){
    const local=localState?.[key],cloud=cloudState?.[key];
    if(key.includes(":progress:")&&local&&cloud){
      const attempts=new Map();
      for(const item of [...(cloud.attempts||[]),...(local.attempts||[])])attempts.set([item.questionId,item.attemptedAt,item.selectedOptionId].join("|"),item);
      merged[key]={attempts:[...attempts.values()].sort((a,b)=>String(a.attemptedAt).localeCompare(String(b.attemptedAt)))};
    }else if(key.includes(":bookmarks:")&&local&&cloud){
      merged[key]=[...new Set([...(cloud||[]),...(local||[])])];
    }else if(key.includes(":examHistory:")&&local&&cloud){
      const items=new Map();
      for(const item of [...(cloud||[]),...(local||[])])items.set([item.completedAt,item.mode,item.total].join("|"),item);
      merged[key]=[...items.values()].sort((a,b)=>String(a.completedAt).localeCompare(String(b.completedAt)));
    }else if(key.includes(":activeSession:")&&local&&cloud){
      merged[key]=(Number(local.savedAt)||0)>=(Number(cloud.savedAt)||0)?local:cloud;
    }else if(local===undefined)merged[key]=cloud;
  }
  return merged;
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
    onUserChange(user);
  };
  openButton.addEventListener("click",()=>{
    if(typeof dialog.showModal==="function")dialog.showModal();
    if(!client)setMessage("Email sign-in is not connected yet. The secure backend must be configured before accounts can be created.");
  });
  closeButton.addEventListener("click",()=>dialog.close());
  if(!config?.url||!config?.publishableKey){
    sendButton.disabled=true;
    form.addEventListener("submit",event=>{event.preventDefault();setMessage("Email sign-in is not configured yet.");});
    return {configured:false,getUser:()=>null};
  }

  const {createClient}=await import("https://esm.sh/@supabase/supabase-js@2.89.0");
  client=createClient(config.url,config.publishableKey,{
    auth:{autoRefreshToken:true,persistSession:true,detectSessionInUrl:true,flowType:"pkce"}
  });

  async function syncProgress(){
    if(!user||syncInFlight)return;
    syncInFlight=true;
    try{
      const local=exportStoredState();
      const {data,error}=await client.from("user_progress").select("payload").eq("user_id",user.id).maybeSingle();
      if(error)throw error;
      const merged=mergeProgress(local,data?.payload||{});
      if(!importStoredState(merged))throw new Error("Could not restore saved progress on this device.");
      const {error:saveError}=await client.from("user_progress").upsert({user_id:user.id,payload:merged},{onConflict:"user_id"});
      if(saveError)throw saveError;
      documentRef.getElementById("progressSyncNote").textContent="Signed in · progress is syncing across devices.";
      setMessage("Your progress is synced to your email account.","good");
    }catch(error){
      documentRef.getElementById("progressSyncNote").textContent="Signed in, but progress sync needs attention.";
      setMessage("Progress sync error: "+error.message,"error");
    }finally{syncInFlight=false;if(syncPending){syncPending=false;scheduleSync();}}
  }
  function scheduleSync(){
    if(!user)return;
    syncPending=true;
    clearTimeout(syncTimer);
    syncTimer=setTimeout(async()=>{
      if(!user)return;
      if(syncInFlight)return;
      syncPending=false;
      syncInFlight=true;
      try{
        const payload=exportStoredState();
        const {error}=await client.from("user_progress").upsert({user_id:user.id,payload},{onConflict:"user_id"});
        if(error)throw error;
        documentRef.getElementById("progressSyncNote").textContent="Signed in · progress is syncing across devices.";
      }catch(error){documentRef.getElementById("progressSyncNote").textContent="Progress sync error: "+error.message;}
      finally{syncInFlight=false;if(syncPending){syncPending=false;scheduleSync();}}
    },700);
  }
  windowRef.addEventListener("preped:storage-change",scheduleSync);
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
    const {error}=await client.auth.signOut();
    if(error)setMessage("Unable to sign out: "+error.message,"error");
    else{showUser(null);setMessage("You have been signed out.");}
  });
  client.auth.onAuthStateChange((_event,session)=>{
    showUser(session?.user||null);
    if(session?.user)windowRef.setTimeout(()=>syncProgress(),0);
  });
  const {data,error}=await client.auth.getSession();
  if(error)setMessage("Unable to restore sign-in session: "+error.message,"error");
  showUser(data?.session?.user||null);
  if(data?.session?.user)await syncProgress();
  return {configured:true,client,getUser:()=>user,syncProgress};
}
