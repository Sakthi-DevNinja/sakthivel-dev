// Compares each new order with the one before, and plays what changed.
//
//   packed → onTheWay → near → delivered     a new time can come at any moment
//
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createAnimations } from './animations.js';
import { playSound, vibrate } from './feedback.js';
import { lateAfter, oldAfter, stops } from './settings.js';

const minutesBetween = (from, to) => (new Date(to) - new Date(from)) / 60000;

export function useOrderTracking({ order, onLeaveAtDoor, sound, vibration }) {
  const [now, setNow] = useState(Date.now);
  const [door, setDoor] = useState(Boolean(order.leaveAtDoor));
  const [problem, setProblem] = useState(false);
  const root = useRef(null);
  const animations = useRef(null);
  const before = useRef(null);

  const at = Math.max(0, stops.findIndex((stop) => stop.id === order.step));
  const { step } = order;
  const delivered = step === 'delivered';
  const lateBy = Math.round(minutesBetween(order.promisedAt ?? order.arrivesAt, order.arrivesAt));
  const late = lateBy >= lateAfter ? lateBy : 0;
  // A few seconds over 12 minutes is still "12 min", not 13
  const left = Math.ceil(minutesBetween(now, order.arrivesAt) - 0.1);
  const quiet = order.updatedAt && !delivered ? Math.floor(minutesBetween(order.updatedAt, now)) : 0;
  const along = delivered ? 1 : Math.min(1, (at + Math.min(1, Math.max(0, order.progress ?? 0))) / (stops.length - 1));

  const feedback = (name) => {
    if (sound) playSound(name);
    if (vibration) vibrate(name);
  };

  useEffect(() => {
    if (delivered) return undefined;
    setNow(Date.now());
    const timer = setInterval(() => setNow(Date.now()), 5000);
    return () => clearInterval(timer);
  }, [delivered, order]);

  useLayoutEffect(() => {
    animations.current = createAnimations(root.current);
    return () => { animations.current.stop(); before.current = null; };
  }, []);

  useLayoutEffect(() => {
    const last = before.current;
    before.current = { step, late };
    animations.current.go(step, late > 0 && !delivered, last?.step);
    if (!last) return;
    if (step !== last.step && step !== 'packed') feedback(step);
    else if (late > last.late) feedback('late');
  }, [step, late]);

  useEffect(() => { setDoor(Boolean(order.leaveAtDoor)); }, [order.leaveAtDoor]);
  const toggleDoor = async () => {
    const wanted = !door;
    setDoor(wanted);
    setProblem(false);
    feedback('tap');
    try {
      await onLeaveAtDoor(wanted);
    } catch (error) {
      console.warn('The door choice was not saved:', error);
      setDoor(!wanted);
      setProblem(true);
    }
  };

  return { root, at, along, left, late, delivered, quiet: quiet >= oldAfter ? quiet : 0, door, problem, toggleDoor };
}
