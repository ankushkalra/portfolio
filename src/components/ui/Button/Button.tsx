import React from "react";
import styles from "./Button.module.css";

const Button: React.FC<React.ComponentPropsWithoutRef<"button">> = ({
  children,
  ...props
}) => {
  return (
    <button className={styles.button} {...props}>
      {children}
    </button>
  );
};

export default Button;
