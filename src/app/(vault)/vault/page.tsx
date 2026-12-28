"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useQuery, useMutation } from "convex/react";
import { api } from "../../../../convex/_generated/api";
import { VaultLogin } from "@/components/vault/VaultLogin";
import { FolderNav } from "@/components/vault/FolderNav";
import { SearchBar } from "@/components/vault/SearchBar";
import { FileCard } from "@/components/vault/FileCard";

export default function VaultPage() {
  const [sessionValid, setSessionValid] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFolder, setSelectedFolder] = useState<string | null>(null);
  const [currentFolder, setCurrentFolder] = useState<{ name: string; id: string | null } | null>(null);

  const files = useQuery(api.files.list, { folderId: selectedFolder as any });
  const folders = useQuery(api.folders.list, { parentId: selectedFolder as any });

  const saveFile = useMutation(api.files.save);
  const removeFile = useMutation(api.files.remove);
  const generateUploadUrl = useMutation(api.files.generateUploadUrl);
  const createFolder = useMutation(api.folders.create);
  const removeFolder = useMutation(api.folders.remove);

  useEffect(() => {
    const saved = localStorage.getItem("vidatech_vault_session");
    setSessionValid(saved === "valid");
  }, []);

  const login = () => {
    localStorage.setItem("vidatech_vault_session", "valid");
    setSessionValid(true);
  };

  const logout = () => {
    localStorage.removeItem("vidatech_vault_session");
    setSessionValid(false);
    setSelectedFolder(null);
    setCurrentFolder(null);
  };

  if (!sessionValid) {
    return <VaultLogin onLogin={login} />;
  }

  const filteredFiles = (files || []).filter((f) =>
    f.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#05070A] text-white">
      {/* Header */}
      <nav className="sticky top-0 z-50 w-full bg-[#020b1d]/95 backdrop-blur-md border-b border-cyan-500/20">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#00BFFF] animate-pulse" />
            <span className="text-[#00BFFF] font-bold tracking-wider uppercase text-sm">vidatech vault</span>
          </Link>

          <div className="flex items-center gap-3">
            <SearchBar value={searchQuery} onChange={setSearchQuery} />
            <button
              onClick={logout}
              className="px-4 py-2 rounded-lg border border-[#0B1017] text-sm hover:bg-white/5 transition-colors"
            >
              Sign Out
            </button>
          </div>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 mb-6 text-sm text-[#8B96A5]">
          <Link href="/vault" className="hover:text-[#00BFFF] transition-colors">Vault</Link>
          {currentFolder && (
            <>
              <span className="text-[#00BFFF]">&gt;</span>
              <span className="text-white">{currentFolder.name}</span>
            </>
          )}
        </div>

        {/* Folder navigation */}
        <div className="mb-8">
          <FolderNav
            folders={folders || []}
            onCreate={(args) => createFolder(args as any)}
            onRemove={(args) => removeFolder(args as any)}
            onSelect={(id) => {
              setSelectedFolder(id);
              setCurrentFolder({ name: "", id });
            }}
          />
        </div>

        <div className="grid md:grid-cols-4 lg:grid-cols-6 gap-4 mb-8">
          <div className="bg-[#0B1017] border border-[#00BFFF]/30 rounded-xl p-5 flex flex-col items-center justify-center gap-2 cursor-pointer hover:bg-[#00BFFF]/10 transition-colors group">
            <div className="text-2xl text-[#00BFFF] group-hover:scale-110 transition-transform">📁</div>
            <p className="text-sm font-semibold text-white">New Folder</p>
          </div>
          <div className="bg-[#0B1017] border border-[#00BFFF]/30 rounded-xl p-5 flex flex-col items-center justify-center gap-2 cursor-pointer hover:bg-[#00BFFF]/10 transition-colors group">
            <div className="text-2xl text-[#00BFFF] group-hover:scale-110 transition-transform">📤</div>
            <p className="text-sm font-semibold text-white">Upload File</p>
          </div>
        </div>

        {/* Empty state */}
        {filteredFiles.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="text-6xl mb-4 opacity-20">📂</div>
            <h3 className="text-xl font-bold text-white mb-2">No files here yet</h3>
            <p className="text-[#8B96A5] text-sm max-w-xs">
              Upload your first file to save it securely in your Vidatech Vault and access it from any device.
            </p>
          </div>
        )}

        {/* File grid */}
        {filteredFiles.length > 0 && (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {filteredFiles.map((file) => (
              <FileCard
                key={file._id}
                file={file}
                onOpen={(url) => window.open(url, "_blank")}
                onRemove={(id, storageId) => removeFile({ fileId: id as any, storageId })}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
