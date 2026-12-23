import { useId } from 'react';
import Envelope from './Envelope.jsx';
import { showTime, words } from './settings.js';
import { useOtpInput } from './useOtpInput.js';
import './OtpInput.css';

/**
 * A code input for phones, tablets and desktops.
 *
 * onCheck(code) runs when the last digit is in. Return nothing or {} when the code is right,
 * { problem } when it is wrong, or { problem, wait: 30 } to stop new tries for 30 seconds.
 */
export default function OtpInput({
  onCheck,
  onResend,
  onDone,
  onChangeAddress,
  sentTo,
  length = 6,
  resendAfter = 30,
  autoFill = true,
  sound = true,
  vibration = true,
}) {
  const otp = useOtpInput({ onCheck, onResend, onDone, length, resendAfter, autoFill, sound, vibration });
  const { value, step, active } = otp;
  const id = useId();
  const busy = step === 'checking' || step === 'open' || step === 'wait';
  const message = {
    checking: words.checking,
    open: words.open,
    offline: words.noConnection,
    wait: words.wait(showTime(otp.waitLeft)),
    wrong: otp.note || words.wrong,
  }[step] ?? (otp.note || words.hint);

  return (
    <section className="otp" data-step={step} aria-labelledby={`${id}title`} ref={otp.root} style={{ '--otp-length': length }}>
      <Scene />
      <div className="otp-layout">
        <Envelope
          step={step}
          sentTo={sentTo}
          onChangeAddress={onChangeAddress}
          titleId={`${id}title`}
          resendIn={otp.resendIn}
          resendAfter={resendAfter}
          sending={otp.sending}
          onResend={otp.resend}
        />

        <div className="otp-code">
          <label htmlFor={`${id}code`}>{words.label(length)}</label>
          <div className="otp-wells">
            {Array.from({ length }, (_, i) => (
              <span className="otp-well" data-place={i} data-active={i === active && !busy} key={i} aria-hidden="true">
                {value[i] && <span className="otp-tile" key={value[i]}>{value[i]}</span>}
              </span>
            ))}
            <input
              id={`${id}code`}
              ref={otp.input}
              className="otp-input"
              value={value}
              onChange={(event) => otp.change(event.target.value)}
              onSelect={otp.follow}
              onClick={otp.pick}
              readOnly={busy}
              inputMode="numeric"
              autoComplete="one-time-code"
              pattern="[0-9]*"
              spellCheck="false"
              aria-invalid={step === 'wrong' || step === 'wait'}
              aria-describedby={`${id}note`}
            />
          </div>

          <p className="otp-note" id={`${id}note`} role="status" key={step + otp.note}>{message}</p>

          {step === 'offline'
            ? <button type="button" className="otp-button" onClick={otp.again}>{words.tryAgain}</button>
            : (
              <button type="button" className="otp-button otp-paste" onClick={otp.paste} disabled={busy}>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4.5H7A2.5 2.5 0 0 0 4.5 7v11A2.5 2.5 0 0 0 7 20.5h10a2.5 2.5 0 0 0 2.5-2.5V7A2.5 2.5 0 0 0 17 4.5h-2M9 3h6v4H9zM8.5 12h7M8.5 15.5h4.5" /></svg>
                {words.paste}
              </button>
            )}
        </div>
      </div>
    </section>
  );
}

// The waves of a postmark, very large and faint
const Scene = () => (
  <svg className="otp-scene" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <g fill="none" stroke="#fff" strokeWidth="16">
      <circle cx="250" cy="330" r="250" /><circle cx="250" cy="330" r="205" />
      {[170, 240, 310, 380, 450].map((y) => <path key={y} d={`M490 ${y}c60-34 120-34 180 0s120 34 180 0 120-34 180 0 120 34 180 0`} />)}
    </g>
  </svg>
);
