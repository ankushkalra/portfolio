import React, { PropsWithChildren } from "react";
import styles from "./SplitSection.module.css";

const SplitSection: React.FC<PropsWithChildren<{ title: string }>> = ({
  title,
  children,
}) => {
  return (
    <div className={styles.section}>
      <h2 className={styles.title}>{title}</h2>
      {children}
    </div>
  );
};

export default SplitSection;
