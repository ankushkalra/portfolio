import React from "react";
import styles from "./ExperienceSection.module.css";
import Section from "~/src/components/ui/Section/Section";
import ExperienceCard from "~/src/components/ExperienceCard/ExperienceCard";
import experiences from "~/src/data/experience.json";

const ExperienceSection: React.FC = () => {
  return (
    <Section>
      <div className={styles.section}>
        <h2>Experiences</h2>
        <div className={styles.projects}>
          {experiences.slice(0, 3).map((experience) => (
            <ExperienceCard key={experience.id} experience={experience} />
          ))}
        </div>
      </div>
    </Section>
  );
};

export default ExperienceSection;
