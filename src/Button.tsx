/**
 * Button (2018). One design: no variant zoo,
 * primary/ghost/danger and a size.
 */
import * as React from "react";

export interface ButtonProps {
  variant?: "primary" | "ghost" | "danger";
  size?: "sm" | "md";
  type?: "button" | "submit";
  disabled?: boolean;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  children: React.ReactNode;
}

export function Button({
  variant = "primary",
  size = "md",
  type = "button",
  disabled = false,
  onClick,
  children,
}: ButtonProps) {
  const cls = ["ui-btn", `ui-btn--${variant}`,
               `ui-btn--${size}`].join(" ");
  return (
    <button
      className={cls}
      type={type}
      disabled={disabled}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
