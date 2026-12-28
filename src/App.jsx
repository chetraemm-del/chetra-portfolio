import { lazy, Suspense, useEffect, useState } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Activity from "./components/Activity";
import Loading from "./components/Loading";
import About from "./components/About";
import Skill from "./components/Skill";
import Project from "./components/Project";
import Education from "./components/Education";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

const ProjectDetail = lazy(() => import("./components/ProjectDetail"));

const MainLayout = () => (
  <>
    <Navbar />
    <main className="relative min-h-screen w-screen">
      <Hero />
      <Activity />
      <section id="about"><About /></section>
      <section id="skill"><Skill /></section>
      <section id="project"><Project /></section>
      <section id="education"><Education /></section>
      <section id="contact"><Contact /></section>
      <Footer />
    </main>
  </>
);

function preloadImage(src) {
  return new Promise((resolve) => {
    const image = new Image();
    image.onload = () => resolve(true);
    image.onerror = () => resolve(false);
    image.src = src;
    if (image.complete) resolve(image.naturalWidth > 0);
  });
}

function getPageImageSources() {
  const sections = document.querySelectorAll(
    "#home, #activity, #about, .skill-voyage-section",
  );
  const elements = Array.from(sections).flatMap((section) => [
    section,
    ...section.querySelectorAll("*"),
  ]);
  const sources = elements.flatMap((element) => {
    const imageSources = element instanceof HTMLImageElement
      ? [element.currentSrc || element.src]
      : [];
    const backgroundImage = window.getComputedStyle(element).backgroundImage;
    const backgroundSources = Array.from(
      backgroundImage.matchAll(/url\(["']?([^"')]+)["']?\)/g),
      ([, src]) => src,
    );

    return [...imageSources, ...backgroundSources];
  });

  return [...new Set(sources.filter(Boolean))];
}

function App() {
  const location = useLocation();
  const [isLoading, setIsLoading] = useState(location.pathname === "/");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let isActive = true;

    if (location.pathname !== "/") {
      setIsLoading(false);
      return () => { isActive = false; };
    }

    setIsLoading(true);
    setProgress(0);
    const imageSources = getPageImageSources();
    let loadedCount = 0;

    Promise.all(
      imageSources.map(async (src) => {
        await preloadImage(src);
        loadedCount += 1;
        if (isActive) {
          setProgress(Math.round((loadedCount / imageSources.length) * 100));
        }
      }),
    ).then(() => {
      if (isActive) setIsLoading(false);
    });

    return () => { isActive = false; };
  }, [location.pathname]);

  return (
    <>
      <Suspense fallback={<Loading label="Opening project archive..." />}>
        <Routes>
          <Route path="/" element={<MainLayout />} />
          <Route path="/project/project-detail/:id" element={<ProjectDetail />} />
        </Routes>
      </Suspense>
      {isLoading && <Loading progress={progress} label="Loading page images..." />}
    </>
  );
}

export default App;
