// The small picture of a file, and the icons
import { useEffect, useState } from 'react';

const COLOURS = { pdf: '#e5322d', doc: '#2463eb', docx: '#2463eb', xls: '#12854a', xlsx: '#12854a', csv: '#12854a', mp4: '#7a3ff2', mov: '#7a3ff2', zip: '#8a5a00', ppt: '#c2410c', pptx: '#c2410c' };

export const isPicture = (file) => file.type.startsWith('image/');

// A preview for images, a written page with the file ending for everything else
export function Picture({ file }) {
  const [src, setSrc] = useState(file.url ?? '');
  useEffect(() => {
    if (file.url || !isPicture(file)) return undefined;
    const url = URL.createObjectURL(file);
    setSrc(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);
  if (src) return <img src={src} alt="" onError={() => setSrc('')} />;
  const ending = file.name.includes('.') ? file.name.split('.').pop().slice(0, 4) : '';
  return <span className="upl-type" style={{ '--type': COLOURS[ending.toLowerCase()] ?? '#4b5160' }}><b>{ending.toUpperCase()}</b></span>;
}

const icons = {
  all: <path d="M4 7.5A1.5 1.5 0 0 1 5.5 6H10l2 2.5h6.5A1.5 1.5 0 0 1 20 10v7.5a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 17.5z" />,
  photos: <path d="M5.5 5h13A1.5 1.5 0 0 1 20 6.5v11a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 17.5v-11A1.5 1.5 0 0 1 5.5 5zM4.5 16.5l4.5-4.5 3.5 3.5 2.5-2.5 4.5 4.5M15.5 9h.01" />,
  videos: <path d="M5.5 5h13A1.5 1.5 0 0 1 20 6.5v11a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 17.5v-11A1.5 1.5 0 0 1 5.5 5zM10 9v6l5-3z" />,
  documents: <path d="M13.5 3.5h-6A1.5 1.5 0 0 0 6 5v14a1.5 1.5 0 0 0 1.5 1.5h9A1.5 1.5 0 0 0 18 19V8zM13.5 3.5V8H18M9.5 12.5h5M9.5 16h5" />,
  plus: <path d="M12 5v14M5 12h14" />,
  pause: <path d="M8.5 5.5v13M15.5 5.5v13" />,
  play: <path d="M8 5.5v13l10.5-6.5z" fill="currentColor" />,
  retry: <path d="M19 12a7 7 0 1 1-2.2-5.1M19 4v4.2h-4.2" />,
  close: <path d="M6.5 6.5l11 11M17.5 6.5l-11 11" />,
  check: <path d="M5.5 12.5l4.3 4.3 8.7-9.3" />,
  cut: <path d="M4 4l16 16M12 19h.01M8.7 15.3a4.7 4.7 0 0 1 4.6-1.2M5.3 11.7a9.5 9.5 0 0 1 3.2-2.1M12.5 8.7a9.5 9.5 0 0 1 6.2 3" />,
};
export const Icon = ({ name }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{icons[name]}</svg>
);
