import { useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/inter';
import DeleteWithUndo from './DeleteWithUndo.jsx';
import DemoCursor from './DemoCursor.jsx';
import './styles.css';

const FILES = [
  { id: 'video', name: 'screen-recording.mp4', size: 412e6, kind: 'video' },
  { id: 'zip', name: 'old-installer.zip', size: 268e6, kind: 'zip' },
  { id: 'photo', name: 'trip-photo copy.png', size: 8.4e6, kind: 'image' },
  { id: 'pdf', name: 'invoice-march.pdf', size: 1.2e6, kind: 'pdf' },
];

// Open the page with ?demo to make it play by itself, on a loop.
const demo = new URLSearchParams(window.location.search).has('demo');

function Page() {
  const [round, setRound] = useState(0);
  const [files, setFiles] = useState(FILES);
  const page = useRef(null);
  const restart = () => {
    setFiles(FILES);
    setRound((n) => n + 1);
  };
  return (
    <main className="page" ref={page}>
      <DeleteWithUndo
        key={round}
        files={files}
        onDelete={(ids) => setFiles((all) => all.filter((f) => !ids.includes(f.id)))}
        onReset={restart}
      />
      {demo && <DemoCursor key={`cursor-${round}`} page={page} onEnd={restart} />}
    </main>
  );
}

createRoot(document.getElementById('root')).render(<Page />);
