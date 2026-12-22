import React from "react";
import styles from "./Introduction.module.css";
import LinkedIn from "jsx:~/src/images/linkedin-negative.svg";
import Document from "jsx:~/src/images/attachment-negative.svg";
import Github from "jsx:~/src/images/github-negative.svg";
import SocialItem from "~/src/components/SocialItem/SocialItem";
import { track, EVENTS } from "~/src/analytics/track";

const Introduction: React.FC<object> = () => {
  return (
    <>
      <p
        style={{
          color: "white",
          fontSize: "var(--font-size-extra-large)",
          fontStyle: "italic",
          fontFamily: "serif",
        }}
      >
        Behind every great user experience is a disciplined engineering system
      </p>
      <div>
        <p className={`${styles.title} ${styles.gradientText}`}>Ankush Kalra</p>
        <p className={styles.title}>Senior Software Engineer</p>
        <div className={styles["social-items-grid"]}>
          <SocialItem
            onClick={() => track(EVENTS.LINKEDIN_CLICKED, { location: "hero" })}
            link={"https://www.linkedin.com/in/ankushkalra"}
            title="LinkedIn"
          >
            <LinkedIn />
          </SocialItem>
          <SocialItem
            onClick={() =>
              track(EVENTS.RESUME_DOWNLOADED, { location: "hero" })
            }
            link={"https://api-origin.ankushkalra.com/resume"}
            title="Resume"
          >
            <Document />
          </SocialItem>
          <SocialItem
            onClick={() => track(EVENTS.GITHUB_CLICKED, { location: "hero" })}
            link={"https://www.github.com/ankushkalra"}
            title="Github"
          >
            <Github />
          </SocialItem>
        </div>
      </div>
    </>
  );
};

export default Introduction;
