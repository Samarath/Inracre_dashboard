import React from "react";
import styles from "./Button.module.scss";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "Nor";
}

const Button = ({ children, variant = "primary", ...props }: ButtonProps) => {
  const btnClass =
    variant === "secondary"
      ? styles.btnSecondary
      : variant === "Nor"
        ? styles.btnNor
        : styles.btnPrimary;
  return (
    <button className={btnClass} {...props}>
      {children}
    </button>
  );
};

export default Button;
