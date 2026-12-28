"use client";

import { useState } from "react";
import { useMutation } from "convex/react";
import { api } from "../../../convex/_generated/api";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

interface FileUploaderProps {
  folderId: string | null;
  onUploadComplete: () => void;
}

export function FileUploader({ folderId, onUploadComplete }: FileUploaderProps) {
  const [fileName, setFileName] = useState("");
  const [loading, setLoading] = useState(false);

  const generateUploadUrl = useMutation(api.files.generateUploadUrl);
  const saveFile = useMutation(api.files.save);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setLoading(true);
    try {
      const storageId = (await generateUploadUrl({})) as string;
      const res = await fetch(storageId, {
        method: "PUT",
        headers: { "Content-Type": file.type },
        body: file,
      });
      if (!res.ok) throw new Error("Upload failed");

      await saveFile({
        name: fileName || file.name,
        size: Math.round(file.size / 1024),
        type: file.type,
        storageId,
        folderId: (folderId ?? undefined) as any,
      });
      onUploadComplete();
      setFileName("");
    } catch (err) {
      alert(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-[#0B1017] border border-[#00BFFF]/30 rounded-xl p-6">
      <div className="flex items-center gap-3 mb-4">
        <span className="text-xl">📤</span>
        <h3 className="text-lg font-bold text-white">Upload File</h3>
      </div>
      <Input
        label="File name (optional)"
        value={fileName}
        onChange={(e) => setFileName(e.target.value)}
        placeholder="e.g. Medical Records 2026"
      />
      <div className="mt-4">
        <input
          type="file"
          className="block w-full text-sm text-[#8B96A5] file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-[#00BFFF]/10 file:text-[#00BFFF] hover:file:bg-[#00BFFF]/20 cursor-pointer"
          onChange={handleUpload}
          disabled={loading}
        />
      </div>
      {loading && (
        <Button variant="primary" disabled className="w-full mt-4">
          Uploading…
        </Button>
      )}
      {!loading && (
        <Button variant="primary" disabled className="w-full mt-4 opacity-50 cursor-not-allowed">
          Select a file above
        </Button>
      )}
    </div>
  );
}
