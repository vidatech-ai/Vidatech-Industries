"use client";

import type { VaultFile } from "@/lib/vaultStore";

interface FileCardProps {
  file: VaultFile;
  onOpen: (url: string) => void;
  onRemove: (id: string) => void;
}

export function FileCard({ file, onOpen, onRemove }: FileCardProps) {
  return (
    <div className="bg-[#101826] border-2 border-[#00BFFF]/40 hover:border-[#00BFFF]/70 rounded-2xl p-6 shadow-xl shadow-[#00BFFF]/10 transition-all duration-300 group flex flex-col justify-between">
      <div className="h-24 flex items-center justify-center mb-4 rounded-xl bg-[#00BFFF]/10 border border-[#00BFFF]/20 group-hover:bg-[#00BFFF]/20 group-hover:border-[#00BFFF]/40 transition-colors">
        <span className="text-2xl">📄</span>
      </div>
      <h3 className="font-bold mb-2 text-white truncate" title={file.name}>{file.name}</h3>
      <p className="text-[#e2e8f0] text-sm mt-1 mb-4">{file.type.split("/")[1]?.toUpperCase() || file.type}</p>
      <div className="mt-auto flex items-center justify-between gap-2 pt-4 border-t border-[#334155]/50">
        <span className="text-xs text-[#94a3b8]">{file.size} KB</span>
        <div className="flex items-center gap-2">
          <button
            onClick={() => onOpen(file.url)}
            className="text-xs text-[#00BFFF] font-bold hover:text-[#38BDF8] hover:underline"
          >
            Open
          </button>
          <button
            onClick={() => onRemove(file._id)}
            className="text-xs text-red-400 font-bold hover:text-red-300 hover:underline"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
