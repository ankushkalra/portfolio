import React, { PropsWithChildren } from "react";
import styles from "./Section.module.css";

const Section: React.FC<PropsWithChildren> = ({ children }) => {
  return <section className={styles.section}>{children}</section>;
};

export default Section;
