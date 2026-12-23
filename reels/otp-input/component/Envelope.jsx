// The envelope. The letter stands in it, and the seal is the "Send again" button.
import { useId } from 'react';
import { showTime, words } from './settings.js';

export default function Envelope({ step, sentTo, onChangeAddress, titleId, resendIn, resendAfter, sending, onResend }) {
  const id = useId();
  const open = step === 'open';
  const ready = !resendIn && !open && !sending;

  return (
    <div className="otp-mail">
      <span className="otp-shade" aria-hidden="true" />
      <span className="otp-back" aria-hidden="true" />

      <div className="otp-slot">
        <div className="otp-letter" inert={open}>
          <h2 id={titleId}>{words.title}</h2>
          {sentTo && <p>{words.sentTo(sentTo)}</p>}
          {onChangeAddress && <button type="button" className="otp-change" onClick={onChangeAddress}>{words.change}</button>}
        </div>
      </div>

      <div className="otp-body" aria-hidden="true">
        <svg viewBox="0 0 200 126">
          <defs>
            <linearGradient id={`${id}s`} x2="0" y2="1"><stop stopColor="#dfe4f7" /><stop offset="1" stopColor="#f3f5fd" /></linearGradient>
            <linearGradient id={`${id}b`} x2="0" y2="1"><stop stopColor="#fff" /><stop offset="0.55" stopColor="#f7f8fe" /><stop offset="1" stopColor="#d5dbf3" /></linearGradient>
            <pattern id={`${id}a`} width="22" height="20" patternUnits="userSpaceOnUse" patternTransform="skewX(-28)">
              <path fill="#fff" d="M0 0h22v20H0z" /><path className="otp-stripe-one" d="M0 0h7v20H0z" /><path className="otp-stripe-two" d="M11 0h7v20h-7z" />
            </pattern>
            <clipPath id={`${id}c`}><path d="M0 9c0-6 5-8 10-4l80 60c6 5 14 5 20 0l80-60c5-4 10-2 10 4v100a17 17 0 0 1-17 17H17a17 17 0 0 1-17-17z" /></clipPath>
            <filter id={`${id}f`} x="-10%" y="-20%" width="120%" height="140%"><feDropShadow dx="0" dy="-1.5" stdDeviation="3.2" floodColor="#17206e" floodOpacity="0.32" /></filter>
          </defs>
          <g clipPath={`url(#${id}c)`}>
            <path fill={`url(#${id}s)`} d="M0 0h200v126H0z" />
            <path fill="#17206e" opacity="0.05" d="M200 0v126L100 66z" />
            <path fill={`url(#${id}b)`} filter={`url(#${id}f)`} d="M-6 132 88 63c7-6 17-6 24 0l94 69z" />
            <path fill="none" stroke={`url(#${id}a)`} strokeWidth="7" d="M3.5 0v109a13.5 13.5 0 0 0 13.5 13.5h166a13.5 13.5 0 0 0 13.5-13.5V0" />
          </g>
          <path fill="none" stroke="#fff" strokeWidth="1.3" d="M1 10C1 5 5 3 9.5 6L90 66c6 5 14 5 20 0l80.5-60c4.5-3 8.5-1 8.5 4" />
        </svg>
      </div>

      <div className="otp-flap" aria-hidden="true">
        <svg className="otp-outside" viewBox="0 0 200 88">
          <defs><linearGradient id={`${id}o`} x2="0" y2="1"><stop stopColor="#e9edfb" /><stop offset="0.5" stopColor="#fff" /><stop offset="1" stopColor="#eef1fc" /></linearGradient></defs>
          <path fill={`url(#${id}o)`} stroke="#fff" strokeWidth="1.3" d="M17 1h166c14 0 19 7 10 14l-82 62c-7 5-15 5-22 0L7 15C-2 8 3 1 17 1z" />
        </svg>
        <svg className="otp-inside" viewBox="0 0 200 88">
          <defs>
            <pattern id={`${id}d`} width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx="4.5" cy="4.5" r="1.2" fill="#fff" opacity="0.26" /></pattern>
          </defs>
          <path fill="#f3f5fd" d="M0 1h200l-89 76c-7 5-15 5-22 0z" />
          <path className="otp-lining" d="M10 1h180l-81 71c-6 4-12 4-18 0z" />
          <path fill={`url(#${id}d)`} d="M10 1h180l-81 71c-6 4-12 4-18 0z" />
        </svg>
      </div>

      <span className="otp-badge" aria-hidden="true">1</span>
      <span className="otp-ring" aria-hidden="true" />

      <button
        type="button"
        className="otp-seal"
        data-ready={ready}
        aria-disabled={!ready}
        aria-label={open ? words.open : ready ? words.sendAgain : sending ? words.sending : words.spokenTimer(resendIn)}
        onClick={onResend}
      >
        <Wax id={id} />
        <span className="otp-seal-face" aria-hidden="true">
          {open && <svg viewBox="0 0 24 24"><path d="m5 12.8 4.6 4.5L19 7.5" /></svg>}
          {!open && ready && <b>{words.sendAgain}</b>}
          {!open && !ready && (
            <>
              <svg className="otp-dial" viewBox="0 0 60 60"><circle cx="30" cy="30" r="27" pathLength="100" /><circle cx="30" cy="30" r="27" pathLength="100" style={{ strokeDashoffset: 100 - (sending ? 1 : resendIn / resendAfter) * 100 }} /></svg>
              <small>{sending ? words.sending : words.newCodeIn}</small>
              {!sending && <strong>{showTime(resendIn)}</strong>}
            </>
          )}
        </span>
      </button>
    </div>
  );
}

// Sealing wax with a soft, uneven edge
const edge = Array.from({ length: 72 }, (_, i) => {
  const turn = (i / 72) * Math.PI * 2;
  const far = 47 + Math.sin(turn * 9) * 1.5 + Math.sin(turn * 5 + 1) * 1.3;
  return `${(50 + Math.cos(turn) * far).toFixed(1)} ${(50 + Math.sin(turn) * far).toFixed(1)}`;
}).join('L');

const Wax = ({ id }) => (
  <svg className="otp-wax" viewBox="0 0 100 100" aria-hidden="true">
    <defs>
      <radialGradient id={`${id}w`} cx="0.35" cy="0.25" r="0.9"><stop className="otp-wax-light" /><stop className="otp-wax-main" offset="0.45" /><stop className="otp-wax-dark" offset="1" /></radialGradient>
    </defs>
    <path fill={`url(#${id}w)`} d={`M${edge}Z`} />
    <circle className="otp-wax-dip" cx="50" cy="50" r="38" />
    <path fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" opacity="0.6" d="M15 34C20 22 28 14 40 10" />
  </svg>
);
