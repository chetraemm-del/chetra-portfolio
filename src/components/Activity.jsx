import { useEffect, useMemo, useRef, useState } from "react";
import { FiActivity, FiBookOpen, FiCode, FiExternalLink, FiLayers } from "react-icons/fi";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";

gsap.registerPlugin(ScrollTrigger);

const GITHUB_USERNAME = "chetraemm-del";
const CONTRIBUTIONS_URL = `https://github-contributions-api.jogruber.de/v4/${GITHUB_USERNAME}?y=last`;

function buildWeeks(days) {
  if (!days?.length) return [];
  const firstDate = new Date(`${days[0].date}T00:00:00`);
  const offset = firstDate.getDay();
  const cells = [...Array(offset).fill(null), ...days];
  const weeks = [];
  for (let i = 0; i < cells.length; i += 7) {
    weeks.push(cells.slice(i, i + 7));
  }
  return weeks;
}

const LEVEL_CLASSES = [
  "bg-neutral-100 border-neutral-200",
  "bg-green-200 border-green-200",
  "bg-green-300 border-green-300",
  "bg-green-500 border-green-500",
  "bg-green-700 border-green-700",
];

const LEARNING_ITEMS = [
  {
    icon: FiCode,
    number: "01",
    title: "Building for the Web",
    description: "Developing full-stack applications and improving frontend skills with React, JavaScript, and Next.js.",
    tags: ["React", "JavaScript", "Next.js"],
  },
  {
    icon: FiLayers,
    number: "02",
    title: "Backend & Databases",
    description: "Practicing API design, server-side logic, authentication, and database-driven applications.",
    tags: ["Node.js", "Express", "MongoDB"],
  },
  {
    icon: FiBookOpen,
    number: "03",
    title: "Strengthening Programming",
    description: "Building Java console projects and improving object-oriented programming and problem-solving.",
    tags: ["Java", "OOP", "Problem Solving"],
  },
];

export default function Activity() {
  const [calendar, setCalendar] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const sectionRef = useRef(null);
  const namiRef = useRef(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();

      media.add("(prefers-reduced-motion: no-preference)", () => {
        const intro = sectionRef.current.querySelector(".activity-intro");
        const introItems = gsap.utils.toArray(".activity-intro-item", intro);
        gsap.fromTo(
          introItems,
          { autoAlpha: 0, y: 22 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.65,
            stagger: 0.1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: intro,
              start: "top 86%",
              once: true,
            },
          },
        );

        const contributionPanel = sectionRef.current.querySelector(
          ".activity-contribution-panel",
        );
        gsap.fromTo(
          contributionPanel,
          { autoAlpha: 0, y: 26 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.7,
            ease: "power2.out",
            scrollTrigger: {
              trigger: contributionPanel,
              start: "top 84%",
              once: true,
            },
          },
        );

        gsap.fromTo(
          namiRef.current,
          { autoAlpha: 0, y: 18 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: {
              trigger: namiRef.current,
              start: "top 88%",
              once: true,
            },
          },
        );

        const learningHeading = sectionRef.current.querySelector(
          ".activity-learning-heading",
        );
        gsap.fromTo(
          learningHeading,
          { autoAlpha: 0, y: 22 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.65,
            ease: "power2.out",
            scrollTrigger: {
              trigger: learningHeading,
              start: "top 88%",
              once: true,
            },
          },
        );

        const learningCards = gsap.utils.toArray(
          ".activity-learning-card",
          sectionRef.current,
        );
        gsap.fromTo(
          learningCards,
          { autoAlpha: 0, y: 24 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.12,
            ease: "power2.out",
            scrollTrigger: {
              trigger: ".activity-learning-grid",
              start: "top 86%",
              once: true,
            },
          },
        );
      });

      return () => media.revert();
    },
    { scope: sectionRef },
  );

  useEffect(() => {
    const controller = new AbortController();
    const section = sectionRef.current;

    async function loadContributions() {
      try {
        setLoading(true);
        setError(false);
        const response = await fetch(CONTRIBUTIONS_URL, {
          signal: controller.signal,
          headers: { Accept: "application/json" },
        });
        if (!response.ok) throw new Error("Unable to load GitHub contributions");
        const data = await response.json();
        if (!Array.isArray(data.contributions)) throw new Error("Unexpected contribution data");
        setCalendar(data);
      } catch (err) {
        if (err.name !== "AbortError") setError(true);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    // Defer the external request until the Activity section is close to view.
    if (!section || !("IntersectionObserver" in window)) {
      loadContributions();
    } else {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            observer.disconnect();
            loadContributions();
          }
        },
        { rootMargin: "300px 0px" },
      );
      observer.observe(section);
    }

    return () => {
      controller.abort();
    };
  }, []);

  const weeks = useMemo(
    () => buildWeeks(calendar?.contributions ?? []),
    [calendar]
  );

  const activeDays = useMemo(
    () => calendar?.contributions?.filter((day) => day.count > 0).length ?? 0,
    [calendar]
  );

  const monthLabels = useMemo(() => {
    const labels = [];
    let previousMonth = null;

    weeks.forEach((week, index) => {
      week.forEach((day) => {
        if (!day) return;
        const monthKey = day.date.slice(0, 7);
        if (monthKey !== previousMonth) {
          const date = new Date(`${day.date}T00:00:00`);
          labels.push({
            month: date.toLocaleString("en", { month: "short" }),
            index,
          });
          previousMonth = monthKey;
        }
      });
    });

    return labels;
  }, [weeks]);

  return (
    <section
      ref={sectionRef}
      id="activity"
      aria-labelledby="activity-heading"
      className="relative overflow-hidden bg-[#fffdf8] py-20 text-[#171717] sm:py-24"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-black/20 to-transparent" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-1​​6">​
        <div className="activity-intro mb-8 flex flex-col gap-4 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="activity-intro-item manga-kicker manga-caption mb-3">VOL. 02 — THE DAILY LOG</p>
            <h2 id="activity-heading" className="activity-intro-item ​​text-3xl bungee-tint-regular font-bold tracking-tight sm:text-4xl">
              Activity<span className="text-red-600">.</span>
            </h2>
            <p className="activity-intro-item mt-3 max-w-xl text-sm leading-6 text-neutral-600 sm:text-base">
              A live look at my GitHub contributions and the skills I'm building along the way.
            </p>
            </div>

          <a
            href={`https://github.com/${GITHUB_USERNAME}`}
            target="_blank"
            rel="noreferrer"
            className="activity-intro-item inline-flex w-fit items-center gap-2 rounded-full border border-black/15 bg-white px-4 py-2.5 text-xs font-bold uppercase tracking-[0.12em] transition-colors hover:border-red-600 hover:text-red-700"
          >
            View GitHub <FiExternalLink />
          </a>
        </div>

        <div className="activity-contribution-panel manga-panel overflow-hidden rounded-2xl bg-white p-4 sm:p-6">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#171717] text-white">
                <FiActivity size={17} />
              </span>
              <div>
                <p className="text-sm font-bold">GitHub Contributions</p>
                <p className="text-xs text-neutral-500">@{GITHUB_USERNAME} · Last 12 months</p>
              </div>
            </div>
            <span className="rounded-full border border-red-200 bg-red-50 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-red-700">
              Live data
            </span>
          </div>

          <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_minmax(250px,30%)] xl:items-stretch xl:gap-6">
            <div className="min-w-0">
              {loading ? (
                <div className="flex h-36 items-center justify-center gap-2 text-sm text-neutral-500">
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-neutral-300 border-t-red-600" />
                  Loading contribution calendar...
                </div>
              ) : error ? (
                <div className="rounded-xl bg-neutral-50 px-4 py-8 text-center">
                  <p className="text-sm font-semibold">Contribution graph is temporarily unavailable.</p>
                  <p className="mt-1 text-xs text-neutral-500">You can still view the latest activity on GitHub.</p>
                  <a className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-red-700" href={`https://github.com/${GITHUB_USERNAME}`} target="_blank" rel="noreferrer">
                    Open GitHub <FiExternalLink />
                  </a>
                </div>
              ) : (
                <>
                  <div className="flex flex-wrap items-end gap-x-8 gap-y-3">
                    <div>
                      <p className="text-3xl font-black tracking-tight tabular-nums sm:text-4xl">
                        {(calendar?.total?.lastYear ?? calendar?.contributions?.reduce((sum, day) => sum + day.count, 0) ?? 0).toLocaleString()}
                      </p>
                      <p className="mt-1 text-xs text-neutral-500">contributions in the last year</p>
                    </div>
                    <div>
                      <p className="text-2xl font-bold tabular-nums">{activeDays.toLocaleString()}</p>
                      <p className="mt-1 text-xs text-neutral-500">active days</p>
                    </div>
                  </div>

                  <div className="mt-6 overflow-x-auto pb-2">
                    <div className="w-max">
                      <div className="mb-2 grid grid-cols-[28px_max-content] gap-2">
                        <span />
                        <div className="flex gap-[3px]">
                          {weeks.map((_, weekIndex) => {
                            const label = monthLabels.find((item) => item.index === weekIndex);
                            return (
                              <span key={weekIndex} className="relative h-4 w-[10px] shrink-0">
                                {label && (
                                  <span className="absolute left-0 top-0 whitespace-nowrap text-[10px] text-neutral-500">
                                    {label.month}
                                  </span>
                                )}
                              </span>
                            );
                          })}
                        </div>
                      </div>

                      <div className="grid grid-cols-[28px_max-content] gap-2">
                        <div className="grid grid-rows-7 gap-[3px] text-[9px] text-neutral-400">
                          <span>Sun</span><span /><span>Tue</span><span /><span>Thu</span><span /><span>Sat</span>
                        </div>
                        <div className="flex gap-[3px]">
                          {weeks.map((week, weekIndex) => (
                            <div key={weekIndex} className="grid grid-rows-7 gap-[3px]">
                              {week.map((day, dayIndex) => (
                                day ? (
                                  <div
                                    key={day.date}
                                    title={`${day.count} contributions on ${day.date}`}
                                    aria-label={`${day.count} contributions on ${day.date}`}
                                    className={`h-[10px] w-[10px] rounded-[2px] border ${LEVEL_CLASSES[Math.min(day.level ?? 0, 4)]}`}
                                  />
                                ) : (
                                  <span key={`empty-${weekIndex}-${dayIndex}`} className="h-[10px] w-[10px]" />
                                )
                              ))}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-neutral-100 pt-4">
                    <p className="text-[11px] text-neutral-500">Each square represents one day of GitHub activity.</p>
                    <div className="flex items-center gap-1.5 text-[10px] text-neutral-500">
                      <span>Less</span>
                      {LEVEL_CLASSES.map((level, index) => (
                        <span key={index} className={`h-3 w-3 rounded-[2px] border ${level}`} />
                      ))}
                      <span>More</span>
                    </div>
                  </div>
                </>
              )}
            </div>

            <div
              ref={namiRef}
              aria-hidden="true"
              className="pointer-events-none relative mx-auto mt-2 h-36 w-36 min-[360px]:h-44 min-[360px]:w-44 sm:h-52 sm:w-52 md:h-56 md:w-56 xl:mt-0 xl:h-[320px] xl:w-full xl:max-w-[330px] me-10"
            >
              <span className="absolute bottom-1 left-1/2 z-0 h-3 w-3/4 -translate-x-1/2 rounded-[50%] bg-black/20 blur-md sm:h-4 xl:bottom-2 xl:h-5" />
              <div className="absolute inset-x-0 bottom-3 top-0 z-10">
                <img loading="lazy" decoding="async"
                  src="/img/nami-activity.png"
                  alt=""
                  loading="lazy"
                  className="h-full w-full select-none object-contain object-bottom drop-shadow-[0_12px_16px_rgba(23,23,23,0.22)]"
                />
              </div>
             </div>
          </div>
        </div>

        <div className="activity-learning-heading mt-14 flex items-end justify-between gap-4">
          <div>
            <p className="manga-kicker manga-caption mb-3">THE TRAINING LOG</p>
            <h3 className="font-['Bricolage_Grotesque'] text-2xl font-bold sm:text-3xl">
              Learning & Building<span className="text-red-600">.</span>
            </h3>
          </div>
          <span className="hidden text-xs font-semibold uppercase tracking-[0.15em] text-neutral-400 sm:block">Keep moving forward</span>
        </div>

        <div className="activity-learning-grid mt-6 grid gap-4 md:grid-cols-3">
          {LEARNING_ITEMS.map(({ icon: Icon, number, title, description, tags }) => (
            <article key={number} className="activity-learning-card manga-panel rounded-2xl bg-white p-5 transition-transform duration-300 hover:-translate-y-1">
              <div className="mb-5 flex items-center justify-between">
                <span className="text-xs font-black tracking-[0.18em] text-red-700">LOG {number}</span>
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#f7f1e7] text-[#171717]">
                  <Icon size={18} />
                </span>
              </div>
              <h4 className="text-lg font-bold">{title}</h4>
              <p className="mt-2 min-h-[72px] text-sm leading-6 text-neutral-600">{description}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {tags.map((tag) => (
                  <span key={tag} className="rounded-full border border-black/10 bg-[#fffdf8] px-2.5 py-1 text-[10px] font-semibold text-neutral-600">{tag}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
