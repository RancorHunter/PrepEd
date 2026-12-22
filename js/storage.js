const PREFIX="preped:fnp:v1:";
export const SYNC_META_KEY=PREFIX+"syncMeta";
function updateSyncMetadata(target,key,deleted){
  if(key===SYNC_META_KEY)return;
  let metadata={};
  try{metadata=JSON.parse(target.getItem(SYNC_META_KEY)||"{}");}catch{}
  metadata[key]={deleted,updatedAt:Date.now()};
  target.setItem(SYNC_META_KEY,JSON.stringify(metadata));
}
function resolveStorage(storage){return storage===undefined?globalThis.localStorage:storage;}
function notifyStorageChange(key,value){
  try{globalThis.window?.dispatchEvent(new CustomEvent("preped:storage-change",{detail:{key,value}}));}catch{}
}
export function readStored(key,fallback=null,storage){
  try{const target=resolveStorage(storage);if(!target)return fallback;const value=target.getItem(PREFIX+key);return value==null?fallback:JSON.parse(value);}catch{return fallback;}
}
export function writeStored(key,value,storage){
  try{const target=resolveStorage(storage);if(!target)return false;const fullKey=PREFIX+key;updateSyncMetadata(target,fullKey,false);target.setItem(fullKey,JSON.stringify(value));if(storage===undefined)notifyStorageChange(fullKey,value);return true;}catch{return false;}
}
export function removeStored(key,storage){
  try{const target=resolveStorage(storage);if(!target)return false;const fullKey=PREFIX+key;updateSyncMetadata(target,fullKey,true);target.removeItem(fullKey);if(storage===undefined)notifyStorageChange(fullKey,null);return true;}catch{return false;}
}
export function exportStoredState(storage){
  const target=resolveStorage(storage),result={};
  if(!target)return result;
  for(let index=0;index<target.length;index++){
    const key=target.key(index);
    if(key?.startsWith(PREFIX)){
      try{result[key]=JSON.parse(target.getItem(key));}catch{}
    }
  }
  return result;
}
export function importStoredState(state,storage){
  const target=resolveStorage(storage);
  if(!target||!state||typeof state!=="object")return false;
  for(const [key,value] of Object.entries(state)){
    if(!key.startsWith(PREFIX))continue;
    try{target.setItem(key,JSON.stringify(value));}catch{return false;}
  }
  return true;
}
export{PREFIX as STORAGE_NAMESPACE};

export function clearStoredState(storage){
  const target=resolveStorage(storage);
  if(!target)return false;
  const keys=[];
  for(let index=0;index<target.length;index++){
    const key=target.key(index);
    if(key?.startsWith(PREFIX))keys.push(key);
  }
  try{for(const key of keys)target.removeItem(key);return true;}catch{return false;}
}
