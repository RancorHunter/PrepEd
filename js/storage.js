const PREFIX = "preped:fnp:v1:";

function resolveStorage(storage) {
  return storage === undefined ? globalThis.localStorage : storage;
}

export function readStored(key, fallback = null, storage) {
  try {
    const target = resolveStorage(storage);
    if (!target) return fallback;

    const value = target.getItem(PREFIX + key);
    return value == null ? fallback : JSON.parse(value);
  } catch {
    return fallback;
  }
}

export function writeStored(key, value, storage) {
  try {
    const target = resolveStorage(storage);
    if (!target) return false;

    target.setItem(PREFIX + key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export function removeStored(key, storage) {
  try {
    const target = resolveStorage(storage);
    if (!target) return false;

    target.removeItem(PREFIX + key);
    return true;
  } catch {
    return false;
  }
}

export { PREFIX as STORAGE_NAMESPACE };
