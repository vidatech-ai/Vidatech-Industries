"use client";

interface FileCardProps {
  file: any;
  onOpen: (url: string) => void;
  onRemove: (id: string, storageId: string) => void;
}

export function FileCard({ file, onOpen, onRemove }: FileCardProps) {
  return (
    <div className="bg-[#0B1017] border border-[#0B1017]/60 rounded-xl p-4 hover:border-[#00BFFF]/60 transition-colors group cursor-pointer">
      <div className="h-24 flex items-center justify-center mb-3 rounded-lg bg-[#00BFFF]/5 border border-[#00BFFF]/10 group-hover:bg-[#00BFFF]/15 transition-colors">
        <span className="text-2xl">📄</span>
      </div>
      <h3 className="font-medium text-white truncate">{file.name}</h3>
      <p className="text-xs text-[#8B96A5] mt-1">{file.type.toUpperCase()}</p>
      <div className="mt-3 flex items-center justify-between gap-2">
        <span className="text-xs text-[#8B96A5]">{file.size} KB</span>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onOpen(file.url);
          }}
          className="text-xs text-[#00BFFF] hover:underline"
        >
          Open
        </button>
      </div>
    </div>
  );
}
