import { useState } from 'react';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { Portfolio } from './components/Portfolio';
import { Process } from './components/Process';
import { ProjectModal } from './components/ProjectModal';
import { Services } from './components/Services';
import { WhyChoose } from './components/WhyChoose';
import { PortfolioProject } from './data/studioData';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);

  return (
    <div className="min-h-screen bg-[#0B0B0B] text-[#F5F0E6]">
      <Navbar />
      <main>
        <Hero onSelectProject={setSelectedProject} />
        <About />
        <Services />
        <Portfolio onSelectProject={setSelectedProject} />
        <Process />
        <WhyChoose />
        <Contact />
      </main>
      <Footer />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onSelectProject={setSelectedProject}
      />
    </div>
  );
}
