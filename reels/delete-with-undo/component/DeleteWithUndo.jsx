import { BinBack, BinFront } from './Bin.jsx';
import FilePicture from './FilePicture.jsx';
import { readableSize, totalSize } from './files.js';
import { words } from './settings.js';
import { useDeleteWithUndo } from './useDeleteWithUndo.js';
import './DeleteWithUndo.css';

/**
 * A list of files that people can delete and bring back.
 *
 * files        [{ id, name, size }]   size is in bytes
 * onDelete     (ids) => {}            runs when the undo time is over
 * undoSeconds  5                      how long Undo stays
 * title        'Clean up downloads'
 * vibration    true                   small vibrations on Android phones
 * whenEmpty    a button or text to show when no files are left
 */
export default function DeleteWithUndo({
  files,
  onDelete,
  undoSeconds = 5,
  title = 'Clean up downloads',
  vibration = true,
  whenEmpty,
}) {
  const {
    card, undoButton,
    step, selected, inBin, filesLeft, allSelected, soundOn,
    toggle, toggleAll, moveToBin, undo, toggleSound,
  } = useDeleteWithUndo({ files, onDelete, undoSeconds, vibration });

  const selectedFiles = files.filter((file) => selected.includes(file.id));
  const binFiles = files.filter((file) => inBin.includes(file.id));
  const isEmpty = files.length === 0;

  return (
    <section className="dwu" ref={card} data-step={step} aria-label={title}>
      <div className="dwu-top">
        <div>
          <h2 className="dwu-title">{title}</h2>
          <p className="dwu-summary">
            {isEmpty ? words.nothingLeft : `${words.files(filesLeft.length)}, ${totalSize(filesLeft)}`}
          </p>
        </div>
        <button type="button" className="dwu-sound" aria-label={words.sound} aria-pressed={soundOn} onClick={toggleSound}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z" />
            <path d={soundOn ? 'M15.5 9a4.5 4.5 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11' : 'm16 9.5 5 5m0-5-5 5'} />
          </svg>
        </button>
      </div>

      <div className="dwu-stage" />

      <div className="dwu-list">
        {isEmpty ? (
          <div className="dwu-empty">
            <strong>{words.emptyTitle}</strong>
            <span>{words.emptyText}</span>
            {whenEmpty}
          </div>
        ) : (
          <div className="dwu-choose">
            <span>{selected.length ? words.selected(selected.length) : words.choose}</span>
            <button type="button" className="dwu-link" disabled={step !== 'choosing' || !filesLeft.length} onClick={toggleAll}>
              {allSelected ? words.clear : words.selectAll}
            </button>
          </div>
        )}

        {files.map((file) => (
          <label
            className="dwu-row"
            key={file.id}
            data-file={file.id}
            data-selected={selected.includes(file.id)}
            inert={inBin.includes(file.id)}
          >
            <span className="dwu-file">
              <FilePicture name={file.name} />
              <span className="dwu-text">
                <strong className="dwu-name">{file.name}</strong>
                <small className="dwu-size">{readableSize(file.size)}</small>
              </span>
              <input type="checkbox" className="dwu-checkbox" checked={selected.includes(file.id)} onChange={() => toggle(file.id)} />
              <span className="dwu-mark" aria-hidden="true">
                <svg viewBox="0 0 16 16"><path d="m3.8 8.4 2.8 2.8 5.6-6" /></svg>
              </span>
            </span>
          </label>
        ))}
      </div>

      <div className="dwu-bottom">
        {step === 'choosing' && (
          <button type="button" className="dwu-bar dwu-delete" disabled={!selected.length} onClick={moveToBin}>
            {words.delete} {selected.length > 0 && words.files(selected.length)}
            {selected.length > 0 && <span className="dwu-amount">{totalSize(selectedFiles)}</span>}
          </button>
        )}

        {(step === 'dropping' || step === 'waiting' || step === 'returning') && (
          <div className="dwu-bar dwu-wait">
            <span>
              <strong className="dwu-wait-title">{words.inBin(words.files(inBin.length))}</strong>
              <small className="dwu-wait-text">{step === 'returning' ? words.returning : words.waiting}</small>
            </span>
            <button type="button" className="dwu-undo" ref={undoButton} onClick={undo} disabled={step !== 'waiting'}>
              <span className="dwu-ring">
                <svg viewBox="0 0 36 36" aria-hidden="true">
                  <circle cx="18" cy="18" r="15" />
                  <circle className="dwu-ring-left" cx="18" cy="18" r="15" pathLength="1" />
                </svg>
                <span className="dwu-seconds" aria-hidden="true">{undoSeconds}</span>
              </span>
              {words.undo}
            </button>
          </div>
        )}

        {step === 'deleted' && <div className="dwu-bar dwu-done">{words.freed(totalSize(binFiles))}</div>}
      </div>

      {/* From back to front: the bin, the files inside it, its glass, the files in the air */}
      <div className="dwu-layer"><BinBack /></div>
      <div className="dwu-layer dwu-inside" aria-hidden="true" />
      <div className="dwu-layer"><BinFront /></div>
      <div className="dwu-layer dwu-front" aria-hidden="true" />

      <p className="dwu-spoken" role="status">
        {step === 'waiting' && words.spokenWait(words.files(inBin.length), undoSeconds)}
        {step === 'deleted' && words.freed(totalSize(binFiles))}
      </p>
    </section>
  );
}
