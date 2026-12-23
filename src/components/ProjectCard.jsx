import React from "react";
import { SiGithub } from "react-icons/si";
import { FaArrowRight } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const projectCharacters = [
  "/img/usopp-project-face.png",
  "/img/franky-project-face.png",
  "/img/chopper-project-face.png",
  "/img/jinbe-project-face.png",
];

function VoyageLogo() {
  return (
    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-[#171717] bg-[#f8f3e8] shadow-[2px_2px_0_#c9a66f] sm:h-10 sm:w-10">
      <svg viewBox="0 0 48 48" className="h-8 w-8" aria-hidden="true">
        <path d="M8 17c2-6 8-10 16-10s14 4 16 10H8Z" fill="#e6b84d" stroke="#171717" strokeWidth="2.2" strokeLinejoin="round"/>
        <path d="M12 16h24" stroke="#c92525" strokeWidth="3.5"/>
        <path d="M24 18c-8 0-13 5-13 12 0 6 5 10 13 10s13-4 13-10c0-7-5-12-13-12Z" fill="#fffdf8" stroke="#171717" strokeWidth="2.2"/>
        <circle cx="19" cy="28" r="3" fill="#171717"/>
        <circle cx="29" cy="28" r="3" fill="#171717"/>
        <path d="M21 35h6" stroke="#171717" strokeWidth="2" strokeLinecap="round"/>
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
  const characterSrc =
    projectCharacters[projectIndex % projectCharacters.length];

  return (
    <article className="group relative isolate flex h-full min-h-[220px] w-full overflow-hidden rounded-[1.35rem] border border-[#b99562]/75 bg-[#0b111b] text-[#f5e8cf] shadow-[0_14px_32px_rgba(0,0,0,0.32)] transition-all duration-300 hover:-translate-y-1 hover:border-[#e2bd7e] hover:shadow-[0_18px_38px_rgba(0,0,0,0.42),0_0_20px_rgba(201,153,83,0.10)] sm:min-h-[230px]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_88%_45%,rgba(138,93,48,0.18),transparent_43%),linear-gradient(115deg,#101925_0%,#0b111b_58%,#111722_100%)]" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-[5px] z-0 rounded-[1.05rem] border border-[#d8b77e]/15" />

      <img
        src={characterSrc}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -right-2 bottom-0 z-[1] h-[112%] w-[57%] select-none object-contain object-right-bottom opacity-[0.24] transition-all duration-500 group-hover:opacity-[0.32] sm:-right-1 sm:h-[118%] sm:w-[53%]"
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-r from-[#0b111b]/0 via-[#0b111b]/10 to-[#0b111b]/35" />

      <div className="relative z-10 grid w-full grid-cols-1 gap-3 p-3 sm:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] sm:items-center sm:gap-4 sm:p-4">
        <div className="relative min-w-0 pt-2">
          <div className="absolute -top-1 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2 rounded-full border border-[#d6b477]/55 bg-[#111722]/95 py-1 pl-1 pr-3 shadow-[0_4px_12px_rgba(0,0,0,0.35)]">
            <VoyageLogo />
            <span className="text-[9px] font-black tracking-[0.16em] text-[#f0dfc0]">CHETRA</span>
          </div>
          <div className="mt-7 aspect-[16/9] overflow-hidden rounded-xl border border-[#d4ad70] bg-[#111722] shadow-[0_5px_18px_rgba(0,0,0,0.3)] sm:mt-7 sm:aspect-[4/3]">
            <img
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              src={`/${project.imgPoster}`}
              alt={`${project.title} project preview`}
              loading="lazy"
            />
          </div>
        </div>

        <div className="relative z-10 flex min-w-0 flex-col sm:min-h-[190px] sm:py-1">
          <div className="mb-1.5 flex items-center gap-2">
            <span className="text-[9px] font-bold uppercase tracking-[0.25em] text-[#d6b477]">Project</span>
            <span className="h-px w-8 bg-gradient-to-r from-[#d6b477]/80 to-transparent" />
            <span className="ml-auto rounded-full border border-[#d6b477]/30 bg-black/20 px-2 py-1 text-[9px] uppercase tracking-wider text-[#d9c39e]/75">{categoryLabel}</span>
          </div>

          <h2 className="mb-1.5 font-['Merriweather',serif] text-lg font-bold leading-tight text-[#f4dfb7] drop-shadow-sm sm:text-xl">{project.title}</h2>
          <p className="mb-2.5 line-clamp-2 text-xs leading-relaxed text-[#e5e1da]/85 sm:text-[12px]">{project.description}</p>

          <div className="mb-3 flex min-h-6 flex-wrap items-center gap-1.5">
            {visibleTechStack.map(({ name, icon: TechIcon }) => (
              <span key={name} className="inline-flex items-center gap-1.5 rounded-full border border-[#d6b477]/30 bg-black/25 px-2 py-1 text-[10px] text-[#f0e6d5]">
                <TechIcon aria-hidden="true" className="text-xs text-[#d6b477]" />
                {name}
              </span>
            ))}
            {remainingTechCount > 0 && <span className="rounded-full border border-[#d6b477]/25 bg-black/20 px-2 py-1 text-[10px] text-[#d8c8ad]">+{remainingTechCount}</span>}
          </div>

          <div className="mt-auto flex items-center gap-2">
            <button type="button" onClick={() => navigate(`/project/project-detail/${project.id}`)} className="inline-flex min-h-8 flex-1 items-center justify-center gap-2 rounded-lg border border-[#d4ad70] bg-gradient-to-b from-[#f3d49a] to-[#d7ad68] px-3 py-1.5 text-xs font-bold text-[#21190f] shadow-[0_3px_0_rgba(91,62,29,0.55)] transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f3d49a]">
              <span aria-hidden="true">⚓</span> View Project <FaArrowRight aria-hidden="true" className="text-[10px]" />
            </button>
            <a href={project.code} target="_blank" rel="noopener noreferrer" aria-label={`View ${project.title} source code on GitHub`} className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#d6b477]/65 bg-black/30 text-lg text-[#f4e8d2] transition-all duration-200 hover:border-[#f3d49a] hover:bg-[#d6b477] hover:text-[#17120c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f3d49a]">
              <SiGithub aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}

export default ProjectCard;
