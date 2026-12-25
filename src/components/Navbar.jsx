import React, { useEffect, useRef, useState } from "react";
import { FiArrowUpRight, FiMail, FiMoon, FiSun } from "react-icons/fi";
import gsap from "gsap";
import { useWindowScroll } from "react-use";
import { useGSAP } from "@gsap/react";

function Navbar() {
  const navSection = ["Home", "Activity", "About", "Skill", "Project", "Education"];

  const navContainerRef = useRef(null);
  const lastScrolledRef = useRef(0);
  const navVisibleRef = useRef(true);
  const logoRef = useRef(null);
  const menuRef = useRef(null);
  const menuBtnRef = useRef(null);
  const topLine = useRef(null);
  const midLine = useRef(null);
  const bottomLine = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(() => {
    if (typeof window === "undefined") return false;
    const savedTheme = window.localStorage.getItem("chetra-theme");
    if (savedTheme) return savedTheme === "dark";
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark-mode", darkMode);
    window.localStorage.setItem("chetra-theme", darkMode ? "dark" : "light");
    document.documentElement.style.colorScheme = darkMode ? "dark" : "light";
  }, [darkMode]);
  const [activeSection, setActiveSection] = useState("home");
  const menuAnimation = useRef(null);
  const { y: currentScrolled } = useWindowScroll();

  useEffect(() => {
    const sections = navSection
      .map((item) => document.getElementById(item.toLowerCase()))
      .filter(Boolean);
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveSection(visible.target.id);
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0, 0.15, 0.35, 0.6] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useGSAP(() => {
    const tl = gsap.timeline({ paused: true });
    tl.to(topLine.current, {
      attr: { x1: 12, y1: 12, x2: 28, y2: 28 },
      duration: 0.3,
    })
      .to(bottomLine.current, {
        attr: { x1: 12, y1: 28, x2: 28, y2: 12 },
        duration: 0.3,
      }, "<")
      .to(midLine.current, { opacity: 0, duration: 0.2 }, "<");
    menuAnimation.current = tl;
  });

  const toggleMenu = () => {
    setMenuOpen((prev) => !prev);
    if (!menuOpen) menuAnimation.current?.play();
    else menuAnimation.current?.reverse();
  };

  const closeMenu = () => {
    setMenuOpen(false);
    menuAnimation.current?.reverse();
  };

  useEffect(() => {
    const nav = navContainerRef.current;
    if (!nav) return;

    const scrollDelta = currentScrolled - lastScrolledRef.current;
    const scrollThreshold = 6;

    if (currentScrolled <= 0) {
      lastScrolledRef.current = 0;
      nav.classList.remove("floating-nav");
      if (!navVisibleRef.current) {
        navVisibleRef.current = true;
        gsap.to(nav, {
          y: 0,
          autoAlpha: 1,
          duration: 0.3,
          ease: "power2.out",
          overwrite: "auto",
        });
      }
      return;
    }

    if (Math.abs(scrollDelta) < scrollThreshold) return;
    lastScrolledRef.current = currentScrolled;
    const shouldShow = scrollDelta < 0;
    if (shouldShow === navVisibleRef.current) return;

    navVisibleRef.current = shouldShow;
    nav.classList.toggle("floating-nav", shouldShow);
    gsap.to(nav, {
      y: shouldShow ? 0 : -100,
      autoAlpha: shouldShow ? 1 : 0,
      duration: 0.3,
      ease: "power2.out",
      overwrite: "auto",
    });
  }, [currentScrolled]);

  useGSAP(() => {
    const tl = gsap.timeline();
    tl.from(logoRef.current, { y: -24, opacity: 0, duration: 0.55 })
      .from(menuRef.current, { y: -18, opacity: 0, duration: 0.65 }, "-=0.25")
      .from(menuBtnRef.current, { y: -18, opacity: 0, duration: 0.5 }, "-=0.3");
  });

  const scrolled = currentScrolled > 24;

  return (
    <div
      ref={navContainerRef}
      className="voyage-navbar fixed inset-x-0 top-0 z-[70] px-3 pt-3 sm:px-5 sm:pt-4"
    >
      <header
        className={`voyage-navbar-shell mx-auto w-full max-w-7xl rounded-2xl border px-3 py-2 sm:px-5 sm:py-2.5 ${scrolled ? "voyage-navbar-scrolled" : ""}`}
      >
        <nav className="flex min-h-12 items-center justify-between gap-1 sm:gap-3" aria-label="Main navigation">
          <a
            ref={logoRef}
            href="/#home"
            aria-label="Chetra Portfolio home"
            className="group flex shrink-0 items-center gap-1.5 sm:gap-2.5"
          >
            <span className="voyage-brand-mark flex h-8 w-8 items-center justify-center rounded-full border-2 border-black bg-[#f8f3e8] sm:h-10 sm:w-10">
              <svg viewBox="0 0 48 48" className="h-7 w-7 sm:h-8 sm:w-8" aria-hidden="true">
                <path d="M8 17c2-6 8-10 16-10s14 4 16 10H8Z" fill="#e6b84d" stroke="#171717" strokeWidth="2.2" strokeLinejoin="round"/>
                <path d="M12 16h24" stroke="#c92525" strokeWidth="3.5"/>
                <path d="M24 18c-8 0-13 5-13 12 0 6 5 10 13 10s13-4 13-10c0-7-5-12-13-12Z" fill="#fffdf8" stroke="#171717" strokeWidth="2.2"/>
                <circle cx="19" cy="28" r="3" fill="#171717"/>
                <circle cx="29" cy="28" r="3" fill="#171717"/>
                <path d="M21 35h6" stroke="#171717" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </span>
            <span className="flex flex-col leading-none">
              <span className="voyage-brand-name text-base font-black tracking-[0.12em] sm:text-xl">CHETRA</span>
              <span className="mt-1 hidden text-[10px] font-bold tracking-[0.28em] text-neutral-500 sm:inline">PORTFOLIO · VOL. 01</span>
            </span>
          </a>

          <div ref={menuRef} className="voyage-nav-links hidden items-center gap-1 lg:flex">
            {navSection.map((item, index) => (
              <a
                key={item}
                href={`/#${item.toLowerCase()}`}
                className={`voyage-nav-link relative rounded-full px-3 py-2 text-sm font-semibold transition-colors xl:px-4 ${activeSection === item.toLowerCase() ? "is-current" : ""}`}
              >
                <span className="relative z-10">{item}</span>
              </a>
            ))}
          </div>

          <div className="flex shrink-0 items-center gap-1 sm:gap-2">
            <button
              type="button"
              onClick={() => setDarkMode((current) => !current)}
              aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
              aria-pressed={darkMode}
              title={darkMode ? "Switch to light mode" : "Switch to dark mode"}
              className="theme-toggle flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 hover:-translate-y-0.5 sm:h-10 sm:w-10"
            >
              {darkMode ? <FiSun aria-hidden="true" /> : <FiMoon aria-hidden="true" />}
            </button>
            <a
              href="/#contact"
              className="voyage-crew-button inline-flex items-center gap-1 rounded-full border-2 border-black bg-[#171717] px-2 py-2 text-[10px] font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-[#c92525] hover:bg-[#c92525] sm:gap-2 sm:px-4 sm:py-2.5 sm:text-xs sm:tracking-[0.08em]"
            >
              <FiMail className="text-xs sm:text-sm" />
              <span className="sm:hidden">Contact</span>
              <span className="hidden sm:inline">Contact Me</span>
              <FiArrowUpRight className="hidden text-sm sm:block" />
            </a>

            <button
              ref={menuBtnRef}
              type="button"
              className="voyage-menu-toggle flex h-10 w-10 items-center justify-center rounded-full border border-neutral-300 lg:hidden"
              onClick={toggleMenu}
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
            >
              <svg width="32" height="32" viewBox="0 0 40 40" aria-hidden="true">
                <line ref={topLine} x1="10" y1="12" x2="30" y2="12" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"/>
                <line ref={midLine} x1="10" y1="20" x2="30" y2="20" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"/>
                <line ref={bottomLine} x1="10" y1="28" x2="30" y2="28" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"/>
              </svg>
            </button>
          </div>
        </nav>
      </header>

      <nav
        id="mobile-navigation"
        className={`voyage-mobile-menu absolute right-3 top-[calc(100%+0.5rem)] w-64 max-w-[calc(100vw-1.5rem)] rounded-2xl border border-black/15 bg-[#fffdf8] p-3 shadow-xl transition-all duration-300 sm:right-5 lg:hidden ${menuOpen ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0 pointer-events-none"}`}
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
      >
        <div className="mb-2 flex items-center gap-2 border-b border-black/10 px-3 pb-3">
          <span className="text-[10px] font-bold tracking-[0.2em] text-neutral-500">EXPLORE THE PORTFOLIO</span>
        </div>
        <div className="flex flex-col gap-1">
          {navSection.map((item, index) => (
            <a
              href={`/#${item.toLowerCase()}`}
              onClick={closeMenu}
              key={item}
              className={`voyage-mobile-link rounded-xl px-3 py-3 text-sm font-semibold transition-colors hover:bg-[#f2eadb] ${activeSection === item.toLowerCase() ? "text-[#c92525]" : "text-neutral-800"}`}
            >
              <span className="mr-2 text-xs text-neutral-400">0{index + 1}</span>
              {item}
            </a>
          ))}
          
        </div>
      </nav>
    </div>
  );
}

export default Navbar;
