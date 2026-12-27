import React from "react";
import styles from "./Tags.module.css";

const Tags: React.FC<{ tags: string[] }> = ({ tags }) => {
  return (
    <ul className={styles.tags}>
      {tags.map((tag) => (
        <li key={tag} className={styles.tag}>
          {tag}
        </li>
      ))}
    </ul>
  );
};

export default Tags;
