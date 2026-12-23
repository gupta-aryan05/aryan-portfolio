import { useEffect, useState } from "react";
import { ShrineScene } from "./components/ShrineScene";
import { ParticleSphere } from "./components/ParticleSphere";
import { Nav } from "./sections/Nav";
import { Hero } from "./sections/Hero";
import { About } from "./sections/About";
import { Projects } from "./sections/Projects";
import { DepthGallery } from "./sections/DepthGallery";
import { Approach } from "./sections/Approach";
import { Certificates } from "./sections/Certificates";
import { Contact } from "./sections/Contact";
import { Footer } from "./sections/Footer";
import { Admin } from "./admin/Admin";
import { initLenis } from "./lib/lenis";
import {
  useCol,
  useSettings,
  type Certificate,
  type Project,
} from "./lib/data";
import {
  FALLBACK_CERTS,
  FALLBACK_PROJECTS,
  FALLBACK_SETTINGS,
} from "./lib/fallback";

function Site() {
  const apiSettings = useSettings();
  const apiProjects = useCol<Project>("projects");
  const apiCerts = useCol<Certificate>("certificates");
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const settings = {
    email: apiSettings.email || FALLBACK_SETTINGS.email,
    github: apiSettings.github || FALLBACK_SETTINGS.github,
    linkedin: apiSettings.linkedin || FALLBACK_SETTINGS.linkedin,
    location: apiSettings.location || FALLBACK_SETTINGS.location,
    photo: apiSettings.photo || FALLBACK_SETTINGS.photo,
    resume: apiSettings.resume || FALLBACK_SETTINGS.resume,
  };

  const projects =
    apiProjects.items.filter((p) => !p.placeholder).length > 0
      ? apiProjects.items
      : FALLBACK_PROJECTS;

  const certs =
    apiCerts.items.filter((c) => !c.placeholder).length > 0
      ? apiCerts.items
      : FALLBACK_CERTS;

  useEffect(() => {
    const lenis = initLenis();
    return () => lenis.destroy();
  }, []);

  const realProjects = projects.filter((p) => !p.placeholder);
  const realCerts = certs.filter((c) => !c.placeholder);

  return (
    <div className="relative min-h-screen bg-[#060b08] text-[#eef1e6]">
      {/* Fixed 3D-like Scroll-Driven Japanese Shrine Canvas */}
      <ShrineScene word="ARYAN" />

      {/* Persistent Glass Navigation */}
      <Nav settings={settings} />

      <main className="relative z-10">
        <Hero
          featured={realProjects[0]}
          onOpenProject={setActiveProject}
          settings={settings}
        />
        <About projectCount={realProjects.length} certCount={realCerts.length} />
        <ParticleSphere />
        <Projects
          items={projects}
          activeProject={activeProject}
          onSelect={setActiveProject}
        />
        <DepthGallery />
        <Approach />
        <Certificates items={certs} />
        <Contact s={settings} />
      </main>

      <Footer settings={settings} />
    </div>
  );
}

export default function App() {
  return location.pathname.startsWith("/admin") ? (
    <div className="admin-shell min-h-screen">
      <Admin />
    </div>
  ) : (
    <Site />
  );
}
