// Local vault store backed by IndexedDB.
// Used when no Convex deployment is configured, so the vault still works on-device.

const DB_NAME = "vidatech_vault";
const DB_VERSION = 1;
const FILE_STORE = "files";
const FOLDER_STORE = "folders";

export interface VaultFile {
  _id: string;
  name: string;
  size: number;
  type: string;
  folderId: string | null;
  uploadedAt: number;
  url: string;
}

export interface VaultFolder {
  _id: string;
  name: string;
  parentId: string | null;
  createdAt: number;
}

function openDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(FILE_STORE)) {
        db.createObjectStore(FILE_STORE, { keyPath: "_id" });
      }
      if (!db.objectStoreNames.contains(FOLDER_STORE)) {
        db.createObjectStore(FOLDER_STORE, { keyPath: "_id" });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

function tx<T>(storeName: string, mode: IDBTransactionMode, fn: (s: IDBObjectStore) => IDBRequest<T>): Promise<T> {
  return openDB().then(
    (db) =>
      new Promise<T>((resolve, reject) => {
        const t = db.transaction(storeName, mode);
        const req = fn(t.objectStore(storeName));
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
      })
  );
}

export async function listFiles(folderId: string | null): Promise<VaultFile[]> {
  const all = await tx<VaultFile[]>(FILE_STORE, "readonly", (s) => s.getAll() as IDBRequest<VaultFile[]>);
  return all
    .filter((f) => (f.folderId ?? null) === (folderId ?? null))
    .sort((a, b) => b.uploadedAt - a.uploadedAt);
}

export async function saveFile(file: File, folderId: string | null): Promise<VaultFile> {
  const url = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });

  const record: VaultFile = {
    _id: `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`,
    name: file.name,
    size: Math.round(file.size / 1024),
    type: file.type || "application/octet-stream",
    folderId: folderId ?? null,
    uploadedAt: Date.now(),
    url,
  };

  await tx(FILE_STORE, "readwrite", (s) => s.put(record) as IDBRequest<IDBValidKey>);
  return record;
}

export async function removeFile(id: string): Promise<void> {
  await tx(FILE_STORE, "readwrite", (s) => s.delete(id) as IDBRequest<undefined>);
}

export async function listFolders(parentId: string | null): Promise<VaultFolder[]> {
  const all = await tx<VaultFolder[]>(FOLDER_STORE, "readonly", (s) => s.getAll() as IDBRequest<VaultFolder[]>);
  return all
    .filter((f) => (f.parentId ?? null) === (parentId ?? null))
    .sort((a, b) => a.name.localeCompare(b.name));
}

export async function createFolder(name: string, parentId: string | null): Promise<VaultFolder> {
  const record: VaultFolder = {
    _id: `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`,
    name,
    parentId: parentId ?? null,
    createdAt: Date.now(),
  };
  await tx(FOLDER_STORE, "readwrite", (s) => s.put(record) as IDBRequest<IDBValidKey>);
  return record;
}

export async function removeFolder(id: string): Promise<void> {
  await tx(FOLDER_STORE, "readwrite", (s) => s.delete(id) as IDBRequest<undefined>);
}

// Verifies a PIN against the SHA-256 hash of the configured vault PIN.
export async function verifyPinHash(pin: string, expectedHash: string): Promise<boolean> {
  const data = new TextEncoder().encode(pin);
  const digest = await crypto.subtle.digest("SHA-256", data);
  const hex = Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
  return hex === expectedHash;
}
