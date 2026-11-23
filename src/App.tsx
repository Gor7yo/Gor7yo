import { MotionConfig } from "framer-motion";
import { lazy, Suspense } from "react";
import { Footer } from "./components/layout/Footer";
import { Navbar } from "./components/layout/Navbar";
import { About } from "./components/sections/About";
import { Contact } from "./components/sections/Contact";
import { Experience } from "./components/sections/Experience";
import { Hero } from "./components/sections/Hero";
import { Projects } from "./components/sections/Projects";
import { Skills } from "./components/sections/Skills";
import { CustomCursor } from "./components/ui/CustomCursor";
import { ErrorBoundary } from "./components/ui/ErrorBoundary";
import { useIdle } from "./hooks/useIdle";
import { useLenis } from "./hooks/useLenis";

// three.js is ~2/3 of the bundle: keep it out of the critical path.
const Scene = lazy(() => import("./components/three/Scene"));

function App() {
  useLenis();
  const showScene = useIdle();

  return (
    <MotionConfig reducedMotion="user">
      <a className="skipLink" href="#main">
        Skip to content
      </a>
      <CustomCursor />
      {showScene && (
        <ErrorBoundary>
          <Suspense fallback={null}>
            <Scene />
          </Suspense>
        </ErrorBoundary>
      )}
      <Navbar />
      <main id="main" tabIndex={-1}>
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  );
}

export default App;
