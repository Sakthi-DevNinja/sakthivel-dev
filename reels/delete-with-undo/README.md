# Delete with undo

People select files and delete them. The files wait in a glass bin for five
seconds, and Undo puts each one back in its place.

## 1. See it

Double-click **open-me.html**. Nothing to install.

## 2. Put it in your React project

Install the one package it needs:

    npm install gsap

Copy the **component** folder into your project, then use it:

    import DeleteWithUndo from './component/DeleteWithUndo.jsx';

    const [files, setFiles] = useState([
      { id: '1', name: 'report.pdf', size: 1200000 },
      { id: '2', name: 'holiday.png', size: 8400000 },
    ]);

    <DeleteWithUndo
      files={files}
      onDelete={(ids) => setFiles(files.filter((file) => !ids.includes(file.id)))}
    />

`size` is in bytes. The picture of each file comes from the end of its name.
`onDelete` runs when the undo time is over, so delete the files on your server there.

In Next.js, add `'use client'` at the top of `DeleteWithUndo.jsx`.

## 3. Change it

| I want to change      | Open                                  |
| --------------------- | ------------------------------------- |
| The colours           | top of `component/DeleteWithUndo.css` |
| The words or language | `component/settings.js`               |
| Sounds and vibration  | `component/settings.js`               |
| How things move       | `component/animations.js`             |

| Option        | Default                | What it does                                     |
| ------------- | ---------------------- | ------------------------------------------------ |
| `undoSeconds` | `5`                    | How long Undo stays                              |
| `title`       | `'Clean up downloads'` | The heading                                      |
| `vibration`   | `true`                 | Small vibrations. Android only, not on iPhones   |
| `whenEmpty`   | nothing                | A button or text to show when no files are left  |

## 4. What is in the folder

    open-me.html                 the finished component, ready to try
    component/                   copy this folder
      DeleteWithUndo.jsx           what you see on screen
      DeleteWithUndo.css           how it looks
      settings.js                  words, sounds and vibrations
      useDeleteWithUndo.js         what happens after each click
      animations.js                how things move
      Bin.jsx, FilePicture.jsx     the drawings
      feedback.js, files.js        small helpers
    example/                     a page that uses it (npm install, then npm start)

## Credit

Idea by Sakthivel S, built with AI-assisted development.
https://iamsakthi.in/components/delete-with-undo/
Free to use in your own and client projects (MIT licence).
