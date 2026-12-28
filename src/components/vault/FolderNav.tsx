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
    <div className="flex flex-wrap items-center gap-2 sm:gap-3">
      <button
        onClick={() => onSelect(null)}
        className="px-4 py-2 rounded-xl bg-[#0b132b] border border-cyan-500/30 text-sm text-slate-300 hover:text-white hover:border-cyan-400 transition-colors"
      >
        🏠 All Files
      </button>

      {folders.map((folder) => (
        <div key={folder._id} className="flex items-center gap-1 sm:gap-2">
          <button
            onClick={() => onSelect(folder._id)}
            className="px-4 py-2 rounded-xl bg-[#0b132b] border border-cyan-400/50 text-sm text-[#00BFFF] font-medium hover:bg-[#00BFFF]/10 hover:text-[#38BDF8] transition-colors"
          >
            📁 {folder.name}
          </button>
          <button
            onClick={() => onRemove({ folderId: folder._id })}
            className="text-xs text-red-400 hover:text-red-300 px-2 py-1"
            title={`Delete ${folder.name}`}
          >
            ✕
          </button>
        </div>
      ))}

      <div className="flex items-center gap-2 sm:gap-3">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleCreate()}
          placeholder="New folder name"
          className="bg-[#020B1D] border border-slate-700 rounded-xl px-4 py-3 sm:px-5 sm:py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#00BFFF]/60 focus:ring-1 focus:ring-[#00BFFF]"
        />
        <button
          onClick={handleCreate}
          disabled={loading || !name.trim()}
          className="px-5 py-3 rounded-xl bg-[#00BFFF] text-[#030712] text-sm sm:text-base font-bold hover:bg-[#38BDF8] disabled:opacity-40 transition-colors shadow-[0_0_20px_rgba(0,191,255,0.3)]"
        >
          {loading ? "…" : "+ Folder"}
        </button>
      </div>
    </div>
  );
}
