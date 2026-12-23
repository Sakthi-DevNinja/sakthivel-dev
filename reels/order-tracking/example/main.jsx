import { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import OrderTracking from '../component/OrderTracking.jsx';
import AutoPlay from './AutoPlay.jsx';
import './page.css';

const search = window.location.search;
const minutes = (n) => new Date(Date.now() + n * 60000);
const steps = ['packed', 'onTheWay', 'near', 'delivered'];
const left = { onTheWay: 12, near: 3, delivered: 0 };

const firstOrder = (time = minutes(18)) => ({
  step: 'packed',
  progress: 0.2,
  promisedAt: time,
  arrivesAt: time,
  times: { packed: minutes(-2) },
  rider: { name: 'Arun', phone: '+910000000000' },
  updatedAt: new Date(),
  leaveAtDoor: false,
});

// Pretends to be your server. In your app, these changes come from there.
const nextStep = (order) => {
  const step = steps[steps.indexOf(order.step) + 1];
  if (!step) return order;
  const late = order.arrivesAt - order.promisedAt;
  const arrivesAt = minutes(left[step] + (step === 'onTheWay' ? late / 60000 : 0));
  return { ...order, step, progress: 0.35, arrivesAt, promisedAt: new Date(arrivesAt - late), times: { ...order.times, [step]: new Date() }, updatedAt: new Date() };
};
const addDelay = (order) => ({ ...order, arrivesAt: new Date(+order.arrivesAt + 8 * 60000), reason: 'Heavy rain on the road', updatedAt: new Date() });

// Open the page with ?fail to see what happens without a connection.
async function saveDoor() {
  await new Promise((done) => { setTimeout(done, 500); });
  if (search === '?fail') throw new Error('No connection');
}

function Example() {
  const [order, setOrder] = useState(firstOrder);
  const [round, setRound] = useState(0);
  const again = () => { setOrder(firstOrder()); setRound((n) => n + 1); };
  const started = useRef(-1);

  // The rider leaves the shop after two seconds
  useEffect(() => {
    if (started.current === round) return undefined;
    const timer = setTimeout(() => { started.current = round; setOrder((now) => (now.step === 'packed' ? nextStep(now) : now)); }, 2200);
    return () => clearTimeout(timer);
  }, [round]);

  const done = order.step === 'delivered';
  const late = order.arrivesAt > order.promisedAt;
  return (
    <>
      <OrderTracking key={round} order={order} onLeaveAtDoor={saveDoor} />
      <div className="try">
        <button type="button" className="next" onClick={() => (done ? again() : setOrder(nextStep))}>{done ? 'Start again' : 'Next stop'}</button>
        <button type="button" className="delay" disabled={done || late} onClick={() => setOrder(addDelay)}>Add a delay</button>
      </div>
      {search === '?demo' && <AutoPlay onEnd={again} />}
    </>
  );
}

createRoot(document.getElementById('page')).render(<Example />);
