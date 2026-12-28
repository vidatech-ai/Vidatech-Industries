"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { PageWrapper, SectionTitle } from "@/components/layout/PageWrapper";
import { VaultLogin } from "@/components/vault/VaultLogin";
import { FolderNav } from "@/components/vault/FolderNav";
import { SearchBar } from "@/components/vault/SearchBar";
import { FileCard } from "@/components/vault/FileCard";
import {
  listFiles,
  saveFile,
  removeFile,
  listFolders,
  createFolder,
  removeFolder,
  type VaultFile,
  type VaultFolder,
} from "@/lib/vaultStore";

const SESSION_KEY = "vidatech_vault_session";

export default function VaultPage() {
  const [sessionValid, setSessionValid] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFolder, setSelectedFolder] = useState<string | null>(null);
  const [files, setFiles] = useState<VaultFile[]>([]);
  const [folders, setFolders] = useState<VaultFolder[]>([]);
  const [uploading, setUploading] = useState(false);
  const [ready, setReady] = useState(false);

  const refresh = useCallback(async (folderId: string | null) => {
    const [f, d] = await Promise.all([listFiles(folderId), listFolders(folderId)]);
    setFiles(f);
    setFolders(d);
  }, []);

  useEffect(() => {
    setSessionValid(localStorage.getItem(SESSION_KEY) === "valid");
    setReady(true);
  }, []);

  useEffect(() => {
    if (sessionValid) void refresh(selectedFolder);
  }, [sessionValid, selectedFolder, refresh]);

  const login = () => {
    localStorage.setItem(SESSION_KEY, "valid");
    setSessionValid(true);
  };

  const logout = () => {
    localStorage.removeItem(SESSION_KEY);
    setSessionValid(false);
    setSelectedFolder(null);
  };

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      await saveFile(file, selectedFolder);
      await refresh(selectedFolder);
      e.target.value = "";
    } catch {
      alert("Upload failed. Your browser storage may be full.");
    } finally {
      setUploading(false);
    }
  };

  const handleCreateFolder = async (args: { name: string }) => {
    await createFolder(args.name, selectedFolder);
    await refresh(selectedFolder);
  };

  const handleRemoveFolder = async (args: { folderId: string }) => {
    await removeFolder(args.folderId);
    await refresh(selectedFolder);
  };

  if (!ready) return null;

  if (!sessionValid) {
    return <VaultLogin onLogin={login} />;
  }

  const filteredFiles = files.filter((f) => f.name.toLowerCase().includes(searchQuery.toLowerCase()));

  return (
    <div className="min-h-screen bg-[#030712] text-white">
      <nav className="sticky top-0 z-50 w-full bg-[#020b1d]/95 backdrop-blur-md border-b border-cyan-500/20">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <span className="w-3 h-3 rounded-full bg-[#00BFFF] animate-pulse" />
            <span className="text-[#00BFFF] font-bold tracking-wider uppercase text-sm">vidatech vault</span>
          </Link>

          <div className="flex items-center gap-3">
            <SearchBar value={searchQuery} onChange={setSearchQuery} />
            <button
              onClick={logout}
              className="px-4 py-2 rounded-xl bg-[#0b132b] border border-cyan-500/30 text-sm text-white hover:border-[#00BFFF] hover:bg-[#00BFFF]/10 transition-colors"
            >
              Sign Out
            </button>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 sm:px-8 py-10">
        <div className="flex items-center gap-3 mb-8 text-sm text-slate-400">
          <Link href="/vault" className="hover:text-[#00BFFF] transition-colors">Vault</Link>
          {selectedFolder && (
            <>
              <span className="text-[#00BFFF]">&gt;</span>
              <span className="text-white">Folder</span>
            </>
          )}
        </div>

        <div className="mb-10">
          <FolderNav
            folders={folders}
            onCreate={handleCreateFolder}
            onRemove={handleRemoveFolder}
            onSelect={(id) => setSelectedFolder(id)}
          />
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-10">
          <label className="bg-[#0b132b] border border-cyan-500/30 rounded-2xl p-8 sm:p-10 flex flex-col items-center justify-center gap-4 cursor-pointer hover:bg-[#00BFFF]/05 hover:border-[#00BFFF] group transition-all duration-300">
            <div className="text-4xl text-[#00BFFF] group-hover:scale-110 transition-transform duration-300">📤</div>
            <p className="text-sm font-semibold text-white">
              {uploading ? "Uploading…" : "Upload File"}
            </p>
            <input type="file" className="hidden" onChange={handleUpload} disabled={uploading} />
          </label>
          <div className="bg-[#0b132b] border border-cyan-500/30 rounded-2xl p-8 sm:p-10 flex flex-col items-center justify-center gap-4">
            <div className="text-4xl text-[#A855F7]">📁</div>
            <p className="text-sm text-slate-300">
              {files.length} file{files.length === 1 ? "" : "s"} in this folder
            </p>
          </div>
        </div>

        {filteredFiles.length === 0 && (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div className="text-6xl mb-6 opacity-20">📂</div>
            <h3 className="text-2xl font-bold text-white mb-3">No files here yet</h3>
            <p className="text-slate-300 text-sm max-w-xs">
              Upload your first file to save it securely in your Vidatech Vault and access it from any device.
            </p>
          </div>
        )}

        {filteredFiles.length > 0 && (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredFiles.map((file) => (
              <FileCard
                key={file._id}
                file={file}
                onOpen={(url) => window.open(url, "_blank")}
                onRemove={async (id) => {
                  await removeFile(id);
                  await refresh(selectedFolder);
                }}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
