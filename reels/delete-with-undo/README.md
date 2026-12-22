# Delete with undo

Select files, delete them, and change your mind. The files wait in a glass bin
for five seconds. Undo puts each one back in its place.

React, GSAP and plain CSS.

## Run it

Needs Node.js 20 or newer.

    npm install
    npm run dev

Open the address it prints. Add `?demo` to the address and a pointer plays through it, on a loop.

## Use it

    <DeleteWithUndo
      files={[{ id: '1', name: 'report.pdf', size: 1200000, kind: 'pdf' }]}
      onDelete={(ids) => { /* delete them on your server, then remove them from `files` */ }}
    />

- `onDelete` runs only when the undo time is over, so Undo never needs your server.
- `kind` is `image`, `video`, `pdf` or `zip`.
- `undoSeconds` changes the waiting time. The default is 5.
- Ctrl+Z (Cmd+Z on a Mac) also works.

Copy everything in `src` except `main.jsx` and `DemoCursor.jsx`.

## Credit

Idea by Sakthivel S, built with AI-assisted development: https://iamsakthi.in/components/delete-with-undo/
Free to use in your own and client projects (MIT licence).
