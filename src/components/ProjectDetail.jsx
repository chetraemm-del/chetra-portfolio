import React, { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Loading from "./Loading";
import {
  FiArrowLeft,
  FiChevronLeft,
  FiChevronRight,
  FiExternalLink,
  FiGithub,
  FiHome,
  FiCalendar,
  FiCompass,
} from "react-icons/fi";
import { projects } from "../util/projectInfo";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

function ProjectDetail() {
  const [isLoading, setIsLoading] = useState(true);
  const [currentIdx, setCurrentIdx] = useState(0);
  const sectionRef = useRef(null);
  const navigate = useNavigate();
  const { id } = useParams();
  const project = projects.find((item) => String(item.id) === String(id));
  const images = project?.imgDetail ?? [];

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 650);
    return () => clearTimeout(timer);
  }, []);

  useGSAP(
    () => {
      if (isLoading || !project) return;

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      });

      timeline
        .from(".detail-heading", {
          y: 24,
          opacity: 0,
          duration: 0.55,
          ease: "power3.out",
        })
        .from(
          ".detail-paper",
          {
            y: 34,
            opacity: 0,
            duration: 0.7,
            ease: "power3.out",
          },
          "-=0.25",
        )
        .from(
          ".detail-reveal",
          {
            y: 18,
            opacity: 0,
            duration: 0.5,
            stagger: 0.1,
            ease: "power2.out",
          },
          "-=0.35",
        );
    },
    { scope: sectionRef, dependencies: [isLoading, project] },
  );

  const handleBack = () => {
    navigate("/");
    window.setTimeout(() => {
      document.getElementById("project")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 80);
  };

  const nextImg = () => {
    if (!images.length) return;
    setCurrentIdx((index) => (index + 1) % images.length);
  };

  const previousImg = () => {
    if (!images.length) return;
    setCurrentIdx((index) => (index - 1 + images.length) % images.length);
  };

  if (isLoading) return <Loading />;

  if (!project) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#101b2c] px-6 text-center text-[#fff8e9]">
        <div>
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-[#e2b85b]">
            Lost at sea
          </p>
          <h1 className="font-serif text-3xl font-bold">Project not found</h1>
          <button
            type="button"
            onClick={handleBack}
            className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#e2b85b]/70 px-5 py-3 text-sm font-semibold transition hover:bg-[#e2b85b] hover:text-[#142033]"
          >
            <FiArrowLeft /> Back to projects
          </button>
        </div>
      </main>
    );
  }

  return (
    <main
      id="project-detail"
      ref={sectionRef}
      className="relative min-h-screen overflow-hidden bg-[#101b2c] text-[#182235]"
    >
      {/* Existing portfolio ship artwork gives the detail route the same voyage atmosphere. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[url('/img/strawhat-ship-bg.webp')] bg-cover bg-center opacity-35"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#101b2c]/35 via-[#101b2c]/55 to-[#101b2c]/95"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-4 pb-16 pt-28 sm:px-7 sm:pt-32 lg:px-12">
        <header className="detail-heading mb-8 flex flex-wrap items-center justify-between gap-4">
          <a
            href="/#home"
            className="group inline-flex items-center gap-3 text-[#fff8e9]"
            aria-label="Chetra portfolio home"
          >
            <span className="voyage-brand-mark flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#e2b85b] bg-[#f8f3e8] shadow-lg">
              <svg viewBox="0 0 48 48" className="h-9 w-9" aria-hidden="true">
                <path d="M8 17c2-6 8-10 16-10s14 4 16 10H8Z" fill="#e6b84d" stroke="#171717" strokeWidth="2.2" strokeLinejoin="round"/>
                <path d="M12 16h24" stroke="#c92525" strokeWidth="3.5"/>
                <path d="M24 18c-8 0-13 5-13 12 0 6 5 10 13 10s13-4 13-10c0-7-5-12-13-12Z" fill="#fffdf8" stroke="#171717" strokeWidth="2.2"/>
                <circle cx="19" cy="28" r="3" fill="#171717"/>
                <circle cx="29" cy="28" r="3" fill="#171717"/>
                <path d="M21 35h6" stroke="#171717" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </span>
            <span>
              <span className="block text-lg font-black tracking-[0.13em]">CHETRA</span>
              <span className="block text-[9px] font-semibold tracking-[0.25em] text-[#e2b85b]">
                PORTFOLIO · THE GRAND LINE
              </span>
            </span>
          </a>

          <button
            type="button"
            onClick={handleBack}
            className="inline-flex items-center gap-2 rounded-full border border-[#f8e9c8]/65 bg-[#101b2c]/65 px-4 py-2.5 text-xs font-bold text-[#fff8e9] backdrop-blur transition hover:border-[#e2b85b] hover:bg-[#e2b85b] hover:text-[#142033] sm:text-sm"
          >
            <FiArrowLeft /> Back to Projects
          </button>
        </header>

        <div className="detail-heading mb-7 text-center">
          <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.42em] text-[#e9c36c] sm:text-xs">
            The developer's voyage · Project archive
          </p>
          <h1 className="font-serif text-3xl font-black tracking-[0.04em] text-[#fff4dc] drop-shadow-lg sm:text-4xl md:text-5xl">
            PROJECT DETAIL
          </h1>
          <div className="mx-auto mt-4 flex max-w-sm items-center gap-3 text-[#e9c36c]">
            <span className="h-px flex-1 bg-[#e9c36c]/55" />
            <FiCompass />
            <span className="h-px flex-1 bg-[#e9c36c]/55" />
          </div>
          <p className="mt-3 flex items-center justify-center gap-2 text-xs text-[#f8e9c8]/80">
            <FiHome /> <span>Home</span> <span>/</span> <span>Projects</span> <span>/</span>
            <span className="font-semibold text-[#f5d58e]">{project.title}</span>
          </p>
        </div>

        <section className="detail-paper relative overflow-hidden rounded-[26px] border-[3px] border-[#a8793e] bg-[#f5e6c7] shadow-[0_24px_80px_rgba(0,0,0,0.42)]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-[7px] rounded-[18px] border border-[#bd955d]/60"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full border-[18px] border-[#c99b5c]/10"
          />
          <div className="relative z-10 p-5 sm:p-8 lg:p-10">
            <div className="mb-6 flex items-center justify-between gap-3 border-b border-[#b78a50]/45 pb-4">
              <div>
                <p className="text-[9px] font-bold uppercase tracking-[0.28em] text-[#a43a2d] sm:text-[10px]">
                  Treasure archive · Entry {String(project.id).padStart(2, "0")}
                </p>
                <h2 className="mt-1 font-serif text-2xl font-black text-[#172238] sm:text-3xl">
                  {project.title}
                </h2>
              </div>
              <span className="hidden rounded-full border border-[#bd955d] bg-[#fff8e9]/70 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.16em] text-[#8d5d2d] sm:inline-flex">
                {project.category === "fullStack" ? "Full-stack voyage" : "Frontend voyage"}
              </span>
            </div>

            <div className="grid gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:gap-10">
              <div className="detail-reveal min-w-0">
                <div className="group relative overflow-hidden rounded-2xl border-[3px] border-[#b68a51] bg-[#d9c39e] p-2 shadow-[0_12px_30px_rgba(66,43,20,0.2)]">
                  <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-[#19263a]">
                    {images.length > 0 ? (
                      <img
                        key={images[currentIdx]}
                        src={images[currentIdx]}
                        alt={`${project.title} screenshot ${currentIdx + 1}`}
                        className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.015]"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-sm text-white/70">
                        Project preview unavailable
                      </div>
                    )}
                    {images.length > 1 && (
                      <>
                        <button
                          type="button"
                          onClick={previousImg}
                          aria-label="Previous project image"
                          className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#fff4dc]/70 bg-[#101b2c]/80 text-xl text-[#fff4dc] shadow-lg transition hover:bg-[#a83227]"
                        >
                          <FiChevronLeft />
                        </button>
                        <button
                          type="button"
                          onClick={nextImg}
                          aria-label="Next project image"
                          className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#fff4dc]/70 bg-[#101b2c]/80 text-xl text-[#fff4dc] shadow-lg transition hover:bg-[#a83227]"
                        >
                          <FiChevronRight />
                        </button>
                        <span className="absolute bottom-3 right-3 rounded-full bg-[#101b2c]/80 px-3 py-1 text-[10px] font-bold text-[#fff4dc]">
                          {currentIdx + 1} / {images.length}
                        </span>
                      </>
                    )}
                  </div>
                </div>

                {images.length > 1 && (
                  <div className="mt-4 flex justify-center gap-2">
                    {images.map((image, index) => (
                      <button
                        key={image}
                        type="button"
                        onClick={() => setCurrentIdx(index)}
                        aria-label={`Show project image ${index + 1}`}
                        aria-current={currentIdx === index ? "true" : undefined}
                        className={`h-2.5 rounded-full transition-all ${currentIdx === index ? "w-7 bg-[#a83227]" : "w-2.5 bg-[#b68a51]/55 hover:bg-[#a83227]/70"}`}
                      />
                    ))}
                  </div>
                )}

                <div className="mt-7">
                  <p className="mb-3 flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.22em] text-[#a43a2d] sm:text-xs">
                    <span>⚓</span> Tools aboard
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map((item) => {
                      const Icon = item.icon;
                      return (
                        <span
                          key={item.name}
                          className="inline-flex items-center gap-2 rounded-full border border-[#bd955d] bg-[#fff8e9]/75 px-3 py-2 text-[10px] font-bold text-[#293247] shadow-sm transition hover:-translate-y-0.5 hover:border-[#a83227] hover:text-[#a83227] sm:text-xs"
                        >
                          {item.name}
                          {Icon && <Icon className="text-sm" />}
                        </span>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="detail-reveal min-w-0">
                <div className="mb-6 flex items-center gap-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#bd955d] bg-[#fff8e9] text-xl text-[#a83227] shadow-sm">
                    ⚓
                  </span>
                  <div>
                    <p className="text-[9px] font-bold uppercase tracking-[0.22em] text-[#a43a2d]">
                      Mission briefing
                    </p>
                    <h3 className="font-serif text-xl font-black text-[#172238] sm:text-2xl">
                      About this project
                    </h3>
                  </div>
                </div>

                <div className="rounded-xl border border-[#bd955d]/65 bg-[#fff8e9]/55 p-4 sm:p-5">
                  <p className="text-sm leading-7 text-[#384052] sm:text-[15px]">
                    {project.description}
                  </p>
                </div>

                <div className="mt-5">
                  <h3 className="mb-2 flex items-center gap-2 font-serif text-lg font-black text-[#172238]">
                    <span className="text-[#a83227]">✦</span> Captain's Log
                  </h3>
                  <p className="text-xs leading-7 text-[#515665] sm:text-sm">
                    {project.projectReflection}
                  </p>
                </div>

                <div className="mt-7 flex flex-wrap gap-3 border-t border-[#bd955d]/55 pt-5">
                  <a
                    href={project.code}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border-2 border-[#172238] bg-[#172238] px-5 py-3 text-xs font-bold text-[#fff4dc] shadow-md transition hover:-translate-y-0.5 hover:border-[#a83227] hover:bg-[#a83227]"
                  >
                    <FiGithub className="text-base" /> Source Code <FiExternalLink />
                  </a>
                  <button
                    type="button"
                    onClick={handleBack}
                    className="inline-flex items-center gap-2 rounded-full border-2 border-[#a8793e] bg-[#fff8e9]/70 px-5 py-3 text-xs font-bold text-[#172238] transition hover:-translate-y-0.5 hover:bg-[#e8d2aa]"
                  >
                    <FiArrowLeft /> More Projects
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <footer className="mt-6 flex flex-wrap items-center justify-between gap-3 px-1 text-[9px] font-semibold uppercase tracking-[0.2em] text-[#f5dfb5]/70">
          <span>Keep sailing · Keep building</span>
          <span className="flex items-center gap-2"><FiCompass /> End of entry</span>
        </footer>
      </div>
    </main>
  );
}

export default ProjectDetail;
