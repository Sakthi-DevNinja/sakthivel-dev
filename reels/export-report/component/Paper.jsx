// The small report that comes out of the printer. It looks different for each file type.
import { types } from './settings.js';

const BARS = [46, 68, 54, 88, 100];
const CSV_LINES = [88, 72, 80, 64, 84, 70, 76];

export default function Paper({ type, report }) {
  return (
    <div className="exr-paper" data-type={type} style={{ '--exr-type': types[type].colour }}>
      <div className="exr-paper-top">
        <span>{report}</span>
        <b>{types[type].label}</b>
      </div>

      {type === 'pdf' && (
        <>
          <div className="exr-paper-lines" />
          <div className="exr-paper-chart">{BARS.map((height) => <i key={height} style={{ height: `${height}%` }} />)}</div>
        </>
      )}
      {type === 'excel' && <div className="exr-paper-cells">{Array.from({ length: 24 }, (_, i) => <i key={i} />)}</div>}
      {type === 'csv' && <div className="exr-paper-csv">{CSV_LINES.map((width, i) => <i key={i} style={{ width: `${width}%` }} />)}</div>}

      <svg className="exr-paper-check" viewBox="0 0 32 32">
        <circle cx="16" cy="16" r="14" />
        <path d="m10 16.500 4.200 4.200 8-8.600" />
      </svg>
    </div>
  );
}
