import React from 'react';
import { useLocation, useNavigate } from "react-router-dom";
import { ThemeToggle } from './ui/ThemeToggle';

interface NavbarProps {
  scrolled: boolean;
  name: string;
  onHomeClick: () => void;
  onLabClick: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ scrolled, name, onHomeClick, onLabClick }) => {

  const location = useLocation();
  const navigate = useNavigate();

  const [activeSection, setActiveSection] = React.useState<string>('');
  const [menuOpen, setMenuOpen] = React.useState(false);

  const navRef = React.useRef<HTMLElement>(null);

  // Close the mobile menu on Escape, on a tap or click outside the navbar, or when the route changes
  React.useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setMenuOpen(false); };
    const onOutside = (e: PointerEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onOutside);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onOutside);
    };
  }, [menuOpen]);

  React.useEffect(() => { setMenuOpen(false); }, [location.pathname]);

  React.useEffect(() => {
    // Which nav link lights up while each section is in view ('' = none)
    const sectionToLink: Record<string, string> = {
      'home': '',
      'strengths': '',
      'work': 'work',
      'experience': 'experience',
      'about': 'about',
      'how-i-work': 'about',
      'technical-capabilities': 'skills',
      'lab-teaser': 'product-lab',
      'product-lab-detailed': 'product-lab',
      'library-teaser': 'components',
      'education': '',
      'contact': ''
    };
    const sectionIds = Object.keys(sectionToLink);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setActiveSection(sectionToLink[entry.target.id] ?? '');
          }
        });
      },
      {
        rootMargin: '-40% 0px -50% 0px',
        threshold: 0
      }
    );

    sectionIds.forEach(id => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // Detect router pages
  React.useEffect(() => {

    if (location.pathname.startsWith("/product-lab")) {
      setActiveSection("product-lab");
    }

    if (location.pathname.startsWith("/components")) {
      setActiveSection("components");
    }

    if (location.pathname === "/") {
      setActiveSection("");
    }

  }, [location.pathname]);


  const links = [
    { id: 'work', label: 'Work', href: '#work' },
    { id: 'experience', label: 'Experience', href: '#experience' },
    { id: 'about', label: 'About', href: '#about' },
    { id: 'skills', label: 'Skills', href: '#technical-capabilities' },
    { id: 'product-lab', label: 'Product Lab', href: '#lab-teaser' },
    { id: 'components', label: 'Components', href: '/components/' }
  ];

  const handleNavClick = (e: React.MouseEvent, link: typeof links[number]) => {
    setMenuOpen(false);

    // Product Lab
    if (link.id === "product-lab") {
      e.preventDefault();
      onLabClick();
      return;
    }

    // Component Library page
    if (link.id === "components") {
      e.preventDefault();
      if (window.gtag) {
        window.gtag('event', 'component_library_access', { event_category: 'engagement', event_label: 'Nav link', value: 1 });
      }
      navigate("/components/");
      return;
    }

    // If not on home page, redirect first
    if (location.pathname !== "/") {
      e.preventDefault();
      navigate(`/${link.href}`);
      return;
    }
  };

  return (
    <nav ref={navRef} aria-label="Main" className="fixed top-5 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-6xl">
      
      <div className={`glass rounded-full flex items-center justify-between gap-1.5 min-[360px]:gap-3 pl-4 min-[360px]:pl-5 pr-2 py-2 shadow-2xl transition-colors duration-500 ${scrolled ? 'bg-black/70!' : 'bg-black/45!'}`}>
        
        <button onClick={onHomeClick} aria-label="Back to top" className="flex items-center gap-2 sm:gap-3 group min-w-0 min-h-11">
          <div className="w-2 h-2 rounded-full bg-accent shadow-[0_0_12px_var(--color-accent)]"></div>
          <span className="text-sm min-[360px]:text-base sm:text-lg font-bold tracking-normal min-[360px]:tracking-wide uppercase truncate">{name}</span>
        </button>

        <div className="hidden lg:flex gap-1">
          {links.map(link => (
            <a
              key={link.id}
              href={link.href}
              onClick={(e) => handleNavClick(e, link)}
              className={`text-[0.95rem] px-3.5 py-2 rounded-full cursor-pointer whitespace-nowrap transition-colors
                ${activeSection === link.id
                  ? 'text-ink bg-white/8'
                  : 'text-muted hover:text-ink hover:bg-white/5'}`}
            >
              {link.label}
            </a>
          ))}
        </div>

        <ThemeToggle className="hidden sm:grid ml-auto lg:ml-0" />

        <a
          href="#contact"
          onClick={(e) => {
            setMenuOpen(false);
            if (location.pathname !== "/") {
              e.preventDefault();
              navigate("/#contact");
            }
          }}
          className="inline-flex items-center min-h-11 px-4 min-[360px]:px-5 rounded-full bg-accent fixed-white font-semibold text-[0.95rem] hover:brightness-110 transition-[filter] shrink-0 ml-auto sm:ml-0"
        >
          Connect
        </a>

        {/* Mobile / tablet menu toggle */}
        <button
          type="button"
          onClick={() => setMenuOpen(o => !o)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          className="lg:hidden w-11 h-11 flex flex-col items-center justify-center gap-1.5 rounded-full hover:bg-white/5 transition-colors shrink-0"
        >
          <span className={`block h-px w-5 bg-white transition-transform duration-300 ${menuOpen ? 'translate-y-[3.5px] rotate-45' : ''}`}></span>
          <span className={`block h-px w-5 bg-white transition-transform duration-300 ${menuOpen ? '-translate-y-[3.5px] -rotate-45' : ''}`}></span>
        </button>

      </div>

      {/* Mobile / tablet dropdown */}
      <div
        id="mobile-nav"
        className={`lg:hidden absolute left-0 right-0 top-full mt-3 glass bg-black/80 rounded-3xl p-3 shadow-2xl origin-top transition-all duration-300 ${menuOpen ? 'opacity-100 scale-100 pointer-events-auto' : 'opacity-0 scale-95 pointer-events-none'}`}
      >
        {links.map(link => (
          <a
            key={link.id}
            href={link.href}
            tabIndex={menuOpen ? 0 : -1}
            onClick={(e) => handleNavClick(e, link)}
            className={`block px-5 py-3.5 rounded-2xl text-base transition-colors
              ${activeSection === link.id
                ? 'text-ink bg-white/8'
                : 'text-muted hover:text-ink hover:bg-white/5'}`}
          >
            {link.label}
          </a>
        ))}
        <div className="sm:hidden border-t border-line mt-2 pt-2">
          <ThemeToggle withLabel tabIndex={menuOpen ? 0 : -1} />
        </div>
      </div>

    </nav>
  );
};