
import React, { useEffect, useRef, useState } from "react";
import { FiMail } from "react-icons/fi";
import gsap from "gsap";
import { useWindowScroll } from "react-use";
import { useGSAP } from "@gsap/react";

function Navbar() {
  const navSection = ["Home", "About", "Skill", "Project", "Education"];

  const navContainerRef = useRef(null);
  const lastScrolledRef = useRef(0);
  const navVisibleRef = useRef(true);

  const logoRef = useRef(null);
  const menuRef = useRef(null);
  const buttonRef = useRef(null);
  const menuBtnRef = useRef(null);

  const topLine = useRef(null);
  const midLine = useRef(null);
  const bottomLine = useRef(null);

  const [menuOpen, setMenuOpen] = useState(false);
  const menuAnimation = useRef(null);

  const { y: currentScrolled } = useWindowScroll();

  // Hamburger animation
  useGSAP(() => {
    const tl = gsap.timeline({ paused: true });

    tl.to(topLine.current, {
      attr: {
        x1: 12,
        y1: 12,
        x2: 28,
        y2: 28,
      },
      duration: 0.3,
    })
      .to(
        bottomLine.current,
        {
          attr: {
            x1: 12,
            y1: 28,
            x2: 28,
            y2: 12,
          },
          duration: 0.3,
        },
        "<"
      )
      .to(
        midLine.current,
        {
          opacity: 0,
          duration: 0.2,
        },
        "<"
      );

    menuAnimation.current = tl;
  });

  // Toggle mobile menu
  const toggleMenu = () => {
    setMenuOpen((prev) => !prev);

    if (!menuOpen) {
      menuAnimation.current?.play();
    } else {
      menuAnimation.current?.reverse();
    }
  };

  // Navbar scroll animation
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
    if (shouldShow) {
      nav.classList.add("floating-nav");
    } else {
      nav.classList.remove("floating-nav");
    }

    gsap.to(nav, {
      y: shouldShow ? 0 : -100,
      autoAlpha: shouldShow ? 1 : 0,
      duration: 0.3,
      ease: "power2.out",
      overwrite: "auto",
    });
  }, [currentScrolled]);

  // Navbar content entrance animation
  useGSAP(() => {
    const tl = gsap.timeline();

    tl.from(logoRef.current, {
      y: -30,
      opacity: 0,
      duration: 0.6,
    })
      .from(
        menuRef.current,
        {
          y: -30,
          opacity: 0,
          duration: 0.8,
        },
        "-=0.3"
      )
      .from(buttonRef.current, {
        y: -30,
        opacity: 0,
        duration: 0.6,
      })
      .from(
        menuBtnRef.current,
        {
          y: -30,
          opacity: 0,
          duration: 0.7,
        },
        "-=0.3"
      );
  });

  return (
    <div
      ref={navContainerRef}
      className="fixed inset-x-0 top-2 z-70 h-15 border-none mx-3 sm:mx-6 md:mx-9"
    >
      <header
        className={`w-full transition-all duration-300 rounded-full py-2 sm:py-3 px-2 sm:px-4 ${
          currentScrolled > 0
            ? "bg-black/60 backdrop-blur-md"
            : "bg-white/90 backdrop-blur-md shadow-sm lg:bg-transparent lg:backdrop-blur-none lg:shadow-none"
        }`}
      >
        <nav className="flex justify-between items-center gap-2">

          {/* Logo */}
          <a
            ref={logoRef}
            href="/#home"
            aria-label="Go to home"
            className={`ml-1 sm:ml-4 leading-4 shrink-0 transition-all duration-300 ${
              currentScrolled > 0 ? "text-white" : ""
            }`}
          >
            {currentScrolled > 0 ? (
              <img
                className="navbar-logo navbar-logo-scrolled w-14 h-10 sm:w-18 sm:h-12 object-contain"
                src="img/logo1.png"
                alt="Chetra"
              />
            ) : (
              <img
                className="navbar-logo w-14 h-10 sm:w-18 sm:h-12 object-contain"
                src="img/logo.png"
                alt="Chetra"
              />
            )}
          </a>

          {/* Desktop Navigation */}
          <div
            ref={menuRef}
            className="hidden lg:flex roboto-condensed items-center gap-11 me-6"
          >
            {navSection.map((item) => (
              <div
                key={item}
                className={`menu-item cursor-pointer transition-all duration-300 ease-out relative px-2 py-1 rounded-full hover:-translate-y-0.5 hover:text-black active:scale-95 ${
                  currentScrolled > 0
                    ? "text-white hover:text-white"
                    : "text-black"
                }`}
              >
                <a href={`/#${item.toLowerCase()}`}>
                  {item}
                </a>

                <svg
                  className="absolute inset-0 w-full h-full pointer-events-none"
                  viewBox="0 0 100 40"
                  preserveAspectRatio="none"
                >
                  <rect
                    x="1"
                    y="1"
                    width="98"
                    height="38"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    className="menu-border"
                  />
                </svg>
              </div>
            ))}
          </div>

          {/* Contact + Mobile Button */}
          <div className="flex shrink-0 items-center gap-1 sm:gap-2">

            <div ref={buttonRef} className="hidden lg:block">
              <button
                className={`border px-2 sm:px-4 py-1.5 sm:py-2 rounded-full roboto-condensed flex items-center gap-1.5 sm:gap-2 text-xs sm:text-base whitespace-nowrap transition-all duration-300 ease-out hover:-translate-y-0.5 active:scale-95 active:translate-y-0 ${
                  currentScrolled > 0
                    ? "border-white text-white bg-black/60 backdrop-blur-md hover:bg-white hover:text-black hover:border-white"
                    : "border-black text-black bg-transparent hover:bg-black hover:text-white hover:border-black"
                }`}
              >
                <a
                  className="flex items-center gap-1.5 sm:gap-2"
                  href="#contact"
                >
                  <FiMail /> Contact Me
                </a>
              </button>
            </div>

            {/* Hamburger */}
            <div ref={menuBtnRef} className="lg:hidden shrink-0">
              <button
                className={`flex h-9 w-9 items-center justify-center cursor-pointer ${
                  currentScrolled > 0 ? "text-white" : ""
                }`}
                onClick={toggleMenu}
                aria-label="Toggle navigation menu"
                aria-expanded={menuOpen}
              >
                <svg width="33" height="33" viewBox="0 0 40 40">
                  <line
                    ref={topLine}
                    x1="10"
                    y1="12"
                    x2="30"
                    y2="12"
                    stroke="currentColor"
                    strokeWidth="2"
                  />

                  <line
                    ref={midLine}
                    x1="10"
                    y1="20"
                    x2="30"
                    y2="20"
                    stroke="currentColor"
                    strokeWidth="2"
                  />

                  <line
                    ref={bottomLine}
                    x1="10"
                    y1="28"
                    x2="30"
                    y2="28"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                </svg>
              </button>
            </div>
          </div>
        </nav>
      </header>

      {/* Mobile Navigation */}
      <nav
        className={`absolute top-full right-0 mt-2 lg:hidden w-56 max-w-[calc(100vw-2rem)] bg-black/90 backdrop-blur-md p-3 rounded-2xl shadow-xl transition-all duration-300 ${
          menuOpen
            ? "visible translate-x-0 opacity-100"
            : "invisible translate-x-3 opacity-0 pointer-events-none"
        }`}
        aria-hidden={!menuOpen}
      >
        <div className="flex flex-col gap-1">
          {navSection.map((item) => (
            <a
              href={`/#${item.toLowerCase()}`}
              onClick={() => {
                setMenuOpen(false);
                menuAnimation.current?.reverse();
              }}
              key={item}
              className="rounded-xl px-3 py-3 text-sm text-white transition-colors hover:bg-white/10 active:bg-white/15"
            >
              {item}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => {
              setMenuOpen(false);
              menuAnimation.current?.reverse();
            }}
            className="mt-1 flex items-center gap-2 border-t border-white/15 px-3 py-4 text-sm text-white"
          >
            <FiMail /> Contact Me
          </a>
        </div>
      </nav>
    </div>
  );
}

export default Navbar;
