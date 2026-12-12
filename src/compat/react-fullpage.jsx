import React from "react";

// Minimal replacement for the abandoned `react-fullpage`.
// Sections stack vertically (scroll-snap behaviour of the original
// plugin is not reproduced).
export const Header = ({ children }) => <>{children}</>;

export const SectionsContainer = ({ children, className }) => (
  <div className={className}>{children}</div>
);

export const Section = ({ children, className }) => (
  <section className={className || "Section"}>{children}</section>
);

export default SectionsContainer;
