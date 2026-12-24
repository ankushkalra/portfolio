import React from "react";
import styles from "./Input.module.css";

interface InputProps extends React.ComponentPropsWithoutRef<"input"> {
  label: string;
}

const Input: React.FC<InputProps> = (props) => {
  return (
    <>
      <label className={styles.label}>{props.label}</label>
      <input className={styles.input} {...props} />
    </>
  );
};

export default Input;
