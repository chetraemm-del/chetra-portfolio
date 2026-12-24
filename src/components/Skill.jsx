import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import React, { useEffect, useRef, useState } from "react";
import { FaGitAlt, FaJava } from "react-icons/fa";
import {
  FiArrowUpRight,
  FiCpu,
  FiDatabase,
  FiLayers,
  FiTool,
  FiX,
} from "react-icons/fi";
import {
  SiCss,
  SiDocker,
  SiExpress,
  SiGithub,
  SiGsap,
  SiHtml5,
  SiJavascript,
  SiMongodb,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiReact,
  SiSpringboot,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";
import { ScrollTrigger } from "gsap/all";
gsap.registerPlugin(ScrollTrigger);
function Skill() {
  const frontend = [
    {
      name: "HTML",
      icon: SiHtml5,
      description:
        "The basic structure of a web page, including headings, text, images, buttons, and forms.",
    },
    {
      name: "CSS",
      icon: SiCss,
      description:
        "Used to style web pages with colors, spacing, layouts, responsive designs, and animations.",
    },
    {
      name: "JavaScript",
      icon: SiJavascript,
      description:
        "Adds logic and interactivity to websites, such as handling events, forms, and dynamic content.",
    },
    {
      name: "React",
      icon: SiReact,
      description:
        "A JavaScript library for building interactive user interfaces with reusable components.",
    },
    {
      name: "Tailwind CSS",
      icon: SiTailwindcss,
      description:
        "A utility-first CSS framework that helps create responsive and modern designs quickly.",
    },
    {
      name: "Next.js",
      icon: SiNextdotjs,
      description:
        "A React framework for building fast web applications with routing, rendering, and optimization.",
    },
    {
      name: "TypeScript",
      icon: SiTypescript,
      description:
        "A JavaScript superset that adds static types to make code safer and easier to maintain.",
    },
    {
      name: "Gsap",
      icon: SiGsap,
      description:
        "GSAP (GreenSock Animation Platform) is a JavaScript library used to create animations on websites.",
    },
  ];

  const backend = [
    {
      name: "Node.js",
      icon: SiNodedotjs,
      description:
        "A runtime that allows JavaScript to run outside the browser for building servers and backend applications.",
    },
    {
      name: "Express.js",
      icon: SiExpress,
      description:
        "A Node.js framework used to create servers, routes, middleware, and REST APIs.",
    },
    {
      name: "Java",
      icon: FaJava,
      description:
        "A general-purpose programming language used to build applications, backend systems, and enterprise software.",
    },
    {
      name: "Spring Boot",
      icon: SiSpringboot,
      description:
        "A Java framework that simplifies the development of backend applications and REST APIs.",
    },
  ];

  const database = [
    {
      name: "MongoDB",
      icon: SiMongodb,
      description:
        "A NoSQL database that stores data in flexible document-like structures.",
    },
    {
      name: "MySQL",
      icon: SiMysql,
      description:
        "A relational database that stores organized data in tables and uses SQL to manage it.",
    },
  ];

  const tools = [
    {
      name: "Git",
      icon: FaGitAlt,
      description:
        "A version control tool used to track code changes and manage different versions of a project.",
    },
    {
      name: "GitHub",
      icon: SiGithub,
      description:
        "A platform for hosting code, managing repositories, and collaborating with other developers.",
    },
    {
      name: "VS Code",
      icon: VscVscode,
      description:
        "A lightweight code editor used to write, debug, and manage software projects.",
    },
    {
      name: "Docker",
      icon: SiDocker,
      description:
        "A tool that packages applications and their dependencies into containers for consistent development and deployment.",
    },
    {
      name: "Vercel",
      icon: SiVercel,
      description:
        "A cloud platform used to deploy and host web applications, especially React and Next.js projects.",
    },
  ];
  const skillGroups = [
    { title: "Frontend", icon: FiLayers, items: frontend },
    { title: "Backend", icon: FiCpu, items: backend },
    { title: "Database", icon: FiDatabase, items: database },
    { title: "Tools & platforms", icon: FiTool, items: tools },
  ];
  const allSkills = skillGroups.flatMap(({ items }) => items);

  const [selectedTech, setSelectedTech] = useState(null);
  const rootRef = useRef(null);
  const categoryGridRef = useRef(null);
  const scrollRef = useRef(null);
  const tweenRef = useRef(null);
  const robinRef = useRef(null);

  useEffect(() => {
    if (!selectedTech) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setSelectedTech(null);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedTech]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const categories = gsap.utils.toArray(
          ".skill-category",
          categoryGridRef.current,
        );

        gsap.fromTo(
          categories,
          { autoAlpha: 0, y: 28 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.65,
            stagger: 0.12,
            ease: "power3.out",
            scrollTrigger: {
              trigger: categoryGridRef.current,
              start: "top 82%",
              once: true,
            },
          },
        );

        gsap.fromTo(
          robinRef.current,
          { autoAlpha: 0, x: 55, y: 24, scale: 0.97 },
          {
            autoAlpha: 0.22,
            x: 0,
            y: 0,
            scale: 1,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: rootRef.current,
              start: "top 72%",
              once: true,
            },
          },
        );

        tweenRef.current = gsap.to(scrollRef.current, {
          xPercent: -50,
          ease: "none",
          duration: 28,
          repeat: -1,
        });
      });

      return () => mm.revert();
    },
    { scope: rootRef },
  );

  const pauseTicker = () => tweenRef.current?.pause();
  const playTicker = () => tweenRef.current?.play();
  const SelectedIcon = selectedTech?.icon;

  return (
    <section
      ref={rootRef}
      aria-labelledby="skills-heading"
      className="skill-voyage-section relative isolate overflow-hidden bg-black text-white"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-40 h-[32rem] w-[32rem] rounded-full bg-red-600/[0.08] blur-3xl"
      />

      <img
        ref={robinRef}
        src="/img/robin-skills.png"
        alt="Nico Robin reading a book"
        className="skill-robin-art pointer-events-none absolute bottom-0 right-0 z-0 hidden select-none object-contain object-bottom lg:block"
        loading="lazy"
        draggable="false"
      />

      <div className="skill-voyage-content relative z-10 mx-auto max-w-7xl px-6 py-20 sm:px-10 lg:px-16 lg:py-28">
        <header className="skill-voyage-header mb-10 flex flex-col gap-6 sm:mb-14 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-3 font-['Outfit'] text-xs font-semibold uppercase tracking-[0.24em] text-red-400">
              CHAPTER 04 — THE CREW ARCHIVE
            </p>
            <h2
              id="skills-heading"
              className="bungee-tint-regular text-4xl font-semibold tracking-tight sm:text-4xl"
            >
              My <span className="text-red-400">Skills.</span>
            </h2>
            <p className="mt-3 max-w-xl font-['Outfit'] text-sm leading-6 text-neutral-400 sm:text-base">
              The tools and technologies I use to build, explore, and bring ideas to life. Select a skill to learn more.
            </p>
          </div>

          <div className="skill-crew-count flex items-center gap-3 self-start rounded-2xl border border-red-300/15 bg-gradient-to-br from-red-500/[0.12] via-white/[0.04] to-transparent px-4 py-3 shadow-[0_12px_30px_rgba(0,0,0,0.2)] sm:self-auto">
            <span className="font-['Outfit'] text-2xl font-semibold text-white">
              {String(allSkills.length).padStart(2, "0")}
            </span>
            <span className="font-['Outfit'] text-xs leading-4 text-neutral-400">
              technologies
              <br />
              and growing
            </span>
          </div>
        </header>

        <div
          ref={categoryGridRef}
          id="skill-items-container"
          className="skill-voyage-grid grid gap-4 md:gap-5 xl:grid-cols-2"
        >
          {skillGroups.map(({ title, icon: GroupIcon, items }, index) => (
            <section
              key={title}
              className="skill-category skill-map-card relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.065] via-white/[0.03] to-transparent p-5 shadow-[0_18px_48px_rgba(0,0,0,0.28)] transition-all duration-300 hover:-translate-y-1 hover:border-red-400/30 hover:shadow-[0_22px_55px_rgba(127,29,29,0.14)] sm:p-6"
            >
              <span
                aria-hidden="true"
                className="skill-map-rule pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-red-300/45 to-transparent"
              />
              <div className="mb-5 flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center gap-3">
                  <span className="skill-category-icon flex h-11 w-11 items-center justify-center rounded-2xl border border-red-300/10 bg-gradient-to-br from-red-500/20 to-red-950/20 text-red-200 shadow-[0_8px_24px_rgba(127,29,29,0.16)]">
                    <GroupIcon aria-hidden="true" size={19} />
                  </span>
                  <div>
                    <h3 className="font-['Outfit'] text-lg font-semibold text-white">
                      {title}
                    </h3>
                    <p className="skill-category-count font-['Outfit'] text-xs text-neutral-500">
                      {items.length} skills
                    </p>
                  </div>
                </div>
                <span className="skill-category-index font-mono text-xs tracking-widest text-neutral-600">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-2 min-[520px]:grid-cols-2">
                {items.map((item) => {
                  const Icon = item.icon;

                  return (
                    <button
                      key={item.name}
                      type="button"
                      aria-haspopup="dialog"
                      onClick={() => setSelectedTech(item)}
                      className="skill-map-item group flex min-w-0 items-center justify-between gap-2 rounded-xl border border-white/[0.08] bg-white/[0.025] px-2.5 py-3 text-left shadow-[inset_0_1px_0_rgba(255,255,255,0.025)] transition-all duration-200 hover:-translate-y-0.5 hover:border-red-300/35 hover:bg-white/[0.06] hover:shadow-[0_8px_24px_rgba(127,29,29,0.1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-400 sm:px-3 cursor-pointer"
                    >
                      <span className="flex min-w-0 items-center gap-2">
                        <span className="skill-item-icon flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/[0.06] text-neutral-300 transition-colors group-hover:bg-red-500/10 group-hover:text-red-300">
                          <Icon aria-hidden="true" size={16} />
                        </span>
                        <span className="skill-item-name truncate font-['Outfit'] text-xs font-medium text-neutral-300 transition-colors group-hover:text-white sm:text-sm">
                          {item.name}
                        </span>
                      </span>
                      <FiArrowUpRight
                        aria-hidden="true"
                        className="skill-item-arrow shrink-0 text-sm text-neutral-600 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-red-300"
                      />
                    </button>
                  );
                })}
              </div>
            </section>
          ))}
        </div>

        <div
className="skill-voyage-ticker mt-14 overflow-hidden border-y border-white/10 bg-gradient-to-r from-transparent via-white/[0.025] to-transparent py-5"
          onMouseEnter={pauseTicker}
          onMouseLeave={playTicker}
          aria-hidden="true"
        >
          <p className="mb-4 font-['Outfit'] text-[10px] font-semibold uppercase tracking-[0.22em] text-neutral-600">
            Across my stack
          </p>
          <div ref={scrollRef} className="flex w-max items-center gap-8">
            {[...allSkills, ...allSkills].map(({ name, icon: Icon }, index) => (
              <span
                key={`${name}-${index}`}
                className="flex shrink-0 items-center gap-2 font-['Outfit'] text-sm text-neutral-500"
              >
                <Icon className="text-lg" />
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>
      {selectedTech && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 px-5 backdrop-blur-md"
          onClick={() => setSelectedTech(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="selected-skill-title"
            aria-describedby="selected-skill-description"
            className="relative w-full max-w-md overflow-hidden rounded-3xl border border-[#d5b66e]/30 bg-[#10181a] p-7 text-left shadow-2xl shadow-black/50 sm:p-9"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close skill details"
              onClick={() => setSelectedTech(null)}
              className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full text-neutral-400 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-400"
            >
              <FiX aria-hidden="true" />
            </button>

            {SelectedIcon && (
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#d5b66e]/20 bg-red-900/20 text-[#e8bd70]">
                <SelectedIcon aria-hidden="true" className="text-3xl" />
              </div>
            )}
            <p className="mb-2 font-['Outfit'] text-[10px] font-semibold uppercase tracking-[0.2em] text-red-300">
              Technology
            </p>
            <h3
              id="selected-skill-title"
              className="font-['Outfit'] text-2xl font-semibold text-[#fff1d3]"
            >
              {selectedTech.name}
            </h3>
            <p
              id="selected-skill-description"
              className="mt-3 font-['Outfit'] text-sm leading-7 text-[#d3c5a6]"
            >
              {selectedTech.description}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}

export default Skill;
