import { useEffect, useMemo, useState } from "react";
import { FiActivity, FiBookOpen, FiCode, FiExternalLink, FiLayers } from "react-icons/fi";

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

  useEffect(() => {
    const controller = new AbortController();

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

    loadContributions();
    return () => controller.abort();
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
    weeks.forEach((week, index) => {
      const firstDay = week.find(Boolean);
      if (!firstDay) return;
      const date = new Date(`${firstDay.date}T00:00:00`);
      if (date.getDate() <= 7 || index === 0) {
        const month = date.toLocaleString("en", { month: "short" });
        if (!labels.some((item) => item.month === month)) {
          labels.push({ month, index });
        }
      }
    });
    return labels;
  }, [weeks]);

  return (
    <section
      id="activity"
      aria-labelledby="activity-heading"
      className="relative overflow-hidden bg-[#fffdf8] py-20 text-[#171717] sm:py-24"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-black/20 to-transparent" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-16">
        <div className="mb-8 flex flex-col gap-4 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="manga-kicker manga-caption mb-3">VOL. 02 — THE DAILY LOG</p>
            <h2 id="activity-heading" className="font-['Bricolage_Grotesque'] text-3xl font-bold tracking-tight sm:text-5xl">
              Activity<span className="text-red-600">.</span>
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-6 text-neutral-600 sm:text-base">
              A live look at my GitHub contributions and the skills I'm building along the way.
            </p>
          </div>

          <a
            href={`https://github.com/${GITHUB_USERNAME}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex w-fit items-center gap-2 rounded-full border border-black/15 bg-white px-4 py-2.5 text-xs font-bold uppercase tracking-[0.12em] transition-colors hover:border-red-600 hover:text-red-700"
          >
            View GitHub <FiExternalLink />
          </a>
        </div>

        <div className="manga-panel overflow-hidden rounded-2xl bg-white p-4 sm:p-6">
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
                <div className="min-w-[690px]">
                  <div className="mb-2 grid grid-cols-[28px_1fr] gap-2">
                    <span />
                    <div className="relative h-4">
                      {monthLabels.map(({ month, index }) => (
                        <span
                          key={`${month}-${index}`}
                          className="absolute top-0 text-[10px] text-neutral-500"
                          style={{ left: `${(index / Math.max(weeks.length, 1)) * 100}%` }}
                        >
                          {month}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-[28px_1fr] gap-2">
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

        <div className="mt-14 flex items-end justify-between gap-4">
          <div>
            <p className="manga-kicker manga-caption mb-3">THE TRAINING LOG</p>
            <h3 className="font-['Bricolage_Grotesque'] text-2xl font-bold sm:text-3xl">
              Learning & Building<span className="text-red-600">.</span>
            </h3>
          </div>
          <span className="hidden text-xs font-semibold uppercase tracking-[0.15em] text-neutral-400 sm:block">Keep moving forward</span>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {LEARNING_ITEMS.map(({ icon: Icon, number, title, description, tags }) => (
            <article key={number} className="manga-panel rounded-2xl bg-white p-5 transition-transform duration-300 hover:-translate-y-1">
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
