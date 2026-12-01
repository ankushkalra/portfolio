import React from "react";
import styles from "./SectionHeading.module.css";

const SectionHeading: React.FC<React.PropsWithChildren> = ({ children }) => {
  return <h2 className={styles["section-heading"]}>{children}</h2>;
};

export default SectionHeading;
