# File upload

A small files dashboard in glass. Drop files and watch them sink into the
folder while the chart shows the live speed. When the internet goes off, a mark
shows where each file stopped. When it is back, the upload continues from the
same place, not from zero.

Works on every screen: one column on phones, two on tablets, and a full
dashboard with a side menu on computers. It follows the space you give it, so
it also fits in a sidebar or a dialog.

## 1. See it

Double-click **open-me.html**. Nothing to install. Press "Add sample files",
then turn the internet off and on.

## 2. Put it in your React project

Install the one package it needs:

    npm install gsap

Copy the **component** folder into your project, then use it:

    import FileUpload from './component/FileUpload.jsx';

    // Before a file starts, and again after every break
    async function onStart({ file, id, signal }) {
      const answer = await fetch('/api/uploads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, name: file.name, size: file.size }),
        signal,
      });
      if (!answer.ok) throw new Error('No answer');
      return answer.json(); // { id: 'a1b2', received: 0 }
    }

    // One small part of the file at a time
    async function onPart({ id, part, start, signal }) {
      const answer = await fetch(`/api/uploads/${id}?start=${start}`, { method: 'PUT', body: part, signal });
      if (answer.status === 413) return { problem: 'Your storage is full' };
      if (!answer.ok) throw new Error('No answer');
    }

    <FileUpload onStart={onStart} onPart={onPart} />

**What your server does:** it saves each part at the position `start`, and
`received` in the first answer says how many bytes it already has. That number
is why nothing starts from zero. Check the file type and size on the server too.

In Next.js, add `'use client'` at the top of `FileUpload.jsx`.

## 3. Change it

| I want to change              | Open                               |
| ----------------------------- | ---------------------------------- |
| The colours                   | top of `component/FileUpload.css`  |
| The words                     | `component/settings.js`            |
| The three sample pictures     | `component/Folder.jsx`             |
| Sounds and vibration          | `component/settings.js`            |
| The colours behind the glass  | `--upl-scene` and `--upl-ball` in `component/FileUpload.css` |
| How many upload together      | `TOGETHER` in `component/settings.js` |
| When the layout changes       | `@container` in `component/FileUpload.css` |

| Option      | Default   | What it does                                                    |
| ----------- | --------- | --------------------------------------------------------------- |
| `onStart`   | required  | Returns `{ id, received }`, or `{ problem }` to refuse the file |
| `onPart`    | required  | Sends one part. Return `{ problem }` to stop the file           |
| `onDone`    | none      | Called with `{ id, file }` when a file is complete              |
| `onRemove`  | none      | Called with `{ id, file }`, so your server can delete it        |
| `saved`     | none      | Files from before: `[{ id, name, type, size, date, url }]`. `url` is a small picture |
| `storage`   | none      | Your storage in bytes. Shows how full it is                     |
| `accept`    | all files | For example `'image/*,.pdf'`                                    |
| `maxSize`   | 2 GB      | Biggest file, in bytes                                          |
| `maxFiles`  | `12`      | Most files at one time                                          |
| `partSize`  | 1 MB      | Size of one part, in bytes                                      |
| `sound`     | `true`    | Small sounds                                                    |
| `vibration` | `true`    | Small vibrations. Android only, not on iPhones                  |

If `onStart` or `onPart` throws an error, the file waits and tries again by
itself. If they return a `problem`, the file stops and shows your words.

## 4. What is in the folder

    open-me.html                 the finished component, ready to try
    component/                   copy this folder
      FileUpload.jsx               what you see on screen
      Panels.jsx                   file types, speed and storage
      Folder.jsx                   the glass folder and its sample pictures
      Picture.jsx                  small file pictures and icons
      FileUpload.css               how it looks, on every screen
      settings.js                  words, sounds and vibrations
      useFileUpload.js             what happens to each file
      animations.js                how things move
      feedback.js                  plays the sounds
    example/                     a page that uses it (npm install, then npm start)

To see what happens when the server says no, run the example and add `?fail` to
the address.

## Credit

Idea by Sakthivel S, built with AI-assisted development.
https://iamsakthi.in/components/file-upload/
Free to use in your own and client projects (MIT licence).
