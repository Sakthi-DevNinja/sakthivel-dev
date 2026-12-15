import React from 'react';
import { useLocation, useNavigate } from "react-router-dom";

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

  // Close the mobile menu on Escape or when the route changes
  React.useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setMenuOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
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

    if (location.pathname === "/") {
      setActiveSection("");
    }

  }, [location.pathname]);


  const links = [
    { id: 'work', label: 'Work', href: '#work' },
    { id: 'experience', label: 'Experience', href: '#experience' },
    { id: 'about', label: 'About', href: '#about' },
    { id: 'skills', label: 'Skills', href: '#technical-capabilities' },
    { id: 'product-lab', label: 'Product Lab', href: '#lab-teaser' }
  ];

  const handleNavClick = (e: React.MouseEvent, link: typeof links[number]) => {
    setMenuOpen(false);

    // Product Lab
    if (link.id === "product-lab") {
      e.preventDefault();
      onLabClick();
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
    <nav className={`fixed top-8 left-1/2 -translate-x-1/2 z-50 transition-all duration-700 ease-in-out ${scrolled ? 'w-[90%] md:w-auto' : 'w-[95%] md:w-[85%]'}`}>
      
      <div className={`glass px-4 min-[360px]:px-5 md:px-8 py-5 rounded-full flex items-center justify-between md:justify-center gap-3 md:gap-8 lg:gap-12 shadow-2xl transition-all duration-500 ${scrolled ? 'bg-black/40 py-4 scale-95' : 'scale-100'}`}>
        
        <button onClick={onHomeClick} className="flex items-center gap-2 sm:gap-3 group min-w-0">
          <div className="w-2 h-2 rounded-full bg-blue-500 group-hover:animate-ping"></div>
          <span className="mono text-sm sm:text-lg font-bold tracking-wide min-[360px]:tracking-wider sm:tracking-widest uppercase truncate">{name}</span>
        </button>

        <div className="hidden lg:flex gap-8">
          {links.map(link => (
            <a
              key={link.id}
              href={link.href}
              onClick={(e) => handleNavClick(e, link)}
              className={`text-[12px] uppercase tracking-[0.3em] mono font-medium cursor-pointer whitespace-nowrap transition-all 
                ${activeSection === link.id
                  ? 'text-blue-400'
                  : 'text-[#9d9d9d] hover:text-blue-400'}`}
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="h-4 w-px bg-white/10 hidden lg:block"></div>

        <a
          href="#contact"
          onClick={(e) => {
            setMenuOpen(false);
            if (location.pathname !== "/") {
              e.preventDefault();
              navigate("/#contact");
            }
          }}
          className="text-xs uppercase tracking-[0.15em] sm:tracking-[0.3em] text-white hover:text-blue-300 transition-colors mono font-bold bg-blue-600/20 px-3 sm:px-4 md:px-6 py-2 rounded-full shrink-0 relative before:absolute before:content-[''] before:-inset-y-1.5 before:inset-x-0 ml-auto md:ml-0 border border-blue-500/30"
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
          className="lg:hidden w-9 h-9 flex flex-col items-center justify-center gap-1.5 rounded-full relative before:absolute before:content-[''] before:-inset-1 hover:bg-white/5 transition-colors shrink-0"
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
            className={`block px-5 py-3.5 rounded-2xl text-[12px] uppercase tracking-[0.3em] mono font-medium transition-colors
              ${activeSection === link.id
                ? 'text-blue-400 bg-blue-500/10'
                : 'text-[#9d9d9d] hover:text-blue-400 hover:bg-white/5'}`}
          >
            {link.label}
          </a>
        ))}
      </div>

    </nav>
  );
};