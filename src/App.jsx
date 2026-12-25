import { lazy, Suspense, useEffect, useState } from "react";
import { BrowserRouter } from "react-router-dom";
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
      <section id="about">
        <About />
      </section>
      <section id="skill">
        <Skill />
      </section>
      <section id="project">
        <Project />
      </section>
      <section id="education">
        <Education />
      </section>
      <section id="contact">
        <Contact />
      </section>
      <Footer />
    </main>
  </>
);

function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setIsLoading(false);
    }, 1500);

    return () => window.clearTimeout(timer);
  }, []);

  if (isLoading) {
    return <Loading />;
  }

  return (
    <BrowserRouter>
      <Suspense fallback={<Loading />}>
        <Routes>
        <Route path="/" element={<MainLayout />} />
        <Route
          path="/project/project-detail/:id"
          element={<ProjectDetail />}
        />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;
