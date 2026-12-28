"use client";

import { useState } from "react";

interface FolderNavProps {
  folders: any[];
  onCreate: (args: { name: string; parentId?: string }) => Promise<any>;
  onRemove: (args: { folderId: string }) => Promise<any>;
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
    } catch (err) {
      alert("Could not create folder");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      {folders.map((folder) => (
        <button
          key={folder._id}
          onClick={() => onSelect(folder._id)}
          className="px-3 py-1.5 rounded-lg bg-[#0B1017] border border-[#00BFFF]/40 text-sm text-[#00BFFF] hover:bg-[#00BFFF]/10 transition-colors"
        >
          📁 {folder.name}
        </button>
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
