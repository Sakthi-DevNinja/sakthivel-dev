import { useState } from 'react';
import { createRoot } from 'react-dom/client';
import ExportReport from '../component/ExportReport.jsx';
import AutoPlay from './AutoPlay.jsx';
import { makeSampleReport } from './sampleReport.js';
import './page.css';

const periods = [
  { id: 'week', label: 'This week' },
  { id: 'month', label: 'This month' },
  { id: 'quarter', label: '3 months' },
];

const wait = (ms) => new Promise((done) => { setTimeout(done, ms); });

// Pretends to be a server that needs a few seconds. Open the page with ?fail to see what an error looks like.
async function exportReport({ type, onProgress, signal }) {
  for (const share of [0.12, 0.3, 0.46, 0.63, 0.82, 1]) {
    await wait(480);
    if (signal.aborted) return;
    if (window.location.search === '?fail' && share > 0.4) throw new Error('No connection');
    onProgress(share);
  }
  await wait(300);
  return makeSampleReport(type);
}

function Example() {
  const [round, setRound] = useState(0);
  return (
    <>
      <ExportReport key={round} periods={periods} onExport={exportReport} />
      {window.location.search === '?demo' && <AutoPlay onEnd={() => setRound((n) => n + 1)} />}
    </>
  );
}

createRoot(document.getElementById('page')).render(<Example />);
