// What happens, and in which order:
//
//   choosing → making ─→ ready ─→ saved ─→ choosing
//                 ├─ cancel ─→ returning ─→ choosing
//                 └─ failed ─→ making (try again)
//
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createAnimations } from './animations.js';
import { playSound, vibrate } from './feedback.js';

export function useExportReport({ onExport, firstType, firstPeriod, vibration }) {
  const [step, setStep] = useState('choosing');
  const [type, setType] = useState(firstType);
  const [period, setPeriod] = useState(firstPeriod);
  const [file, setFile] = useState(null); // { name, size, url }
  const [soundOn, setSoundOn] = useState(true);
  const card = useRef(null);
  const mainButton = useRef(null); // Export, Cancel, Download or Try again
  const animations = useRef(null);
  const job = useRef(null); // stops the export that is running

  // Animations end later, so they read the newest values from here.
  const latest = useRef({});
  useLayoutEffect(() => { latest.current = { step, soundOn, vibration }; });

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
    return () => {
      animations.current.stop();
      job.current?.abort();
    };
  }, []);

  // Free the memory of a file that is no longer needed.
  useEffect(() => () => { if (file) setTimeout(() => URL.revokeObjectURL(file.url), 60_000); }, [file]);

  const choose = (set) => (value) => {
    if (step !== 'choosing' && step !== 'failed') return;
    feedback('select');
    set(value);
    goTo('choosing');
  };

  const startExport = async () => {
    if (latest.current.step !== 'choosing' && latest.current.step !== 'failed') return;
    const thisJob = new AbortController();
    job.current = thisJob;
    goTo('making');
    feedback('start');
    animations.current.start();
    try {
      const made = await onExport({
        type,
        period,
        signal: thisJob.signal,
        onProgress: (share) => { if (!thisJob.signal.aborted) animations.current.moveTo(share); },
      });
      if (thisJob.signal.aborted) return;
      if (!made) throw new Error('onExport must return a File or a Blob');
      animations.current.finish(() => {
        setFile({ name: made.name ?? 'report', size: made.size, url: URL.createObjectURL(made) });
        goTo('ready');
        feedback('ready');
      });
    } catch (error) {
      if (thisJob.signal.aborted) return;
      console.error('Export failed:', error);
      goTo('failed');
      feedback('failed');
      animations.current.goBack(null, true);
    }
  };

  const cancel = () => {
    if (latest.current.step !== 'making') return;
    job.current.abort();
    goTo('returning');
    feedback('cancel');
    animations.current.goBack(() => goTo('choosing'));
  };

  const startOver = () => {
    animations.current.reset();
    setFile(null);
    goTo('choosing');
  };

  // The browser saves the file by itself, because Download is a normal link.
  const download = () => {
    if (latest.current.step !== 'ready') return;
    goTo('saved');
    feedback('download');
    animations.current.takeAway(startOver);
  };

  // Keyboard users stay on the main button when it changes.
  const lastStep = useRef(step);
  useEffect(() => {
    if (lastStep.current === step) return;
    lastStep.current = step;
    if (document.activeElement === document.body) mainButton.current?.focus({ preventScroll: true });
  }, [step]);

  return {
    card, mainButton,
    step, type, period, file, soundOn,
    chooseType: choose(setType),
    choosePeriod: choose(setPeriod),
    startExport, cancel, download, startOver,
    toggleSound: () => setSoundOn((on) => !on),
  };
}
