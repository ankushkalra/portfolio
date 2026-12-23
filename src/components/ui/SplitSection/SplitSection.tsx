import React, { PropsWithChildren } from "react";
import styles from "./SplitSection.module.css";

const SplitSection: React.FC<PropsWithChildren<{ title: string }>> = ({
  title,
  children,
}) => {
  return (
    <section className={styles.section}>
      <h2 className={styles.title}>{title}</h2>
      {children}
    </section>
  );
};

export default SplitSection;
