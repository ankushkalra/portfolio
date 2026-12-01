import React from "react";
import styles from "./ResponsiveList.module.css";

const ResponsiveList: React.FC<React.PropsWithChildren> = ({ children }) => {
  return <ul className={styles["responsive-list"]}>{children}</ul>;
};

export default ResponsiveList;
