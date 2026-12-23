// Every movement of the card, made with GSAP (https://gsap.com).
// useExportReport.js decides when each one plays.
import gsap from 'gsap';

const LINES = 9; // how many times the printer sounds on one page
const CORNER = 110; // from the right edge of the window to the download icon of the browser

export function createAnimations(card, feedback) {
  const find = (name) => card.querySelector(`.exr-${name}`);
  const printer = find('printer');
  const paper = find('paper-place');
  const check = find('paper-check');
  const feed = find('feed');
  const progress = { shown: 0 }; // 0 is nothing, 1 is the whole page
  let line = 0;
  let filling;
  let humming;
  let playing;
  let waiting;
  let copy; // the paper while it flies away

  const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // The paper, the small screen and the ring all follow the same number.
  const draw = () => {
    const { shown } = progress;
    const percent = `${Math.round(shown * 100)}%`;
    gsap.set(paper, { y: (shown - 1) * (paper.offsetHeight + 4) });
    gsap.set(feed, { y: shown * 26 });
    find('screen').textContent = percent;
    if (find('ring-done')) {
      find('ring-done').style.strokeDashoffset = 1 - shown;
      find('percent').textContent = percent;
    }
    const nextLine = Math.floor(shown * LINES);
    if (nextLine > line && shown < 1) feedback('line');
    line = nextLine;
  };

  const fillTo = (shown, seconds, ease, onComplete) => {
    filling?.kill();
    if (calm()) {
      progress.shown = shown;
      draw();
      onComplete?.();
      return;
    }
    filling = gsap.to(progress, { shown, duration: seconds, ease, onUpdate: draw, onComplete });
  };

  const stopHumming = () => {
    humming?.kill();
    gsap.set(printer, { x: 0, y: 0 });
  };

  const squash = () =>
    gsap.fromTo(
      printer,
      { scaleX: 1.05, scaleY: 0.95 },
      { scaleX: 1, scaleY: 1, transformOrigin: '50% 95%', duration: 0.5, ease: 'elastic.out(1.1, 0.4)', overwrite: 'auto' },
    );

  const play = (timeline) => {
    playing = timeline;
    // People who ask for less motion see the result at once.
    if (calm()) timeline.progress(1);
  };

  const removeCopy = () => {
    copy?.remove();
    copy = null;
  };

  const reset = () => {
    playing?.kill();
    removeCopy();
    waiting?.kill();
    progress.shown = 0;
    line = 0;
    gsap.set(paper, { x: 0, scale: 1, rotation: 0, opacity: 1 });
    gsap.set(check, { scale: 0 });
    paper.parentElement.dataset.free = 'false';
    draw();
    find('screen').textContent = '';
  };

  const pressButton = (at) => [find('bottom'), { scale: 0.965 }, { scale: 1, duration: 0.5, ease: 'elastic.out(1.1, 0.4)' }, at];

  const flyToBrowser = () => {
    // A copy on top of the whole page, so nothing around the card can cut it off.
    const box = paper.getBoundingClientRect();
    const scale = card.getBoundingClientRect().width / card.offsetWidth;
    copy = paper.firstElementChild.cloneNode(true);
    copy.classList.add('exr-flying');
    copy.setAttribute('aria-hidden', 'true');
    copy.style.setProperty('--size', getComputedStyle(find('stage')).getPropertyValue('--size'));
    copy.style.width = `${paper.offsetWidth}px`;
    copy.style.fontFamily = getComputedStyle(card).fontFamily;
    document.body.append(copy);

    const start = { x: box.left + box.width / 2 - paper.offsetWidth / 2, y: box.top + box.height / 2 - paper.offsetHeight / 2 };
    const end = { x: window.innerWidth - CORNER - paper.offsetWidth / 2, y: -paper.offsetHeight };
    gsap.set(copy, { ...start, scale: scale * gsap.getProperty(paper, 'scale'), rotation: gsap.getProperty(paper, 'rotation') });
    gsap.set(paper, { opacity: 0 });
    play(
      gsap
        .timeline({ onComplete: removeCopy })
        .fromTo(...pressButton(0))
        // a small step back, then away in a curve
        .to(copy, { x: start.x - 12, y: start.y + 20, rotation: -13, duration: 0.2, ease: 'power2.out' }, 0)
        .to(copy, { x: end.x, duration: 0.86, ease: 'power1.in' }, 0.2)
        .to(copy, { y: end.y, duration: 0.86, ease: 'power2.in' }, 0.2)
        .to(copy, { scale: scale * 0.36, rotation: 22, duration: 0.86, ease: 'power1.in' }, 0.2),
    );
  };

  const dropIntoButton = () => {
    const scale = card.getBoundingClientRect().width / card.offsetWidth;
    const from = paper.getBoundingClientRect();
    const to = find('bottom').getBoundingClientRect();
    const distance = (to.top + to.height / 2 - from.top - from.height / 2) / scale;
    play(
      gsap
        .timeline()
        .to(paper, { y: `+=${distance}`, duration: 0.42, ease: 'power2.in' })
        .to(paper, { scale: 0.24, rotation: 4, duration: 0.42, ease: 'power2.in' }, 0)
        .to(paper, { opacity: 0, duration: 0.08 }, 0.36)
        .fromTo(...pressButton(0.42)),
    );
  };

  reset();

  return {
    reset,

    start() {
      reset();
      draw();
      squash();
      if (calm()) return;
      humming = gsap.to(printer, { y: 0.9, x: 0.4, duration: 0.045, repeat: -1, yoyo: true, ease: 'none', delay: 0.3 });
      // Moves slowly by itself, so it never looks stuck between two updates.
      fillTo(0.88, 16, 'power2.out');
    },

    // share goes from 0 to 1. The last bit waits until the file is really there.
    moveTo(share) {
      const target = Math.min(share, 1) * 0.94;
      if (target > progress.shown) fillTo(target, 0.55, 'power1.inOut');
    },

    finish(whenReady) {
      fillTo(1, 0.4, 'power1.out', () => {
        stopHumming();
        paper.parentElement.dataset.free = 'true'; // the paper may now leave the slot
        whenReady();
        squash();
        const room = paper.offsetHeight;
        play(
          gsap
            .timeline()
            .to(paper, { y: room * 0.16, duration: 0.12, ease: 'power2.in' })
            .to(paper, { y: room * -0.5, scale: 1.2, rotation: -6, duration: 0.55, ease: 'back.out(1.7)' })
            .to(feed, { y: 0, duration: 0.4, ease: 'back.out(1.6)' }, 0.2)
            .to(check, { scale: 1, duration: 0.45, ease: 'back.out(2.4)' }, 0.38),
        );
      });
    },

    // Cancelled or failed: the paper goes back into the printer.
    goBack(whenDone, shake) {
      filling?.kill();
      stopHumming();
      const timeline = gsap.timeline({ onComplete: () => { reset(); whenDone?.(); } });
      if (shake) timeline.fromTo(printer, { x: -5 }, { x: 0, duration: 0.5, ease: 'elastic.out(1.4, 0.2)' });
      timeline.to(progress, { shown: 0, duration: 0.34, ease: 'power2.in', onUpdate: draw }, shake ? 0.25 : 0);
      play(timeline);
    },

    // On a computer the paper flies to the corner where the browser shows downloads.
    // Phones have no such corner, so there it drops into the Download button.
    takeAway(whenDone) {
      playing?.progress(1); // in case the paper is still jumping out
      if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) flyToBrowser();
      else dropIntoButton();
      waiting = gsap.delayedCall(2.1, whenDone);
    },

    stop() {
      [filling, humming, playing, waiting].forEach((animation) => animation?.kill());
      removeCopy();
    },
  };
}
