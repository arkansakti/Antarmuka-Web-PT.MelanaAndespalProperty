import React from "react";
import theme from "./theme";

export function Textarea({
  className = "",
  ...props
}) {
  return (
    <textarea
      className={`
        w-full
        rounded-lg
        border
        border-gray-300
        px-4
        py-3
        text-gray-900
        placeholder:text-gray-400
        outline-none
        resize-y
        transition
        ${theme.class.borderHover}
        focus:ring-2
        focus:ring-red-200
        ${className}
      `}
      {...props}
    />
  );
}