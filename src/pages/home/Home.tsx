import ContactSection from "~/src/components/ContactSection/ContactSection";
import ExperienceSection from "~/src/components/ExperienceSection/ExperienceSection";
import Hero from "~/src/components/Hero/Hero";
import ProjectsSection from "~/src/components/ProjectsSection/ProjectsSection";
import Spotlight from "~/src/components/ui/Spotlight/Spotlight";
import projects from "~/src/data/projects.json";
// import { MobileCard } from "~/src/components/ui/MobileCard/MobileCard";
// import ResponsiveList from "~/src/components/ui/ResponsiveList/ResponsiveList";

function Home() {
  return (
    <div>
      <Spotlight />
      <Hero />
      <ExperienceSection />
      <ProjectsSection projects={projects} />
      <ContactSection />
      {/* <section className={styles["skills-section"]}> */}
      {/*   <h2>What I build</h2> */}
      {/*   <ResponsiveList> */}
      {/*     <MobileCard */}
      {/*       title="Product Engineering" */}
      {/*       skills={["React", "Next.js", "TypeScript", "GraphQL"]} */}
      {/*       href="/projects" */}
      {/*     /> */}
      {/*     <MobileCard */}
      {/*       title="AI Engineering" */}
      {/*       skills={["LLMs", "Agents", "RAG", "MCP", "AI Apps"]} */}
      {/*       href="/projects" */}
      {/*     /> */}
      {/*     <MobileCard */}
      {/*       title="System Design" */}
      {/*       skills={["APIs", "Architecture", "Performance", "Cloud"]} */}
      {/*       href="/projects" */}
      {/*     /> */}
      {/*   </ResponsiveList> */}
      {/* </section> */}
    </div>
  );
}
// download resume link: https://drive.google.com/uc?id=1iI25U16J6JB_mPRBC2e4Bdz-Gh_-k76B&export=download
export default Home;
