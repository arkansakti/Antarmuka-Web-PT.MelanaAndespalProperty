import React from "react";
import theme from "./theme";

const variants = {
  default: `
    ${theme.class.buttonPrimary}
    border
    ${theme.class.border}
  `,
  outline: `
    bg-white
    ${theme.class.text}
    border
    ${theme.class.border}
    hover:bg-red-50
  `,
  destructive:
    "bg-red-600 text-white hover:bg-red-700 border border-red-600",
  ghost:
    "bg-transparent text-gray-700 hover:bg-gray-100",
};

const sizes = {
  sm: "px-3 py-2 text-sm",
  default: "px-5 py-2.5 text-sm",
  lg: "px-6 py-3 text-base",
};

export function Button({
  children,
  className = "",
  variant = "default",
  size = "default",
  ...props
}) {
  return (
    <button
      className={`
        inline-flex
        items-center
        justify-center
        gap-2
        rounded-lg
        font-medium
        transition-all
        duration-200
        cursor-pointer
        disabled:opacity-50
        disabled:cursor-not-allowed
        shadow-sm
        ${variants[variant] || variants.default}
        ${sizes[size] || sizes.default}
        ${className}
      `}
      {...props}
    >
      {children}
    </button>
  );
}