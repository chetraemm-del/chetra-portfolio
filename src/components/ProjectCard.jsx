import React from "react";
import { SiGithub } from "react-icons/si";
import { FaArrowRight } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

function ProjectCard({ project }) {
  const navigate = useNavigate();
  const visibleTechStack = project.techStack.slice(0, 3);
  const remainingTechCount = project.techStack.length - visibleTechStack.length;
  const categoryLabel =
    project.category === "fullStack" ? "Full stack" : "Frontend";

  return (
    <article className="group flex h-full w-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-zinc-950 shadow-lg shadow-black/20 transition-all duration-300 hover:-translate-y-1.5 hover:border-red-400/40 hover:shadow-xl hover:shadow-red-950/20">
      <div className="relative h-48 shrink-0 overflow-hidden sm:h-52">
        <img
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          src={`/${project.imgPoster}`}
          alt={project.title}
        />

        <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/5 to-black/20" />

        <div className="absolute inset-x-0 top-0 flex items-center justify-between p-4">
          <span className="rounded-full border border-white/20 bg-black/45 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-white backdrop-blur-md">
            {categoryLabel}
          </span>
          <span className="rounded-full border border-white/20 bg-black/45 px-3 py-1 text-[10px] text-white/80 backdrop-blur-md">
            PROJECT
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h2 className="mb-2 truncate text-xl font-bold text-white roboto-condensed sm:text-2xl">
          {project.title}
        </h2>

        <p className="mb-4 min-h-10 line-clamp-2 text-sm leading-relaxed text-gray-400">
          {project.description}
        </p>

        <div className="mb-5 flex min-h-7 flex-wrap items-center gap-2">
          {visibleTechStack.map(({ name, icon: TechIcon }) => (
            <span
              key={name}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] text-gray-300"
            >
              <TechIcon aria-hidden="true" className="text-xs text-red-300" />
              {name}
            </span>
          ))}
          {remainingTechCount > 0 && (
            <span className="rounded-full border border-white/10 px-2.5 py-1 text-[11px] text-gray-400">
              +{remainingTechCount}
            </span>
          )}
        </div>

        <div className="mt-auto flex items-center gap-2">
          <a
            href={project.code}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-3 py-2.5 text-sm text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <SiGithub />
            Source Code
          </a>

          <button
            onClick={() =>
              navigate(`/project/project-detail/${project.id}`)
            }
            className="flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl bg-red-500 px-3 py-2.5 text-sm font-medium text-white transition-colors hover:bg-red-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-300"
          >
            Details
            <FaArrowRight className="text-[10px] transition-transform duration-300 group-hover:translate-x-1" />
          </button>
        </div>
      </div>
    </article>
  );
}

export default ProjectCard;