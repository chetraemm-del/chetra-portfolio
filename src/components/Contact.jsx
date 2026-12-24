import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  FiAnchor,
  FiArrowUpRight,
  FiCompass,
  FiMail,
  FiMessageCircle,
} from "react-icons/fi";

gsap.registerPlugin(ScrollTrigger);

function Contact() {
  const contactRef = useRef(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: contactRef.current,
          start: "top 75%",
          toggleActions: "play reverse play reverse",
        },
      });

      tl.from(".contact-header", {
        y: 30,
        opacity: 0,
        duration: 0.65,
        ease: "power3.out",
      })
        .from(
          ".contact-panel",
          {
            y: 35,
            opacity: 0,
            duration: 0.7,
            stagger: 0.12,
            ease: "power3.out",
          },
          "-=0.3",
        )
        .from(
          ".contact-input",
          {
            y: 15,
            opacity: 0,
            duration: 0.45,
            stagger: 0.1,
            ease: "power2.out",
          },
          "-=0.25",
        )
        .from(
          ".contact-button",
          {
            y: 12,
            opacity: 0,
            duration: 0.4,
            ease: "power2.out",
          },
          "-=0.15",
        );
    },
    { scope: contactRef },
  );

  return (
    <section
      ref={contactRef}
      id="contact"
      className="bg-white px-0 py-10 sm:py-14"
    >
      <div className="relative mx-3 overflow-hidden rounded-2xl border border-[#c8a96b]/40 bg-[#071522] text-white shadow-[0_24px_70px_rgba(0,0,0,0.22)] sm:mx-6 md:mx-10 md:rounded-3xl">
        {/* Subtle nautical chart texture and warm compass glow. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.13]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(219,190,128,.25) 1px, transparent 1px), linear-gradient(90deg, rgba(219,190,128,.25) 1px, transparent 1px)",
            backgroundSize: "42px 42px",
            maskImage: "linear-gradient(to bottom, black, transparent 85%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-28 h-96 w-96 rounded-full bg-[#b21f2d]/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-40 -left-24 h-80 w-80 rounded-full bg-[#c8a96b]/10 blur-3xl"
        />

        <div className="relative mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-14 md:px-12 md:py-16 lg:px-16">
          <div className="contact-header mb-8 flex items-center gap-3 md:mb-10">
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#c8a96b]/60 bg-[#c8a96b]/10 text-[#e3c783]">
              <FiAnchor size={16} />
            </span>
            <div>
              <p className="momo-trust-display-regular text-[9px] font-semibold tracking-[0.24em] text-[#e3c783] sm:text-[10px]">
                THE NEXT ADVENTURE STARTS HERE
              </p>
              <p className="mt-1 text-[8px] tracking-[0.12em] text-white/40 sm:text-[9px]">
                OPEN CHANNEL · GRAND LINE
              </p>
            </div>
          </div>

          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start lg:gap-14">
            <div className="contact-panel relative">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#c8a96b]/30 bg-[#c8a96b]/[0.08] px-3 py-1.5 text-[8px] font-semibold tracking-[0.16em] text-[#e3c783] sm:text-[9px]">
                <FiCompass size={12} />
                CREW & COLLABORATION
              </div>

              <h2 className="bungee-tint-regular max-w-lg text-3xl leading-[1.2] text-[#f1d69a] sm:text-4xl md:text-5xl">
                Let’s set sail
                <span className="mt-1 block text-[#c9343c]">together.</span>
              </h2>

              <p className="momo-trust-display-regular mt-5 max-w-md text-[10px] leading-7 text-white/65 sm:text-xs sm:leading-8 md:text-sm">
                Have a project in mind or just want to say hello? Send a message.
                I’m always happy to meet new people, exchange ideas, and build
                something meaningful together.
              </p>

              <div className="mt-8 flex items-center gap-3 border-t border-[#c8a96b]/20 pt-5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#c8a96b]/40 text-[#e3c783]">
                  <FiMail size={16} />
                </span>
                <div>
                  <p className="text-[8px] font-semibold tracking-[0.18em] text-white/40 sm:text-[9px]">
                    SEND A TRANSMISSION
                  </p>
                  <p className="mt-1 text-[10px] text-white/75 sm:text-xs">
                    Tell me what you’re thinking about.
                  </p>
                </div>
              </div>

              <div
                aria-hidden="true"
                className="pointer-events-none mt-9 hidden h-28 w-28 items-center justify-center rounded-full border border-dashed border-[#c8a96b]/35 text-[#c8a96b]/50 lg:flex"
              >
                <div className="flex h-20 w-20 items-center justify-center rounded-full border border-[#c8a96b]/25">
                  <FiCompass size={42} strokeWidth={0.8} />
                </div>
              </div>
            </div>

            <div className="contact-panel rounded-2xl border border-[#c8a96b]/30 bg-[#0d2030]/90 p-5 shadow-[0_16px_45px_rgba(0,0,0,0.2)] sm:p-7 md:p-8">
              <div className="mb-7 flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <p className="text-[8px] font-semibold tracking-[0.22em] text-[#e3c783] sm:text-[9px]">
                    MESSAGE BOTTLE
                  </p>
                  <h3 className="mt-1 text-sm font-semibold text-white sm:text-base">
                    Drop me a message
                  </h3>
                </div>
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#c9343c]/15 text-[#e77b7f]">
                  <FiMessageCircle size={17} />
                </span>
              </div>

              <form action="https://api.web3forms.com/submit" method="POST">
                <input
                  type="hidden"
                  name="access_key"
                  value="4aaa619d-8a4a-4c83-94a0-92b093d22655"
                />

                <div className="grid gap-6 sm:grid-cols-2 sm:gap-7">
                  <div className="contact-input">
                    <label
                      htmlFor="contact-name"
                      className="momo-trust-display-regular mb-2.5 block text-[9px] font-semibold tracking-[0.14em] text-[#e3c783] sm:text-[10px]"
                    >
                      NAME
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      placeholder="Enter your name"
                      autoComplete="name"
                      required
                      className="w-full border-b border-white/20 bg-transparent py-3 text-xs text-white outline-none transition-colors placeholder:text-white/30 hover:border-[#c8a96b]/60 focus:border-[#e3c783] focus:ring-0 sm:text-sm"
                    />
                  </div>

                  <div className="contact-input">
                    <label
                      htmlFor="contact-email"
                      className="momo-trust-display-regular mb-2.5 block text-[9px] font-semibold tracking-[0.14em] text-[#e3c783] sm:text-[10px]"
                    >
                      EMAIL
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      placeholder="Enter your email"
                      autoComplete="email"
                      required
                      className="w-full border-b border-white/20 bg-transparent py-3 text-xs text-white outline-none transition-colors placeholder:text-white/30 hover:border-[#c8a96b]/60 focus:border-[#e3c783] focus:ring-0 sm:text-sm"
                    />
                  </div>
                </div>

                <div className="contact-input mt-7 sm:mt-9">
                  <label
                    htmlFor="contact-message"
                    className="momo-trust-display-regular mb-2.5 block text-[9px] font-semibold tracking-[0.14em] text-[#e3c783] sm:text-[10px]"
                  >
                    MESSAGE
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    placeholder="Tell me a little about your idea..."
                    rows={4}
                    required
                    className="w-full resize-y border-b border-white/20 bg-transparent py-3 text-xs leading-6 text-white outline-none transition-colors placeholder:text-white/30 hover:border-[#c8a96b]/60 focus:border-[#e3c783] focus:ring-0 sm:text-sm sm:leading-7"
                  />
                </div>

                <div className="contact-button mt-7 sm:mt-8">
                  <button
                    type="submit"
                    className="group flex w-full items-center justify-between rounded-full border border-[#e3c783] bg-[#e3c783] px-5 py-3.5 text-xs font-bold text-[#071522] transition-all duration-300 hover:border-[#c9343c] hover:bg-[#c9343c] hover:text-white active:scale-[0.99] sm:px-6 sm:py-4 sm:text-sm"
                  >
                    <span className="flex items-center gap-2.5">
                      <FiMail
                        size={16}
                        className="transition-transform duration-300 group-hover:-rotate-6"
                      />
                      Send Message
                    </span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-black/10 transition-all duration-300 group-hover:translate-x-0.5 group-hover:bg-white/15">
                      <FiArrowUpRight
                        size={18}
                        className="transition-transform duration-300 group-hover:rotate-45"
                      />
                    </span>
                  </button>
                  <p className="momo-trust-display-regular mt-4 text-center text-[8px] text-white/40 sm:text-[9px]">
                    No adventure begins without the first message.
                  </p>
                </div>
              </form>
            </div>
          </div>

          <div className="mt-8 flex items-center justify-between border-t border-[#c8a96b]/20 pt-5">
            <p className="momo-trust-display-regular text-[8px] tracking-[0.12em] text-white/35 sm:text-[9px]">
              DREAM · BUILD · EXPLORE
            </p>
            <div className="flex items-center gap-2 text-[#e3c783]/65">
              <FiAnchor size={12} />
              <span className="text-[8px] tracking-[0.16em] sm:text-[9px]">
                END OF THE LOG
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
