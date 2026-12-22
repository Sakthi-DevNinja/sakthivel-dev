// Small helpers for file sizes and file types.
const PICTURES = ['png', 'jpg', 'jpeg', 'webp', 'gif', 'avif', 'svg', 'heic'];
const VIDEOS = ['mp4', 'mov', 'webm', 'mkv', 'avi'];

// 'trip.png' → { type: 'picture', label: 'PNG' }
export function fileType(name) {
  const ending = name.includes('.') ? name.split('.').pop().toLowerCase() : 'file';
  const label = ending.slice(0, 4).toUpperCase();
  if (PICTURES.includes(ending)) return { type: 'picture', label };
  if (VIDEOS.includes(ending)) return { type: 'video', label };
  return { type: ending === 'pdf' ? 'pdf' : 'other', label };
}

// 8400000 → '8.4 MB'
export function readableSize(bytes) {
  if (bytes >= 1e9) return `${(bytes / 1e9).toFixed(1)} GB`;
  const mb = bytes / 1e6;
  return `${mb >= 10 || mb === 0 ? Math.round(mb) : mb.toFixed(1)} MB`;
}

export const totalSize = (files) => readableSize(files.reduce((total, file) => total + file.size, 0));
