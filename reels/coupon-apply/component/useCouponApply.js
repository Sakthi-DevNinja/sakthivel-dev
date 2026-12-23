// What happens, and in which order:
//
//   typing → checking ─→ applied ─→ typing (Remove)
//                └─ wrong code, too small an order, no connection ─→ refused ─→ typing
//
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createAnimations } from './animations.js';
import { playSound, vibrate } from './feedback.js';
import { words } from './settings.js';

export function useCouponApply({ lines, onApply, onChange, sound, vibration }) {
  const [step, setStep] = useState('typing');
  const [code, setCode] = useState('');
  const [note, setNote] = useState('');
  const [saves, setSaves] = useState(0);
  const root = useRef(null);
  const animations = useRef(null);

  const fullTotal = lines.reduce((sum, line) => sum + line.amount, 0);
  const total = step === 'applied' ? Math.max(0, fullTotal - saves) : fullTotal;

  // Answers come later, so they read the newest values from here.
  const latest = useRef({});
  useLayoutEffect(() => { latest.current = { step, sound, vibration }; });

  const goTo = (next) => {
    latest.current.step = next; // right away, so a double click cannot check twice
    setStep(next);
  };

  const feedback = (name) => {
    if (latest.current.sound) playSound(name);
    if (latest.current.vibration) vibrate(name);
  };

  useLayoutEffect(() => {
    animations.current = createAnimations(root.current, feedback);
    return () => {
      animations.current.stop();
      animations.current = null;
    };
  }, []);

  // React has already moved the end of the ticket. Now it flies there from its old place.
  const before = useRef({ step, total });
  useLayoutEffect(() => {
    const last = before.current;
    before.current = { step, total };
    if (last.step === step && last.total === total) return;
    if (step === 'checking') animations.current.pull();
    if (step === 'refused') animations.current.shake();
    if (step === 'applied') animations.current.tearOff(last.total, total);
    if (last.step === 'applied') animations.current.putBack(last.total, total);
  }, [step, total]);

  // Keyboard users stay on the ticket, and a mistyped code can be corrected at once.
  const wasTyping = useRef(false);
  useEffect(() => {
    if (!wasTyping.current || !['applied', 'refused'].includes(step)) return;
    root.current.querySelector(step === 'applied' ? '.cpn-remove' : '.cpn-code').focus({ preventScroll: true });
  }, [step]);

  const type = (text) => {
    setCode(text.toUpperCase().replace(/\s/g, ''));
    setNote('');
    goTo('typing');
  };

  const apply = async (wanted) => {
    if (!wanted || latest.current.step === 'checking') return;
    const input = root.current.querySelector('.cpn-code');
    wasTyping.current = document.activeElement === input || document.activeElement?.className === 'cpn-apply';
    if (document.activeElement === input) input.blur(); // closes the keyboard on phones, so the bill is visible
    setNote('');
    goTo('checking');
    feedback('check');
    let answer;
    try {
      answer = await onApply(wanted);
    } catch (error) {
      console.error('The coupon could not be checked:', error);
      answer = { problem: words.noConnection };
    }
    if (!animations.current) return; // no longer on the page
    if (answer.problem) {
      setNote(answer.problem);
      goTo('refused');
      feedback('refused');
      return;
    }
    setSaves(answer.saves);
    goTo('applied');
    onChange?.({ code: wanted, saves: answer.saves, total: Math.max(0, fullTotal - answer.saves) });
  };

  const pick = (wanted) => {
    const now = latest.current.step;
    if (now === 'checking' || (now === 'applied' && wanted === code)) return;
    feedback('pick');
    setCode(wanted);
    animations.current.pickUp(wanted);
    apply(wanted);
  };

  const remove = (event) => {
    feedback('remove');
    type('');
    onChange?.({ code: null, saves: 0, total: fullTotal });
    if (event.detail === 0) root.current.querySelector('.cpn-code').focus({ preventScroll: true }); // pressed with a key
  };

  return { root, step, code, note, saves, total, fullTotal, type, apply, pick, remove };
}
