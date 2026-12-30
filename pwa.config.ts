import type { VitePWAOptions } from "vite-plugin-pwa";

const config: Partial<VitePWAOptions> = {
  includeAssets: ["favicon.ico", "apple-touch-icon.png", "mask-icon.svg"],
  manifest: false,
  registerType: "prompt",
  injectRegister: false,
  devOptions: {
    // N.B must be disabled in order to get vike to work!
    // enabled: false,
    // navigateFallback: "index.html",
    // suppressWarnings: true,
    // type: "module",
  },
  workbox: {
    globPatterns: ["**/*.{js,css,html,svg,png,ico,mp3,mp4}"],
    // Vike pre-renders index.html after the service worker is generated, so the
    // glob above can't find it. Without this entry the navigation fallback
    // throws "non-precached-url" and the service worker fails to register.
    additionalManifestEntries: [
      { url: "index.html", revision: new Date().toISOString() },
    ],
    cleanupOutdatedCaches: true,
    clientsClaim: true,
  },
};

export default config;
