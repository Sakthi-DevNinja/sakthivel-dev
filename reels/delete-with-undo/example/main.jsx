import { useState } from 'react';
import { createRoot } from 'react-dom/client';
import DeleteWithUndo from '../component/DeleteWithUndo.jsx';
import AutoPlay from './AutoPlay.jsx';
import './page.css';

const sampleFiles = [
  { id: 'video', name: 'screen-recording.mp4', size: 412_000_000 },
  { id: 'zip', name: 'old-installer.zip', size: 268_000_000 },
  { id: 'photo', name: 'trip-photo copy.png', size: 8_400_000 },
  { id: 'pdf', name: 'invoice-march.pdf', size: 1_200_000 },
];

function Example() {
  const [files, setFiles] = useState(sampleFiles);

  // In your app, delete them on your server here too.
  const handleDelete = (ids) => setFiles((all) => all.filter((file) => !ids.includes(file.id)));

  return (
    <>
      <DeleteWithUndo
        files={files}
        onDelete={handleDelete}
        whenEmpty={
          <button type="button" className="dwu-link" onClick={() => setFiles(sampleFiles)}>
            Bring back the sample files
          </button>
        }
      />
      {window.location.search === '?demo' && <AutoPlay onEnd={() => setFiles(sampleFiles)} />}
    </>
  );
}

createRoot(document.getElementById('page')).render(<Example />);
