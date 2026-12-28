"use client";

import { useState, useEffect } from "react";
import { useQuery, useMutation } from "convex/react";
import { api } from "../../../convex/_generated/api";
import { FileCard } from "@/components/vault/FileCard";
import { FolderCard } from "@/components/vault/FolderCard";

interface FileGridProps {
  files: any[];
  folders: any[];
  selectedFolder: string | null;
  onSelectFolder: (id: string | null) => void;
  onFileOpen: (url: string) => void;
  onFileRemove: (id: string, storageId: string) => void;
}

export function FileGrid({
  files,
  folders,
  selectedFolder,
  onSelectFolder,
  onFileOpen,
  onFileRemove,
}: FileGridProps) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
      {/* Back to parent folder breadcrumb handled at page level */}
      <div className="bg-[#0B1017] border border-[#0B1017]/60 rounded-xl p-4 flex flex-col items-center justify-center gap-2 cursor-pointer hover:bg-[#00BFFF]/10 transition-colors group">
        <div className="text-2xl text-[#00BFFF] group-hover:scale-110 transition-transform">📁</div>
        <p className="text-sm font-semibold text-white truncate max-w-[120px]">New Folder</p>
      </div>

      {folders.map((folder) => (
        <div key={folder._id} className="bg-[#0B1017] border border-[#0B1017]/60 rounded-xl p-4 flex flex-col items-center justify-center gap-2 cursor-pointer hover:bg-[#00BFFF]/10 transition-colors group">
          <div className="text-2xl text-[#00BFFF] group-hover:scale-110 transition-transform">📁</div>
          <p className="text-sm font-semibold text-white truncate max-w-[120px]">{folder.name}</p>
        </div>
      ))}

      {files.map((file) => (
        <FileCard
          key={file._id}
          file={file}
          onOpen={onFileOpen}
          onRemove={onFileRemove}
        />
      ))}
    </div>
  );
}
