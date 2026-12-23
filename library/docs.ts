/**
 * Usage notes for each Component Library entry, shown on its own page (/components/:id/).
 * Keyed by the entry id in registry.tsx. Keep examples in sync with the real component props.
 */

export interface PropDoc {
  name: string;
  type: string;
  /** Default value, or "required" */
  default?: string;
  note: string;
}

export interface ComponentDocs {
  /** Replaces SETUP_NOTE when a component has its own setup */
  setup?: string;
  /** The import line to copy */
  importLine: string;
  /** A small, ready-to-paste example */
  example: string;
  props: PropDoc[];
  /** Practical tips: when to use it, how to change it, accessibility */
  tips: string[];
}

export const DOCS: Record<string, ComponentDocs> = {
  'nav-pill': {
    importLine: `import { Navbar } from './components/Navbar';`,
    example: `<Navbar
  scrolled={scrolled}
  name="Sakthivel S"
  onHomeClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
  onLabClick={() => navigate('/product-lab/')}
/>`,
    props: [
      { name: 'scrolled', type: 'boolean', default: 'required', note: 'Makes the glass darker once the page has scrolled, so the links stay readable over content.' },
      { name: 'name', type: 'string', default: 'required', note: 'The name shown on the left. It truncates on very small phones.' },
      { name: 'onHomeClick', type: '() => void', default: 'required', note: 'Runs when the name is clicked, usually a scroll to the top.' },
      { name: 'onLabClick', type: '() => void', default: 'required', note: 'Runs for the Product Lab link.' },
    ],
    tips: [
      'Render it once, at the top of the page. It is fixed, so it stays in view while the page scrolls.',
      'Edit the links array inside the file to change the menu. Each link points at a section id, like #work.',
      'The link of the section in view lights up. Map your section ids in sectionToLink so the right link is active.',
      'Below 1024px the links fold into a menu. It closes on Escape, on a tap outside, on a link click and on a route change.',
      'Give each section a scroll-margin-top so a jump lands below the bar and not behind it.',
      'The light and dark switch lives in the bar on tablets and desktops, and inside the menu on small phones.',
    ],
  },

  'status-pill': {
    importLine: `import { StatusPill } from './components/ui/StatusPill';`,
    example: `<StatusPill>Open to new roles</StatusPill>`,
    props: [
      { name: 'children', type: 'ReactNode', default: 'required', note: 'The status text.' },
      { name: 'className', type: 'string', default: "''", note: 'Extra classes, for example spacing.' },
    ],
    tips: [
      'Keep the text to two to four words, so it reads at a glance.',
      'The green dot means "available". For another state, change bg-emerald-400 and the ring colour in the file.',
      'The dot is decorative and hidden from screen readers. The text carries the meaning.',
      'Use one status pill per screen, near the top, so it does not compete with the main heading.',
    ],
  },

  buttons: {
    importLine: `import { ButtonLink } from './components/ui/Button';`,
    example: `<ButtonLink href="#work">See my work</ButtonLink>
<ButtonLink variant="glass" href="mailto:me@example.com">Email me</ButtonLink>`,
    props: [
      { name: 'variant', type: "'primary' | 'glass'", default: "'primary'", note: 'Primary is the solid button for the main action; glass is the quieter second action.' },
      { name: 'href', type: 'string', default: '—', note: 'Where the link goes. All normal anchor attributes work: target, rel, onClick and more.' },
      { name: 'className', type: 'string', default: "''", note: 'Extra classes, for example w-full on phones.' },
    ],
    tips: [
      'It renders an <a>, so use it for navigation. For an action that does not change the page, like submitting a form, use a <button> with the same classes.',
      'Use one primary button per screen. Pair it with a glass button for the second choice.',
      'It is 48px tall, a comfortable tap size on phones.',
      'Write the label as a verb and an object, like "See my work", not "Click here".',
      'For a link that opens a new tab, add target="_blank" and rel="noreferrer".',
    ],
  },

  'glass-chip': {
    importLine: `import { InfoChip } from './components/ui/InfoChip';`,
    example: `<InfoChip
  icon={<path d="M12 20h9M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4z" />}
  title="Every screen"
  sub="sketched, built, refined"
  className="absolute left-0 top-1/2"
/>`,
    props: [
      { name: 'icon', type: 'ReactNode', default: 'required', note: 'The inside of a 24×24 stroke SVG: one or more <path>, <rect> or <circle> elements. The chip draws the <svg> around them.' },
      { name: 'title', type: 'string', default: 'required', note: 'The bold first line.' },
      { name: 'sub', type: 'string', default: 'required', note: 'The muted second line.' },
      { name: 'className', type: 'string', default: "''", note: 'Position and spacing. Any other div attribute works too, like style or aria-hidden.' },
    ],
    tips: [
      'Made to float over a photo or a visual. Position it with absolute classes from the parent.',
      'Keep both lines short. Two to four words each reads best.',
      'Icon paths from icon sets like Lucide or Feather fit straight in, because they use the same 24×24 grid.',
      'If the chip only repeats what the page already says, add aria-hidden so screen readers skip it.',
    ],
  },

  'tech-orbit': {
    importLine: `import { TechOrbit } from './components/TechOrbit';`,
    example: `<div className="relative w-full max-w-md h-96">
  <TechOrbit />
  <img src="/me.webp" alt="..." className="relative z-20 h-full mx-auto" />
</div>`,
    props: [],
    tips: [
      'It fills its parent, so give the parent position: relative and a real height.',
      'Edit the TECH array to change the icons, and ORBITS to change the size, tilt and speed of each path.',
      'CENTER sets the middle of the orbits as a fraction of the box. 0.33 tall sits around the head of a portrait photo.',
      'It is decorative and hidden from screen readers. Put the meaning in real text elsewhere.',
      'It pauses when it scrolls off screen, and stands still for people who turn on reduced motion.',
      'Put the photo above it with a higher z-index, so the far side of each orbit passes behind.',
    ],
  },

  'section-header': {
    importLine: `import { SectionHeader } from './components/SectionHeader';`,
    example: `<section id="work">
  <SectionHeader title="Selected work" intro="Screens and systems I designed and built." />
  {/* section content */}
</section>`,
    props: [
      { name: 'title', type: 'string', default: 'required', note: 'The section heading. It renders as an <h2>.' },
      { name: 'intro', type: 'string', default: '—', note: 'An optional one-line intro under the heading.' },
      { name: 'className', type: 'string', default: "''", note: 'Extra classes, for example a smaller bottom margin.' },
    ],
    tips: [
      'Use it as the first thing inside each section, so every section starts the same way.',
      'It renders an <h2>. Keep the page\'s single <h1> in the hero, so the heading order stays correct.',
      'Name the thing in the title, like "Selected work", not a slogan.',
      'The blue line fades out to the right, so it lines up with left-aligned content.',
    ],
  },

  'bento-tile': {
    importLine: `import { StrengthsBento } from './components/StrengthsBento';`,
    example: `<StrengthsBento
  strengths={[
    'UI/UX design and pixel-perfect implementation',
    'Custom dashboards and reports',
    'Mobile-first web apps and PWAs',
  ]}
/>`,
    props: [
      { name: 'strengths', type: 'string[]', default: 'required', note: 'One heading per tile. The item that mentions UI/UX becomes the large lead tile; the rest fill the smaller tiles.' },
    ],
    tips: [
      'The grid has six columns on desktop: the lead tile takes half the width, the next two take half each, and the rest take a third.',
      'Each small tile picks an icon from words in its text (dashboard, OTP, mobile, ticket). Edit pickIcon to change the matching.',
      'Change the story and the Sketch → HTML → Style → Review → Live steps inside the file to tell your own process.',
      'Tiles lift slightly on hover. They are not links, so do not add a pointer cursor.',
      'On phones the tiles stack in one column.',
    ],
  },

  'social-icons': {
    importLine: `import { SocialMedia } from './components/SocialMedia';`,
    example: `<SocialMedia className="justify-center" />`,
    props: [
      { name: 'className', type: 'string', default: '—', note: 'Extra classes for the row, for example justify-center.' },
    ],
    tips: [
      'Change the href of each link to your own profiles. Remove the ones you do not use.',
      'Every button has an aria-label, because the icons have no visible text. Keep it when you add a new one.',
      'Links open in a new tab with rel="noreferrer".',
      'Each button is 44px, the smallest comfortable tap size. Keep at least 12px between them.',
    ],
  },

  'phone-mockup': {
    importLine: `import { Phone } from './components/ui/DeviceFrames';`,
    example: `<Phone>
  <div className="p-4">
    <p className="font-semibold">My jobs</p>
    {/* your screen: plain HTML and Tailwind */}
  </div>
</Phone>`,
    props: [
      { name: 'children', type: 'ReactNode', default: 'required', note: 'The screen content, drawn inside the phone below the status bar.' },
      { name: 'className', type: 'string', default: "''", note: 'Extra classes, for example a rotation or a different width.' },
    ],
    tips: [
      'Build the screen in HTML instead of using a screenshot. It stays sharp at any size and keeps client data private.',
      'The phone keeps real proportions (9:19). Change w-64 sm:w-72 for a bigger or smaller phone.',
      'The keep-dark class keeps the screen dark in the light theme too, like a real app.',
      'Use short, realistic sample data. Never put real customer names or numbers in a mockup.',
      'The same file exports Browser for desktop screens.',
    ],
  },

  'browser-mockup': {
    importLine: `import { Browser } from './components/ui/DeviceFrames';`,
    example: `<Browser>
  <div className="p-4 grid grid-cols-3 gap-2">
    {/* your screen: plain HTML and Tailwind */}
  </div>
</Browser>`,
    props: [
      { name: 'children', type: 'ReactNode', default: 'required', note: 'The page content, drawn under the window bar.' },
    ],
    tips: [
      'Show one clear idea per mockup, like a board or a report, not a whole crowded app.',
      'It grows to max-w-lg. Wrap it in a smaller box if you need it narrower.',
      'Small text inside a mockup is decorative. Put the real explanation next to it as page text.',
      'The keep-dark class keeps it a dark app window in the light theme too.',
      'The same file exports Phone for mobile screens.',
    ],
  },

  'features-disclosure': {
    importLine: `import { FeaturesDisclosure } from './components/ui/FeaturesDisclosure';`,
    example: `<FeaturesDisclosure
  features={[
    'Drag-and-drop ticket board',
    'Status changes with history',
  ]}
/>`,
    props: [
      { name: 'features', type: 'string[]', default: 'required', note: 'The list items. The count is shown in the toggle, like "Features (3)".' },
      { name: 'className', type: 'string', default: "''", note: 'Extra classes for the wrapper.' },
    ],
    tips: [
      'It uses the native <details> element: it opens with a click, Enter or Space, and screen readers announce it, with no JavaScript.',
      'Use it to keep long lists out of the way on cards. Show the most important point in normal text above it.',
      'The arrow turns when it opens. The named group (group/f) keeps it from clashing with other group classes.',
      'Browser find (Ctrl + F) can open it to show a match in Chrome.',
    ],
  },

  'tech-tags': {
    importLine: `import { TechTags } from './components/ui/TechTags';`,
    example: `<TechTags items={['React', 'TypeScript', 'NestJS', 'PostgreSQL']} />`,
    props: [
      { name: 'items', type: 'string[]', default: 'required', note: 'One tag per technology, shown in the given order.' },
      { name: 'className', type: 'string', default: "''", note: 'Extra classes, for example a top margin.' },
    ],
    tips: [
      'Put the main language or framework first. People read the first two or three tags.',
      'It renders a list with aria-label "Technologies", so screen readers announce how many there are.',
      'Write names the way the tool writes them: TypeScript, PostgreSQL, Node.js.',
      'Tags wrap onto new lines on small screens, so long lists stay inside the card.',
    ],
  },

  'delete-with-undo': {
    setup: 'You need React and one package: npm install gsap. Then copy the component folder from the zip into your project. The styles load by themselves, and you do not need Tailwind.',
    importLine: `import DeleteWithUndo from './component/DeleteWithUndo.jsx';`,
    example: `const [files, setFiles] = useState([
  { id: '1', name: 'report.pdf', size: 1200000 },
  { id: '2', name: 'holiday.png', size: 8400000 },
]);

<DeleteWithUndo
  files={files}
  onDelete={(ids) => setFiles(files.filter((file) => !ids.includes(file.id)))}
/>`,
    props: [
      { name: 'files', type: '{ id, name, size }[]', default: 'required', note: 'Your files. The size is in bytes, and the picture comes from the end of the name, like .pdf or .png.' },
      { name: 'onDelete', type: '(ids) => void', default: '—', note: 'Runs once the undo time is over. Delete the files on your server here, and remove them from files.' },
      { name: 'undoSeconds', type: 'number', default: '5', note: 'How long the files wait in the bin.' },
      { name: 'title', type: 'string', default: "'Clean up downloads'", note: 'The heading of the card.' },
      { name: 'vibration', type: 'boolean', default: 'true', note: 'Small vibrations on Android phones when a file is picked, lands in the bin or comes back.' },
      { name: 'whenEmpty', type: 'ReactNode', default: '—', note: 'A button or text to show when no files are left.' },
    ],
    tips: [
      'To change the colours, edit the list at the top of DeleteWithUndo.css.',
      'To change the words, the language, the sounds or the vibrations, edit settings.js.',
      'Nothing is deleted until the time runs out, so Undo never has to call your server.',
      'If someone closes the page during the wait, onDelete does not run and the files stay.',
      'Ctrl + Z, or Cmd + Z on a Mac, works as well as the Undo button.',
      'Some people need more than five seconds to react. Raise undoSeconds when the files matter.',
      'Every style name starts with dwu-, so it does not change the rest of your page.',
      'iPhones do not let websites vibrate, so the sounds and movement carry the same message there.',
      'With reduced motion turned on, the files move straight to their place without the flight.',
    ],
  },

  'export-report': {
    setup: 'You need React and one package: npm install gsap. Then copy the component folder from the zip into your project. The styles load by themselves, and you do not need Tailwind.',
    importLine: `import ExportReport from './component/ExportReport.jsx';`,
    example: `const periods = [
  { id: 'week', label: 'This week' },
  { id: 'month', label: 'This month' },
];

async function exportReport({ type, period, signal }) {
  const answer = await fetch(\`/api/report?type=\${type}&period=\${period}\`, { signal });
  if (!answer.ok) throw new Error('Export failed');
  const ending = { pdf: 'pdf', excel: 'xlsx', csv: 'csv' }[type];
  return new File([await answer.blob()], \`report.\${ending}\`);
}

<ExportReport periods={periods} onExport={exportReport} />`,
    props: [
      { name: 'onExport', type: '(options) => Promise<File>', default: 'required', note: 'Makes the report, usually on your server, and returns the file. The options are type (pdf, excel or csv), period, onProgress and signal.' },
      { name: 'periods', type: '{ id, label }[]', default: 'required', note: 'The periods people can choose from. The first one is selected at the start.' },
      { name: 'report', type: 'string', default: "'Sales report'", note: 'The name on the card and on the printed paper.' },
      { name: 'title', type: 'string', default: "'Export report'", note: 'The heading of the card.' },
      { name: 'vibration', type: 'boolean', default: 'true', note: 'Small vibrations on Android phones while it prints and when it is ready.' },
    ],
    tips: [
      'To change the colours, edit the list at the top of ExportReport.css.',
      'To change the words, the file types, the sounds or the vibrations, edit settings.js.',
      'If your server knows how far it is, call onProgress(0.5) at half way. Without it, the printer moves slowly by itself and finishes when the file arrives.',
      'Pass signal to fetch, so Cancel stops the request as well as the printer.',
      'If onExport throws an error, the printer turns red and shows a Try again button.',
      'Websites cannot see where the browser keeps its download icon. The paper flies near the top right corner, and CORNER in animations.js moves that point.',
      'Phones have no download icon there, so the paper drops into the Download button instead.',
      'Every style name starts with exr-, so it does not change the rest of your page.',
    ],
  },

  'appointment-booking': {
    setup: 'You need React and one package: npm install gsap. Then copy the component folder from the zip into your project. The styles load by themselves, and you do not need Tailwind.',
    importLine: `import AppointmentBooking from './component/AppointmentBooking.jsx';`,
    example: `const days = [
  {
    date: '2027-01-12',
    slots: [{ time: '09:30', free: true }, { time: '10:00', free: false }],
  },
  { date: '2027-01-13', slots: [{ time: '11:00', free: true }] },
];

async function bookVisit({ date, time }) {
  const answer = await fetch('/api/visits', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ date, time }),
  });
  if (answer.status === 409) return 'taken'; // someone else was faster
  if (!answer.ok) throw new Error('Booking failed');
  return 'booked';
}

<AppointmentBooking days={days} onBook={bookVisit} />`,
    props: [
      { name: 'days', type: '{ date, slots }[]', default: 'required', note: 'The days people can choose. Each slot has a time and says if it is free.' },
      { name: 'onBook', type: "(choice) => Promise", default: 'required', note: 'Books the chosen date and time, usually on your server. Return \'booked\', or \'taken\' when someone else was faster.' },
      { name: 'service', type: 'string', default: "'Dental check-up'", note: 'What people book.' },
      { name: 'minutes', type: 'number', default: '30', note: 'How long the visit takes. It is also used in the calendar file.' },
      { name: 'title', type: 'string', default: "'Book a visit'", note: 'The heading of the card.' },
      { name: 'vibration', type: 'boolean', default: 'true', note: 'Small vibrations on Android phones.' },
    ],
    tips: [
      'To change the colours, edit the list at the top of AppointmentBooking.css.',
      'To change the words, the language, the sounds or the vibrations, edit settings.js.',
      'Your server must check that the time is still free. The component only shows the answer.',
      'Dates and times are shown exactly as you give them, without changing the time zone.',
      "In Next.js, add 'use client' at the top of AppointmentBooking.jsx.",
      'Every style name starts with bok-, so it does not change the rest of your page.',
    ],
  },

  'coupon-apply': {
    setup: 'You need React and one package: npm install gsap. Then copy the component folder from the zip into your project. The styles load by themselves, and you do not need Tailwind.',
    importLine: `import CouponApply from './component/CouponApply.jsx';`,
    example: `const lines = [
  { label: 'Canvas sneakers', amount: 1899 },
  { label: 'Delivery', amount: 99 },
];
const offers = [{ code: 'SAVE20', title: '20% off your order' }];

async function checkCoupon(code) {
  const answer = await fetch(\`/api/coupons/\${encodeURIComponent(code)}\`);
  if (!answer.ok) throw new Error('Could not check the coupon');
  return answer.json(); // { saves: 380 } or { problem: 'Add ₹302 more to use this' }
}

<CouponApply lines={lines} offers={offers} onApply={checkCoupon} />`,
    props: [
      { name: 'lines', type: '{ label, amount }[]', default: 'required', note: 'The lines of the bill. The total is their sum.' },
      { name: 'onApply', type: '(code) => Promise', default: 'required', note: 'Checks a code, usually on your server. Return { saves } when it works, or { problem } with the reason when it does not.' },
      { name: 'offers', type: '{ code, title }[]', default: '[]', note: 'Tickets people can pick without typing. Two or three look best.' },
      { name: 'onChange', type: '({ code, saves, total }) => void', default: 'none', note: 'Called after a coupon is applied or removed.' },
      { name: 'sound', type: 'boolean', default: 'true', note: 'Small sounds.' },
      { name: 'vibration', type: 'boolean', default: 'true', note: 'Small vibrations on Android phones.' },
    ],
    tips: [
      'To change the colours, edit the list at the top of CouponApply.css.',
      'To change the words, the currency, the sounds or the vibrations, edit settings.js.',
      'Your server must check the coupon again when the order is paid. The component only shows the answer.',
      'Write the problem as a next step, for example "Add ₹302 more to use this". It is shown on the ticket.',
      'If onApply throws an error, the ticket says there is no connection and people can try again.',
      "In Next.js, add 'use client' at the top of CouponApply.jsx.",
      'Every style name starts with cpn-, so it does not change the rest of your page.',
    ],
  },
  'file-upload': {
    setup: 'You need React and one package: npm install gsap. Then copy the component folder from the zip into your project. The styles load by themselves, and you do not need Tailwind.',
    importLine: `import FileUpload from './component/FileUpload.jsx';`,
    example: `// Before a file starts, and again after every break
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
  const answer = await fetch(\`/api/uploads/\${id}?start=\${start}\`, { method: 'PUT', body: part, signal });
  if (answer.status === 413) return { problem: 'Your storage is full' };
  if (!answer.ok) throw new Error('No answer');
}

<FileUpload onStart={onStart} onPart={onPart} />`,
    props: [
      { name: 'onStart', type: '({ file, id, signal }) => Promise', default: 'required', note: 'Runs before a file starts and after every break. Return { id, received }, where received is the number of bytes your server already has. Return { problem } to refuse the file.' },
      { name: 'onPart', type: '({ id, file, part, start, signal }) => Promise', default: 'required', note: 'Sends one part of the file. Return { problem } to stop the file and show the reason.' },
      { name: 'onDone', type: '({ id, file }) => void', default: 'none', note: 'Called when a file is complete.' },
      { name: 'onRemove', type: '({ id, file }) => void', default: 'none', note: 'Called when someone removes a file, so your server can delete it.' },
      { name: 'saved', type: '{ id, name, type, size, date, url }[]', default: 'none', note: 'Files that were uploaded before. The url is a small picture.' },
      { name: 'storage', type: 'number', default: 'none', note: 'Your storage in bytes. Shows how full it is.' },
      { name: 'accept', type: 'string', default: 'all files', note: "The allowed file types, for example 'image/*,.pdf'." },
      { name: 'maxSize', type: 'number', default: '2 GB', note: 'The biggest file allowed, in bytes.' },
      { name: 'maxFiles', type: 'number', default: '12', note: 'The most files at one time.' },
      { name: 'partSize', type: 'number', default: '1 MB', note: 'The size of one part, in bytes.' },
      { name: 'sound', type: 'boolean', default: 'true', note: 'Small sounds.' },
      { name: 'vibration', type: 'boolean', default: 'true', note: 'Small vibrations on Android phones.' },
    ],
    tips: [
      'Your server saves each part at the position start and remembers how many bytes it has. That number is why nothing starts from zero.',
      'Check the file type and the size on your server too. The component only checks them in the browser.',
      'The layout follows the space you give it, so it also fits in a sidebar or a dialog. The full dashboard needs 940 px.',
      'To change the colours, edit the list at the top of FileUpload.css. To change the words, the sounds or the vibrations, edit settings.js.',
      'If onStart or onPart throws an error, the file waits and tries again by itself.',
      "In Next.js, add 'use client' at the top of FileUpload.jsx.",
      'Every style name starts with upl-, so it does not change the rest of your page.',
    ],
  },
  'otp-input': {
    setup: 'You need React and one package: npm install gsap. Then copy the component folder from the zip into your project. The styles load by themselves, and you do not need Tailwind.',
    importLine: `import OtpInput from './component/OtpInput.jsx';`,
    example: `// Runs by itself when the last digit is in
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
/>`,
    props: [
      { name: 'onCheck', type: '(code, { signal }) => Promise', default: 'required', note: 'Gets the code. Return { problem } when it is wrong, or { problem, wait: 30 } to stop new tries for 30 seconds.' },
      { name: 'onResend', type: '() => Promise', default: 'none', note: 'Sends a new code. Throw an error if it was not sent.' },
      { name: 'onDone', type: '() => void', default: 'none', note: 'Called after the envelope is closed, for example to go on.' },
      { name: 'sentTo', type: 'string', default: 'none', note: 'The phone number or email. Hide a part of it.' },
      { name: 'onChangeAddress', type: '() => void', default: 'none', note: 'Shows a "Change" link on the letter.' },
      { name: 'length', type: 'number', default: '6', note: 'How many digits, from 4 to 8.' },
      { name: 'resendAfter', type: 'number', default: '30', note: 'Seconds until people can ask for a new code.' },
      { name: 'autoFill', type: 'boolean', default: 'true', note: 'Android Chrome can read the code from the message.' },
      { name: 'sound', type: 'boolean', default: 'true', note: 'Small sounds.' },
      { name: 'vibration', type: 'boolean', default: 'true', note: 'Small vibrations on Android phones.' },
    ],
    tips: [
      'Make the code and check it on your server, and stop after a few wrong tries. Never send the right code to the browser.',
      'For automatic filling in Android Chrome, your site needs https and the last line of the message must be your address and the code: @example.com #482913. iPhones suggest the code above the keyboard.',
      'If onCheck throws an error, the code stays in the boxes and people can check it again.',
      'The layout follows the space you give it. The envelope moves beside the code from 900 px.',
      'To change the colours, edit the list at the top of OtpInput.css. To change the words, the sounds or the vibrations, edit settings.js.',
      "In Next.js, add 'use client' at the top of OtpInput.jsx.",
      'Every style name starts with otp-, so it does not change the rest of your page.',
    ],
  },
  'order-tracking': {
    setup: 'You need React and one package: npm install gsap. Then copy the component folder from the zip into your project. The styles load by themselves, and you do not need Tailwind.',
    importLine: `import OrderTracking from './component/OrderTracking.jsx';`,
    example: `// The newest state of the order, from your server
const order = {
  step: 'onTheWay', // packed, onTheWay, near or delivered
  progress: 0.4, // how far it is to the next stop
  promisedAt: '2027-01-21T19:40:00+05:30',
  arrivesAt: '2027-01-21T19:48:00+05:30',
  reason: 'Heavy rain on the road',
  times: { packed: '2027-01-21T19:12:00+05:30', onTheWay: '2027-01-21T19:25:00+05:30' },
  rider: { name: 'Arun', phone: '+910000000000' },
  updatedAt: '2027-01-21T19:30:00+05:30',
};

// Give it a new order and it plays what changed
<OrderTracking
  order={order}
  onLeaveAtDoor={(wanted) => saveDoorChoice(wanted)}
/>`,
    props: [
      { name: 'order', type: 'object', default: 'required', note: 'The newest state of the order. Only step and arrivesAt are needed.' },
      { name: 'onLeaveAtDoor', type: '(wanted) => Promise', default: 'none', note: 'Shows "Leave at my door". Gets true or false. Throw an error if it was not saved.' },
      { name: 'locale', type: 'string', default: "the browser's", note: 'How the time is written, for example en-IN.' },
      { name: 'sound', type: 'boolean', default: 'true', note: 'Small sounds.' },
      { name: 'vibration', type: 'boolean', default: 'true', note: 'Small vibrations on Android phones.' },
    ],
    tips: [
      'Ask your server for the order every 15 seconds or so. The README has the code for it.',
      'Keep promisedAt the same for the whole order. When arrivesAt is two minutes later or more, the component shows it as late.',
      'Send updatedAt with every order. When there is no news for two minutes, people see how old the last update is.',
      'Without a phone number for the rider, there is no Call button.',
      'The layout follows the space you give it. The time moves beside the scooter from 900 px.',
      'To change the colours, edit the list at the top of OrderTracking.css. To change the words, the sounds or the vibrations, edit settings.js.',
      "In Next.js, add 'use client' at the top of OrderTracking.jsx.",
      'Every style name starts with trk-, so it does not change the rest of your page.',
    ],
  },
};

/** Shown on every component page */
export const SETUP_NOTE =
  'These components are React and TypeScript, styled with Tailwind CSS v4. They use a few design tokens from index.css: text-ink, text-muted, border-line, bg-surface, the accent colours and the .glass utility. Copy those tokens along with the component.';
