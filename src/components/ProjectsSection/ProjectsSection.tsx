import React from "react";
import { Project } from "~/src/types/project";
import styles from "~/src/components/ProjectsSection/ProjectsSection.module.css";
import SmallProjectCard from "../SmallProjectCard/SmallProjectCard";
import Section from "../ui/Section/Section";

const ProjectsSection: React.FC<{ projects: Project[] }> = ({ projects }) => {
  return (
    <Section>
      <div className={styles.section}>
        <h2>Projects</h2>
        <div className={styles.projects}>
          {projects.slice(0, 3).map((project) => (
            <SmallProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </Section>
  );
};

export default ProjectsSection;
