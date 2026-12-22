export function formatFileSize(bytes: number): string {
  if (bytes === 0) return "0 B";
  const k = 1024;
  const sizes = ["B", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(1))} ${sizes[i]}`;
}

export function formatDate(timestamp: number): string {
  return new Date(timestamp).toLocaleDateString("en-KE", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export function getFileExtension(filename: string): string {
  return filename.split(".").pop()?.toLowerCase() ?? "";
}

export function getFileIcon(filename: string): string {
  const ext = getFileExtension(filename);
  const icons: Record<string, string> = {
    pdf: "📄", mp4: "🎬", mp3: "🎵", jpg: "🖼️",
    jpeg: "🖼️", png: "🖼️", zip: "📦", doc: "📝",
    docx: "📝", xlsx: "📊", pptx: "📊", txt: "📃",
  };
  return icons[ext] ?? "📁";
}
