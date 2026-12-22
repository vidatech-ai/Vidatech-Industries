import { useState } from "react";
import { useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { Id } from "../../convex/_generated/dataModel";

export function useUpload() {
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);

  const generateUploadUrl = useMutation(api.files.generateUploadUrl);
  const saveFile = useMutation(api.files.save);

  const upload = async (file: File, folderId?: Id<"folders">) => {
    setUploading(true);
    setProgress(0);
    try {
      const uploadUrl = await generateUploadUrl();
      setProgress(30);

      const res = await fetch(uploadUrl, {
        method: "POST",
        headers: { "Content-Type": file.type },
        body: file,
      });

      setProgress(70);
      const { storageId } = await res.json();

      await saveFile({
        name: file.name,
        size: file.size,
        type: file.type,
        storageId,
        folderId,
      });

      setProgress(100);
    } finally {
      setUploading(false);
      setTimeout(() => setProgress(0), 1000);
    }
  };

  return { upload, uploading, progress };
}
