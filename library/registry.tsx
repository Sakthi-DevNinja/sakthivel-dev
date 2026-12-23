import React from 'react';
import { SectionHeader } from '../components/SectionHeader';
import { SocialMedia } from '../components/SocialMedia';
import { StrengthsBento } from '../components/StrengthsBento';
import { TechOrbit } from '../components/TechOrbit';
import { ProjectVisual } from '../components/ProjectVisual';
import { Navbar } from '../components/Navbar';
import { StatusPill } from '../components/ui/StatusPill';
import { ButtonLink } from '../components/ui/Button';
import { InfoChip } from '../components/ui/InfoChip';
import { TechTags } from '../components/ui/TechTags';
import { FeaturesDisclosure } from '../components/ui/FeaturesDisclosure';

// Full source of each component, read straight from the files the site uses
import navbarSrc from '../components/Navbar.tsx?raw';
import statusPillSrc from '../components/ui/StatusPill.tsx?raw';
import buttonSrc from '../components/ui/Button.tsx?raw';
import infoChipSrc from '../components/ui/InfoChip.tsx?raw';
import techOrbitSrc from '../components/TechOrbit.tsx?raw';
import sectionHeaderSrc from '../components/SectionHeader.tsx?raw';
import bentoSrc from '../components/StrengthsBento.tsx?raw';
import socialSrc from '../components/SocialMedia.tsx?raw';
import deviceFramesSrc from '../components/ui/DeviceFrames.tsx?raw';
import featuresSrc from '../components/ui/FeaturesDisclosure.tsx?raw';
import techTagsSrc from '../components/ui/TechTags.tsx?raw';

/**
 * Component Library registry.
 * To add a component: build it, then add one entry to LIBRARY below.
 * The /components/ page groups and renders everything from this list.
 * A group with no entries is listed under "Coming next".
 *
 * Components from reels/ are separate small apps. Run `npm run publish-reel -- <id>` to copy
 * the demo and the zip into public/, then use <ReelDemo> as the preview.
 */

export type LibraryGroup = 'portfolio' | 'animated' | 'core' | 'glass' | 'experimental';

export const LIBRARY_GROUPS: { id: LibraryGroup; name: string; about: string }[] = [
  { id: 'portfolio', name: 'Portfolio components', about: 'The components I designed and built for this website.' },
  { id: 'animated', name: 'Animated', about: 'Ready-to-use components from my Instagram reels, free to download.' },
  { id: 'core', name: 'Core', about: 'Everyday building blocks: buttons, inputs, cards, tabs and dialogs.' },
  { id: 'glass', name: 'Glass', about: 'Glassmorphism components with blur, depth and soft light.' },
  { id: 'experimental', name: 'Experimental', about: 'New kinds of components I am trying out.' },
];

export const USAGE_LABEL = {
  'real-work': 'Used in real work',
  experiment: 'Experiment',
  'ai-assisted': 'My idea, built with AI-assisted development',
} as const;

export interface LibraryEntry {
  id: string;
  name: string;
  group: LibraryGroup;
  description: string;
  /** Live, interactive preview of the component */
  preview: React.ReactNode;
  /** A lighter stand-in for the preview on the /components/ page */
  cover?: React.ReactNode;
  /** A ready-to-run project in public/downloads/ */
  download?: { href: string; note: string };
  /** The component's folder on GitHub */
  github?: string;
  /** Full source files shown on the component page. Leave out when there is a download: the zip has them. */
  files?: { path: string; source: string }[];
  /** How it came about, shown as USAGE_LABEL */
  usage: 'real-work' | 'experiment' | 'ai-assisted';
  /** ISO date, e.g. 2026-12-16 */
  added: string;
  /** Hidden until the `added` date. Delete this line after the reel is posted (see schedule.ts) */
  scheduled?: true;
  updated?: string;
  /** Spans both columns on wide screens */
  wide?: boolean;
  /** Lets the preview open over the content below (a dropdown menu) */
  overflowVisible?: boolean;
}

const PORTFOLIO_DATE = '2026-12-16';

/** A component from reels/, running in its own frame so its styles never mix with the site's */
/** height: set it when the demo needs more room than usual */
const ReelDemo: React.FC<{ id: string; name: string; height?: string }> = ({ id, name, height = 'h-[46rem]' }) => (
  <iframe
    src={`/demos/${id}/index.html`}
    title={`${name}, live demo`}
    loading="lazy"
    className={`block -mx-4 w-[calc(100%+2rem)] sm:mx-0 sm:w-full ${height} rounded-2xl border-0 bg-white`}
  />
);


export const LIBRARY: LibraryEntry[] = [
  {
    id: 'nav-pill',
    name: 'Glass navigation bar',
    group: 'portfolio',
    wide: true,
    overflowVisible: true,
    description: 'A floating glass pill with the name, section links that light up as you scroll, and a blue call-to-action. On phones the links fold into a menu.',
    usage: 'real-work',
    added: PORTFOLIO_DATE,
    preview: (
      // A transformed box becomes the containing block for the fixed navbar, so it renders inside the card
      <div className="relative w-full h-24 [transform:translateZ(0)] [&_#mobile-nav]:bg-neutral-950!">
        <Navbar scrolled name="Sakthivel S" onHomeClick={() => window.scrollTo({ top: 0 })} onLabClick={() => { window.location.href = '/product-lab/'; }} />
      </div>
    ),
    files: [{ path: 'components/Navbar.tsx', source: navbarSrc }],
  },
  {
    id: 'status-pill',
    name: 'Status pill',
    group: 'portfolio',
    description: 'A small glass pill with a glowing dot, used to show availability at the top of the hero.',
    usage: 'real-work',
    added: PORTFOLIO_DATE,
    preview: <StatusPill>Open to new roles</StatusPill>,
    files: [{ path: 'components/ui/StatusPill.tsx', source: statusPillSrc }],
  },
  {
    id: 'buttons',
    name: 'Buttons',
    group: 'portfolio',
    description: 'A link styled as a button, in white primary or glass secondary, 48px tall for easy tapping. It lifts on hover and presses in on click.',
    usage: 'real-work',
    added: PORTFOLIO_DATE,
    preview: (
      <div className="flex flex-wrap items-center justify-center gap-3">
        <ButtonLink href="#buttons">See my work</ButtonLink>
        <ButtonLink variant="glass" href="#buttons">Email me</ButtonLink>
      </div>
    ),
    files: [{ path: 'components/ui/Button.tsx', source: buttonSrc }],
  },
  {
    id: 'glass-chip',
    name: 'Glass info chip',
    group: 'portfolio',
    description: 'A floating glass card with an icon, a bold line and a muted line. Two of them sit beside my photo in the hero.',
    usage: 'real-work',
    added: PORTFOLIO_DATE,
    preview: (
      <InfoChip icon={<path d="M12 20h9M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4z" />} title="Every screen" sub="sketched, built, refined" />
    ),
    files: [{ path: 'components/ui/InfoChip.tsx', source: infoChipSrc }],
  },
  {
    id: 'tech-orbit',
    name: 'Tech orbit',
    group: 'portfolio',
    description: 'Technology icons orbiting on tilted paths like electrons. Icons on the far side shrink and fade, so the orbit reads as depth. It pauses off screen and stays still for reduced motion.',
    usage: 'real-work',
    added: PORTFOLIO_DATE,
    preview: (
      <div className="relative w-full max-w-md h-80 overflow-hidden">
        <TechOrbit />
      </div>
    ),
    files: [{ path: 'components/TechOrbit.tsx', source: techOrbitSrc }],
  },
  {
    id: 'section-header',
    name: 'Section header',
    group: 'portfolio',
    description: 'A left-aligned heading with an optional intro and a blue line that fades out underneath.',
    usage: 'real-work',
    added: PORTFOLIO_DATE,
    preview: (
      <div className="w-full [&>header]:mb-0">
        <SectionHeader title="Selected work" intro="Screens and systems I designed and built." />
      </div>
    ),
    files: [{ path: 'components/SectionHeader.tsx', source: sectionHeaderSrc }],
  },
  {
    id: 'bento-tile',
    name: 'Bento tile',
    group: 'portfolio',
    description: 'The large tile from "What I bring": an icon, a heading, a short story and a step-by-step flow. It lifts slightly on hover.',
    usage: 'real-work',
    added: PORTFOLIO_DATE,
    preview: (
      <div className="w-full md:[&>ul>li]:col-span-full">
        <StrengthsBento strengths={['UI/UX design and pixel-perfect implementation']} />
      </div>
    ),
    files: [{ path: 'components/StrengthsBento.tsx', source: bentoSrc }],
  },
  {
    id: 'social-icons',
    name: 'Social icon buttons',
    group: 'portfolio',
    description: 'Round glass icon buttons that brighten and lift on hover, each with a label for screen readers.',
    usage: 'real-work',
    added: PORTFOLIO_DATE,
    preview: <SocialMedia />,
    files: [{ path: 'components/SocialMedia.tsx', source: socialSrc }],
  },
  {
    id: 'phone-mockup',
    name: 'Phone mockup',
    group: 'portfolio',
    description: 'A coded phone with a notch, status bar and home bar, used to show the mobile apps I built without real client screens. The same file holds the browser frame.',
    usage: 'real-work',
    added: PORTFOLIO_DATE,
    preview: (
      <div className="h-[380px] overflow-hidden flex justify-center">
        <div className="scale-[0.62] origin-top">
          <ProjectVisual id="field-service-app" name="Field service app" />
        </div>
      </div>
    ),
    files: [{ path: 'components/ui/DeviceFrames.tsx', source: deviceFramesSrc }],
  },
  {
    id: 'browser-mockup',
    name: 'Browser mockup',
    group: 'portfolio',
    description: 'A coded browser window, used to show the web systems I built, here a time tracking screen. The same file holds the phone frame.',
    usage: 'real-work',
    added: PORTFOLIO_DATE,
    preview: <ProjectVisual id="time-tracking" name="Time tracking" />,
    files: [{ path: 'components/ui/DeviceFrames.tsx', source: deviceFramesSrc }],
  },
  {
    id: 'features-disclosure',
    name: 'Features disclosure',
    group: 'portfolio',
    description: 'A native details element that keeps long feature lists folded until someone asks for them. It works with the keyboard and screen readers without any script.',
    usage: 'real-work',
    added: PORTFOLIO_DATE,
    preview: (
      <div className="w-full max-w-sm glass rounded-2xl px-5 py-1">
        <FeaturesDisclosure features={['Drag-and-drop ticket board', 'Status changes with history', 'Chat locked when a ticket closes']} />
      </div>
    ),
    files: [{ path: 'components/ui/FeaturesDisclosure.tsx', source: featuresSrc }],
  },
  {
    id: 'tech-tags',
    name: 'Tech tags',
    group: 'portfolio',
    description: 'Small mono-type tags that list the stack of each project.',
    usage: 'real-work',
    added: PORTFOLIO_DATE,
    preview: <TechTags items={['PHP', 'MySQL', 'JavaScript', 'jQuery', 'HTML', 'CSS']} />,
    files: [{ path: 'components/ui/TechTags.tsx', source: techTagsSrc }],
  },
  {
    id: 'delete-with-undo',
    name: 'Delete with undo',
    group: 'animated',
    description: 'Deleted files drop into a glass bin and wait there for five seconds. Undo puts each one back in its place.',
    usage: 'ai-assisted',
    added: '2026-12-23',
    preview: <ReelDemo id="delete-with-undo" name="Delete with undo" />,
    cover: (
      <img
        src="/demos/covers/delete-with-undo.jpg"
        alt="Three deleted files inside a red glass bin"
        width={577}
        height={328}
        loading="lazy"
        className="w-full rounded-2xl"
      />
    ),
    download: { href: '/downloads/delete-with-undo.zip', note: 'Free, MIT licence. Open open-me.html to try it without installing.' },
    github: 'https://github.com/iamsakthi-in/ui-components/tree/main/delete-with-undo',
  },
  {
    id: 'export-report',
    name: 'Export report',
    group: 'animated',
    description: 'People choose PDF, Excel or CSV, and a small printer prints the report while it is being made. On a computer, the finished file flies to the browser downloads.',
    usage: 'ai-assisted',
    added: '2027-01-05',
    scheduled: true,
    preview: <ReelDemo id="export-report" name="Export report" />,
    cover: (
      <img
        src="/demos/covers/export-report.jpg"
        alt="A blue printer printing a sales report"
        width={577}
        height={328}
        loading="lazy"
        className="w-full rounded-2xl"
      />
    ),
    download: { href: '/downloads/export-report.zip', note: 'Free, MIT licence. Open open-me.html to try it without installing.' },
    github: 'https://github.com/iamsakthi-in/ui-components/tree/main/export-report',
  },
  {
    id: 'appointment-booking',
    name: 'Appointment booking',
    group: 'animated',
    description: 'People choose a day and a free time on a desk calendar, and a rubber stamp books it. If someone else was faster, the nearest free time is offered.',
    usage: 'ai-assisted',
    added: '2027-01-07',
    scheduled: true,
    preview: <ReelDemo id="appointment-booking" name="Appointment booking" />,
    cover: (
      <img
        src="/demos/covers/appointment-booking.jpg"
        alt="A violet desk calendar with a rubber stamp above it"
        width={577}
        height={328}
        loading="lazy"
        className="w-full rounded-2xl"
      />
    ),
    download: { href: '/downloads/appointment-booking.zip', note: 'Free, MIT licence. Open open-me.html to try it without installing.' },
    github: 'https://github.com/iamsakthi-in/ui-components/tree/main/appointment-booking',
  },
  {
    id: 'coupon-apply',
    name: 'Coupon apply',
    group: 'animated',
    description: 'People type a code or pick a ticket. When it works, the end of the ticket tears off and lands on the bill, and the total goes down. When it does not, the ticket says why.',
    usage: 'ai-assisted',
    added: '2027-01-12',
    scheduled: true,
    preview: <ReelDemo id="coupon-apply" name="Coupon apply" />,
    cover: (
      <img
        src="/demos/covers/coupon-apply.jpg"
        alt="An orange coupon ticket with its end torn off, in front of a pink and a yellow ticket"
        width={577}
        height={328}
        loading="lazy"
        className="w-full rounded-2xl"
      />
    ),
    download: { href: '/downloads/coupon-apply.zip', note: 'Free, MIT licence. Open open-me.html to try it without installing.' },
    github: 'https://github.com/iamsakthi-in/ui-components/tree/main/coupon-apply',
  },
  {
    id: 'file-upload',
    name: 'File upload',
    group: 'animated',
    description: 'A glass files dashboard for phones, tablets and desktops. When the internet goes off, each file waits where it stopped. When it is back, the upload continues from the same place.',
    usage: 'ai-assisted',
    added: '2027-01-14',
    scheduled: true,
    preview: <ReelDemo id="file-upload" name="File upload" height="h-[71.5rem] sm:h-[74.5rem] md:h-[66.5rem]" />,
    cover: (
      <img
        src="/demos/covers/file-upload.jpg"
        alt="An orange glass folder with a photo, a house plan and a video in it"
        width={577}
        height={328}
        loading="lazy"
        className="w-full rounded-2xl"
      />
    ),
    download: { href: '/downloads/file-upload.zip', note: 'Free, MIT licence. Open open-me.html to try it without installing.' },
    github: 'https://github.com/iamsakthi-in/ui-components/tree/main/file-upload',
  },
  {
    id: 'otp-input',
    name: 'OTP input',
    group: 'animated',
    description: 'Paste the code and the numbers jump out of an envelope into the boxes. A wrong code falls out again and says how many tries are left. The right code closes the envelope with a green seal.',
    usage: 'ai-assisted',
    added: '2027-01-19',
    scheduled: true,
    preview: <ReelDemo id="otp-input" name="OTP input" height="h-[46rem] sm:h-[58.5rem]" />,
    cover: (
      <img
        src="/demos/covers/otp-input.jpg"
        alt="Six yellow number tiles jumping out of a paper envelope with a red wax seal"
        width={577}
        height={328}
        loading="lazy"
        className="w-full rounded-2xl"
      />
    ),
    download: { href: '/downloads/otp-input.zip', note: 'Free, MIT licence. Open open-me.html to try it without installing.' },
    github: 'https://github.com/iamsakthi-in/ui-components/tree/main/otp-input',
  },
  {
    id: 'order-tracking',
    name: 'Order tracking',
    group: 'animated',
    description: 'A scooter rides through the city, and the road below it is the progress line. When the order is late, it rains and the new time shows next to the old one. At the end the parcel jumps out at the door.',
    usage: 'ai-assisted',
    added: '2027-01-21',
    scheduled: true,
    preview: <ReelDemo id="order-tracking" name="Order tracking" height="h-[48.5rem] sm:h-[62.5rem]" />,
    cover: (
      <img
        src="/demos/covers/order-tracking.jpg"
        alt="A delivery rider on a red scooter in a yellow city, 12 minutes away"
        width={577}
        height={328}
        loading="lazy"
        className="w-full rounded-2xl"
      />
    ),
    download: { href: '/downloads/order-tracking.zip', note: 'Free, MIT licence. Open open-me.html to try it without installing.' },
    github: 'https://github.com/iamsakthi-in/ui-components/tree/main/order-tracking',
  },
];
