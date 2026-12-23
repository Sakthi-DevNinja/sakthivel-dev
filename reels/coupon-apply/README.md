# Coupon apply

A coupon ticket on top of a bill. When the code works, the end of the ticket
tears off, lands on the bill and the total goes down. When it does not work,
the ticket says why.

## 1. See it

Double-click **open-me.html**. Nothing to install. Pick MEGA500 to see a coupon
that needs a bigger order, then pick SAVE20.

## 2. Put it in your React project

Install the one package it needs:

    npm install gsap

Copy the **component** folder into your project, then use it:

    import CouponApply from './component/CouponApply.jsx';

    const lines = [
      { label: 'Canvas sneakers', amount: 1899 },
      { label: 'Delivery', amount: 99 },
    ];
    const offers = [{ code: 'SAVE20', title: '20% off your order' }];

    async function checkCoupon(code) {
      const answer = await fetch(`/api/coupons/${encodeURIComponent(code)}`);
      if (!answer.ok) throw new Error('Could not check the coupon');
      return answer.json(); // { saves: 380 } or { problem: 'Add ₹302 more to use this' }
    }

    <CouponApply lines={lines} offers={offers} onApply={checkCoupon} />

Your server must check the coupon again when the order is paid. The component
only shows the answer.

In Next.js, add `'use client'` at the top of `CouponApply.jsx`.

## 3. Change it

| I want to change          | Open                            |
| ------------------------- | ------------------------------- |
| The colours               | top of `component/CouponApply.css` |
| The words or the currency | `component/settings.js`         |
| Sounds and vibration      | `component/settings.js`         |
| How things move           | `component/animations.js`       |

| Option      | Default  | What it does                                                 |
| ----------- | -------- | ------------------------------------------------------------ |
| `lines`     | required | The lines of the bill. The total is their sum                |
| `onApply`   | required | Checks a code. Returns `{ saves }` or `{ problem }`          |
| `offers`    | `[]`     | Tickets people can pick. Two or three look best              |
| `onChange`  | none     | Called with `{ code, saves, total }` after apply and remove  |
| `sound`     | `true`   | Small sounds                                                 |
| `vibration` | `true`   | Small vibrations. Android only, not on iPhones               |

## 4. What is in the folder

    open-me.html                 the finished component, ready to try
    component/                   copy this folder
      CouponApply.jsx              what you see on screen
      CouponApply.css              how it looks
      settings.js                  words, currency, sounds and vibrations
      useCouponApply.js            what happens after each click
      animations.js                how things move
      feedback.js                  plays the sounds
    example/                     a page that uses it (npm install, then npm start)

To see what happens without a connection, run the example and add `?fail` to
the address.

## Credit

Idea by Sakthivel S, built with AI-assisted development.
https://iamsakthi.in/components/coupon-apply/
Free to use in your own and client projects (MIT licence).
