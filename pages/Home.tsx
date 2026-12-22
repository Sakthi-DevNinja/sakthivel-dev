import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { usePageMeta } from '../components/usePageMeta';
import { Navbar } from '../components/Navbar';
import { ProjectCard } from '../components/ProjectCard';
import { ExperienceSection } from '../components/ExperienceSection';
import TechnicalCapabilities from '../components/TechnicalCapabilities';
import { SectionHeader } from '../components/SectionHeader';
import { StrengthsBento } from '../components/StrengthsBento';
import { TechOrbit } from '../components/TechOrbit';
import { StatusPill } from '../components/ui/StatusPill';
import { ButtonLink } from '../components/ui/Button';
import { InfoChip } from '../components/ui/InfoChip';
import {
  PERSON_NAME,
  ABOUT_TEXT,
  HOW_I_WORK,
  SYSTEM_THINKING_TEXT,
  INTERNAL_TOOLS_PHILOSOPHY_TEXT,
  KEY_STRENGTHS,
  CONFIDENTIAL_NOTICE,
  SYSTEMS,
  EXPERIENCE,
  EDUCATION,
  AVAILABILITY
} from '../constants';

import { SocialMedia } from "../components/SocialMedia";
import { Footer } from "../components/Footer";

const PROFILE_IMAGE = "/owner/sakthivel-s-full-stack-developer.webp";

const EMAIL = "iamsakthi.dev@gmail.com";
const LINKEDIN_URL = "https://linkedin.com/in/sakthivel-dev";
const WHATSAPP_URL = "https://wa.me/919585909130?text=Hi%20Sakthivel,%20I%20visited%20your%20portfolio%20and%20I%20would%20like%20to%20discuss%20a%20project%20with%20you.";


const INITIAL_COUNT = 4;

// Show a mix first: two confidential tools and the two public client projects.
const FEATURED_FIRST = ['ticket-management', 'restaurant-website', 'field-service-app', 'mirabella-ministry'];
const ORDERED_SYSTEMS = [
  ...FEATURED_FIRST.map(id => SYSTEMS.find(s => s.id === id)).filter((s): s is typeof SYSTEMS[number] => Boolean(s)),
  ...SYSTEMS.filter(s => !FEATURED_FIRST.includes(s.id)),
];

const Home: React.FC = () => {
  const navigate = useNavigate();
  usePageMeta({
    title: "Sakthivel S | Full Stack Developer | Frontend & UI/UX",
    description: "Sakthivel S is a Full Stack Developer from Krishnagiri, Tamil Nadu, building ERP and SaaS products with JavaScript, React, PHP, MySQL and Figma.",
    path: '/',
  });

  const [scrolled, setScrolled] = useState(false);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;

      if (!hash) return;

      const el = document.querySelector(hash);

      if (el) {
        const yOffset = -100;
        const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;

        window.scrollTo({
          top: y,
          behavior: "smooth"
        });
      }
    };

    window.addEventListener("hashchange", handleHashChange);
    handleHashChange();

    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  const handleHomeClick = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleLabClick = () => {

    if (window.gtag) {
      window.gtag('event', 'product_lab_access', {
        event_category: 'engagement',
        event_label: 'Access Product Lab Button',
        value: 1
      });
    }

    window.location.href = "/product-lab/";
  };

  const internalToolsParagraphs = INTERNAL_TOOLS_PHILOSOPHY_TEXT
    .split('\n')
    .map(line => line.trim())
    .filter(Boolean);

  return (
    <div className="relative z-10 min-h-screen flex flex-col bg-black">

      <a href="#main" className="skip-link">Skip to content</a>

      <Navbar
        scrolled={scrolled}
        name={PERSON_NAME}
        onHomeClick={handleHomeClick}
        onLabClick={handleLabClick}
      />


      <main id="main" tabIndex={-1} className="grow focus:outline-none">

        {/* ===== Hero ===== */}
        <section id="home" className="relative min-h-screen flex items-center overflow-hidden px-6 pt-32 pb-16 lg:pt-28">
          {/* faint blueprint grid, strongest behind the photo */}
          <div
            className="absolute inset-0 pointer-events-none [background-image:linear-gradient(var(--color-line)_1px,transparent_1px),linear-gradient(90deg,var(--color-line)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(ellipse_70%_60%_at_70%_45%,#000_20%,transparent_75%)]"
            aria-hidden="true"
          ></div>

          <div className="relative max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] gap-10 items-center">
            <div>
              <StatusPill className="enter-rise">Open to new roles</StatusPill>
              {/* One heading for search and screen readers, "Sakthivel S – Full Stack Developer": the role line sits above the name */}
              <h1 className="enter-rise mt-7 flex flex-col-reverse">
                <span className="mt-3 block text-[3.4rem] min-[400px]:text-7xl md:text-8xl lg:text-[7.4rem] font-bold leading-[0.92] tracking-[-0.045em] metallic-text pb-2">
                  {PERSON_NAME}
                </span>
                <span className="mono text-sm font-normal text-accent-soft tracking-wide after:content-['_·_Frontend_&_UI/UX']">
                  <span className="sr-only"> – </span>Full Stack Developer
                </span>
              </h1>
              <p className="enter-rise mt-6 max-w-[40ch] text-lg md:text-xl text-neutral-300 leading-relaxed">
                I design the screens and build them for real: the interface, the APIs and the database behind it.
              </p>
              <ul className="enter-rise mt-6 flex flex-wrap gap-2" aria-label="Experience and main skills">
                <li className="glass rounded-lg px-2.5 py-1 mono text-sm text-white border-accent/45! bg-accent/12!">3 years 8 months</li>
                {['JavaScript', 'React', 'PHP', 'MySQL', 'REST APIs', 'Figma'].map(t => (
                  <li key={t} className="glass rounded-lg px-2.5 py-1 mono text-sm text-neutral-300">{t}</li>
                ))}
              </ul>
              <div className="enter-rise mt-8 flex flex-wrap gap-3">
                <ButtonLink href="#work">See my work</ButtonLink>
                <ButtonLink
                  variant="glass"
                  href={`mailto:${EMAIL}`}
                  onClick={() => { if (window.gtag) window.gtag('event', 'email_click', { event_category: 'contact', event_label: 'Hero Email Button' }); }}
                >
                  Email me
                </ButtonLink>
              </div>
              <SocialMedia className="enter-rise mt-7" />
            </div>

            <div className="relative h-[420px] sm:h-[520px] lg:h-[min(78vh,680px)] flex items-end justify-center">
              <div className="absolute top-[12%] w-[78%] aspect-square rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.45),transparent_65%)] blur-2xl" aria-hidden="true"></div>
              <TechOrbit />
              <img
                src={PROFILE_IMAGE}
                alt={`${PERSON_NAME}, Full Stack Developer`}
                width={791}
                height={1215}
                fetchPriority="high"
                className="enter-fade relative z-20 h-full w-auto object-contain grayscale contrast-105 [.light_&]:grayscale-0 [.light_&]:contrast-100 [mask-image:linear-gradient(to_bottom,#000_62%,transparent_98%)]"
              />
              <InfoChip
                className="enter-rise absolute z-30 left-0 lg:-left-6 top-[54%]"
                aria-hidden="true"
                icon={<path d="M12 20h9M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4z" />}
                title="Every screen"
                sub="sketched, built, refined"
              />
              <InfoChip
                className="enter-rise absolute z-30 right-0 bottom-[12%]"
                aria-hidden="true"
                icon={<path d="M16 18l6-6-6-6M8 6l-6 6 6 6" />}
                title="Built end to end"
                sub="UI, APIs, MySQL"
              />
            </div>
          </div>
        </section>

        {/* ===== What I bring ===== */}
        <section id="strengths" className="py-16 md:py-24 px-6">
          <div className="max-w-6xl mx-auto">
            <SectionHeader title="What I bring" />

            <StrengthsBento strengths={KEY_STRENGTHS} />
          </div>
        </section>

        {/* ===== Selected work ===== */}
        <section id="work" className="py-24 px-6">
          <div className="max-w-6xl mx-auto">
            <SectionHeader title="Selected work" />

            <div className="max-w-3xl mb-8 space-y-4 text-lg text-neutral-200 leading-relaxed">
              <p>
                At EssEmm, I designed and built every screen of the products I worked on, and I handled the user
                experience as well as the UI: how each screen flows into the next, based on the requirements.
              </p>
              <p>
                For each one, I discussed the requirements with the team, planned the flow and designed it following
                the team's direction. Here is a selection of that work.
              </p>
            </div>

            <p className="max-w-3xl mb-12 flex items-start gap-3 text-sm text-muted leading-relaxed">
              <svg className="mt-0.5 shrink-0 text-accent-soft" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0110 0v4"/></svg>
              {CONFIDENTIAL_NOTICE}
            </p>

            <div className="flex flex-col gap-8">
              {/* All projects are in the page's HTML; the later ones stay hidden until "Show all" */}
              {ORDERED_SYSTEMS.map((system, idx) => (
                <div key={system.id} hidden={!expanded && idx >= INITIAL_COUNT}>
                  <ProjectCard project={system} flip={idx % 2 === 1} />
                </div>
              ))}
            </div>

            {ORDERED_SYSTEMS.length > INITIAL_COUNT && (
              <div className="flex justify-center mt-12">
                <button
                  type="button"
                  aria-expanded={expanded}
                  onClick={() => {
                    if (expanded) document.getElementById('work')?.scrollIntoView();
                    setExpanded(e => !e);
                  }}
                  className="min-h-11 px-8 rounded-full border border-line text-sm text-ink hover:text-accent-soft hover:border-accent/50 transition-colors"
                >
                  {expanded ? "Show fewer projects" : `Show all ${ORDERED_SYSTEMS.length} projects`}
                </button>
              </div>
            )}

          </div>
        </section>

        {/* ===== Experience ===== */}
        <section id="experience" className="py-24 px-6">
          <div className="max-w-6xl mx-auto">
            <SectionHeader title="Experience" />

            <div className="space-y-24 max-w-4xl">
              {EXPERIENCE.map((exp, idx) => (
                <ExperienceSection key={idx} experience={exp} />
              ))}
            </div>
          </div>
        </section>

        {/* ===== About me ===== */}
        <section id="about" className="py-24 px-6">
          <div className="max-w-6xl mx-auto">
            <SectionHeader title="About me" />

            <div className="glass p-6 md:p-12 rounded-[2.5rem] relative overflow-hidden grid grid-cols-1 md:grid-cols-[minmax(0,22rem)_1fr] gap-10 md:gap-14 items-start">

               <div className="absolute right-0 top-0 translate-x-1/2 -translate-y-1/2 w-[20rem] h-80 rounded-full bg-blue-800/20 blur-[140px] z-0" aria-hidden="true"></div>

               <div className="relative w-full max-w-sm aspect-square rounded-4xl overflow-hidden border border-blue-500/20 bg-neutral-950 bg-[radial-gradient(70%_70%_at_50%_35%,rgba(37,99,235,0.35),transparent_70%)] shadow-2xl">
                  {/* Same cut-out photo as the hero, on a soft blue glow */}
                  <img
                    src={PROFILE_IMAGE}
                    alt={`${PERSON_NAME}, Full Stack Developer`}
                    loading="lazy"
                    width={791}
                    height={1215}
                    className="w-full h-full object-cover object-top grayscale [.light_&]:grayscale-0"
                  />
               </div>

               <div className="relative max-w-none">
                  {ABOUT_TEXT.split('\n\n').map((paragraph, idx) => (
                   <p key={idx} className="text-lg md:text-xl font-light leading-relaxed text-neutral-300 mb-6 last:mb-0">
                     {paragraph}
                   </p>
                  ))}

                  {/* Resume download hidden for now.
                      To re-enable: add the new PDF to public/owner/ and update the href below.
                  <div className="flex justify-start mt-10">
                    <a
                      href="./owner/Sakthivel-full_stack_web_developer.pdf"
                      download="Sakthivel-CV.pdf"
                      onClick={() => {
                        if (window.gtag) {
                          window.gtag('event', 'download_cv', {
                            event_category: 'engagement',
                            event_label: 'CV Download Button',
                            value: 1
                          });
                        }
                      }}
                      className="px-10 py-4 bg-white text-black font-bold rounded-full hover:scale-105 transition-all w-full md:w-auto text-center shadow-xl"
                    >
                      Grab My Resume
                    </a>
                  </div>
                  */}

               </div>
            </div>
          </div>
        </section>

        {/* ===== How I work (process + architecture + internal tools) ===== */}
        <section id="how-i-work" className="py-24 px-6">
          <div className="max-w-6xl mx-auto">
            <SectionHeader title="How I work" />

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
              <div className="glass lg:col-span-3 p-8 md:p-12 rounded-[2.5rem] relative overflow-hidden">
                <div className="absolute left-0 top-0 -translate-x-1/2 -translate-y-1/2 w-[20rem] h-80 rounded-full bg-blue-800/20 blur-[140px] z-0" aria-hidden="true"></div>
                <h3 className="relative text-2xl font-semibold tracking-tight mb-8">My process</h3>
                <ul className="relative space-y-6">
                  {HOW_I_WORK.map((step, idx) => (
                    <li key={idx} className="flex items-start gap-4 text-lg font-light leading-relaxed text-neutral-300">
                      <span className="w-4 h-px bg-accent mt-3.5 shrink-0" aria-hidden="true"></span>
                      {step}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-2 flex flex-col gap-6">
                <div id="arch-thinking" className="glass p-8 md:p-10 rounded-[2.5rem]">
                  <h3 className="text-2xl font-semibold tracking-tight mb-4">How I think about systems</h3>
                  <p className="text-base md:text-lg font-light leading-relaxed text-neutral-300">
                    {SYSTEM_THINKING_TEXT}
                  </p>
                </div>

                <div id="internal-tools-philosophy" className="glass p-8 md:p-10 rounded-[2.5rem]">
                  <h3 className="text-2xl font-semibold tracking-tight mb-4">Why internal tools matter</h3>
                  {internalToolsParagraphs.map((paragraph, idx) => (
                    <p key={idx} className="text-base md:text-lg font-light leading-relaxed text-neutral-300 mb-4 last:mb-0">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===== Skills ===== */}
        <section id="technical-capabilities" className="py-24 px-6">
          <div className="max-w-6xl mx-auto">
            <SectionHeader title="Skills" />
            <TechnicalCapabilities />
          </div>
        </section>

        {/* ===== Product Lab teaser (empty until the first build is ready) ===== */}
        <section id="lab-teaser" className="py-24 px-6">
          <div className="max-w-6xl mx-auto">
            <SectionHeader title="Product Lab" />

            <div className="glass p-8 md:p-12 rounded-[2.5rem] relative overflow-hidden border-blue-500/10 flex flex-col md:flex-row md:items-center justify-between gap-8">
              <div className="absolute top-0 left-0 w-full h-px bg-linear-to-r from-transparent via-blue-500 to-transparent" aria-hidden="true"></div>
              <div className="max-w-2xl">
                <p className="mb-4"><span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-semibold border bg-accent/12 text-accent-soft border-accent/30"><span className="w-1.5 h-1.5 rounded-full bg-accent-soft animate-pulse motion-reduce:animate-none" aria-hidden="true" />Coming soon</span></p>
                <h3 className="text-2xl md:text-4xl font-semibold tracking-tight mb-4">Tools I build to try new ideas</h3>
                <p className="text-lg md:text-xl text-neutral-400 font-light leading-relaxed">
                  Small tools and products I design and build end to end, to test new ideas and show how I work. The first one is on its way.
                </p>
              </div>
              <button
                onClick={handleLabClick}
                className="shrink-0 px-8 py-4 glass border-blue-500/40 text-blue-400 font-semibold rounded-full hover:bg-blue-500/20 transition-all"
              >
                Visit Product Lab
              </button>
            </div>
          </div>
        </section>

        {/* ===== Component Library teaser ===== */}
        <section id="library-teaser" className="py-24 px-6">
          <div className="max-w-6xl mx-auto">
            <SectionHeader title="Component Library" />

            <div className="glass p-8 md:p-12 rounded-[2.5rem] relative overflow-hidden border-blue-500/10 flex flex-col md:flex-row md:items-center justify-between gap-8">
              <div className="absolute top-0 left-0 w-full h-px bg-linear-to-r from-transparent via-blue-500 to-transparent" aria-hidden="true"></div>
              <div className="max-w-2xl">
                <h3 className="text-2xl md:text-4xl font-semibold tracking-tight mb-4">UI components I design and build</h3>
                <p className="text-lg md:text-xl text-neutral-400 font-light leading-relaxed">
                  Everyday UI, glassmorphism and new ideas, live and ready to try, starting with the ones behind this website.
                </p>
              </div>
              <a
                href="/components/"
                onClick={(e) => {
                  e.preventDefault();
                  if (window.gtag) {
                    window.gtag('event', 'component_library_access', { event_category: 'engagement', event_label: 'Home teaser', value: 1 });
                  }
                  navigate("/components/");
                }}
                className="shrink-0 inline-flex items-center justify-center min-h-11 px-8 py-4 glass border-blue-500/40 text-blue-400 font-semibold rounded-full hover:bg-blue-500/20 transition-all"
              >
                See the library
              </a>
            </div>
          </div>
        </section>

        {/* ===== Education ===== */}
        <section id="education" className="py-24 px-6">
          <div className="max-w-6xl mx-auto">
            <SectionHeader title="Education" />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {EDUCATION.map((edu, idx) => (
                <div key={idx} className="glass p-8 md:p-12 rounded-[2.5rem] group hover:border-blue-500/40 transition-all duration-500">
                  <span className="mono text-accent-soft text-sm block mb-4">{edu.period}</span>
                  <h3 className="text-2xl font-bold mb-3 group-hover:text-blue-400 transition-colors tracking-tight">{edu.degree}</h3>
                  <p className="text-neutral-300 mb-2 text-lg">{edu.university}</p>
                  <p className="text-base text-muted">{edu.institution}, {edu.city}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===== Contact ===== */}
        <section id="contact" className="py-24 px-6">
          <div className="max-w-6xl mx-auto">
            <SectionHeader title="Contact" />

            <div className="glass rounded-[3rem] px-6 py-16 md:p-24 text-center relative overflow-hidden border-blue-500/10">
              <div className="absolute top-0 left-0 w-full h-px bg-linear-to-r from-transparent via-blue-500 to-transparent" aria-hidden="true"></div>
              <h3 className="text-4xl md:text-7xl font-bold mb-8 tracking-tighter text-balance">Let's work together.</h3>
              <p className="text-lg md:text-2xl text-neutral-400 mb-12 max-w-2xl mx-auto font-light leading-relaxed">
                {AVAILABILITY}
              </p>
              <div className="flex flex-col md:flex-row justify-center items-center gap-4 md:gap-6">
                <a
                  href={`mailto:${EMAIL}`}
                  className="px-10 py-5 bg-white text-black font-bold rounded-full hover:scale-105 transition-all w-full md:w-auto text-center shadow-xl"
                  onClick={() => {
                    if (window.gtag) {
                      window.gtag('event', 'email_click', { event_category: 'contact', event_label: 'Email Me Button' });
                    }
                  }}
                >
                  Email me
                </a>
                <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="px-10 py-5 glass rounded-full hover:bg-white/10 transition-colors w-full md:w-auto font-semibold text-center"
                  onClick={() => {
                    if (window.gtag) {
                      window.gtag('event', 'linkedin_profile_click', {
                        event_category: 'contact',
                        event_label: 'LinkedIn Network Button'
                      });
                    }
                  }}
                >
                  Connect on LinkedIn
                </a>
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="px-10 py-5 glass rounded-full hover:bg-white/10 transition-colors w-full md:w-auto font-semibold text-center"
                  onClick={() => {
                    if (window.gtag) {
                      window.gtag('event', 'whatsapp_click', { event_category: 'contact', event_label: 'Chat on WhatsApp Button' });
                    }
                  }}
                >
                  Chat on WhatsApp
                </a>
              </div>
              <p className="mt-10 text-muted flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2">
                <span>Or write to</span>
                <a href={`mailto:${EMAIL}`} className="mono text-accent-soft underline decoration-accent/40 underline-offset-4 hover:decoration-accent-soft">{EMAIL}</a>
              </p>
              <p className="mt-2 text-muted">Krishnagiri, Tamil Nadu, India · Open to work in Bengaluru</p>
            </div>
          </div>
        </section>
      </main>

      <Footer />

    </div>
  );
};

export default Home;
