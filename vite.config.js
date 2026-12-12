import { defineConfig, transformWithOxc } from "vite";
import react from "@vitejs/plugin-react";
import path from "node:path";
import { fileURLToPath } from "node:url";

const dir = path.dirname(fileURLToPath(import.meta.url));
const alias = (name, file) => ({
  find: new RegExp(`^${name}$`),
  replacement: path.resolve(dir, "src/compat", file)
});

// Vite 8 (oxc) decides JSX support purely by file extension, so JSX inside
// `.js` files (valid under CRA) fails to parse. This pre-plugin parses
// src/**/*.js as JSX, keeping every existing filename and import unchanged.
let isDev = true;
const jsxInJs = {
  name: "stackarif-jsx-in-js",
  enforce: "pre",
  configResolved(config) {
    isDev = config.mode !== "production";
  },
  async transform(code, id) {
    const cleanId = id.split("?")[0];
    if (!cleanId.includes("/src/") || !cleanId.endsWith(".js")) return null;
    if (!code.includes("<")) return null;
    const result = await transformWithOxc(code, id, {
      lang: "jsx",
      jsx: { runtime: "automatic", development: isDev }
    });
    return { code: result.code, map: result.map };
  }
};

// CRA-era packages that are abandoned / incompatible with React 19 are
// aliased to small local shims in src/compat (same public API).
export default defineConfig({
  plugins: [jsxInJs, react()],
  resolve: {
    alias: [
      alias("react-meta-tags", "meta-tags.jsx"),
      alias("react-id-swiper", "react-id-swiper.jsx"),
      alias("react-breadcrumbs-dynamic", "react-breadcrumbs-dynamic.jsx"),
      alias("react-toast-notifications", "react-toast-notifications.jsx"),
      alias("react-lightgallery", "react-lightgallery.jsx"),
      alias("react-visibility-sensor", "react-visibility-sensor.jsx"),
      alias("react-sticky-el", "react-sticky-el.jsx"),
      alias("react-fullpage", "react-fullpage.jsx"),
      alias("google-maps-react", "google-maps-react.jsx"),
      { find: /^react-countdown-now$/, replacement: "react-countdown" }
    ]
  },
  css: {
    preprocessorOptions: {
      scss: {
        api: "modern-compiler",
        // Bootstrap 5.3's SCSS and this template's @import structure predate
        // Dart Sass 3 deprecations. They still compile correctly — silence
        // those specific categories instead of flooding the console.
        // `quietDeps` also silences warnings originating in node_modules.
        silenceDeprecations: [
          "import",
          "if-function",
          "global-builtin",
          "color-functions"
        ],
        quietDeps: true
      }
    }
  },
  server: { port: 3000, open: true },
  preview: { port: 4173 }
});
