import { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import FileUpload from '../component/FileUpload.jsx';
import AutoPlay from './AutoPlay.jsx';
import './page.css';

const MB = 1000 * 1000;
const search = window.location.search;

// Pretends to be your server. Nothing leaves this computer.
// Open the page with ?fail to see what happens when the server says no.
const server = {
  online: true,
  files: new Map(), // id → bytes received
  async work(ms) {
    if (!this.online) throw new Error('No internet');
    await new Promise((done) => { setTimeout(done, ms); });
    if (!this.online) throw new Error('No internet');
  },
};

async function onStart({ file, id = `${file.name}-${Math.random()}` }) {
  await server.work(250);
  if (!server.files.has(id)) server.files.set(id, 0);
  return { id, received: server.files.get(id) };
}

async function onPart({ id, part, start }) {
  await server.work(60 + (part.size / MB) * (130 + Math.random() * 150));
  if (search === '?fail' && start > 3 * MB) return { problem: 'Your storage is full' };
  server.files.set(id, start + part.size);
}

// Sample files, so you can try it without your own
const megabyte = new Uint8Array(MB);
const sample = (name, size, type, start = []) => new File([...start, ...Array(Math.floor(size)).fill(megabyte), megabyte.subarray(0, (size % 1) * MB)], name, { type });

// Small drawn pictures, so the photos have a preview
function drawPhoto(sky, sun, far, near) {
  const canvas = Object.assign(document.createElement('canvas'), { width: 300, height: 340 });
  const pen = canvas.getContext('2d');
  const paint = (colour, points) => {
    pen.fillStyle = colour;
    pen.beginPath();
    points.forEach(([x, y]) => pen.lineTo(x, y));
    pen.fill();
  };
  paint(sky, [[0, 0], [300, 0], [300, 340], [0, 340]]);
  pen.fillStyle = sun;
  pen.beginPath();
  pen.arc(215, 82, 36, 0, 7);
  pen.fill();
  paint(far, [[0, 200], [90, 100], [170, 190], [230, 130], [300, 210], [300, 340], [0, 340]]);
  paint(near, [[0, 270], [120, 190], [300, 290], [300, 340], [0, 340]]);
  return canvas;
}
const newPhoto = () => new Promise((done) => { drawPhoto('#8fd3ff', '#fff3b0', '#5a9e7c', '#2f6f52').toBlob(done, 'image/jpeg', 0.9); });

// Files that were uploaded before
const daysAgo = (days) => new Date(Date.now() - days * 86400000);
const saved = [
  { id: 1, name: 'Sunset at Marina.jpg', type: 'image/jpeg', size: 86 * MB, date: daysAgo(0), url: drawPhoto('#ff8a5c', '#ffe9a0', '#a8447f', '#4b2070').toDataURL() },
  { id: 2, name: 'Birthday video.mp4', type: 'video/mp4', size: 214 * MB, date: daysAgo(1) },
  { id: 3, name: 'Tax papers.pdf', type: 'application/pdf', size: 38 * MB, date: daysAgo(2) },
  { id: 4, name: 'Kodaikanal.jpg', type: 'image/jpeg', size: 122 * MB, date: daysAgo(3), url: drawPhoto('#bfe3f5', '#ffffff', '#7fa8b8', '#2c5f6b').toDataURL() },
  { id: 5, name: 'School notes.docx', type: 'application/msword', size: 64 * MB, date: daysAgo(4) },
  { id: 6, name: 'Pongal video.mp4', type: 'video/mp4', size: 108 * MB, date: daysAgo(5) },
  { id: 7, name: 'House loan.pdf', type: 'application/pdf', size: 28 * MB, date: daysAgo(6) },
];

async function addSamples() {
  const files = new DataTransfer();
  files.items.add(sample('Trip to Ooty.mp4', 24.6, 'video/mp4'));
  files.items.add(sample('House plan.pdf', 13.2, 'application/pdf'));
  files.items.add(sample('Family photo.jpg', 7.8, 'image/jpeg', [await newPhoto()]));
  const input = document.querySelector('.upl-input');
  input.files = files.files;
  input.dispatchEvent(new Event('change', { bubbles: true }));
}

function Example() {
  const [round, setRound] = useState(0);
  const [online, setOnline] = useState(true);
  useEffect(() => {
    server.online = online;
    window.dispatchEvent(new Event(online ? 'online' : 'offline'));
  }, [online]);

  return (
    <>
      <FileUpload key={round} saved={saved} storage={1000 * MB} maxSize={200 * MB} onStart={onStart} onPart={onPart} onRemove={({ id }) => server.files.delete(id)} />
      <div className="try">
        <button type="button" className="samples" onClick={addSamples}>Add sample files</button>
        <button type="button" className="net" role="switch" aria-checked={online} onClick={() => setOnline(!online)}>Internet<i /></button>
      </div>
      {search === '?demo' && <AutoPlay onEnd={() => setRound((n) => n + 1)} />}
    </>
  );
}

createRoot(document.getElementById('page')).render(<Example />);
