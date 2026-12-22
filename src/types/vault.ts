export interface VaultFile {
  _id: string;
  name: string;
  size: number;
  type: string;
  storageId: string;
  folderId?: string;
  uploadedAt: number;
  url?: string;
}

export interface VaultFolder {
  _id: string;
  name: string;
  parentId?: string;
  createdAt: number;
}

export interface VaultSession {
  valid: boolean;
  expiresAt: number;
}
