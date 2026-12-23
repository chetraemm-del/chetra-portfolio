import React from "react";
import { SiGithub } from "react-icons/si";
import { FiArrowUpRight } from "react-icons/fi";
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
    <article className="group relative isolate flex h-full min-h-[205px] w-full overflow-hidden rounded-[1.35rem] border border-[#b99562]/75 bg-[#0b111b] text-[#f5e8cf] shadow-[0_14px_32px_rgba(0,0,0,0.32)] transition-all duration-300 hover:-translate-y-1 hover:border-[#e2bd7e] hover:shadow-[0_18px_38px_rgba(0,0,0,0.42),0_0_20px_rgba(201,153,83,0.10)] sm:min-h-[215px]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_88%_45%,rgba(138,93,48,0.18),transparent_43%),linear-gradient(115deg,#101925_0%,#0b111b_58%,#111722_100%)]" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-[5px] z-0 rounded-[1.05rem] border border-[#d8b77e]/15" />

      <img
        src={characterSrc}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -right-2 bottom-0 z-[1] h-[130%] w-[65%] select-none object-contain object-right-bottom opacity-[0.30] transition-all duration-500 group-hover:opacity-[0.38] sm:-right-2 sm:h-[135%] sm:w-[62%]"
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-r from-[#0b111b]/0 via-[#0b111b]/10 to-[#0b111b]/35" />

      <div className="relative z-10 grid w-full grid-cols-1 gap-3 p-3 sm:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] sm:items-center sm:gap-4 sm:p-4">
        <div className="relative min-w-0 pt-2">
          <div className="absolute -top-1 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2 rounded-full border border-[#d6b477]/55 bg-[#111722]/95 py-1 pl-1 pr-3 shadow-[0_4px_12px_rgba(0,0,0,0.35)]">
            <VoyageLogo />
            <span className="text-[9px] font-black tracking-[0.16em] text-[#f0dfc0]">CHETRA</span>
          </div>
          <div className="mt-7 aspect-[16/9] overflow-hidden rounded-xl border border-[#d4ad70] bg-[#111722] shadow-[0_5px_18px_rgba(0,0,0,0.3)] sm:mt-7 sm:aspect-[3/2]">
            <img
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              src={`/${project.imgPoster}`}
              alt={`${project.title} project preview`}
              loading="lazy"
            />
          </div>
        </div>

        <div className="relative z-10 flex min-w-0 flex-col sm:min-h-[175px] sm:py-1">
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

function ProjectCard({ project, projectIndex }) {
  const navigate = useNavigate();
  const visibleTechStack = project.techStack.slice(0, 3);
  const remainingTechCount = project.techStack.length - visibleTechStack.length;
  const categoryLabel = project.category === "fullStack" ? "Full stack" : "Frontend";
  const characterFace = PROJECT_CHARACTER_FACES[projectIndex % PROJECT_CHARACTER_FACES.length];
  const detailsPath = `/project/project-detail/${project.id}`;

  return (
    <article className="group relative isolate flex h-full min-h-[390px] w-full flex-col overflow-hidden rounded-[1.35rem] border border-[#a58b60]/55 bg-[linear-gradient(145deg,#101a1e_0%,#0b1014_58%,#17110f_100%)] shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_14px_32px_rgba(0,0,0,0.38)] transition-all duration-300 hover:-translate-y-1 hover:border-[#d1b675]/75 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_18px_38px_rgba(195,156,83,0.14)] sm:min-h-[420px] lg:min-h-[360px] lg:flex-row">
      <img
        src={characterFace}
        alt=""
        aria-hidden="true"
        draggable="false"
        className="pointer-events-none absolute bottom-8 right-1 z-0 h-36 w-36 object-contain opacity-15 sm:h-40 sm:w-40 md:bottom-2 md:right-0 md:h-44 md:w-44 lg:h-52 lg:w-52"
      />
      <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-r from-[#0b1014]/10 via-[#0b1014]/55 to-[#0b1014]/75 md:from-[#0b1014]/5 md:via-[#0b1014]/35 md:to-[#0b1014]/65" />

      <div className="relative z-[2] h-48 shrink-0 p-3 sm:aspect-video sm:h-auto md:aspect-auto md:h-48 lg:flex lg:h-auto lg:aspect-auto lg:w-[40%] lg:items-center lg:justify-center lg:p-3">
        <div className="relative h-full overflow-hidden rounded-xl border border-[#c3a66d]/55 bg-black shadow-[0_8px_20px_rgba(0,0,0,0.4)] lg:aspect-[4/3] lg:h-auto lg:w-full">
          <img
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            src={`/${project.imgPoster}`}
            alt={`${project.title} project screenshot`}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#101416]/50 via-transparent to-[#100d0b]/10" />
          <span className="absolute left-2.5 top-2.5 rounded-full border border-[#d6bb82]/45 bg-[#0d1314]/85 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.14em] text-[#f1dfb6]">
            {categoryLabel}
          </span>
        </div>
      </div>

      <div className="relative z-[2] flex min-w-0 flex-1 flex-col px-4 pb-4 pt-1 sm:px-5 md:p-5 lg:py-5 lg:pl-2 lg:pr-5">
        <div className="mb-2 flex items-center gap-2">
          <span className="h-px w-6 bg-[#a94736]" />
          <span className="font-['Hanken_Grotesk'] text-[9px] font-bold uppercase tracking-[0.2em] text-[#c8aa70]">Wanted project</span>
        </div>
        <h2 className="mb-1.5 line-clamp-1 font-['Bricolage_Grotesque'] text-xl font-bold text-[#fff1d2] sm:text-2xl">{project.title}</h2>
        <p className="mb-3 line-clamp-3 text-xs leading-relaxed text-[#d4cdbf] sm:text-[13px]">{project.description}</p>

        <div className="mb-3 flex min-h-6 flex-wrap items-center gap-1.5">
          {visibleTechStack.map(({ name, icon: TechIcon }) => (
            <span key={name} className="inline-flex items-center gap-1 rounded-full border border-[#c6a96e]/30 bg-[#e6d4ad]/[0.06] px-2 py-1 text-[10px] text-[#e4dac4]">
              <TechIcon aria-hidden="true" className="text-[10px] text-[#d47a65]" />{name}
            </span>
          ))}
          {remainingTechCount > 0 && <span className="rounded-full border border-[#c6a96e]/30 px-2 py-1 text-[10px] text-[#c9baa0]">+{remainingTechCount}</span>}
        </div>

        <div className="relative mt-auto flex items-center gap-2 border-t border-[#c6a96e]/20 pt-3">
          <button
            type="button"
            onClick={() => navigate(detailsPath)}
            className="inline-flex min-w-0 flex-1 items-center justify-center gap-2 rounded-lg border border-[#e0c78d] bg-[#e8d4a8] px-3 py-2.5 text-xs font-bold text-[#211b12] shadow-[0_2px_0_#8e7443] transition hover:-translate-y-0.5 hover:bg-[#f0dfb9] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e8c77d]"
          >
            View Project <FiArrowUpRight aria-hidden="true" className="shrink-0" />
          </button>
          <a
            href={project.code}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${project.title} source code on GitHub`}
            title="GitHub source"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#c9aa6c]/55 bg-[#0b1014]/75 text-[#ead9b1] transition hover:border-[#e5ca8b] hover:bg-[#d4bd86]/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e8c77d]"
          >
            <SiGithub aria-hidden="true" />
          </a>
        </div>
      </div>

      <span aria-hidden="true" className="pointer-events-none absolute inset-[6px] z-[3] rounded-[1.05rem] border border-[#d0b77f]/15" />
      <span aria-hidden="true" className="pointer-events-none absolute left-3 top-3 z-[3] h-3 w-3 border-l border-t border-[#d9bd7f]/60" />
      <span aria-hidden="true" className="pointer-events-none absolute right-3 top-3 z-[3] h-3 w-3 border-r border-t border-[#d9bd7f]/40" />
      <span aria-hidden="true" className="pointer-events-none absolute bottom-3 left-3 z-[3] h-3 w-3 border-b border-l border-[#d9bd7f]/40" />
      <span aria-hidden="true" className="pointer-events-none absolute bottom-3 right-3 z-[3] h-3 w-3 border-b border-r border-[#d9bd7f]/60" />
    </article>
  );
}

export default ProjectCard;
