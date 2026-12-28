"use client";

import { useState } from "react";
import type { VaultFolder } from "@/lib/vaultStore";

interface FolderNavProps {
  folders: VaultFolder[];
  onCreate: (args: { name: string }) => Promise<void>;
  onRemove: (args: { folderId: string }) => Promise<void>;
  onSelect: (id: string | null) => void;
}

export function FolderNav({ folders, onCreate, onRemove, onSelect }: FolderNavProps) {
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);

  const handleCreate = async () => {
    if (!name.trim()) return;
    setLoading(true);
    try {
      await onCreate({ name: name.trim() });
      setName("");
    } catch {
      alert("Could not create folder");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      <button
        onClick={() => onSelect(null)}
        className="px-3 py-1.5 rounded-lg bg-[#0B1017] border border-[#0B1017]/60 text-sm text-[#8B96A5] hover:text-white transition-colors"
      >
        🏠 All Files
      </button>

      {folders.map((folder) => (
        <div key={folder._id} className="flex items-center gap-1">
          <button
            onClick={() => onSelect(folder._id)}
            className="px-3 py-1.5 rounded-lg bg-[#0B1017] border border-[#00BFFF]/40 text-sm text-[#00BFFF] hover:bg-[#00BFFF]/10 transition-colors"
          >
            📁 {folder.name}
          </button>
          <button
            onClick={() => onRemove({ folderId: folder._id })}
            className="text-xs text-red-400 hover:text-red-300 px-1"
            title={`Delete ${folder.name}`}
          >
            ✕
          </button>
        </div>
      ))}

      <div className="flex items-center gap-2">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleCreate()}
          placeholder="New folder name"
          className="bg-[#020B1D] border border-[#0B1017] rounded-lg px-3 py-1.5 text-sm text-white placeholder-[#4B5563] focus:outline-none focus:border-[#00BFFF]/60"
        />
        <button
          onClick={handleCreate}
          disabled={loading || !name.trim()}
          className="px-3 py-1.5 rounded-lg bg-[#00BFFF] text-[#05070A] text-sm font-semibold hover:bg-[#33ccff] disabled:opacity-40 transition-colors"
        >
          {loading ? "…" : "+ Folder"}
        </button>
      </div>
    </div>
  );
}
