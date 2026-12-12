import React, { useEffect, useRef } from "react";
import lightGallery from "lightgallery";

// Drop-in replacement for `react-lightgallery`, built on `lightgallery` v3.
export const LightgalleryProvider = ({ children }) => {
  const ref = useRef(null);
  useEffect(() => {
    if (!ref.current) return undefined;
    const instance = lightGallery(ref.current, {
      selector: ".lightgallery-item",
      download: false,
      speed: 500
    });
    return () => {
      if (instance && instance.destroy) instance.destroy();
    };
  }, []);
  return <div ref={ref}>{children}</div>;
};

export const LightgalleryItem = ({ src, children }) => (
  <a href={src} data-src={src} className="lightgallery-item">
    {children}
  </a>
);

export default LightgalleryProvider;
