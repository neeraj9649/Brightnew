import React, { forwardRef, type HTMLAttributes } from "react";
import classNames from "classnames";

interface ButtonProps extends HTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  type?: "button" | "submit" | "reset";
  variant?: "fillColor" | "fillWithRounded" | "noBgColor" | "outline";
  disabled?: boolean;
}

const variantStyles = {
  fillColor: "bg-[#1890FF] text-white hover:bg-[#1870FF] px-4 py-2",
  fillWithRounded: "bg-gray-500 text-white hover:bg-gray-600 rounded-full px-4 py-2",
  noBgColor: "text-gray-500 hover:text-gray-700 hover:bg-gray-100 px-2 py-1",
  outline: "text-zinc-700 border border-zinc-600/20 hover:border-zinc-600/30 bg-zinc-600/5 hover:bg-zinc-600/10 px-4 py-2",
};

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ children, type = "button", variant = "fillColor", disabled = false, className = "", ...rest }, ref) => (
    <button
      ref={ref}
      type={type}
      disabled={disabled}
      className={classNames(
        "rounded font-medium cursor-pointer transition-all duration-200 ease-out outline-sky-300",
        variantStyles[variant],
        disabled && "opacity-50 cursor-not-allowed",
        className,
      )}
      {...rest}
    >
      {children}
    </button>
  ),
);
Button.displayName = "Button";
export default Button;
