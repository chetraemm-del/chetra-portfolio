import React, { useEffect, useRef, useState } from "react";
import { projects } from "../util/projectInfo";
import ProjectCard from "./ProjectCard";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FiChevronDown, FiChevronUp } from "react-icons/fi";

gsap.registerPlugin(ScrollTrigger);

const projectCategories = [
  { label: "All", value: "all" },
  { label: "Frontend", value: "frontend" },
  { label: "Full-stack", value: "fullStack" },
];

function Project() {
  const projectRef = useRef(null);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [showAllProjects, setShowAllProjects] = useState(false);
  const [isMobile, setIsMobile] = useState(() =>
    window.matchMedia("(max-width: 639px)").matches
  );
  const isMobileRef = useRef(isMobile);
  const visibleLimit = isMobile ? 4 : 6;
  const indexedProjects = projects.map((project, index) => ({ project, index }));
  const filteredProjects =
    selectedCategory === "all"
      ? indexedProjects
      : indexedProjects.filter(
          ({ project }) => project.category === selectedCategory
        );
  const displayedProjects = showAllProjects
    ? filteredProjects
    : filteredProjects.slice(0, visibleLimit);

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.matchMedia("(max-width: 639px)").matches;
      if (mobile === isMobileRef.current) return;

      isMobileRef.current = mobile;
      setIsMobile(mobile);
      setShowAllProjects(false);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useGSAP(
    () => {
      const cards = gsap.utils.toArray(".project-items");

      gsap.fromTo(
        cards,
        {
          opacity: 0,
          y: 50,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.2,
          ease: "power2.out",
          scrollTrigger: {
            trigger: projectRef.current,
            start: "top 50%",
            toggleActions: "play reverse play reverse",
          },
        }
      );
    },
    {
      scope: projectRef,
      dependencies: [selectedCategory],
      revertOnUpdate: true,
    }
  );

  return (
    <div id="project" className="min-h-screen bg-[#080b11] text-white">
      <div className="flex justify-center">
        <div className="h-px w-[90%] bg-gradient-to-r from-transparent via-[#c5a16b]/35 to-transparent" />
      </div>

      <div
        ref={projectRef}
        className="mx-7 mt-25 sm:mx-10 md:mx-12 lg:mx-16.5"
      >
        <p className="momo-trust-display-regular mb-2 text-[10px] font-semibold text-[#e7d5b5] sm:text-[13px]">
          From ideas to working products.
        </p>

        <p className="momo-trust-display-regular mb-8 text-[8px] text-white/45 sm:text-[10px]">
          Explore the projects I’ve built to practice my skills,
          <br />
          solve problems, and bring ideas to life.
        </p>

        <h1 className="bungee-tint-regular mt-10 text-xl font-bold sm:text-2xl lg:text-3xl">
          projects
        </h1>

        <div
          aria-label="Filter projects by category"
          className="mt-5 flex flex-wrap gap-2"
        >
          {projectCategories.map(({ label, value }) => (
            <button
              key={value}
              type="button"
              aria-pressed={selectedCategory === value}
              onClick={() => {
                setSelectedCategory(value);
                setShowAllProjects(false);
              }}
              className={`cursor-pointer rounded-full border px-4 py-2 text-xs transition-colors duration-200 ${
                selectedCategory === value
                  ? "border-[#d6b477] bg-[#e6c58e] text-[#20170d]"
                  : "border-[#d6b477]/25 bg-white/[0.04] text-[#e9dfcf] hover:border-[#d6b477]/60 hover:bg-white/[0.08]"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

<<<<<<< HEAD
        <div className="mt-6 grid grid-cols-1 items-stretch gap-5 md:grid-cols-2 md:gap-6 xl:gap-7">
          {displayedProjects.map((item, index) => (
            <div key={item.id} className="project-items min-w-0">
              <ProjectCard project={item} projectIndex={index} />
=======
        <div className="mt-6 grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:gap-8">
          {displayedProjects.map(({ project, index }) => (
            <div key={project.id} className="project-items flex h-full">
              <ProjectCard project={project} projectIndex={index} />
>>>>>>> 02f0ca2 (commit)
            </div>
          ))}
        </div>

        {filteredProjects.length > visibleLimit && (
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              aria-expanded={showAllProjects}
              onClick={() => setShowAllProjects((showAll) => !showAll)}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#d6b477]/30 bg-white/[0.04] px-5 py-3 text-sm font-medium text-[#f0e6d5] transition-colors hover:border-[#d6b477]/65 hover:bg-white/[0.08] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d6b477]"
            >
              {showAllProjects ? "Show fewer projects" : "Show more projects"}
              {showAllProjects ? (
                <FiChevronUp aria-hidden="true" />
              ) : (
                <FiChevronDown aria-hidden="true" />
              )}
            </button>
          </div>
        )}
      </div>
      <div className="h-20" />
    </div>
  );
}

export default Project;
