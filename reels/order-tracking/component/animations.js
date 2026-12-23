// The movements made with GSAP (https://gsap.com).
import gsap from 'gsap';

const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const speeds = { packed: 0, onTheWay: 1, near: 0.6, delivered: 0 };

export function createAnimations(root) {
  const find = (name) => root.querySelector(`.trk-${name}`);
  const all = (name) => root.querySelectorAll(`.trk-${name}`);
  const ride = { speed: 0 };
  let story;

  // Everything that moves while riding. They share one speed.
  const forever = { repeat: -1, ease: 'none', paused: true };
  const moving = calm() ? [] : [
    gsap.fromTo(find('city'), { xPercent: 0 }, { xPercent: -25, duration: 34, ...forever }),
    gsap.fromTo(find('street'), { xPercent: 0 }, { xPercent: -25, duration: 7, ...forever }),
    ...[...all('wheel')].map((wheel) => gsap.to(wheel, { rotation: 360, svgOrigin: `${wheel.dataset.x} 340`, duration: 0.7, ...forever })),
    gsap.to(find('body'), { keyframes: { y: [0, -4, 0, -2, 0] }, duration: 0.62, ...forever }),
    gsap.to(find('head'), { keyframes: { y: [0, 2, 0] }, duration: 0.62, ...forever }),
    ...[...all('puff')].map((puff, i) => gsap.fromTo(puff, { x: 0, y: 0, scale: 0.3, opacity: 0.6 }, { x: '-2.4em', y: '-0.8em', scale: 1.2, opacity: 0, duration: 1, delay: i * 0.33, repeat: -1, ease: 'power1.out', paused: true })),
  ];
  const drive = () => moving.forEach((one) => { one.paused(ride.speed < 0.01); one.timeScale(Math.max(0.01, ride.speed)); });
  const smoke = () => { find('puffs').style.opacity = Math.min(1, ride.speed * 2); };
  const update = () => { drive(); smoke(); };

  // The shop stays behind on the left, the home comes from the right
  const shopAway = () => -root.offsetWidth;
  const homeAway = () => root.offsetWidth;
  const parked = { x: 0, scale: 0.84, transformOrigin: '0% 100%' };
  const riding = { x: 0, scale: 1, transformOrigin: '0% 100%' };

  return {
    // Shows a step. `from` is the step before, or nothing on the first render.
    go(step, late, from) {
      const speed = speeds[step] * (late ? 0.5 : 1);
      const jump = calm() || !from || from === step;
      story?.progress(1).kill();
      story = gsap.timeline();

      if (jump) {
        gsap.set(find('shop'), { x: step === 'packed' ? 0 : shopAway(), autoAlpha: step === 'packed' ? 1 : 0 });
        gsap.set(find('home'), { x: step === 'delivered' ? 0 : homeAway(), autoAlpha: step === 'delivered' ? 1 : 0 });
        gsap.set(find('mover'), step === 'delivered' ? parked : riding);
        gsap.set(find('parcel'), { autoAlpha: step === 'delivered' ? 1 : 0 });
        if (step === 'delivered') { gsap.set(find('flap-left'), { rotation: -125, svgOrigin: '20 88' }); gsap.set(find('flap-right'), { rotation: 125, svgOrigin: '120 88' }); }
        if (calm()) return;
        story.to(ride, { speed, duration: from ? 0.9 : 0.01, ease: 'power2.out', onUpdate: update });
        if (!from) story.from(find('mover'), { x: -root.offsetWidth * 0.6, duration: 1.1, ease: 'power3.out' }, 0);
        return;
      }

      if (step === 'delivered') {
        const parcel = find('parcel');
        gsap.set(parcel, { autoAlpha: 0, x: 0, y: 0 });
        story
          .to(ride, { speed: 0, duration: 1, ease: 'power2.out', onUpdate: update }, 0)
          .set(find('home'), { autoAlpha: 1 }, 0)
          .to(find('home'), { x: 0, duration: 1, ease: 'power2.out' }, 0)
          .to(find('mover'), { ...parked, duration: 1, ease: 'power2.inOut' }, 0)
          .to(find('body'), { rotation: 2.2, svgOrigin: '410 340', duration: 0.18, ease: 'power2.out', yoyo: true, repeat: 1 }, 0.72)
          .to(find('lid'), { rotation: -62, svgOrigin: '24 88', duration: 0.24, ease: 'back.out(2)' }, 0.72)
          .add(() => {
            const start = find('box-place').getBoundingClientRect();
            const end = parcel.getBoundingClientRect();
            const x = start.left + start.width / 2 - end.left - end.width / 2;
            const y = start.top + start.height / 2 - end.top - end.height / 2;
            gsap.set(parcel, { autoAlpha: 1 });
            gsap.timeline()
              .fromTo(parcel, { x }, { x: 0, duration: 0.52, ease: 'none' }, 0)
              .fromTo(parcel, { y }, { keyframes: [{ y: Math.min(y, 0) - end.height * 0.9, duration: 0.22, ease: 'power2.out' }, { y: 0, duration: 0.3, ease: 'power2.in' }] }, 0)
              .fromTo(parcel, { rotation: -16, scale: 0.7 }, { rotation: 0, scale: 1, duration: 0.5, ease: 'power1.out' }, 0)
              .fromTo(parcel, { scaleY: 1, scaleX: 1 }, { keyframes: { scaleY: [0.84, 1.05, 1], scaleX: [1.1, 0.97, 1] }, duration: 0.34, immediateRender: false }, 0.52);
          }, 0.8)
          .to(find('lid'), { rotation: 0, svgOrigin: '24 88', duration: 0.24, ease: 'power2.in' }, 1.3)
          .to(find('door'), { scaleX: 0.16, svgOrigin: '166 172', duration: 0.5, ease: 'power2.inOut' }, 1.2)
          .fromTo(find('flap-left'), { rotation: 0, svgOrigin: '20 88' }, { rotation: -125, duration: 0.4, ease: 'back.out(1.6)' }, 1.66)
          .fromTo(find('flap-right'), { rotation: 0, svgOrigin: '120 88' }, { rotation: 125, duration: 0.4, ease: 'back.out(1.6)' }, 1.66)
          .fromTo(find('coin'), { y: 60, scale: 0.4, transformOrigin: '50% 50%' }, { y: 0, scale: 1, duration: 0.6, ease: 'back.out(1.9)' }, 1.74);
        return;
      }

      gsap.set(find('parcel'), { autoAlpha: 0 });
      if (step === 'onTheWay') story.to(find('scooter'), { keyframes: { rotation: [0, -4, 0] }, transformOrigin: '22% 92%', duration: 0.7, ease: 'power2.out' }, 0.1);
      story
        .to(ride, { speed, duration: 1.4, ease: 'power2.inOut', onUpdate: update }, 0)
        .to(find('shop'), { x: step === 'packed' ? 0 : shopAway(), duration: 1.6, ease: 'power2.in' }, 0)
        .set(find('shop'), { autoAlpha: step === 'packed' ? 1 : 0 }, step === 'packed' ? 0 : 1.6)
        .to(find('home'), { x: homeAway(), duration: 0.6 }, 0)
        .to(find('mover'), { ...riding, duration: 0.6 }, 0);
    },

    stop() {
      story?.kill();
      moving.forEach((one) => one.kill());
      gsap.killTweensOf([ride, ...root.querySelectorAll('*')]);
    },
  };
}
