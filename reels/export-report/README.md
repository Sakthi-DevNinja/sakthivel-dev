# Export report

People choose a file type and a period. A small printer prints the report while
it is being made, and then they download it. They can cancel at any time.

## 1. See it

Double-click **open-me.html**. Nothing to install.

## 2. Put it in your React project

Install the one package it needs:

    npm install gsap

Copy the **component** folder into your project, then use it:

    import ExportReport from './component/ExportReport.jsx';

    const periods = [
      { id: 'week', label: 'This week' },
      { id: 'month', label: 'This month' },
    ];

    async function exportReport({ type, period, signal }) {
      const answer = await fetch(`/api/report?type=${type}&period=${period}`, { signal });
      if (!answer.ok) throw new Error('Export failed');
      const ending = { pdf: 'pdf', excel: 'xlsx', csv: 'csv' }[type];
      return new File([await answer.blob()], `report.${ending}`);
    }

    <ExportReport periods={periods} onExport={exportReport} />

Your server makes the file. The component shows the progress, the errors and the
Download button. `signal` stops the request when someone presses Cancel.

Do you know how far the server is? Call `onProgress(0.5)` at half way. Without
it, the printer moves slowly by itself and finishes when the file arrives.

In Next.js, add `'use client'` at the top of `ExportReport.jsx`.

## 3. Change it

| I want to change                  | Open                                |
| --------------------------------- | ----------------------------------- |
| The colours                       | top of `component/ExportReport.css` |
| The words, language or file types | `component/settings.js`             |
| Sounds and vibration              | `component/settings.js`             |
| How things move                   | `component/animations.js`           |
| Where the paper flies on download | `CORNER` in `component/animations.js` |

| Option      | Default           | What it does                                   |
| ----------- | ----------------- | ---------------------------------------------- |
| `report`    | `'Sales report'`  | The name on the card and on the paper          |
| `title`     | `'Export report'` | The heading                                    |
| `vibration` | `true`            | Small vibrations. Android only, not on iPhones |

## 4. What is in the folder

    open-me.html                 the finished component, ready to try
    component/                   copy this folder
      ExportReport.jsx             what you see on screen
      ExportReport.css             how it looks
      settings.js                  words, file types, sounds and vibrations
      useExportReport.js           what happens after each click
      animations.js                how things move
      Printer.jsx, Paper.jsx       the drawings
      feedback.js                  plays the sounds
    example/                     a page that uses it (npm install, then npm start)

To see what an error looks like, run the example and add `?fail` to the address.

## Credit

Idea by Sakthivel S, built with AI-assisted development.
https://iamsakthi.in/components/export-report/
Free to use in your own and client projects (MIT licence).
