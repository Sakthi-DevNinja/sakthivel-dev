import React, { useState, useEffect } from 'react';
import { Navbar } from '../components/Navbar';
import { ProjectCard } from '../components/ProjectCard';
import { ExperienceSection } from '../components/ExperienceSection';
import TechnicalCapabilities from '../components/TechnicalCapabilities';
import { SectionHeader } from '../components/SectionHeader';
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

const PROFILE_IMAGE = "/owner/sakthi.webp";
const ABOUT_IMAGE = "/owner/about-sakthi.webp";

const EMAIL = "iamsakthi.dev@gmail.com";
const LINKEDIN_URL = "https://linkedin.com/in/sakthivel-dev";
const WHATSAPP_URL = "https://wa.me/919585909130?text=Hi%20Sakthivel,%20I%20visited%20your%20portfolio%20and%20I%20would%20like%20to%20discuss%20a%20project%20with%20you.";


const INITIAL_COUNT = 4;

const Home: React.FC = () => {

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
        <section id="home" className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-black px-6">

          {/* Glow Effect absolute center */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-136 h-136 rounded-full bg-blue-800/20 blur-[140px] z-0"></div>

          <div className="absolute inset-0 flex items-center justify-center pt-28 md:pt-40">
             <img
               src={PROFILE_IMAGE}
               alt={`${PERSON_NAME} – Professional Portrait`}
               fetchPriority="high"
               className="enter-fade h-full w-auto max-h-[90vh] object-contain pointer-events-none select-none"
               style={{
                 maskImage: 'linear-gradient(to bottom, black 30%, transparent 80%)',
                 WebkitMaskImage: 'linear-gradient(to bottom, black 30%, transparent 80%)'
               }}
             />
          </div>

          <div className="relative z-20 flex flex-col items-center text-center mt-120 md:mt-120">
             <p className="enter-rise mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/60 backdrop-blur px-4 py-1.5 text-xs md:text-sm text-neutral-200">
               <span className="w-2 h-2 rounded-full bg-emerald-400" aria-hidden="true"></span>
               Open to new roles
             </p>
             <p className="enter-rise text-[#3B82F6] font-bold tracking-[0.12em] min-[380px]:tracking-[0.2em] md:tracking-[0.4em] mb-2 text-xs md:text-xl drop-shadow-lg">
               FULL STACK DEVELOPER | FRONTEND & UI/UX
             </p>
             <h1 className="enter-rise text-[2.6rem] min-[360px]:text-5xl md:text-9xl lg:text-[10rem] font-bold tracking-widest leading-none uppercase select-none metallic-text whitespace-nowrap">
                {PERSON_NAME}
             </h1>

              <p className="enter-rise text-[#9d9d9d] text-xs font-bold tracking-wider min-[380px]:tracking-widest md:tracking-[0.2em] mt-2 md:text-base">3.8 Years | JavaScript, React, PHP, MySQL, REST APIs, Figma</p>

              <SocialMedia className="enter-rise justify-center mt-8" />

         </div>
        </section>

        {/* ===== What I bring ===== */}
        <section id="strengths" className="py-16 md:py-24 px-6">
          <div className="max-w-6xl mx-auto">
            <SectionHeader title="What I bring" />

            <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-5">
                {KEY_STRENGTHS.map((strength, idx) => (
                  <li key={idx} className="flex items-start gap-4 text-neutral-300 text-base md:text-lg font-light leading-relaxed">
                    <span className="w-4 h-px bg-accent mt-3.5 shrink-0" aria-hidden="true"></span>
                    {strength}
                  </li>
                ))}
            </ul>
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
              {SYSTEMS
                .slice(0, expanded ? SYSTEMS.length : INITIAL_COUNT)
                .map(system => (
                  <ProjectCard key={system.id} project={system} />
                ))}
            </div>

            {SYSTEMS.length > INITIAL_COUNT && (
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
                  {expanded ? "Show fewer projects" : `Show all ${SYSTEMS.length} projects`}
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

               <div className="relative w-full max-w-sm aspect-square rounded-4xl overflow-hidden border border-blue-500/20 bg-black shadow-2xl">
                  <img
                    src={ABOUT_IMAGE}
                    alt={PERSON_NAME}
                    loading="lazy"
                    width={1024}
                    height={1024}
                    className="w-full h-full object-cover grayscale"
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

        {/* ===== Product Lab teaser ===== */}
        <section id="lab-teaser" className="py-24 px-6">
          <div className="max-w-6xl mx-auto">
            <SectionHeader title="Product Lab" />

            <div className="glass p-8 md:p-12 rounded-[2.5rem] relative overflow-hidden border-blue-500/10 flex flex-col md:flex-row md:items-center justify-between gap-8">
              <div className="absolute top-0 left-0 w-full h-px bg-linear-to-r from-transparent via-blue-500 to-transparent" aria-hidden="true"></div>
              <div className="max-w-2xl">
                <h3 className="text-2xl md:text-4xl font-semibold tracking-tight mb-4">My own products</h3>
                <p className="text-lg md:text-xl text-neutral-400 font-light leading-relaxed">
                  A space for the products I design and build on my own, from idea to launch. The first ones are coming soon.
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

        {/* ===== Education ===== */}
        <section id="education" className="py-24 px-6">
          <div className="max-w-6xl mx-auto">
            <SectionHeader title="Education" />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {EDUCATION.map((edu, idx) => (
                <div key={idx} className="glass p-8 md:p-12 rounded-[2.5rem] group hover:border-blue-500/40 transition-all duration-500">
                  <span className="mono text-blue-500 text-xs uppercase tracking-widest block mb-4 font-bold">{edu.period}</span>
                  <h3 className="text-2xl font-bold mb-3 group-hover:text-blue-400 transition-colors tracking-tight">{edu.degree}</h3>
                  <p className="text-[#9d9d9d] mb-3 font-light italic text-lg">{edu.university}</p>
                  <p className="text-lg text-[#9d9d9d] font-light italic">{edu.institution} - {edu.city}</p>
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
            </div>
          </div>
        </section>
      </main>

      <Footer />

    </div>
  );
};

export default Home;
