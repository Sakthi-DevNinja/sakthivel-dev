// What happens to each file:
//
//   waiting → uploading → done
//                │ ↑
//                ├─┴─ offline  no internet: continues by itself
//                ├─┴─ paused   by the person
//                └─── refused  the server said no: { problem }
//
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createAnimations } from './animations.js';
import { playSound, vibrate } from './feedback.js';
import { showSize, TOGETHER, words } from './settings.js';

let count = 0;

const fits = (file, accept) =>
  !accept || accept.split(',').map((type) => type.trim().toLowerCase()).some((type) => {
    if (type.startsWith('.')) return file.name.toLowerCase().endsWith(type);
    if (type.endsWith('/*')) return file.type.startsWith(type.slice(0, -1));
    return file.type === type;
  });

export function useFileUpload(options) {
  const [files, setFiles] = useState([]);
  const [note, setNote] = useState('');
  const root = useRef(null);
  const animations = useRef(null);
  const jobs = useRef([]); // the real list. `files` is a copy of it for React
  const offline = useRef(false);

  // Uploads run for a long time, so they read the newest options from here.
  const latest = useRef(options);
  useLayoutEffect(() => { latest.current = options; });

  const feedback = (name) => {
    if (latest.current.sound) playSound(name);
    if (latest.current.vibration) vibrate(name);
  };

  const publish = () => {
    if (!animations.current) return; // no longer on the page
    setFiles(jobs.current.map(({ key, file, name, size, sent, step, problem, mark }) => ({ key, file, name, size, sent, step, problem, mark })));
  };

  const stop = (job, step, problem = '') => {
    job.control?.abort();
    clearTimeout(job.timer);
    Object.assign(job, { step, problem });
  };

  const send = async (job) => {
    const control = new AbortController();
    const { signal } = control;
    clearTimeout(job.timer);
    job.control = control;
    if (job.step !== 'offline') job.step = 'uploading'; // it stays offline until the server really answers
    const { file } = job;

    try {
      // The server says how much it already has, so nothing is sent twice.
      const start = await latest.current.onStart({ file, id: job.id, signal });
      if (signal.aborted) return;
      if (start.problem) { refuse(job, start.problem); return; }
      if (job.step === 'offline') feedbackOnce('back');
      Object.assign(job, { id: start.id, sent: start.received ?? 0, step: 'uploading' });
      publish();

      while (job.sent < job.size) {
        const part = file.slice(job.sent, job.sent + latest.current.partSize);
        const answer = await latest.current.onPart({ id: job.id, file, part, start: job.sent, signal });
        if (signal.aborted) return;
        if (answer?.problem) { refuse(job, answer.problem); return; }
        job.sent += part.size;
        job.tries = 0;
        publish();
      }
      job.step = 'done';
      feedback('done');
      latest.current.onDone?.({ id: job.id, file });
      next();
    } catch (error) {
      if (signal.aborted) return;
      console.warn('Upload stopped, it will try again:', error);
      goOffline(job);
      publish();
    }
  };

  const refuse = (job, problem) => {
    stop(job, 'refused', problem);
    feedback('refused');
    next();
  };

  const goOffline = (job) => {
    if (job.step !== 'offline') feedbackOnce('lost');
    stop(job, 'offline');
    job.mark = job.sent / job.size; // the place where it stopped
    // The browser tells us when the internet is back. If only the server is away, ask again after 1, 2, 4… seconds.
    if (!offline.current) job.timer = setTimeout(send, Math.min(15000, 1000 * 2 ** job.tries++), job);
  };

  // Three files stop together but sound like one.
  const lastTime = useRef({});
  const feedbackOnce = (name) => {
    if (Date.now() - (lastTime.current[name] ?? -1000) > 400) feedback(name);
    lastTime.current[name] = Date.now();
  };

  const next = () => {
    let free = TOGETHER - jobs.current.filter((job) => job.step === 'uploading').length;
    for (const job of jobs.current) {
      if (free > 0 && job.step === 'waiting') { free--; send(job); }
    }
    publish();
  };

  const add = (list) => {
    const { accept, maxSize, maxFiles } = latest.current;
    const problems = [];
    const good = [...list].filter((file) => {
      if (!fits(file, accept)) problems.push(words.wrongType(file.name));
      else if (file.size > maxSize) problems.push(words.tooBig(file.name, showSize(maxSize)));
      else return true;
      return false;
    });
    const room = Math.max(0, maxFiles - jobs.current.length);
    if (good.length > room) problems.push(words.tooMany(maxFiles));
    const added = good.slice(0, room).map((file) => ({ key: `f${++count}`, file, name: file.name, size: file.size, sent: 0, step: 'waiting', problem: '', tries: 0 }));

    setNote(problems.join(' '));
    if (problems.length) feedback('refused');
    if (!added.length) return;
    jobs.current.push(...added);
    if (!problems.length) feedback('add');
    next();
  };

  const find = (key) => jobs.current.find((job) => job.key === key);

  const pause = (key) => {
    stop(find(key), 'paused');
    feedback('pause');
    next();
  };

  const resume = (key) => {
    const job = find(key);
    job.tries = 0;
    stop(job, 'waiting');
    feedback('back');
    next();
  };

  const remove = (key) => {
    const job = find(key);
    const at = jobs.current.indexOf(job);
    stop(job, job.step);
    jobs.current.splice(at, 1);
    latest.current.onRemove?.({ id: job.id, file: job.file });
    feedback('remove');
    setNote('');
    next();
    // Keyboard users stay in the list
    const near = jobs.current[at] ?? jobs.current[at - 1];
    const button = near && root.current.querySelector(`[data-key="${near.key}"] .upl-remove`);
    (button ?? root.current.querySelector('.upl-input')).focus({ preventScroll: true });
  };

  useLayoutEffect(() => {
    animations.current = createAnimations(root.current);
    return () => {
      animations.current.stop();
      animations.current = null;
    };
  }, []);

  useEffect(() => {
    offline.current = !navigator.onLine;
    const lost = () => {
      offline.current = true;
      jobs.current.filter((job) => job.step === 'uploading').forEach(goOffline);
      publish();
    };
    const back = () => {
      offline.current = false;
      jobs.current.filter((job) => job.step === 'offline').forEach((job) => { job.tries = 0; send(job); });
    };
    window.addEventListener('offline', lost);
    window.addEventListener('online', back);
    return () => {
      window.removeEventListener('offline', lost);
      window.removeEventListener('online', back);
      jobs.current.forEach((job) => stop(job, 'paused'));
    };
  }, []);

  // The bars and the papers follow the numbers.
  const before = useRef([]);
  useLayoutEffect(() => {
    const old = new Map(before.current.map((file) => [file.key, file]));
    before.current = files;
    const added = files.filter((file) => !old.has(file.key));
    if (added.length) animations.current.dropIn(added.map((file) => file.key));
    files.forEach((file) => {
      const last = old.get(file.key);
      if (file.step !== last?.step || file.sent !== last?.sent) {
        animations.current.fill(file.key, file.step === 'done' ? 1 : file.sent / (file.size || 1), file.step);
      }
    });
  }, [files]);

  return { root, files, note, add, pause, resume, remove };
}
