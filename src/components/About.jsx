import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  FiArrowUpRight,
  FiBookOpen,
  FiBriefcase,
  FiCheckCircle,
  FiCode,
  FiCpu,
  FiFileText,
  FiMapPin,
} from "react-icons/fi";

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

const PROFILE_DETAILS = [
  { icon: FiBookOpen, text: "Royal University of Phnom Penh (RUPP)" },
  { icon: FiCode, text: "Information Technology · Year 3" },
  { icon: FiMapPin, text: "Phnom Penh, Cambodia" },
]

export default function About() {
  const rootRef = useRef(null);
  const stageRef = useRef(null);
  const panelRef = useRef(null);
  const bgRef = useRef(null);
  const cardRef = useRef(null);
  const bioRef = useRef(null);
  const zoroRef = useRef(null);
  const subtitleRef = useRef(null);
  const sanjiRef = useRef(null);
  const sanjiShadowRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        "(prefers-reduced-motion: no-preference) and (min-height: 560px)",
        () => {
          const isMobile = window.innerWidth < 768;
          const bioItems = bioRef.current ? Array.from(bioRef.current.children) : [];

          gsap.fromTo(
            [sanjiRef.current, sanjiShadowRef.current],
            { autoAlpha: 0, y: 20 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.55,
              delay: 0.15,
              ease: "power2.out",
              scrollTrigger: {
                trigger: subtitleRef.current,
                start: "top 80%",
                once: true,
              },
            }
          );

          gsap.set([cardRef.current, ...bioItems], {
            autoAlpha: 0,
            y: 24,
          });

          if (isMobile) {
            gsap.fromTo(
              panelRef.current,
              { clipPath: "inset(8% 4% 8% 4% round 20px)" },
              {
                clipPath: "inset(0% 0% 0% 0% round 0px)",
                duration: 0.8,
                ease: "power3.out",
                scrollTrigger: {
                  trigger: stageRef.current,
                  start: "top 85%",
                  once: true,
                },
              },
            );
            gsap.fromTo(
              bgRef.current,
              { scale: 1.15 },
              {
                scale: 1,
                duration: 0.8,
                ease: "power3.out",
                scrollTrigger: {
                  trigger: stageRef.current,
                  start: "top 85%",
                  once: true,
                },
              },
            );
            gsap.fromTo(
              cardRef.current,
              { autoAlpha: 0, y: 24 },
              {
                autoAlpha: 1,
                y: 0,
                duration: 0.55,
                ease: "power2.out",
                scrollTrigger: {
                  trigger: cardRef.current,
                  start: "top 88%",
                  once: true,
                },
              },
            );
            bioItems.forEach((item) => {
              gsap.fromTo(
                item,
                { autoAlpha: 0, y: 24 },
                {
                  autoAlpha: 1,
                  y: 0,
                  duration: 0.5,
                  ease: "power2.out",
                  scrollTrigger: {
                    trigger: item,
                    start: "top 90%",
                    once: true,
                  },
                },
              );
            });
            gsap.fromTo(
              zoroRef.current,
              { autoAlpha: 0, x: 30, scale: 0.97 },
              {
                autoAlpha: 0.22,
                x: 0,
                scale: 1,
                duration: 0.8,
                ease: "power2.out",
                scrollTrigger: {
                  trigger: stageRef.current,
                  start: "top 72%",
                  once: true,
                },
              },
            );
            return;
          }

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
            { clipPath: "inset(14% 8% 14% 8% round 28px)" },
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
        gsap.set([
          cardRef.current,
          sanjiRef.current,
          sanjiShadowRef.current,
          ...bioItems,
        ], {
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
      <div className="relative mx-auto max-w-7xl overflow-hidden px-6 pt-20 sm:px-10 md:min-h-[500px] md:pb-0 md:pt-28 lg:px-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-12 hidden h-[420px] w-[58%] rounded-l-[48%] bg-gradient-to-l from-[#dcebf5]/70 via-[#edf4f6]/35 to-transparent md:block"
        />
        <div className="relative z-10 grid items-center gap-8 md:min-h-[360px] md:grid-cols-[0.92fr_1.08fr] md:gap-4">
          <div className="min-w-0">
            <p className="momo-trust-display-regular mb-7 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.25em] text-black/50 sm:text-xs">
              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#c8a96b]/60 bg-[#c8a96b]/10 text-[17px]">
                ☠
              </span>
              <span>CHAPTER 03 — THE PERSON BEHIND THE JOURNEY</span>
            </p>

            <h2
              id="about-heading"
              className="max-w-xl font-serif text-4xl font-bold leading-[1.04] tracking-tight text-[#171717] sm:text-5xl lg:text-6xl"
            >
              The person behind{" "}
              <span className="text-red-600">the journey.</span>
            </h2>
            <span
              aria-hidden="true"
              className="mt-4 block h-[4px] w-28 -rotate-2 rounded-full bg-red-600"
            />
            <p
              ref={subtitleRef}
              className="momo-trust-display-regular mt-7 max-w-lg text-sm leading-7 text-black/60 sm:text-base sm:leading-8"
            >
              My story, my goals, and the things that keep me moving forward as a developer.
            </p>
          </div>

          <div className="relative flex min-h-[260px] items-end justify-center md:min-h-[390px] md:justify-end">
            <div
              aria-hidden="true"
              ref={sanjiShadowRef}
              className="pointer-events-none absolute bottom-5 right-[8%] h-8 w-[58%] rounded-[50%] bg-[#152b3a]/10 blur-2xl md:bottom-7"
            />
            <img loading="lazy" decoding="async"
              ref={sanjiRef}
              src="/img/luffy-about.webp"
              alt=""
              aria-hidden="true"
              draggable="false"
              className="about-luffy-art pointer-events-none relative z-10 block select-none object-contain object-bottom"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-2 top-5 z-0 hidden rotate-6 rounded-md border border-[#c8a96b]/50 bg-[#071522] px-4 py-2 text-[9px] font-bold tracking-[0.22em] text-[#e3c783] shadow-lg md:block"
            >
              GRAND LINE
            </div>
          </div>
        </div>
      </div>

      <div ref={stageRef} className="about-manga-stage relative w-full overflow-hidden">
        <div
          ref={panelRef}
          className="absolute inset-0 overflow-hidden bg-[#fbf7ed]"
          style={{ willChange: "clip-path" }}
        >
          <img loading="lazy" decoding="async"
            ref={bgRef}
            src="/img/aboutme2.jpg"
            alt=""
            aria-hidden="true"
            className="h-full w-full object-cover object-center opacity-15 grayscale"
            style={{ willChange: "transform" }}
          />
          <div className="absolute inset-0 bg-[#fbf7ed]/90" />
        </div>

        <img loading="lazy" decoding="async"
          ref={zoroRef}
          src="/img/zoro-about.webp"
          alt=""
          aria-hidden="true"
          className="about-zoro-art pointer-events-none absolute bottom-0 right-0 z-[2] select-none object-contain object-bottom"
        />

        <div className="relative z-10 mx-auto flex min-h-svh w-full max-w-7xl flex-col justify-center gap-6 px-6 py-10 sm:px-10 md:grid md:grid-cols-12 md:items-center md:gap-10 lg:gap-12 lg:px-16">
          <aside ref={cardRef} className="md:col-span-5 lg:col-span-4">
            <div className="about-wanted-card relative overflow-hidden rounded-[1.35rem_1.15rem_1.45rem_1.2rem] border-2 border-[#352719]/85 bg-[#f1e4c9] p-3.5 text-[#2b2116] shadow-[inset_0_0_18px_rgba(94,59,23,0.14),0_16px_34px_rgba(41,28,12,0.22)] sm:p-4">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-70"
                style={{
                  backgroundImage:
                    "radial-gradient(ellipse at 12% 18%, rgba(135, 95, 43, .14), transparent 36%), radial-gradient(ellipse at 88% 82%, rgba(135, 95, 43, .12), transparent 40%), repeating-linear-gradient(5deg, transparent 0px, transparent 7px, rgba(95, 69, 37, .025) 8px, transparent 9px)",
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-[5px] rounded-[1.15rem_1rem_1.25rem_1rem] border border-[#8d714a]/40"
              />

              <div className="relative z-10">
                <div className="flex items-center gap-3 sm:gap-4">
                  <div className="relative ml-2 mt-2 h-[76px] w-[76px] shrink-0 sm:h-[86px] sm:w-[86px]">
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 translate-x-1 translate-y-1 rotate-[4deg] rounded-lg bg-[#c92525] shadow-sm"
                    />
                    <div className="relative h-full w-full rotate-[-2deg] rounded-[0.7rem] border-[3px] border-[#332719] bg-[#c92525] p-1">
                      <div className="h-full w-full overflow-hidden rounded-[0.4rem] bg-[#ead7b7]">
                        <img loading="lazy" decoding="async"
                          src="/img/profile4.webp"
                          alt="Chetra Chhum portrait"
                          className="h-full w-full object-cover object-center"
                        />
                      </div>
                    </div>
                    <svg
                      viewBox="0 0 64 44"
                      aria-hidden="true"
                      className="absolute -left-3 -top-3 z-20 h-8 w-12 -rotate-12 drop-shadow-[0_2px_1px_rgba(0,0,0,0.25)]"
                    >
                      <path
                        d="M5 31c0-4 12-7 27-7s27 3 27 7-12 8-27 8S5 35 5 31Z"
                        fill="#e8bd58"
                        stroke="#342615"
                        strokeWidth="2"
                      />
                      <path
                        d="M17 28C18 15 23 8 32 8s14 7 15 20c-8-3-22-3-30 0Z"
                        fill="#f3ce68"
                        stroke="#342615"
                        strokeWidth="2"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M17 23c8-3 22-3 30 0l1 5c-9-3-22-3-31 0Z"
                        fill="#c92525"
                      />
                    </svg>
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="mb-1 font-['Hanken_Grotesk'] text-[9px] font-bold uppercase tracking-[0.22em] text-[#9b3028] sm:text-[10px]">
                      Wanted · Profile
                    </p>
                    <h3 className="font-['Bricolage_Grotesque'] text-lg font-bold leading-tight text-[#2b2116] sm:text-xl">
                      Chetra Chhum
                    </h3>
                    <p className="mt-1 font-['Hanken_Grotesk'] text-[11px] font-semibold text-[#594831] sm:text-xs">
                      Full-Stack Developer
                    </p>
                    <span className="mt-2 block h-1 w-16 -rotate-1 rounded-full bg-[#c92525]" />
                  </div>
                </div>

                <div className="mt-4 divide-y divide-[#5d492e]/20 border-y border-[#5d492e]/20">
                  {PROFILE_DETAILS.map(({ icon: Icon, text }, index) => (
                    <div
                      key={text}
                      className={`flex min-w-0 items-center gap-3 py-2.5 ${
                        index === 0 ? "pt-2" : ""
                      }`}
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#c92525]/10 text-[#9b3028]">
                        <Icon aria-hidden="true" size={15} />
                      </span>
                      <span className="min-w-0 font-['Hanken_Grotesk'] text-xs font-semibold leading-5 text-[#493a27]">
                        {text}
                      </span>
                      {index === PROFILE_DETAILS.length - 1 && (
                        <FiCheckCircle
                          aria-hidden="true"
                          className="ml-auto shrink-0 text-[#658348]"
                          size={15}
                        />
                      )}
                    </div>
                  ))}
                </div>

                <a
                  href="/Chhum-Chetra-CV-03.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="group relative isolate mt-5 flex h-14 w-full items-center justify-center gap-2.5 font-['Hanken_Grotesk'] text-xs font-black uppercase tracking-[0.16em] text-white transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2b2116] sm:text-sm"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 420 68"
                    preserveAspectRatio="none"
                    className="pointer-events-none absolute inset-0 -z-10 h-full w-full drop-shadow-[0_4px_2px_rgba(48,24,16,0.2)]"
                  >
                    <path
                      d="M9 10c45-5 91 0 140-3 69-4 132 3 198 0l62 4-7 12 11 8-9 10 7 15c-54 4-105-2-164 3-86 7-165-1-236 3L8 49l7-9-10-9 8-8Z"
                      fill="#c92525"
                      stroke="#6f1c19"
                      strokeWidth="2"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M26 17c49-3 94 1 133-2m108 2c34-1 67 0 96 2"
                      fill="none"
                      stroke="#ef7770"
                      strokeLinecap="round"
                      strokeWidth="2"
                      opacity=".48"
                    />
                  </svg>
                  <FiFileText aria-hidden="true" className="text-base" />
                  <span>View My CV</span>
                  <FiArrowUpRight aria-hidden="true" className="text-base" />
                </a>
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

          </div>
        </div>
      </div>
    </section>
  );
}
