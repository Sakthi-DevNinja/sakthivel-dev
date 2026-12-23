// What happens to the code:
//
//   typing → checking → open     the code is right
//     ↑         ├──────→ wrong    the tiles fall out, type again
//     │         ├──────→ wait     too many tries: opens again after some seconds
//     └─────────┴──────→ offline  no answer: the code stays, check again
//
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createAnimations } from './animations.js';
import { playSound, vibrate } from './feedback.js';
import { words } from './settings.js';

const onlyDigits = (text) => text.replace(/\D/g, '');

// Counts down to a moment in time, so it stays right when the tab sleeps.
function useCountdown(seconds) {
  const [end, setEnd] = useState(() => Date.now() + seconds * 1000);
  const [now, setNow] = useState(Date.now);
  const left = Math.max(0, Math.ceil((end - now) / 1000));
  useEffect(() => {
    if (!left) return undefined;
    const timer = setInterval(() => setNow(Date.now()), 200);
    return () => clearInterval(timer);
  }, [left > 0, end]);
  const start = (again) => { setNow(Date.now()); setEnd(Date.now() + again * 1000); };
  return [left, start];
}

export function useOtpInput(options) {
  const { length, resendAfter, autoFill } = options;
  const [value, setValue] = useState('');
  const [step, setStep] = useState('typing');
  const [note, setNote] = useState('');
  const [active, setActive] = useState(0);
  const [sending, setSending] = useState(false);
  const [resendIn, startResend] = useCountdown(resendAfter);
  const [waitLeft, startWait] = useCountdown(0);
  const root = useRef(null);
  const input = useRef(null);
  const animations = useRef(null);
  const control = useRef(null);

  // Answers come later, so they read the newest options from here.
  const latest = useRef(options);
  const stepNow = useRef(step);
  useLayoutEffect(() => { latest.current = options; stepNow.current = step; });

  const feedback = (name) => {
    if (latest.current.sound) playSound(name);
    if (latest.current.vibration) vibrate(name);
  };

  const check = async (code) => {
    control.current?.abort();
    const mine = new AbortController();
    control.current = mine;
    setStep('checking');
    setNote('');
    try {
      const answer = await latest.current.onCheck(code, { signal: mine.signal });
      if (mine.signal.aborted) return;
      if (answer?.problem || answer?.wait) {
        feedback('wrong');
        setStep(answer.wait ? 'wait' : 'wrong');
        setNote(answer.problem ?? '');
        if (answer.wait) startWait(answer.wait);
        input.current.select(); // the next digit replaces the wrong code
        await animations.current?.refuse(() => !mine.signal.aborted);
        if (!mine.signal.aborted) change('', { quiet: true });
        return;
      }
      feedback('open');
      setStep('open');
      await animations.current?.close();
      if (!mine.signal.aborted) latest.current.onDone?.();
    } catch (error) {
      if (mine.signal.aborted) return;
      console.warn('The code was not checked:', error);
      setStep('offline');
    }
  };

  // Every change goes through here: typing, pasting and the phone's own suggestion.
  const change = (text, { quiet = false } = {}) => {
    const next = onlyDigits(text).slice(0, length);
    const before = valueNow.current;
    if (next === before) return;
    const added = [...next].flatMap((digit, i) => (digit === before[i] ? [] : [i]));
    valueNow.current = next;
    setValue(next);
    if (quiet) return;
    control.current?.abort();
    setStep('typing');
    setNote('');
    if (added.length) {
      const together = added.length > 1;
      feedback(together ? 'paste' : 'type');
      requestAnimationFrame(() => animations.current?.land(added, together));
    }
    if (next.length === length) check(next);
  };
  const valueNow = useRef('');

  const paste = async () => {
    input.current.focus();
    try {
      const code = onlyDigits(await navigator.clipboard.readText());
      if (code.length === length) change(code);
      else setNote(words.nothingToPaste(length));
    } catch {
      setNote(words.pasteBlocked);
    }
  };

  const resend = async () => {
    if (resendIn || sending || step === 'open') return;
    const old = valueNow.current;
    setSending(true);
    if (step === 'wrong') { setStep('typing'); setNote(''); }
    feedback('send');
    try {
      await Promise.all([latest.current.onResend?.(), animations.current?.swap()]);
      startResend(resendAfter);
      // The old code goes away. A code that was typed in the meantime stays.
      if (stepNow.current !== 'open' && ['', old].includes(valueNow.current)) {
        control.current?.abort();
        change('', { quiet: true });
        setStep((now) => (now === 'wait' ? now : 'typing'));
        setNote(words.sent);
        input.current?.focus({ preventScroll: true });
      }
    } catch (error) {
      console.warn('The new code was not sent:', error);
      setNote(words.notSent);
    }
    setSending(false);
  };

  // Click a box to change only that digit
  const pick = (event) => {
    const box = input.current.getBoundingClientRect();
    const at = Math.floor(((event.clientX - box.left) / box.width) * length);
    const from = Math.min(at, value.length);
    input.current.setSelectionRange(from, Math.min(from + 1, value.length));
    setActive(Math.min(from, length - 1));
  };

  useEffect(() => { if (step === 'wait' && !waitLeft) { setStep('typing'); setNote(''); } }, [step, waitLeft]);

  useLayoutEffect(() => {
    animations.current = createAnimations(root.current);
    animations.current.arrive();
    return () => {
      control.current?.abort();
      animations.current.stop();
      animations.current = null;
    };
  }, []);

  // Android Chrome can read the code from the message, after asking the person.
  useEffect(() => {
    if (!autoFill || !('OTPCredential' in window)) return undefined;
    const listening = new AbortController();
    navigator.credentials.get({ otp: { transport: ['sms'] }, signal: listening.signal })
      .then((message) => change(message.code))
      .catch(() => {}); // they said no, or typed it first
    return () => listening.abort();
  }, [autoFill]);

  return {
    root, input, value, step, note, active, resendIn, waitLeft, sending,
    change, paste, resend, pick, again: () => check(valueNow.current),
    follow: () => setActive(Math.min(input.current.selectionStart, length - 1)),
  };
}
