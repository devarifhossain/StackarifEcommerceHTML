import React from "react";

// Replacement for the abandoned `react-sticky-el` using CSS sticky.
export default function Sticky({ children, style, ...rest }) {
  return (
    <div
      {...rest}
      style={{ ...style, position: "sticky", top: (style && style.top) || 0 }}
    >
      {children}
    </div>
  );
}
