// The small picture of a file. A copy of it flies into the bin.
import { useId } from 'react';
import { fileType } from './files.js';

const SCENES = {
  picture: { sky: ['#78c2fb', '#ffe2c4'], far: '#5a86b5', near: '#2d5a7c' },
  video: { sky: ['#4a3f9e', '#f08a8a'], far: '#54408a', near: '#2f2557' },
};

export default function FilePicture({ name }) {
  const sky = useId();
  const { type, label } = fileType(name);
  const scene = SCENES[type];

  return (
    <span className="dwu-picture" data-type={type}>
      {scene ? (
        <svg className="dwu-scene" viewBox="0 0 40 50" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <linearGradient id={sky} x2="0" y2="1">
            <stop offset="0" stopColor={scene.sky[0]} />
            <stop offset="0.6" stopColor={scene.sky[1]} />
          </linearGradient>
          <path d="M0 0h40v50H0z" fill={`url(#${sky})`} />
          {type === 'picture' && <circle cx="28" cy="15" r="4.5" fill="#fff4d0" />}
          <path d="M0 31 11 18l8 9 6-6 15 14v15H0z" fill={scene.far} />
          <path d="M0 38 9 30l10 7 9-6 12 9v10H0z" fill={scene.near} />
        </svg>
      ) : (
        <span className="dwu-writing" />
      )}
      {type === 'video' && (
        <svg className="dwu-play" viewBox="0 0 16 16" aria-hidden="true"><path d="M5.5 3.8v8.4L12 8z" fill="#fff" /></svg>
      )}
      <b className="dwu-type">{label}</b>
    </span>
  );
}
