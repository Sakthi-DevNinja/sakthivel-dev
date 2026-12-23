// Every movement, made with GSAP (https://gsap.com).
// useCouponApply.js decides when each one plays.
import gsap from 'gsap';
import { show } from './settings.js';

const TORN = { rotation: -7, scale: 0.86 }; // how the torn end lies on the bill

export function createAnimations(root, feedback) {
  const find = (name) => root.querySelector(`.cpn-${name}`);
  const ticket = find('ticket');
  const amount = find('amount');
  const paper = ['paper', 'lines', 'sum'].map(find); // the bill without the torn end
  let pulling;
  let flying;

  const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // From the end of the ticket to its place on the bill
  const distance = () => {
    const from = find('place').getBoundingClientRect();
    const to = find('slot').getBoundingClientRect();
    return { x: from.left + from.width / 2 - to.left - to.width / 2, y: from.top + from.height / 2 - to.top - to.height / 2 };
  };

  const count = (from, to) => {
    const number = { now: from };
    return gsap.to(number, {
      now: to,
      duration: 0.7,
      ease: 'power2.out',
      onUpdate: () => { amount.textContent = show(Math.round(number.now)); },
      onComplete: () => { amount.textContent = show(to); },
    });
  };

  const finish = () => {
    pulling?.kill();
    flying?.progress(1);
  };

  return {
    // A picked ticket jumps up, and its code drops into the front ticket.
    pickUp(code) {
      if (calm()) return;
      const offer = root.querySelector(`[data-code="${CSS.escape(code)}"]`);
      gsap.fromTo(offer, { y: 0 }, { keyframes: [{ y: -14, duration: 0.14, ease: 'power2.out' }, { y: 0, duration: 0.4, ease: 'bounce.out' }], overwrite: true });
      gsap.fromTo(find('code'), { y: -20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.35, ease: 'back.out(2)', overwrite: true, clearProps: 'all' });
    },

    // While the shop checks the code, the end is pulled a little.
    pull() {
      finish();
      if (calm()) return;
      pulling = gsap.fromTo(
        find('stub'),
        { rotation: 0, x: 0 },
        { rotation: 2.4, x: 4, transformOrigin: '0% 100%', duration: 0.24, repeat: -1, yoyo: true, ease: 'sine.inOut' },
      );
    },

    shake() {
      finish();
      gsap.set(find('stub'), { clearProps: 'all' });
      if (calm()) return;
      gsap.fromTo(ticket, { x: -9, rotation: -1.2 }, { x: 0, rotation: 0, duration: 0.7, ease: 'elastic.out(1.5, 0.22)', overwrite: true, clearProps: 'all' });
    },

    tearOff(from, to) {
      finish();
      const stub = find('stub');
      const { x, y } = distance();
      gsap.set(stub, { ...TORN, x: 0, y: 0, transformOrigin: '50% 50%' });
      if (calm()) { feedback('land'); return; }
      amount.textContent = show(from);
      const number = count(from, to).pause();
      flying = gsap
        .timeline()
        .call(feedback, ['tear'], 0.01)
        .fromTo(stub, { x, y, rotation: 2, scale: 1 }, { x: x + 8, y: y + 3, rotation: 13, duration: 0.24, ease: 'power1.in' })
        .to(stub, { x: x + 4, y: y - 26, rotation: 21, scale: 1.1, duration: 0.24, ease: 'power2.out' })
        .to(stub, { x: 0, duration: 0.36, ease: 'power1.inOut' }, 'fall')
        .to(stub, { y: 0, ...TORN, duration: 0.36, ease: 'power2.in' }, 'fall')
        .call(feedback, ['land'], '>')
        .add(number.play(), '<')
        .fromTo(paper, { y: 7 }, { y: 0, duration: 0.5, ease: 'elastic.out(1.2, 0.4)', immediateRender: false, clearProps: 'transform' }, '<')
        .fromTo(find('before'), { opacity: 0 }, { opacity: 1, duration: 0.3, clearProps: 'opacity' }, '<');
      gsap.fromTo(ticket, { x: 0 }, { keyframes: [{ x: -7, duration: 0.24 }, { x: 0, duration: 0.6, ease: 'elastic.out(1.2, 0.4)' }], overwrite: true, clearProps: 'all' });
    },

    putBack(from, to) {
      const stub = find('stub');
      flying?.progress(1).kill();
      if (calm()) return;
      const { x, y } = distance();
      const number = count(from, to).pause();
      const pullAfter = pulling?.isActive() ? pulling.pause() : null;
      flying = gsap
        .timeline({ onComplete: () => pullAfter?.play() })
        .fromTo(stub, { x: -x, y: -y, ...TORN }, { x: 0, y: 0, rotation: 0, scale: 1, transformOrigin: '50% 50%', duration: 0.42, ease: 'back.out(1.25)', clearProps: 'all' })
        .add(number.play(), 0);
    },

    stop() {
      pulling?.kill();
      flying?.kill();
      gsap.killTweensOf([ticket, find('stub'), find('code'), ...paper, ...root.querySelectorAll('.cpn-offer')]);
    },
  };
}
