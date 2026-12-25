import { MotionConfig } from 'framer-motion';
import { CustomCursor } from './components/CustomCursor';
import { Preloader } from './components/Preloader';
import { ScrollProgress } from './components/ScrollProgress';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ImpactMetrics } from './components/ImpactMetrics';
import { About } from './components/About';
import { FourDisciplines } from './components/FourDisciplines';
import { Skills } from './components/Skills';
import { GitOpsSection } from './components/GitOpsSection';
import { Experience } from './components/Experience';
import { Projects } from './components/Projects';
import { ArchitectureShowcase } from './components/ArchitectureShowcase';
import { ObservabilitySection } from './components/ObservabilitySection';
import { DevSecOpsSection } from './components/DevSecOpsSection';
import { GitHubSection } from './components/GitHubSection';
import { Education } from './components/Education';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#080D18] text-[#F5F7FA] flex flex-col">
        <CustomCursor />
        <Preloader />
        <ScrollProgress />
        <Navbar />
        <main className="flex-1">
          <Hero />
          <ImpactMetrics />
          <About />
          <FourDisciplines />
          <Skills />
          <GitOpsSection />
          <Experience />
          <Projects />
          <ArchitectureShowcase />
          <ObservabilitySection />
          <DevSecOpsSection />
          <GitHubSection />
          <Education />
          <Contact />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
