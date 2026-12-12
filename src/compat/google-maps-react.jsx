import React from "react";

// Drop-in replacement for the abandoned `google-maps-react`.
// Renders a keyless Google Maps embed iframe instead of the JS API,
// so no API key is required (and none is hardcoded any more).
export const Map = ({ initialCenter, zoom = 12, style, children }) => (
  <div style={{ width: "100%", height: "100%", ...style }}>
    <iframe
      title="Location map"
      width="100%"
      height="100%"
      frameBorder="0"
      style={{ border: 0 }}
      src={`https://www.google.com/maps?q=${initialCenter.lat},${initialCenter.lng}&z=${zoom}&output=embed`}
      allowFullScreen
      loading="lazy"
    />
    {children}
  </div>
);

export const Marker = () => null;

export const GoogleApiWrapper = () => Comp => props => (
  <Comp
    {...props}
    google={{ maps: { Animation: { BOUNCE: 1 } } }}
  />
);

export default GoogleApiWrapper;
