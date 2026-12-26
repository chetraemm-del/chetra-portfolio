import { useRef } from "react";
import gsap from "gsap";
import { TextPlugin } from "gsap/TextPlugin";
import { ScrambleTextPlugin } from "gsap/ScrambleTextPlugin";
import { useGSAP } from "@gsap/react";
import { FiArrowUpRight, FiMail } from "react-icons/fi";
import { FaFacebookF, FaGithub, FaTelegramPlane } from "react-icons/fa";

gsap.registerPlugin(TextPlugin, ScrambleTextPlugin);

function Hero() {
  const socialLinks = [
    {
      label: "Facebook",
      href: "https://www.facebook.com/share/1DyhY3Mpx5/",
      icon: FaFacebookF,
    },
    {
      label: "Telegram",
      href: "https://t.me/chhuychhuychhuychhuychhuych",
      icon: FaTelegramPlane,
    },
    {
      label: "GitHub",
      href: "https://github.com/chetraemm-del",
      icon: FaGithub,
    },
  ];
  const nameRef = useRef(null);
  const majorRef = useRef(null);
  const imageRef = useRef(null);
  const contactRef = useRef(null);
  const socailRef = useRef(null);
  const paraRef = useRef(null);
  const fullNameRef = useRef(null);
  const fullMajorRef = useRef(null);

  useGSAP(() => {
    const tl = gsap.timeline();

    tl.from(fullNameRef.current, {
      y: 20,
      opacity: 0,
      duration: 0.5,
    })
      .from(fullMajorRef.current, {
        y: 20,
        opacity: 0,
        duration: 0.5,
      })
      .from(paraRef.current, {
        y: 20,
        opacity: 0,
        duration: 0.5,
      })
      .from(socailRef.current, {
        y: 20,
        opacity: 0,
        duration: 0.5,
      })
      .from(
        contactRef.current,
        {
          y: 20,
          opacity: 0,
          duration: 0.5,
        },
        "-=0.75",
      );
  });

  // Keep the LCP image visible while preserving its entrance motion.
  useGSAP(() => {
    gsap.from(imageRef.current, {
      x: 90,
      duration: 1.1,
      ease: "power3.out",
      clearProps: "transform",
    });
  });

  useGSAP(() => {
    gsap.to(nameRef.current, {
      text: " Chetra",
      duration: 0.5,
      ease: "none",
      repeat: -1,
      yoyo: true,
      repeatDelay: 1.5,
    });

    gsap.to(majorRef.current, {
      scrambleText: {
        text: "Full-Stack Developer",
        chars: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
        speed: 0.4,
      },
      duration: 1.5,
      repeat: -1,
      repeatDelay: 2.5,
    });

    const image = imageRef.current;

    const handleMouseMove = (e) => {
      const x = e.offsetX / image.offsetWidth - 0.5;
      const y = e.offsetY / image.offsetHeight - 0.5;

      gsap.to(image, {
        rotateY: x * 25,
        rotateX: -y * 25,
        duration: 0.3,
        transformPerspective: 600,
        ease: "power2.out",
      });
    };

    const handleMouseLeave = () => {
      gsap.to(image, {
        rotateY: 0,
        rotateX: 0,
        duration: 0.5,
        ease: "power2.out",
      });
    };

    image.addEventListener("mousemove", handleMouseMove);
    image.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      image.removeEventListener("mousemove", handleMouseMove);
      image.removeEventListener("mouseleave", handleMouseLeave);
    };
  });

  return (
    <div
      id="home"
      className="manga-hero-bg min-h-svh w-full bg-white mb-20 md:h-screen md:min-h-0"
    >
      <div className="relative z-10 mx-auto mt-24 flex w-full max-w-7xl flex-col items-center gap-12 px-5 sm:mt-28 sm:px-10 md:mt-20 md:flex-row md:flex-wrap md:justify-between md:gap-6 md:px-16">
        <div className="flex w-full min-w-0 flex-col md:w-auto md:flex-1">
          <p className="manga-kicker manga-caption mb-4">
            VOL. 01 — THE JOURNEY BEGINS
          </p>
          <h1 ref={fullNameRef} className="mb-4 leading-13">
            <span className="font-semibold momo-trust-display-regular text-2xl sm:text-3xl md:text-5xl lg:text-5xl">
              Hi 👋, I'm
            </span>
            <span
              ref={nameRef}
              className="font-bold bungee-tint-regular text-3xl sm:text-4xl lg:text-6xl md:text-6xl"
            ></span>
          </h1>
          <h1
            ref={fullMajorRef}
            className="momo-trust-display-regular text-[16px] sm:text-xl md:text-2xl lg:text-2xl mb-4 text-gray-700"
          >
            I am a <span ref={majorRef}>Full-Stack Developer</span>{" "}
          </h1>
          <p
            ref={paraRef}
            className="text-gray-500 md:text-sm text-[10px] oboto-condensed"
          >
            I enjoy turning ideas into clean, functional, and meaningful web
            experiences. <br />
            Always learning, building, and improving through every project.
          </p>
          <div ref={socailRef} className="flex items-center gap-5 mt-5">
            <div className="flex items-center gap-3">
              {socialLinks.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-300 text-gray-700 transition-all duration-300 hover:-translate-y-1 hover:border-black hover:bg-black hover:text-white"
                >
                  <Icon aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
          <div ref={contactRef} className="flex items-center gap-4 mt-6">
            <button className="border px-3 sm:px-4 py-1.5 sm:py-2 rounded-full roboto-condensed flex items-center gap-1.5 sm:gap-2 text-sm sm:text-base whitespace-nowrap transition-all duration-300 ease-out hover:-translate-y-0.5 active:scale-95 active:translate-y-0 hover:bg-black hover:text-white">
              <a className="flex items-center gap-1.5 sm:gap-2" href="#contact">
                <FiMail /> Contact Me <FiArrowUpRight />
              </a>
            </button>
          </div>
        </div>

        <div className="relative -mt-4 me-0 md:mt-16 md:me-10 lg:me-24">
          <div
            ref={imageRef}
            className="relative z-10 isolate
              w-64 h-72 sm:w-72 sm:h-80 md:w-72 md:h-80 lg:w-80 lg:h-96
              rounded-2xl border border-gray-200 bg-white p-2
              manga-photo-frame shadow-xl transition-shadow duration-500 hover:shadow-2xl"
          >
            <span className="manga-stamp absolute -top-5 left-4 z-20 bg-white">
              PROFILE 001
            </span>
            <div
              className="absolute -top-4 -right-4 w-full h-full
                rounded-2xl border-2 border-red-500/70 -z-10"
            ></div>

            <div className="relative w-full h-full overflow-hidden rounded-xl">
              <img
                fetchPriority="high"
                decoding="async"
                className="w-full h-full object-cover object-center
                  transition-transform duration-700 hover:scale-105"
                src="img/profile2.jpg"
                alt="Chetra"
              />
              <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/30 to-transparent"></div>
            </div>

            <div className="absolute -bottom-3 -left-3 w-12 h-12 border-l-4 border-b-4 border-red-500 rounded-bl-xl"></div>
            <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-4/5 h-8 bg-red-500/20 rounded-full blur-2xl -z-20"></div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Hero;
