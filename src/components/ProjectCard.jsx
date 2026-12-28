import React from "react";
import { SiGithub } from "react-icons/si";
import { FiArrowUpRight } from "react-icons/fi";
import { useNavigate } from "react-router-dom";

const PROJECT_CHARACTERS = [
  "/img/usopp-project-face.webp",
  "/img/franky-project-face.webp",
  "/img/chopper-project-face.webp",
  "/img/jinbe-project-face.webp",
  "/img/sanji-project-face.webp",
];

function VoyageMark() {
  return (
    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-black bg-[#f8f3e8] shadow-[2px_2px_0_#c9a66f] sm:h-9 sm:w-9">
      <svg viewBox="0 0 48 48" className="h-7 w-7" aria-hidden="true">
        <path
          d="M8 17c2-6 8-10 16-10s14 4 16 10H8Z"
          fill="#e6b84d"
          stroke="#171717"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path d="M12 16h24" stroke="#c92525" strokeWidth="3.5" />
        <path
          d="M24 18c-8 0-13 5-13 12 0 6 5 10 13 10s13-4 13-10c0-7-5-12-13-12Z"
          fill="#fffdf8"
          stroke="#171717"
          strokeWidth="2.2"
        />
        <circle cx="19" cy="28" r="3" fill="#171717" />
        <circle cx="29" cy="28" r="3" fill="#171717" />
        <path
          d="M21 35h6"
          stroke="#171717"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}

function ProjectCard({ project, projectIndex = 0 }) {
  const navigate = useNavigate();
  const visibleTechStack = project.techStack.slice(0, 3);
  const remainingTechCount = project.techStack.length - visibleTechStack.length;
  const categoryLabel =
    project.category === "fullStack" ? "Full stack" : "Frontend";
  const characterFace =
    PROJECT_CHARACTERS[projectIndex % PROJECT_CHARACTERS.length];

  return (
    <article className="group relative isolate flex h-full min-h-[370px] w-full flex-col overflow-hidden rounded-[1.35rem] border border-[#b99562]/75 bg-[#0b111b] text-[#f5e8cf] shadow-[0_14px_32px_rgba(0,0,0,0.32)] transition-all duration-300 hover:-translate-y-1 hover:border-[#e2bd7e] hover:shadow-[0_18px_38px_rgba(0,0,0,0.42),0_0_20px_rgba(201,153,83,0.14)] sm:min-h-[390px] lg:min-h-[300px] lg:flex-row">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_88%_45%,rgba(138,93,48,0.15),transparent_45%),linear-gradient(115deg,#101925_0%,#0b111b_58%,#111722_100%)]"
      />

      <img
        src={characterFace}
        alt=""
        aria-hidden="true"
        draggable="false"
        loading="lazy"
        style={{ width: "65%", height: "100%", opacity: 0.18 }}
        className="pointer-events-none absolute right-0 bottom-0 z-[1] select-none object-contain object-right-bottom"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-r from-[#0b111b]/5 via-[#0b111b]/25 to-[#0b111b]/50"
      />

      <div className="relative z-10 flex min-w-0 flex-col p-3 pb-0 sm:p-4 sm:pb-0 lg:w-[40%] lg:shrink-0 lg:justify-center lg:p-4">
        <div className="mb-2 flex h-9 shrink-0 -translate-y-2 items-center px-1 lg:mb-2">
          <VoyageMark />
        </div>
        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-[#d4ad70] bg-[#111722] shadow-[0_5px_18px_rgba(0,0,0,0.3)]">
          <img
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            src={`/${project.imgPoster}`}
            alt={`${project.title} project screenshot`}
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#101416]/45 via-transparent to-[#100d0b]/10" />
          <span className="absolute left-2 top-2 rounded-full border border-[#d6bb82]/45 bg-[#0d1314]/85 px-2 py-1 text-[9px] font-semibold uppercase tracking-[0.12em] text-[#f1dfb6]">
            {categoryLabel}
          </span>
        </div>
      </div>

      <div className="relative z-10 flex min-w-0 flex-1 flex-col p-4 pt-3 sm:p-5 lg:py-5 lg:pl-2 lg:pr-5">
        <div className="mb-1.5 flex items-center gap-2">
          <span className="text-[9px] font-bold uppercase tracking-[0.25em] text-[#d6b477]">
            Wanted project
          </span>
          <span className="h-px flex-1 bg-gradient-to-r from-[#d6b477]/70 to-transparent" />
        </div>

        <h2 className="mb-1.5 line-clamp-1 font-['Merriweather',serif] text-lg font-bold leading-tight text-[#f4dfb7] sm:text-xl">
          {project.title}
        </h2>
        <p className="mb-2.5 line-clamp-3 text-xs leading-relaxed text-[#e5e1da]/85 sm:text-[12px]">
          {project.description}
        </p>

        <div className="mb-3 flex min-h-6 flex-wrap items-center gap-1.5">
          {visibleTechStack.map(({ name, icon: TechIcon }) => (
            <span
              key={name}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#d6b477]/30 bg-black/25 px-2 py-1 text-[10px] text-[#f0e6d5]"
            >
              <TechIcon
                aria-hidden="true"
                className="text-xs text-[#d6b477]"
              />
              {name}
            </span>
          ))}
          {remainingTechCount > 0 && (
            <span className="rounded-full border border-[#d6b477]/25 bg-black/20 px-2 py-1 text-[10px] text-[#d8c8ad]">
              +{remainingTechCount}
            </span>
          )}
        </div>

        <div className="mt-auto flex items-center gap-2 border-t border-[#c6a96e]/20 pt-3">
          <button
            type="button"
            onClick={() => navigate(`/project/project-detail/${project.id}`)}
            className="inline-flex min-h-9 min-w-0 flex-1 items-center justify-center gap-2 rounded-lg border border-[#d4ad70] bg-gradient-to-b from-[#f3d49a] to-[#d7ad68] px-3 py-2 text-xs font-bold text-[#21190f] shadow-[0_3px_0_rgba(91,62,29,0.55)] transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f3d49a] cursor-pointer"
          >
            View Project
            <FiArrowUpRight aria-hidden="true" className="shrink-0" />
          </button>
          <a
            href={project.code}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${project.title} source code on GitHub`}
            title="GitHub source"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#d6b477]/65 bg-black/30 text-base text-[#f4e8d2] transition-all duration-200 hover:border-[#f3d49a] hover:bg-[#d6b477] hover:text-[#17120c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f3d49a]"
          >
            <SiGithub aria-hidden="true" />
          </a>
        </div>
      </div>

      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-[5px] z-20 rounded-[1.05rem] border border-[#d8b77e]/15"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-3 top-3 z-20 h-3 w-3 border-l border-t border-[#d9bd7f]/60"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-3 top-3 z-20 h-3 w-3 border-r border-t border-[#d9bd7f]/40"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-3 left-3 z-20 h-3 w-3 border-b border-l border-[#d9bd7f]/40"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-3 right-3 z-20 h-3 w-3 border-b border-r border-[#d9bd7f]/60"
      />
    </article>
  );
}

export default ProjectCard;
