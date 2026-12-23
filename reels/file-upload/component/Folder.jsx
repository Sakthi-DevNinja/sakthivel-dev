// The glass folder. Sample pictures stand in it until there are files.
// Then the real files sink into it while they upload.
import { useEffect, useId, useLayoutEffect, useRef } from 'react';
import { followPointer, moveFolder, openFolder } from './animations.js';
import { Icon, Picture, isPicture } from './Picture.jsx';

export default function Folder({ files, state }) {
  const folder = useRef(null);
  const before = useRef(null);
  const empty = state === 'empty';
  const sign = { offline: 'cut', done: 'check' }[state] ?? 'plus';

  useEffect(() => {
    const opening = openFolder(folder.current);
    const stopFollowing = followPointer(folder.current);
    return () => { opening?.revert(); stopFollowing(); };
  }, []);

  // The folder glides from its big place to its small place, and back.
  useLayoutEffect(() => {
    if (before.current) moveFolder(folder.current, before.current);
    return () => { before.current = folder.current?.getBoundingClientRect(); };
  }, [empty]);

  return (
    <span className="upl-folder" ref={folder} aria-hidden="true">
      <span className="upl-shadow" />
      <span className="upl-back" />
      <span className="upl-samples">
        <span className="upl-sample"><Photo /></span>
        <span className="upl-sample"><Video /></span>
        <span className="upl-sample"><Plan /></span>
      </span>
      <span className="upl-papers">
        {files.map((file, index) => file.step !== 'waiting' && (
          <span className="upl-paper" data-paper={file.key} data-place={index % 3} key={file.key}>
            <span className="upl-sheet" data-picture={isPicture(file.file)}><Picture file={file.file} /></span>
          </span>
        ))}
      </span>
      <span className="upl-front"><span className="upl-sign" key={sign}><Icon name={sign} /></span></span>
    </span>
  );
}

/* ---------- The three sample pictures. Change them to anything you like. ---------- */

function Photo() {
  const id = useId();
  return (
    <svg viewBox="0 0 120 150">
      <defs>
        <linearGradient id={`${id}s`} x2="0" y2="1"><stop stopColor="#3b2a86" /><stop offset="0.38" stopColor="#d8478f" /><stop offset="0.62" stopColor="#ff9a56" /><stop offset="0.8" stopColor="#ffe08a" /></linearGradient>
        <linearGradient id={`${id}w`} x2="0" y2="1"><stop stopColor="#ffb066" /><stop offset="0.5" stopColor="#c04a8c" /><stop offset="1" stopColor="#2b1f6b" /></linearGradient>
        <linearGradient id={`${id}a`} x2="0" y2="1"><stop stopColor="#8a3f97" /><stop offset="1" stopColor="#d86a8d" /></linearGradient>
        <linearGradient id={`${id}b`} x2="0" y2="1"><stop stopColor="#3d2273" /><stop offset="1" stopColor="#6d2f82" /></linearGradient>
        <radialGradient id={`${id}g`}><stop stopColor="#fff6cf" /><stop offset="0.3" stopColor="#ffe9a0" stopOpacity="0.7" /><stop offset="1" stopColor="#ffd070" stopOpacity="0" /></radialGradient>
      </defs>
      <path fill={`url(#${id}s)`} d="M0 0h120v104H0z" />
      <circle cx="70" cy="70" r="42" fill={`url(#${id}g)`} />
      <circle cx="70" cy="70" r="11" fill="#fffbe8" />
      <path fill="#fff" opacity="0.75" d="M22 20h.9v.9H22zM41 11h1.2v1.2H41zM92 14h1v1h-1zM104 31h1.2v1.2h-1.2zM60 24h.8v.8h-.8z" />
      <path fill={`url(#${id}a)`} d="M0 86l16-14 11 8 20-25 9 11 6-5 17 20 13-11 28 22v14H0z" />
      <path fill={`url(#${id}b)`} d="M0 98l20-11 15 7 14-8 20 10 18-12 33 14v8H0z" />
      <path fill={`url(#${id}w)`} d="M0 104h120v46H0z" />
      <path stroke="#fff3c4" strokeWidth="1.7" strokeLinecap="round" opacity="0.85" d="M58 109h25M62 115h15M55 121h26M65 127h11M60 134h18" />
      <path fill="#1d1449" d="M0 150v-22c10-6 22-5 34 3s22 14 30 19z" />
      <path fill="#1d1449" d="M12 130l7-26 7 27zM24 134l5-19 6 21z" />
    </svg>
  );
}

function Video() {
  const id = useId();
  return (
    <svg viewBox="0 0 120 150">
      <defs>
        <linearGradient id={`${id}s`} x2="0" y2="1"><stop stopColor="#1e9be0" /><stop offset="1" stopColor="#c8f1f6" /></linearGradient>
        <linearGradient id={`${id}l`} x2="0" y2="1"><stop stopColor="#8bd14f" /><stop offset="1" stopColor="#2c8b4b" /></linearGradient>
        <linearGradient id={`${id}d`} x2="0" y2="1"><stop stopColor="#3ea455" /><stop offset="1" stopColor="#0c5138" /></linearGradient>
      </defs>
      <path fill={`url(#${id}s)`} d="M0 0h120v150H0z" />
      <path fill="#fff" opacity="0.9" d="M14 34a8 8 0 0 1 14-5 10 10 0 0 1 19 4 6 6 0 0 1 1 12H16a6 6 0 0 1-2-11zM80 20a6 6 0 0 1 11-2 7 7 0 0 1 13 4 4 4 0 0 1 0 8H81a5 5 0 0 1-1-10z" />
      <path fill="#7fb9c9" d="M0 78l26-24 20 18 24-28 24 26 26-16v50H0z" />
      <path fill={`url(#${id}l)`} d="M0 92c24-20 52-18 74-6s34 8 46 0v64H0z" />
      <path fill="none" stroke="#1f7a45" strokeWidth="1.6" opacity="0.6" d="M0 100c26-18 50-15 72-4s34 9 48 1M0 109c26-17 50-13 72-3s34 9 48 1" />
      <path fill={`url(#${id}d)`} d="M0 122c30-20 60 6 120-14v42H0z" />
      <path fill="none" stroke="#8bd14f" strokeWidth="1.6" opacity="0.5" d="M0 130c30-18 62 6 120-13M0 139c30-17 62 6 120-12" />
      <circle cx="60" cy="50" r="17" fill="#fff" />
      <path fill="#12121a" d="M55 41.5v17l14-8.5z" />
    </svg>
  );
}

const Plan = () => (
  <svg viewBox="0 0 120 150">
    <path fill="#fff" d="M0 0h120v150H0z" />
    <path fill="#dbe8ff" d="M16 18h46v36H16zM62 60h42v44H62z" />
    <path fill="none" stroke="#1546c8" strokeWidth="3.4" d="M16 18h88v86H70M56 104H16V18M62 18v22M62 52v18M16 60h20M48 60h56M62 82v22" />
    <path fill="none" stroke="#5b86f0" strokeWidth="1.5" d="M36 60a12 12 0 0 1 12 12V60M56 104a14 14 0 0 1 14-14v14M24 26h16v20H24zM24 32h16M76 28h18v14H76zM80 86a7 7 0 1 0 14 0 7 7 0 1 0-14 0M22 90h16v8H22z" />
    <path stroke="#5b86f0" strokeWidth="1.3" d="M16 10h88M16 7v6M104 7v6M111 18v86M108 18h6M108 104h6" />
    <path stroke="#1c2b57" strokeWidth="4" strokeLinecap="round" d="M18 120h42" />
    <path stroke="#b9c3dc" strokeWidth="3" strokeLinecap="round" d="M18 131h76M18 140h54" />
  </svg>
);
