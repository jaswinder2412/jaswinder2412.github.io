import Scene from "./components/Scene";
import { Nav, Hero, About, Experience, Skills, Projects, Xavertise, Praise, Contact } from "./components/Sections";
import useScrollEffects from "./components/useScrollEffects";

export default function App() {
  useScrollEffects();
  return (
    <>
      <Scene />
      <div className="progress" aria-hidden="true" />
      <Nav />
      <main>
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Xavertise />
        <Praise />
        <Contact />
      </main>
    </>
  );
}
