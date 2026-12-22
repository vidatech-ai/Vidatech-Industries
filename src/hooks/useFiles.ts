import { useQuery, useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { Id } from "../../convex/_generated/dataModel";

export function useFiles(folderId?: Id<"folders">) {
  const files = useQuery(api.files.list, { folderId });
  const saveFile = useMutation(api.files.save);
  const removeFile = useMutation(api.files.remove);

  const remove = async (fileId: Id<"files">, storageId: string) => {
    await removeFile({ fileId, storageId });
  };

  return { files: files ?? [], saveFile, remove };
}
