"use client";

import type { VaultFile } from "@/lib/vaultStore";

interface FileCardProps {
  file: VaultFile;
  onOpen: (url: string) => void;
  onRemove: (id: string) => void;
}

export function FileCard({ file, onOpen, onRemove }: FileCardProps) {
  return (
    <div className="bg-[#0B1017] border border-[#0B1017]/60 rounded-xl p-4 hover:border-[#00BFFF]/60 transition-colors group">
      <div className="h-24 flex items-center justify-center mb-3 rounded-lg bg-[#00BFFF]/5 border border-[#00BFFF]/10 group-hover:bg-[#00BFFF]/15 transition-colors">
        <span className="text-2xl">📄</span>
      </div>
      <h3 className="font-medium text-white truncate" title={file.name}>{file.name}</h3>
      <p className="text-xs text-[#8B96A5] mt-1">{file.type.split("/")[1]?.toUpperCase() || file.type}</p>
      <div className="mt-3 flex items-center justify-between gap-2">
        <span className="text-xs text-[#8B96A5]">{file.size} KB</span>
        <div className="flex items-center gap-2">
          <button
            onClick={() => onOpen(file.url)}
            className="text-xs text-[#00BFFF] hover:underline"
          >
            Open
          </button>
          <button
            onClick={() => onRemove(file._id)}
            className="text-xs text-red-400 hover:underline"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
