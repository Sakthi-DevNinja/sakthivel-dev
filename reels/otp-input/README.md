# OTP input

A code input with a paper envelope. Paste the code and the numbers jump out of
the envelope into the boxes. A wrong code falls out again and says how many
tries are left. The right code closes the envelope with a green seal.

Works on every screen: the envelope is above the code on phones and tablets,
and beside it on computers. It follows the space you give it, so it also fits
in a dialog.

## 1. See it

Double-click **open-me.html**. Nothing to install. Press "From Messages" for
the right code, or try a wrong one.

## 2. Put it in your React project

Install the one package it needs:

    npm install gsap

Copy the **component** folder into your project, then use it:

    import OtpInput from './component/OtpInput.jsx';

    // Runs by itself when the last digit is in
    async function onCheck(code) {
      const answer = await fetch('/api/code/check', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code }),
      });
      if (!answer.ok) throw new Error('No answer');
      return answer.json(); // {} when it is right, { problem: '2 tries left' } when it is wrong
    }

    <OtpInput
      sentTo="+91 98••• ••210"
      onCheck={onCheck}
      onResend={() => fetch('/api/code/send', { method: 'POST' })}
      onDone={() => openTheAccount()}
    />

**Your server decides.** Make the code there, check it there, and stop after a
few wrong tries. Never send the right code to the browser.

In Next.js, add `'use client'` at the top of `OtpInput.jsx`.

## 3. Change it

| I want to change          | Open                             |
| ------------------------- | -------------------------------- |
| The colours               | top of `component/OtpInput.css`  |
| The words                 | `component/settings.js`          |
| Sounds and vibration      | `component/settings.js`          |
| The envelope              | `component/Envelope.jsx`         |
| When the layout changes   | `@container` in `component/OtpInput.css` |

| Option            | Default  | What it does                                                     |
| ----------------- | -------- | ---------------------------------------------------------------- |
| `onCheck`         | required | Gets the code. Return `{ problem }` when it is wrong             |
| `onResend`        | none     | Sends a new code. Throw an error if it was not sent              |
| `onDone`          | none     | Called after the envelope is closed, for example to go on        |
| `sentTo`          | none     | The phone number or email. Hide a part of it                     |
| `onChangeAddress` | none     | Shows a "Change" link on the letter                              |
| `length`          | `6`      | How many digits, from 4 to 8                                     |
| `resendAfter`     | `30`     | Seconds until people can ask for a new code                      |
| `autoFill`        | `true`   | Android Chrome can read the code from the message                |
| `sound`           | `true`   | Small sounds                                                     |
| `vibration`       | `true`   | Small vibrations. Android only, not on iPhones                   |

To stop new tries for a while, return `{ problem, wait: 30 }` from `onCheck`.
If `onCheck` throws an error, the code stays and people can check again.

**Automatic filling:** iPhones suggest the code above the keyboard. For
Android Chrome your site needs https, and the last line of the message must be
your address and the code: `@example.com #482913`.

## 4. What is in the folder

    open-me.html                 the finished component, ready to try
    component/                   copy this folder
      OtpInput.jsx                 what you see on screen
      Envelope.jsx                 the envelope, the letter and the seal
      OtpInput.css                 how it looks, on every screen
      settings.js                  words, sounds and vibrations
      useOtpInput.js               what happens to the code
      animations.js                how things move
      feedback.js                  plays the sounds
    example/                     a page that uses it (npm install, then npm start)

To see what happens without a connection, run the example and add `?fail` to
the address.

## Credit

Idea by Sakthivel S, built with AI-assisted development.
https://iamsakthi.in/components/otp-input/
Free to use in your own and client projects (MIT licence).
