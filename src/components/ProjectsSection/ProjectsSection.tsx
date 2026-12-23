import React from "react";
import { Project } from "~/src/types/project";
import styles from "~/src/components/ProjectsSection/ProjectsSection.module.css";
import SmallProjectCard from "../SmallProjectCard/SmallProjectCard";
import Section from "../ui/Section/Section";
import SplitSection from "../ui/SplitSection/SplitSection";

const ProjectsSection: React.FC<{ projects: Project[] }> = ({ projects }) => {
  return (
    <Section>
      <SplitSection title="Projects">
        <div className={styles.projects}>
          {projects.slice(0, 3).map((project) => (
            <SmallProjectCard key={project.id} project={project} />
          ))}
        </div>
      </SplitSection>
    </Section>
  );
};

export default ProjectsSection;
