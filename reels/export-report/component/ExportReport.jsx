import { useId } from 'react';
import Paper from './Paper.jsx';
import Printer from './Printer.jsx';
import { types, words } from './settings.js';
import { useExportReport } from './useExportReport.js';
import './ExportReport.css';

const readableSize = (bytes) =>
  bytes < 1_000_000 ? `${Math.max(1, Math.round(bytes / 1000))} KB` : `${(bytes / 1_000_000).toFixed(1)} MB`;

/**
 * Choose a file type and a period, then print and download the report.
 *
 * onExport     async ({ type, period, onProgress, signal }) => File
 *              type is 'pdf', 'excel' or 'csv'. Call onProgress(0.5) at half way, if you know it.
 *              signal tells you when someone presses Cancel.
 * periods      [{ id, label }]
 * report       'Sales report'         the name on the card and on the paper
 * title        'Export report'
 * vibration    true                   small vibrations on Android phones
 */
export default function ExportReport({
  onExport,
  periods,
  report = 'Sales report',
  title = 'Export report',
  vibration = true,
}) {
  const id = useId();
  const {
    card, mainButton,
    step, type, period, file, soundOn,
    chooseType, choosePeriod, startExport, cancel, download, startOver, toggleSound,
  } = useExportReport({ onExport, firstType: 'pdf', firstPeriod: periods[0].id, vibration });

  const typeName = types[type].label;
  const periodName = periods.find((item) => item.id === period).label;
  const canChoose = step === 'choosing' || step === 'failed';

  return (
    <section className="exr" ref={card} data-step={step} aria-label={title}>
      <div className="exr-top">
        <div>
          <h2 className="exr-title">{title}</h2>
          <p className="exr-summary">{words.summary(report, periodName)}</p>
        </div>
        <button type="button" className="exr-sound" aria-label={words.sound} aria-pressed={soundOn} onClick={toggleSound}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z" />
            <path d={soundOn ? 'M15.5 9a4.5 4.5 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11' : 'm16 9.5 5 5m0-5-5 5'} />
          </svg>
        </button>
      </div>

      <div className="exr-stage" aria-hidden="true">
        <Printer />
        <div className="exr-slot">
          <div className="exr-paper-place"><Paper type={type} report={report} /></div>
        </div>
      </div>

      <div className="exr-options">
        <fieldset className="exr-group" disabled={!canChoose}>
          <legend className="exr-label">{words.fileType}</legend>
          <div className="exr-types">
            {Object.entries(types).map(([key, { label, note, colour }]) => (
              <label className="exr-type" key={key} data-type={key} style={{ '--exr-type': colour }}>
                <input type="radio" name={`${id}-type`} checked={type === key} onChange={() => chooseType(key)} />
                <span className="exr-file" aria-hidden="true" />
                <strong>{label}</strong>
                <small>{note}</small>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className="exr-group" disabled={!canChoose}>
          <legend className="exr-label">{words.period}</legend>
          <div className="exr-periods">
            {periods.map((item) => (
              <label className="exr-period" key={item.id} data-period={item.id}>
                <input type="radio" name={`${id}-period`} checked={period === item.id} onChange={() => choosePeriod(item.id)} />
                <span>{item.label}</span>
              </label>
            ))}
          </div>
        </fieldset>

        {step === 'ready' && (
          <button type="button" className="exr-link" onClick={startOver}>{words.newReport}</button>
        )}
      </div>

      <div className="exr-bottom">
        {(step === 'choosing' || step === 'returning') && (
          <button type="button" className="exr-bar exr-export" ref={mainButton} onClick={startExport}>
            {words.export} {typeName}
          </button>
        )}

        {step === 'making' && (
          <div className="exr-bar exr-making">
            <span className="exr-ring">
              <svg viewBox="0 0 44 44" aria-hidden="true">
                <circle cx="22" cy="22" r="19" />
                <circle className="exr-ring-done" cx="22" cy="22" r="19" pathLength="1" />
              </svg>
              <span className="exr-percent">0%</span>
            </span>
            <strong className="exr-bar-title">{words.making(typeName)}</strong>
            <button type="button" className="exr-light-button" ref={mainButton} onClick={cancel}>{words.cancel}</button>
          </div>
        )}

        {step === 'failed' && (
          <div className="exr-bar exr-making">
            <span className="exr-bar-title">
              {words.failed}
              <small>{words.failedText}</small>
            </span>
            <button type="button" className="exr-light-button" ref={mainButton} onClick={startExport}>{words.tryAgain}</button>
          </div>
        )}

        {step === 'ready' && (
          <a className="exr-bar exr-done" ref={mainButton} href={file.url} download={file.name} onClick={download}>
            <svg className="exr-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11m0 0-4.500-4.500M12 15l4.500-4.500M5 20h14" /></svg>
            {words.download}
            <span className="exr-size">{readableSize(file.size)}</span>
          </a>
        )}

        {step === 'saved' && <div className="exr-bar exr-done">{words.downloading}</div>}
      </div>

      <p className="exr-spoken" role="status">
        {step === 'making' && words.making(typeName)}
        {step === 'returning' && words.cancelled}
        {step === 'failed' && `${words.failed}. ${words.failedText}.`}
        {step === 'ready' && words.spokenReady(typeName)}
        {step === 'saved' && words.downloading}
      </p>
    </section>
  );
}
