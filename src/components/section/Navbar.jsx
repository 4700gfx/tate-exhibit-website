import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { gsap, ScrollTrigger, MOTION } from '../../lib/motion';
import { Menu, X } from 'lucide-react';
import Button from '../common/Button';

const navItems = [
  { key: 'home', name: 'Home', sectionId: 'home' },
  { key: 'aboutMe', name: 'About Me', sectionId: 'about-us' },
  { key: 'works', name: 'Works', sectionId: 'works' },
  { key: 'gallery', name: 'Gallery', sectionId: 'gallery' },
  { key: 'contactMe', name: 'Contact Me', sectionId: 'contact-me' }
];

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const navRef = useRef(null);
  const menuRef = useRef(null);
  const menuOpenRef = useRef(false);

  // Slide the bar away while scrolling down and bring it back on any scroll up,
  // so phones get the whole screen for the photos
  useLayoutEffect(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION.any, () => {
      const show = gsap.quickTo(navRef.current, 'yPercent', { duration: 0.35, ease: 'power2.out' });
      ScrollTrigger.create({
        start: 0,
        end: 'max',
        onUpdate: (self) => {
          if (menuOpenRef.current || self.scroll() < 120) show(0);
          else show(self.direction === 1 ? -100 : 0);
        },
      });
    });
    return () => mm.revert();
  }, []);

  // Menu links fall into place one after another, and the page behind stays still
  useLayoutEffect(() => {
    menuOpenRef.current = isMenuOpen;
    if (!isMenuOpen) return undefined;
    gsap.set(navRef.current, { yPercent: 0 });

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const mm = gsap.matchMedia(menuRef);
    mm.add(MOTION.any, () => {
      gsap.from('.menu-item', { autoAlpha: 0, y: 14, duration: 0.45, stagger: 0.05, delay: 0.05 });
    });

    return () => {
      document.body.style.overflow = previousOverflow;
      mm.revert();
    };
  }, [isMenuOpen]);

  // Highlight the link for the section that is on screen
  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.sectionId))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: '-45% 0px -45% 0px' }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  // Close the phone menu with the Escape key
  useEffect(() => {
    if (!isMenuOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setIsMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isMenuOpen]);

  const scrollToSection = (sectionId) => {
    setIsMenuOpen(false);
    // Wait a frame so the menu has closed and the page can scroll again
    requestAnimationFrame(() => {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  const linkClasses = (sectionId) =>
    `text-base cursor-pointer font-medium relative transition-opacity duration-300 hover:opacity-100 after:content-[''] after:absolute after:h-[2px] after:bg-tate-platinum after:left-0 after:-bottom-1 after:transition-all after:duration-300 hover:after:w-full ${
      activeSection === sectionId ? 'opacity-100 after:w-full' : 'opacity-70 after:w-0'
    }`;

  return (
    <nav ref={navRef} className="site-nav fixed top-0 left-0 right-0 z-[100] bg-black/95 backdrop-blur-sm">
      <div className="relative flex flex-row items-center justify-between w-[92vw] md:w-[85vw] mx-auto px-2 md:px-6 py-3 md:py-4 text-tate-platinum font-tate-primary">
        {/* Desktop links */}
        <ul className="hidden lg:flex flex-row gap-8 items-center">
          {navItems.map((tab) => (
            <li key={tab.key}>
              <button
                onClick={() => scrollToSection(tab.sectionId)}
                className={linkClasses(tab.sectionId)}
                aria-label={`Navigate to ${tab.name} section`}
                aria-current={activeSection === tab.sectionId ? 'true' : undefined}
              >
                {tab.name}
              </button>
            </li>
          ))}
        </ul>

        {/* Logo/Brand */}
        <button
          onClick={() => scrollToSection('home')}
          className="lg:absolute lg:left-1/2 lg:-translate-x-1/2 cursor-pointer"
          aria-label="Back to top"
        >
          <span className="text-4xl md:text-5xl breathing-font">Tate</span>
        </button>

        {/* Desktop CTA */}
        <div className="hidden lg:flex items-center">
          <Button
            title="Learn More"
            variant="secondary"
            size="sm"
            onClick={() => scrollToSection('about-us')}
            ariaLabel="Learn more about Tate"
          />
        </div>

        {/* Phone and tablet menu toggle */}
        <button
          onClick={() => setIsMenuOpen((open) => !open)}
          className="lg:hidden p-2 -mr-2 text-tate-platinum hover:text-tate-white transition-colors duration-200"
          aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
        >
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Phone and tablet menu */}
      {isMenuOpen && (
        <div
          id="mobile-menu"
          ref={menuRef}
          className="lg:hidden border-t border-tate-grey bg-black max-h-[calc(100svh-64px)] overflow-y-auto overscroll-contain"
          style={{ animation: 'menuDrop 0.25s ease-out both' }}
        >
          <ul className="flex flex-col w-[92vw] mx-auto py-4 gap-1">
            {navItems.map((tab) => (
              <li key={tab.key} className="menu-item">
                <button
                  onClick={() => scrollToSection(tab.sectionId)}
                  className={`w-full text-left text-2xl py-3 px-2 transition-colors duration-200 ${
                    activeSection === tab.sectionId ? 'text-tate-white' : 'text-tate-platinum hover:text-tate-white'
                  }`}
                  aria-current={activeSection === tab.sectionId ? 'true' : undefined}
                >
                  {tab.name}
                </button>
              </li>
            ))}
            <li className="menu-item pt-3 px-2">
              <Button
                title="Learn More"
                variant="secondary"
                size="md"
                className="w-full"
                onClick={() => scrollToSection('about-us')}
                ariaLabel="Learn more about Tate"
              />
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
