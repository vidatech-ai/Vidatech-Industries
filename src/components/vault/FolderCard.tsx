"use client";

interface FolderCardProps {
  folder: { _id: string; name: string };
  onSelect: (id: string) => void;
}

export function FolderCard({ folder, onSelect }: FolderCardProps) {
  return (
    <div
      onClick={() => onSelect(folder._id)}
      className="bg-[#0B1017] border border-[#0B1017]/60 rounded-xl p-4 flex flex-col items-center justify-center gap-2 cursor-pointer hover:bg-[#00BFFF]/10 transition-colors group"
    >
      <div className="text-2xl text-[#00BFFF] group-hover:scale-110 transition-transform">📁</div>
      <p className="text-sm font-semibold text-white truncate max-w-[120px]">{folder.name}</p>
    </div>
  );
}
