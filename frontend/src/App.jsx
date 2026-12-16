import resume from "./data/resume.json";
import Nav from "./components/Nav.jsx";
import Hero from "./components/Hero.jsx";
import Education from "./components/Education.jsx";
import Experience from "./components/Experience.jsx";
import Projects from "./components/Projects.jsx";
import Skills from "./components/Skills.jsx";
import Certifications from "./components/Certifications.jsx";
import Contact from "./components/Contact.jsx";
import Chatbot from "./components/Chatbot.jsx";

export default function App() {
  return (
    <div className="min-h-screen bg-bg text-ink">
      <Nav name={resume.name} />
      <main>
        <Hero resume={resume} />
        <Education education={resume.education} />
        <Experience experience={resume.experience} />
        <Projects projects={resume.projects} github={resume.links.github} />
        <Skills skills={resume.skills} />
        <Certifications certifications={resume.certifications} />
        <Contact resume={resume} />
      </main>
      <Chatbot name={resume.name.split(" ")[0]} />
    </div>
  );
}
