import React from "react";
import styles from "./Introduction.module.css";
import LinkedIn from "jsx:~/src/images/linkedin-negative.svg";
import Document from "jsx:~/src/images/attachment-negative.svg";
import Github from "jsx:~/src/images/github-negative.svg";
import Gmail from "jsx:~/src/images/gmail-negative.svg";
import SocialItem from "~/src/components/SocialItem/SocialItem";
import { track, EVENTS } from "~/src/analytics/track";

const Introduction: React.FC<object> = () => {
  return (
    <div className={styles.layout}>
      <div className={styles.left}>
        <div>
          <p className={`${styles.title} ${styles.gradientText}`}>
            Ankush Kalra
          </p>
          <p className={styles.title}>Senior Software Engineer</p>
        </div>
        <div className={styles["social-items-grid"]}>
          <SocialItem
            onClick={() => track(EVENTS.LINKEDIN_CLICKED, { location: "hero" })}
            link={"https://www.linkedin.com/in/ankushkalra"}
            title="LinkedIn"
          >
            <LinkedIn />
          </SocialItem>
          <SocialItem
            onClick={() => track(EVENTS.GITHUB_CLICKED, { location: "hero" })}
            link={"https://www.github.com/ankushkalra"}
            title="Github"
          >
            <Github />
          </SocialItem>
          <SocialItem
            onClick={() => track(EVENTS.GITHUB_CLICKED, { location: "hero" })}
            link={"mailto:ankushkalra2@gmail.com"}
            title="Email"
          >
            <Gmail />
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
        </div>
      </div>
      <div className={styles.about}>
        <p>
          Hi there! I'm Ankush, and I like turning complex workflows into
          experiences that feel simple. I'm a full stack engineer with{" "}
          <b>9 years</b> of experience building{" "}
          <b>
            high-traffic, data-intensive products with React, TypeScript and
            Node.js
          </b>
          . I care a lot about{" "}
          <b>performance, clean state management and testing</b> the things that
          keep a product fast and reliable as it grows.
        </p>
        <p>
          Currently, I'm a <b>Senior Software Engineer at EPAM Systems</b>,
          where I've built the frontend for Uber's <b>AI training platform</b>,
          used by over <b>88,000 people every month</b>. I own{" "}
          <b>frontend architecture</b> for its complex workflows, partner with
          product managers and designers, and mentor junior engineers. I'm also
          a <b>Claude Certified Architect</b>, and I'm exploring LLM-powered
          interfaces and agent workflows with LangChain and LangGraph.
        </p>
        <p>
          In my spare time, you can usually find me tinkering with my dev
          environment, from dotfiles to a <b>Neovim colorscheme</b>, or digging
          into how build tools work under the hood.
        </p>
      </div>
    </div>
  );
};

export default Introduction;
