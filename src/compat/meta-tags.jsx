import React from "react";
import { Helmet } from "react-helmet-async";

// Drop-in replacement for the abandoned `react-meta-tags`.
export default function MetaTags({ children }) {
  return <Helmet>{children}</Helmet>;
}
