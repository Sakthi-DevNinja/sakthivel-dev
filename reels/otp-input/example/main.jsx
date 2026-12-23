import { useState } from 'react';
import { createRoot } from 'react-dom/client';
import OtpInput from '../component/OtpInput.jsx';
import AutoPlay from './AutoPlay.jsx';
import './page.css';

const RIGHT = '482913';
const search = window.location.search;
let tries = 3;

// Pretends to be your server. In your app, only your server knows the code.
// Open the page with ?fail to see what happens without a connection.
async function checkCode(code) {
  await new Promise((done) => { setTimeout(done, 900); });
  if (search === '?fail') throw new Error('No connection');
  if (code === RIGHT) return undefined;
  tries -= 1;
  if (tries > 0) return { problem: `This code is not right. ${tries} ${tries === 1 ? 'try' : 'tries'} left.` };
  tries = 3;
  return { problem: 'Too many tries', wait: 20 };
}

const sendAgain = () => new Promise((done) => { setTimeout(done, 700); });

// What your phone's keyboard does when you tap the code it found in a message
function fill(code) {
  const input = document.querySelector('.otp-input');
  if (input.readOnly) return;
  input.focus({ preventScroll: true });
  Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(input, code);
  input.dispatchEvent(new Event('input', { bubbles: true }));
}

function Example() {
  const [round, setRound] = useState(0);
  return (
    <>
      <OtpInput key={round} sentTo="+91 98••• ••210" onChangeAddress={() => {}} onCheck={checkCode} onResend={sendAgain} resendAfter={30} />
      <div className="try">
        <button type="button" className="message" onClick={() => fill(RIGHT)}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.5c5 0 9 3.3 9 7.5s-4 7.5-9 7.5c-1 0-2-.1-2.9-.4L4.5 20.5l1-3.7C4 15.4 3 13.3 3 11c0-4.2 4-7.5 9-7.5z" /></svg>
          <span>From Messages<b>482 913</b></span>
        </button>
        <button type="button" className="wrong" onClick={() => fill('482731')}>Try a wrong code</button>
      </div>
      {search === '?demo' && <AutoPlay onEnd={() => { tries = 3; setRound((n) => n + 1); }} />}
    </>
  );
}

createRoot(document.getElementById('page')).render(<Example />);
