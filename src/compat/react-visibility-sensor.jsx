import React, { useEffect, useRef } from "react";

// Replacement for `react-visibility-sensor` (uses removed findDOMNode).
// Same API for the used props: onChange(isVisible), children.
export default function VisibilitySensor({ children, onChange }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !onChange) return undefined;
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => onChange(entry.isIntersecting));
      },
      { threshold: 0 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [onChange]);
  return (
    <span ref={ref} style={{ display: "inline-block" }}>
      {children}
    </span>
  );
}
