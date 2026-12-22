const PREFIX="preped:fnp:v1:";
function resolveStorage(storage){return storage===undefined?globalThis.localStorage:storage;}
function notifyStorageChange(key,value){
  try{globalThis.window?.dispatchEvent(new CustomEvent("preped:storage-change",{detail:{key,value}}));}catch{}
}
export function readStored(key,fallback=null,storage){
  try{const target=resolveStorage(storage);if(!target)return fallback;const value=target.getItem(PREFIX+key);return value==null?fallback:JSON.parse(value);}catch{return fallback;}
}
export function writeStored(key,value,storage){
  try{const target=resolveStorage(storage);if(!target)return false;target.setItem(PREFIX+key,JSON.stringify(value));if(storage===undefined)notifyStorageChange(PREFIX+key,value);return true;}catch{return false;}
}
export function removeStored(key,storage){
  try{const target=resolveStorage(storage);if(!target)return false;target.removeItem(PREFIX+key);if(storage===undefined)notifyStorageChange(PREFIX+key,null);return true;}catch{return false;}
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
