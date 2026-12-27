import { useCallback, useEffect, useState } from "react";
import { ShrineScene } from "./components/ShrineScene";
import { ParticleSphere } from "./components/ParticleSphere";
import { Nav } from "./sections/Nav";
import { Hero } from "./sections/Hero";
import { About } from "./sections/About";
import { Projects } from "./sections/Projects";
import { Approach } from "./sections/Approach";
import { Certificates } from "./sections/Certificates";
import { Contact } from "./sections/Contact";
import { Footer } from "./sections/Footer";
import { ProjectsPage } from "./pages/ProjectsPage";
import { CertificationsPage } from "./pages/CertificationsPage";
import { Admin } from "./admin/Admin";
import { initLenis } from "./lib/lenis";
import { useCol, useSettings, type Certificate, type Project } from "./lib/data";
import { FALLBACK_CERTS, FALLBACK_PROJECTS, FALLBACK_SETTINGS } from "./lib/fallback";

function Site() {
  const apiSettings = useSettings();
  const apiProjects = useCol<Project>("projects");
  const apiCerts = useCol<Certificate>("certificates");
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [route, setRoute] = useState(() => window.location.pathname);

  const navigate = useCallback((path: string, sectionId?: string) => {
    if (window.location.pathname !== path) {
      window.history.pushState({}, "", path);
      setRoute(path);
    }
    if (sectionId) {
      window.setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    }
  }, []);

  useEffect(() => {
    const onPop = () => setRoute(window.location.pathname);
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  useEffect(() => {
    return initLenis();
  }, []);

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

  const realProjects = projects.filter((p) => !p.placeholder);
  const realCerts = certs.filter((c) => !c.placeholder);

  const isProjectsPage = route.startsWith("/projects");
  const isCertsPage = route.startsWith("/certifications");

  return (
    <div className="relative min-h-screen bg-[#060b08] text-[#eef1e6]">
      <ShrineScene word="ARYAN" />
      <Nav settings={settings} route={route} onNavigate={navigate} />

      <main className="relative z-10">
        {isProjectsPage ? (
          <ProjectsPage items={projects} />
        ) : isCertsPage ? (
          <CertificationsPage items={certs} />
        ) : (
          <>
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
            <Approach />
            <Certificates items={certs} />
            <Contact s={settings} />
          </>
        )}
      </main>

      <Footer settings={settings} />
    </div>
  );
}

export default function App() {
  const isDevAdmin = import.meta.env.DEV && location.pathname.startsWith("/admin");
  return isDevAdmin ? (
    <div className="admin-shell min-h-screen">
      <Admin />
    </div>
  ) : (
    <Site />
  );
}
