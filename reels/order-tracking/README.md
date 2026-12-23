# Order tracking

A delivery scooter rides through the city, and the road below it is the
progress line. When the order is late, it starts to rain and the new time is
shown next to the old one. At the end the parcel jumps out at the door.

Works on every screen: the time is above the scooter on phones and tablets, and
beside it on computers. It follows the space you give it, so it also fits in a
sidebar.

## 1. See it

Double-click **open-me.html**. Nothing to install. Press "Next stop" or
"Add a delay".

## 2. Put it in your React project

Install the one package it needs:

    npm install gsap

Copy the **component** folder into your project, then use it:

    import { useEffect, useState } from 'react';
    import OrderTracking from './component/OrderTracking.jsx';

    function MyOrder({ id }) {
      const [order, setOrder] = useState(null);

      // Ask your server every 15 seconds
      useEffect(() => {
        const ask = () => fetch(`/api/orders/${id}`)
          .then((answer) => (answer.ok ? answer.json() : Promise.reject()))
          .then(setOrder)
          .catch(() => {}); // the old news stays, with "Last update 3 min ago"
        ask();
        const timer = setInterval(ask, 15000);
        return () => clearInterval(timer);
      }, [id]);

      return order && <OrderTracking order={order} />;
    }

Your server sends the newest state of the order. The component finds out what
changed and plays it:

    {
      "step": "onTheWay",
      "progress": 0.4,
      "promisedAt": "2027-01-21T19:40:00+05:30",
      "arrivesAt": "2027-01-21T19:48:00+05:30",
      "reason": "Heavy rain on the road",
      "times": { "packed": "2027-01-21T19:12:00+05:30", "onTheWay": "2027-01-21T19:25:00+05:30" },
      "rider": { "name": "Arun", "phone": "+910000000000" },
      "updatedAt": "2027-01-21T19:30:00+05:30"
    }

| In `order`    | What it is                                                              |
| ------------- | ----------------------------------------------------------------------- |
| `step`        | `packed`, `onTheWay`, `near` or `delivered`                             |
| `arrivesAt`   | The time you expect now. When it is delivered, the real time            |
| `promisedAt`  | The first time you gave. Two minutes later or more is shown as late     |
| `reason`      | Why it is late, in a few words                                          |
| `progress`    | How far it is to the next stop, from 0 to 1                             |
| `times`       | When each stop was reached                                              |
| `rider`       | `name` and `phone`. Without a phone there is no Call button             |
| `updatedAt`   | When you last heard from the rider. After two minutes people see it     |
| `leaveAtDoor` | `true` when people asked for it before                                  |

Only `step` and `arrivesAt` are needed. In Next.js, add `'use client'` at the
top of `OrderTracking.jsx`.

## 3. Change it

| I want to change        | Open                                              |
| ----------------------- | ------------------------------------------------- |
| The colours             | top of `component/OrderTracking.css`              |
| The words and the stops | `component/settings.js`                           |
| Sounds and vibration    | `component/settings.js`                           |
| The scooter             | `component/Scooter.jsx`                           |
| The city, shop and home | `component/Scene.jsx`                             |
| When the layout changes | `@container` in `component/OrderTracking.css`     |

| Option          | Default         | What it does                                                    |
| --------------- | --------------- | --------------------------------------------------------------- |
| `order`         | required        | The newest state of the order                                   |
| `onLeaveAtDoor` | none            | Shows "Leave at my door". Gets `true` or `false`, save it       |
| `locale`        | the browser's   | How the time is written, for example `en-IN`                    |
| `sound`         | `true`          | Small sounds                                                    |
| `vibration`     | `true`          | Small vibrations. Android only, not on iPhones                  |

If `onLeaveAtDoor` throws an error, the tick goes back and people can try
again. Browsers play sounds only after the first tap on the page.

## 4. What is in the folder

    open-me.html                 the finished component, ready to try
    component/                   copy this folder
      OrderTracking.jsx            what you see on screen
      Scooter.jsx                  the scooter and its rider
      Scene.jsx                    the city, the shop, the home and the parcel
      OrderTracking.css            how it looks, on every screen
      settings.js                  words, sounds and vibrations
      useOrderTracking.js          what happens when the order changes
      animations.js                how things move
      feedback.js                  plays the sounds
    example/                     a page that uses it (npm install, then npm start)

To see what happens when a choice is not saved, run the example and add `?fail`
to the address.

## Credit

Idea by Sakthivel S, built with AI-assisted development.
https://iamsakthi.in/components/order-tracking/
Free to use in your own and client projects (MIT licence).
