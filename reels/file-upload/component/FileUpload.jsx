import { useId, useRef, useState } from 'react';
import Folder from './Folder.jsx';
import { Icon, Picture } from './Picture.jsx';
import { Kinds, Speed, Storage } from './Panels.jsx';
import { ROWS, kindOf, showSize, words } from './settings.js';
import { useFileUpload } from './useFileUpload.js';
import './FileUpload.css';

const MB = 1000 * 1000;

/**
 * A small files dashboard. Choose or drop files. Without internet they stop, and later they continue from the same place.
 *
 * onStart      async ({ file, id, signal }) => ({ id, received })   received: bytes the server already has
 * onPart       async ({ id, file, part, start, signal }) => {}      sends one part of the file
 *              Both can return { problem: 'Why not' }. If they throw, the file waits and tries again.
 * onDone       ({ id, file }) => {}
 * onRemove     ({ id, file }) => {}
 * saved        [{ id, name, type, size, date, url }]                 files from before. url: a small picture
 * storage      1000000000, in bytes                                 shows how full it is
 * accept       'image/*,.pdf'
 * maxSize      2 GB, in bytes
 * maxFiles     12
 * partSize     1 MB, in bytes
 * sound        true
 * vibration    true                                                 small vibrations on Android phones
 */
export default function FileUpload({
  onStart, onPart, onDone, onRemove, saved = [], storage, accept,
  maxSize = 2000 * MB, maxFiles = 12, partSize = MB, sound = true, vibration = true,
}) {
  const id = useId();
  const [dragging, setDragging] = useState(false);
  const [kind, setKind] = useState('all');
  const inside = useRef(0); // dragenter and dragleave also fire for every child
  const { root, files, note, add, pause, resume, remove } = useFileUpload({
    onStart, onPart, onDone, onRemove, accept, maxSize, maxFiles, partSize, sound, vibration,
  });

  const has = (step) => files.some((file) => file.step === step);
  const done = files.filter((file) => file.step === 'done').length;
  const state = !files.length ? 'empty'
    : has('offline') ? 'offline'
    : done === files.length ? 'done'
    : has('uploading') || has('waiting') ? 'uploading'
    : has('refused') ? 'refused'
    : 'paused';
  const status = {
    empty: '',
    offline: words.noInternet,
    done: words.allDone(files.length),
    paused: words.allPaused,
    refused: words.stopped(files.filter((file) => file.step === 'refused').length),
    uploading: words.progress(done, files.length),
  }[state];

  const everything = [
    ...files.map((file) => ({ kind: kindOf(file.file.type), bytes: file.sent })),
    ...saved.map((file) => ({ kind: kindOf(file.type), bytes: file.size })),
  ];
  const shows = (file) => kind === 'all' || kindOf(file.type) === kind;
  const older = saved.filter(shows).slice(0, Math.max(0, ROWS - files.filter((file) => shows(file.file)).length));

  const drag = {
    onDragEnter: (event) => {
      if (![...event.dataTransfer.types].includes('Files')) return;
      inside.current++;
      setDragging(true);
    },
    onDragOver: (event) => event.preventDefault(),
    onDragLeave: () => {
      inside.current = Math.max(0, inside.current - 1);
      if (!inside.current) setDragging(false);
    },
    onDrop: (event) => {
      event.preventDefault();
      inside.current = 0;
      setDragging(false);
      if (event.dataTransfer.files.length) add(event.dataTransfer.files);
    },
  };

  return (
    <section className="upl" ref={root} data-state={state} data-dragging={dragging} aria-label={words.form} {...drag}>
      <div className="upl-scene" aria-hidden="true"><i /><i /><i /><i /></div>
      <div className="upl-card">
        <label className="upl-add">
          <input
            className="upl-input"
            type="file"
            multiple
            accept={accept}
            aria-describedby={`${id}-limit`}
            onChange={(event) => { add(event.target.files); event.target.value = ''; }}
          />
          <Folder files={files} state={state} />
          <span className="upl-add-words">
            <strong>{dragging ? words.dropNow : files.length ? words.addMore : words.title}</strong>
            <span className="upl-choose">{words.add}</span>
            <small id={`${id}-limit`}>{words.addLimit(showSize(maxSize))}</small>
          </span>
        </label>

        <Kinds files={everything} kind={kind} onKind={setKind} />
        <Speed files={files} saved={saved} state={state} />
        {storage && <Storage files={everything} total={storage} />}

        <div className="upl-files">
          <p className="upl-status"><span role="status">{status}</span>{!status && words.recent}</p>
          <ul className="upl-list">
            {files.map((file) => <Row key={file.key} file={file} hidden={!shows(file.file)} onPause={pause} onResume={resume} onRemove={remove} />)}
            {older.map((file) => <OldRow key={file.id} file={file} />)}
          </ul>
          {!older.length && !files.some((file) => shows(file.file)) && <p className="upl-text">{words.nothing}</p>}
        </div>

        <p className="upl-problem" role="alert">{note}</p>
      </div>
    </section>
  );
}

function Row({ file, hidden, onPause, onResume, onRemove }) {
  const { key, name, size, sent, step, problem, mark } = file;
  const percent = step === 'done' ? 100 : Math.floor((sent / (size || 1)) * 100);
  const text = {
    waiting: words.waiting,
    uploading: words.uploading(showSize(sent), showSize(size)),
    offline: words.offline(percent),
    paused: words.paused,
    refused: problem,
    done: words.done,
  }[step];
  const moving = ['uploading', 'waiting', 'offline'].includes(step);

  return (
    <li className="upl-row" data-key={key} data-step={step} hidden={hidden}>
      <span className="upl-icon"><Picture file={file.file} /></span>
      <Name name={name} />
      <p className="upl-percent" aria-hidden="true">0%</p>
      <div className="upl-bar" role="progressbar" aria-label={name} aria-valuenow={percent} aria-valuetext={`${percent}%, ${text}`}>
        <span className="upl-track"><i /></span>
        {mark > 0 && step !== 'done' && <span className="upl-mark" style={{ '--mark': mark }}><Icon name="cut" /></span>}
      </div>
      <p className="upl-text">{text}</p>
      <div className="upl-buttons">
        {step !== 'done' ? (
          <button type="button" className="upl-toggle" onClick={() => (moving ? onPause : onResume)(key)} aria-label={(moving ? words.pause : step === 'paused' ? words.resume : words.retry)(name)}>
            <Icon name={moving ? 'pause' : step === 'paused' ? 'play' : 'retry'} />
          </button>
        ) : <span className="upl-tick"><Icon name="check" /></span>}
        <button type="button" className="upl-remove" onClick={() => onRemove(key)} aria-label={words.remove(name)}><Icon name="close" /></button>
      </div>
    </li>
  );
}

const OldRow = ({ file }) => (
  <li className="upl-row upl-old">
    <span className="upl-icon"><Picture file={file} /></span>
    <Name name={file.name} />
    <p className="upl-text">{new Date(file.date).toLocaleDateString('en', { day: 'numeric', month: 'short' })}</p>
    <p className="upl-size">{showSize(file.size)}</p>
  </li>
);

function Name({ name }) {
  const dot = name.lastIndexOf('.') > 0 ? name.lastIndexOf('.') : name.length; // the ending always stays readable
  return <p className="upl-name" title={name}><span>{name.slice(0, dot)}</span><span>{name.slice(dot)}</span></p>;
}
