import React from "react";
import styles from "./ExperienceSection.module.css";
import Section from "~/src/components/ui/Section/Section";
import ExperienceCard from "~/src/components/ExperienceCard/ExperienceCard";
import experiences from "~/src/data/experience.json";
import SplitSection from "../ui/SplitSection/SplitSection";

const ExperienceSection: React.FC = () => {
  return (
    <Section>
      <SplitSection title="Experience">
        <div className={styles.projects}>
          {experiences.slice(0, 3).map((experience) => (
            <ExperienceCard key={experience.id} experience={experience} />
          ))}
        </div>
      </SplitSection>
    </Section>
  );
};

export default ExperienceSection;
