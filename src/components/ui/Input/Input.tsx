import React, { useId } from "react";
import styles from "./Input.module.css";

type TextareaProps = React.ComponentPropsWithoutRef<"textarea"> & {
  label: string;
  type: "textarea";
};

type TextInputProps = Omit<React.ComponentPropsWithoutRef<"input">, "type"> & {
  label: string;
  type?: "text" | "email" | "password" | "tel" | "url" | "number" | "search";
};
type InputProps = TextareaProps | TextInputProps;

const Input: React.FC<InputProps> = (props) => {
  const autoId = useId();
  const inputId = props.id ?? autoId;

  if (props.type === "textarea") {
    const { label, rows = 5, ...rest } = props;
    return (
      <>
        <label className={styles.label} htmlFor={inputId}>
          {label}
        </label>
        <textarea id={inputId} className={styles.input} rows={rows} {...rest} />
      </>
    );
  }

  const { label, ...rest } = props;
  return (
    <>
      <label className={styles.label} htmlFor={inputId}>
        {label}
      </label>
      <input id={inputId} className={styles.input} {...rest} />
    </>
  );
};

export default Input;
