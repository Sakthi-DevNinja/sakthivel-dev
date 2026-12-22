// What happens, and in which order:
//
//   choosing → dropping → waiting ─→ deleted ───→ choosing
//                            └─ undo → returning ─→ choosing
//
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createAnimations } from './animations.js';
import { playSound, vibrate } from './feedback.js';

export function useDeleteWithUndo({ files, onDelete, undoSeconds, vibration }) {
  const [step, setStep] = useState('choosing');
  const [selected, setSelected] = useState([]); // file ids
  const [inBin, setInBin] = useState([]); // file ids
  const [soundOn, setSoundOn] = useState(true);
  const card = useRef(null);
  const undoButton = useRef(null);
  const animations = useRef(null);

  // Animations end later, so they read the newest values from here.
  const latest = useRef({});
  useLayoutEffect(() => { latest.current = { step, soundOn, vibration, onDelete }; });

  const goTo = (next) => {
    latest.current.step = next; // right away, so a double click cannot start a step twice
    setStep(next);
  };

  const feedback = (moment) => {
    if (latest.current.soundOn) playSound(moment);
    if (latest.current.vibration) vibrate(moment);
  };

  useLayoutEffect(() => {
    animations.current = createAnimations(card.current, feedback);
    return () => animations.current.stop();
  }, []);

  // The lid opens a little as soon as something is selected.
  useEffect(() => {
    if (step === 'choosing') animations.current.moveLid(selected.length ? 0.2 : 0);
  }, [step, selected.length]);

  const filesLeft = files.filter((file) => !inBin.includes(file.id));
  const allSelected = filesLeft.length > 0 && selected.length === filesLeft.length;

  const toggle = (id) => {
    if (step !== 'choosing') return;
    feedback('select');
    setSelected((ids) => (ids.includes(id) ? ids.filter((other) => other !== id) : [...ids, id]));
  };

  const toggleAll = () => {
    feedback('select');
    setSelected(allSelected ? [] : filesLeft.map((file) => file.id));
  };

  const startOver = () => {
    setInBin([]);
    goTo('choosing');
  };

  const moveToBin = () => {
    if (latest.current.step !== 'choosing' || !selected.length) return;
    const ids = files.filter((file) => selected.includes(file.id)).map((file) => file.id);
    goTo('dropping');
    setInBin(ids);
    setSelected([]);
    animations.current.dropIntoBin(ids, () => {
      goTo('waiting');
      animations.current.countDown(undoSeconds, () => deleteForGood(ids));
    });
  };

  const undo = () => {
    if (latest.current.step !== 'waiting') return;
    goTo('returning');
    feedback('undo');
    animations.current.bringBack(startOver);
  };

  const deleteForGood = (ids) => {
    goTo('deleted');
    feedback('deleted');
    animations.current.emptyBin(() => {
      startOver();
      latest.current.onDelete?.(ids);
    });
  };

  // Ctrl+Z, or Cmd+Z on a Mac, also brings the files back.
  useEffect(() => {
    if (step !== 'waiting') return;
    const onKeyDown = (event) => {
      if ((event.ctrlKey || event.metaKey) && !event.shiftKey && event.key.toLowerCase() === 'z') {
        event.preventDefault();
        undo();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [step]);

  // Keyboard users land on the Undo button.
  useEffect(() => {
    const focused = document.activeElement;
    if (step === 'waiting' && (focused === document.body || card.current.contains(focused))) {
      undoButton.current?.focus({ preventScroll: true });
    }
  }, [step]);

  return {
    card, undoButton,
    step, selected, inBin, filesLeft, allSelected, soundOn,
    toggle, toggleAll, moveToBin, undo,
    toggleSound: () => setSoundOn((on) => !on),
  };
}
