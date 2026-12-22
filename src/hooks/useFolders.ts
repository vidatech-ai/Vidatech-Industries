import { useQuery, useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { Id } from "../../convex/_generated/dataModel";

export function useFolders(parentId?: Id<"folders">) {
  const folders = useQuery(api.folders.list, { parentId });
  const createFolder = useMutation(api.folders.create);
  const removeFolder = useMutation(api.folders.remove);

  const create = async (name: string) => {
    await createFolder({ name, parentId });
  };

  const remove = async (folderId: Id<"folders">) => {
    await removeFolder({ folderId });
  };

  return { folders: folders ?? [], create, remove };
}
