import ProjectCard from "~/src/components/ProjectCard/ProjectCard";
import projects from "~/src/data/projects.json";
import styles from "~/src/App.module.css";
import Page from "~/src/components/ui/Page/Page";
import ResponsiveList from "~/src/components/ui/ResponsiveList/ResponsiveList";
import SectionHeading from "~/src/components/ui/SectionHeading/SectionHeading";

const Projects = () => {
  return (
    <Page>
      <section className={styles["projects-section"]}>
        <SectionHeading>Projects</SectionHeading>
        <ResponsiveList>
          {projects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </ResponsiveList>
      </section>
    </Page>
  );
};

export default Projects;
