import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

function Education() {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 95%",
          end: "bottom 25%",
          toggleActions: "play reverse play reverse",
        },
      });

      tl.from(".education-header", {
        y: 40,
        opacity: 0,
        duration: 0.7,
        ease: "power3.out",
      })
        .from(
          ".education-card",
          {
            y: 50,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out",
          },
          "-=0.4",
        )
        .from(
          ".education-title, .education-item, .certification-content",
          {
            y: 28,
            opacity: 0,
            duration: 0.55,
            stagger: 0.14,
            ease: "power2.out",
          },
          "-=0.25",
        );
    },
    { scope: sectionRef },
  );

  return (
    <section ref={sectionRef} className="min-h-screen bg-black pt-24">
      <div className="mx-7 sm:mx-10 md:mx-12 lg:mx-16">
        <div className="education-header mb-8">
          <h1 className="mb-2 text-[10px] font-semibold text-white sm:text-[13px] momo-trust-display-regular">
            Where I’m building my foundation.
          </h1>
          <p className="max-w-2xl text-[7px] leading-relaxed text-gray-600 sm:text-[10px] momo-trust-display-regular">
            My academic journey has helped me develop a strong foundation in
            technology, problem solving, and software development. I continue to
            expand my knowledge through university studies and hands-on projects.
          </p>
        </div>

        {/* Keep the original black page and white education panel intact. */}
        <div className="education-card relative isolate w-full overflow-hidden rounded-2xl bg-white/90 p-7 sm:p-10 md:p-12 lg:p-14">
          {/* Subtle Brook artwork sits to the left of the certificate, behind the content. */}
          <img loading="lazy" decoding="async"
            src="/img/brook-education.png"
            alt=""
            aria-hidden="true"
            draggable="false"
            className="pointer-events-none absolute bottom-[-2%] left-[-8%] z-0 w-[64%] max-w-[620px] select-none object-contain object-bottom opacity-[0.18] sm:left-[-6%] sm:w-[58%] sm:opacity-[0.22] lg:left-[-3%] lg:w-[52%] lg:opacity-[0.28]"
          />
          <img loading="lazy" decoding="async"
            src="/img/franky-education.png"
            alt=""
            aria-hidden="true"
            draggable="false"
            className="pointer-events-none absolute bottom-[-3%] right-[-3%] z-0 w-[48%] max-w-[450px] select-none object-contain object-bottom opacity-[0.16] sm:right-[-2%] sm:w-[44%] sm:opacity-[0.20] lg:right-[-1%] lg:w-[38%] lg:opacity-[0.24]"
          />

          <div className="relative z-10 grid gap-12 lg:grid-cols-2 lg:gap-20">
            <div>
              <h1 className="education-title mb-8 text-xl font-bold uppercase text-[#c9251b] md:text-2xl bungee-tint-regular">
                Education
              </h1>

              <div className="relative">
                <div className="absolute bottom-2 left-1.5 top-2 w-[2px] bg-gray-400" />

                <div className="education-item relative mb-10 pl-8">
                  <span className="absolute left-0 top-1 h-3 w-3 rounded-full border-2 border-white bg-[#172b2a] ring-1 ring-[#172b2a]" />
                  <h2 className="momo-trust-display-regular text-[13px] font-semibold sm:text-[15px] md:text-[16px]">
                    Royal University of Phnom Penh (RUPP)
                  </h2>
                  <p className="mt-1 text-[9px] text-gray-700 sm:text-[11px] md:text-[13px]">
                    Information Technology
                  </p>
                  <p className="mt-1 text-[8px] text-gray-500 sm:text-[10px] md:text-[12px]">
                    2025 – Present
                  </p>
                </div>

                <div className="education-item relative pl-8">
                  <span className="absolute left-0 top-1 h-3 w-3 rounded-full border-2 border-white bg-[#172b2a] ring-1 ring-[#172b2a]" />
                  <h2 className="momo-trust-display-regular text-[13px] font-semibold sm:text-[15px] md:text-[16px]">
                    Master IT School
                  </h2>
                  <p className="mt-1 text-[9px] text-gray-700 sm:text-[11px] md:text-[13px]">
                    Modern Full Stack Web Developer
                  </p>
                  <p className="mt-1 text-[8px] text-gray-500 sm:text-[10px] md:text-[12px]">
                    2025 – 2026
                  </p>
                </div>
              </div>

              <div className="education-item mt-12 hidden max-w-xs border-l-2 border-[#c9251b]/70 pl-4 lg:block">
                <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#c9251b]">
                  The journey continues
                </p>
                <p className="mt-2 text-xs leading-relaxed text-gray-600">
                  Learning, building, and getting one step closer to the next
                  adventure.
                </p>
              </div>
            </div>

            <div className="certification min-w-0">
              <h1 className="education-title mb-8 text-xl font-bold uppercase text-[#c9251b] md:text-2xl bungee-tint-regular">
                Certification
              </h1>

              <div className="certification-content group max-w-2xl">
                <div className="overflow-hidden rounded-xl border-2 border-[#53606a] bg-white p-2 shadow-[0_12px_28px_rgba(25,35,45,0.12)] transition duration-300 group-hover:-translate-y-1 group-hover:shadow-[0_18px_34px_rgba(25,35,45,0.18)] sm:p-3">
                  <img loading="lazy" decoding="async"
                    className="h-40 w-full rounded-lg object-cover transition-transform duration-500 group-hover:scale-[1.02] sm:h-52 md:h-60 lg:h-64"
                    src="/img/certification1.jpg"
                    alt="HCIA Cloud Computing V5.5 course certificate"
                  />
                </div>

                <div className="mt-4">
                  <h2 className="momo-trust-display-regular text-[12px] font-semibold sm:text-[14px]">
                    Full Stack Web Development
                  </h2>
                  <p className="mt-1 text-[9px] text-gray-600 sm:text-[11px]">
                    Master IT School · 2026
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-20 flex justify-end sm:mt-30">
          <div className="education-header mb-8">
            <h1 className="mb-2 text-[10px] font-semibold text-white sm:text-[13px] momo-trust-display-regular">
              Learning today, building tomorrow.
            </h1>
            <p className="max-w-2xl text-[7px] leading-relaxed text-gray-600 sm:text-[10px] momo-trust-display-regular">
              A dream is not what you see in your sleep; it is what doesn’t let
              you sleep.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Education;
