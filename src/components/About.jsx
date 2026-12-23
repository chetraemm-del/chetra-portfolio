import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FiArrowUpRight, FiBookOpen, FiCode, FiCpu } from "react-icons/fi";

gsap.registerPlugin(ScrollTrigger);

// Prevent mobile address bar show/hide from triggering unnecessary ScrollTrigger refreshes
ScrollTrigger.config({ ignoreMobileResize: true });

const ENJOY_ITEMS = [
  {
    icon: FiCode,
    title: "Building Projects",
    description: "Turning ideas into real, responsive web applications.",
  },
  {
    icon: FiCpu,
    title: "Solving Problems",
    description: "Breaking down logic and writing cleaner, reliable solutions.",
  },
  {
    icon: FiBookOpen,
    title: "Learning & Exploring",
    description: "Experimenting with modern tools, MERN, and backend systems.",
  },
];

export default function About() {
  const rootRef = useRef(null);
  const stageRef = useRef(null);
  const panelRef = useRef(null);
  const bgRef = useRef(null);
  const cardRef = useRef(null);
  const bioRef = useRef(null);
  const zoroRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        "(prefers-reduced-motion: no-preference) and (min-height: 560px)",
        () => {
          const isMobile = window.innerWidth < 768;
          const bioItems = bioRef.current ? Array.from(bioRef.current.children) : [];

          gsap.set([cardRef.current, ...bioItems], {
            autoAlpha: 0,
            y: 24,
          });

          const tl = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: stageRef.current,
              start: "top top",
              end: () => "+=" + Math.round(window.innerHeight * 1.15),
              scrub: 0.6,
              pin: true,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
          });

          tl.fromTo(
            panelRef.current,
            {
              clipPath: isMobile
                ? "inset(8% 4% 8% 4% round 20px)"
                : "inset(14% 8% 14% 8% round 28px)",
            },
            {
              clipPath: "inset(0% 0% 0% 0% round 0px)",
              duration: 1,
            },
            0
          )
            .fromTo(
              bgRef.current,
              { scale: 1.15 },
              { scale: 1, duration: 1 },
              0
            )
            .to(
              cardRef.current,
              {
                autoAlpha: 1,
                y: 0,
                duration: 0.35,
                ease: "power2.out",
              },
              0.95
            )
            .to(
              bioItems,
              {
                autoAlpha: 1,
                y: 0,
                stagger: 0.08,
                duration: 0.3,
                ease: "power2.out",
              },
              1.05
            )
            .fromTo(
              zoroRef.current,
              { autoAlpha: 0, x: 55, scale: 0.96 },
              { autoAlpha: 0.22, x: 0, scale: 1, duration: 0.5, ease: "power2.out" },
              1.1
            );
        }
      );

      mm.add("(prefers-reduced-motion: reduce), (max-height: 559px)", () => {
        const bioItems = bioRef.current ? Array.from(bioRef.current.children) : [];
        gsap.set([cardRef.current, ...bioItems], {
          autoAlpha: 1,
          y: 0,
        });
        gsap.set(panelRef.current, { clipPath: "none" });
        gsap.set(bgRef.current, { scale: 1 });
      });

      return () => mm.revert();
    },
    { scope: rootRef }
  );

  return (
    <section
      ref={rootRef}
      id="about"
      aria-labelledby="about-heading"
      className="overflow-x-clip bg-white text-[#171717]"
    >
      {/* Section Header */}
      <div className="mx-auto max-w-7xl px-6 pb-8 pt-20 sm:px-10 md:pb-12 md:pt-28 lg:px-16">
        <p className="momo-trust-display-regular mb-2.5 text-[10px] font-semibold uppercase tracking-[0.25em] text-black/50 sm:text-xs">
          CHAPTER 03 — THE PERSON BEHIND THE JOURNEY
        </p>

        <div className="grid gap-4 md:grid-cols-2 md:items-end md:gap-8">
          <h2
            id="about-heading"
            className="max-w-xl font-['Bricolage_Grotesque'] text-3xl font-bold leading-[1.06] tracking-tight sm:text-5xl"
          >
            The person behind <span className="text-red-600">the journey.</span>
          </h2>

          <p className="momo-trust-display-regular max-w-md text-xs leading-6 text-black/65 sm:text-sm sm:leading-7 md:justify-self-end">
            My story, my goals, and the things that keep me moving forward as a developer.
          </p>
        </div>
      </div>

      {/* Pinned Expandable Stage */}
      <div ref={stageRef} className="about-manga-stage relative w-full overflow-hidden">
        {/* Expanding Background Image & Scrim */}
        <div
          ref={panelRef}
          className="absolute inset-0 overflow-hidden bg-[#fbf7ed]"
          style={{ willChange: "clip-path" }}
        >
          <img
            ref={bgRef}
            src="/img/aboutme2.jpg"
            alt=""
            aria-hidden="true"
            className="h-full w-full object-cover object-center opacity-15 grayscale"
            style={{ willChange: "transform" }}
          />
          <div className="absolute inset-0 bg-[#fbf7ed]/90" />
        </div>

        <img
          ref={zoroRef}
          src="/img/zoro-about.png"
          alt=""
          aria-hidden="true"
          className="about-zoro-art pointer-events-none absolute bottom-0 right-0 z-[2] select-none object-contain object-bottom"
        />

        {/* Main Content Grid */}
        <div className="relative z-10 mx-auto flex min-h-[100svh] w-full max-w-7xl flex-col justify-center gap-6 px-6 py-10 sm:px-10 md:grid md:grid-cols-12 md:items-center md:gap-10 lg:gap-12 lg:px-16">
          {/* Left Identity Card */}
          <aside ref={cardRef} className="md:col-span-5 lg:col-span-4">
            <div className="about-wanted-card overflow-hidden rounded-2xl border border-[#7b6340]/40 bg-[#f8f0df] p-3 shadow-xl sm:rounded-3xl sm:p-4">
              <div className="flex items-center gap-4 md:block">
                <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl border border-white/15 bg-black/30 sm:h-28 sm:w-28 md:aspect-[4/4.2] md:h-auto md:w-full md:rounded-2xl">
                  <img
                    src="/img/profile2.jpg"
                    alt="Chhum Chetra portrait"
                    className="h-full w-full object-cover object-center"
                  />
                  <div className="absolute inset-0 hidden bg-gradient-to-t from-black/65 via-transparent to-transparent md:block" />

                  <span className="absolute left-3 top-3 hidden rounded-full bg-red-600 px-3 py-1 font-['Hanken_Grotesk'] text-[10px] font-bold uppercase tracking-[0.16em] text-white shadow md:inline-block">
                    IT Student
                  </span>
                </div>

                <div className="min-w-0 md:mt-4">
                  <span className="mb-1.5 inline-block rounded-full bg-red-600/90 px-2.5 py-0.5 font-['Hanken_Grotesk'] text-[10px] font-bold uppercase tracking-[0.14em] text-white md:hidden">
                    IT Student
                  </span>

                  <h3 className="font-['Bricolage_Grotesque'] text-xl font-bold leading-tight text-white sm:text-2xl lg:text-[1.75rem]">
                    Chhum Chetra
                  </h3>
                  <p className="mt-0.5 font-['Hanken_Grotesk'] text-xs text-white/75 sm:text-sm">
                    Also known as Chhuy
                  </p>
                </div>
              </div>

              {/* University Sub-card */}
              <div className="mt-3.5 flex items-center gap-3 rounded-xl border border-white/10 bg-black/35 p-3 md:mt-4">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-red-600/20 text-red-400">
                  <FiBookOpen size={17} />
                </div>
                <div className="min-w-0">
                  <p className="truncate font-['Bricolage_Grotesque'] text-xs font-semibold text-white sm:text-sm">
                    Royal University of Phnom Penh
                  </p>
                  <p className="font-['Hanken_Grotesk'] text-[11px] text-white/65 sm:text-xs">
                    B.Sc. in Information Technology
                  </p>
                </div>
              </div>
            </div>
          </aside>

          {/* Right Bio & Highlights */}
          <div
            ref={bioRef}
            className="min-w-0 font-['Hanken_Grotesk'] text-white md:col-span-7 lg:col-span-8"
          >
            <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.26em] text-red-400">
              Get to know me
            </p>

            <h3 className="font-['Bungee_Tint'] text-3xl leading-none sm:text-4xl lg:text-5xl">
              About Me
            </h3>

            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-black/75 sm:text-base sm:leading-7">
              Hello, I'm Chhum Chetra, an Information Technology student at the Royal University of Phnom Penh. I'm passionate about web development especially the MERN stack and actively expanding my backend skills by building hands on projects. I enjoy turning ideas into functional applications while improving my problem-solving and programming skills. I'm also exploring technologies like TypeScript, Next.js, and Java Spring Boot to broaden my development knowledge. My goal is to become a skilled Full-Stack Developer who can build practical, reliable, and meaningful software solutions.
            </p>

          
            <div className="mt-6">
              <h4 className="mb-3 text-[11px] font-bold uppercase tracking-[0.22em] text-black/55">
                What I Enjoy
              </h4>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {ENJOY_ITEMS.map(({ icon: Icon, title, description }) => (
                  <div
                    key={title}
                    className="group rounded-2xl border border-black/10 bg-white/75 p-4 backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-red-400/70 hover:bg-white"
                  >
                    <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl bg-red-100 text-red-700 transition-transform duration-300 group-hover:scale-105">
                      <Icon size={17} />
                    </div>

                    <h5 className="font-['Bricolage_Grotesque'] text-sm font-semibold text-white">
                      {title}
                    </h5>

                    <p className="mt-1 text-xs leading-relaxed text-black/65">
                      {description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

           
            <div className="mt-6">
              <a
                href="/Chhum-Chetra-CV-03.pdf"
                target="_blank"
                rel="noreferrer"
                className="group momo-trust-display-regular inline-flex items-center gap-2.5 rounded-full bg-red-600 px-6 py-3 text-xs font-bold uppercase tracking-[0.14em] text-white shadow-lg shadow-red-950/30 transition-all duration-300 hover:bg-red-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:text-sm"
              >
                View My CV
                <FiArrowUpRight
                  size={18}
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}