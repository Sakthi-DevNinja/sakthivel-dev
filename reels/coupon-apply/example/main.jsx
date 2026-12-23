import { useState } from 'react';
import { createRoot } from 'react-dom/client';
import CouponApply from '../component/CouponApply.jsx';
import AutoPlay from './AutoPlay.jsx';
import './page.css';

const lines = [
  { label: 'Canvas sneakers', amount: 1899 },
  { label: 'Cotton socks, 3 pairs', amount: 299 },
  { label: 'Delivery', amount: 99 },
];
const items = 1899 + 299;

const offers = [
  { code: 'MEGA500', title: '₹500 off above ₹2,500' },
  { code: 'SAVE20', title: '20% off your order' },
];

// Pretends to be the shop. In your app, your server checks the code.
// Open the page with ?fail to see what happens without a connection.
async function checkCoupon(code) {
  await new Promise((done) => { setTimeout(done, 1000); });
  if (window.location.search === '?fail') throw new Error('No connection');
  if (code === 'SAVE20') return { saves: Math.round(items * 0.2) };
  if (code === 'MEGA500') return { problem: `Add ₹${2500 - items} more to use this` };
  return { problem: 'We do not have this code' };
}

function Example() {
  const [round, setRound] = useState(0);
  return (
    <>
      <CouponApply key={round} lines={lines} offers={offers} onApply={checkCoupon} />
      {window.location.search === '?demo' && <AutoPlay onEnd={() => setRound((n) => n + 1)} />}
    </>
  );
}

createRoot(document.getElementById('page')).render(<Example />);
