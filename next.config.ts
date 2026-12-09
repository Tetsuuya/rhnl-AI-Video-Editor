import type { NextConfig } from "next";
import { readFileSync } from "node:fs";

// The site's public URL, used for link previews (Open Graph images).
// Taken from the Firebase project ID in .firebaserc -> https://<id>.web.app.
// For a custom domain, set NEXT_PUBLIC_SITE_URL instead.
function firebaseUrl() {
  try {
    const id = JSON.parse(readFileSync(".firebaserc", "utf8")).projects?.default;
    return id && id !== "your-firebase-project-id" ? `https://${id}.web.app` : undefined;
  } catch {
    return undefined;
  }
}

const nextConfig: NextConfig = {
  // Static export: `npm run build` writes the whole site to out/, which Firebase Hosting serves.
  output: "export",
  images: { unoptimized: true },
  env: {
    NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL ?? firebaseUrl() ?? "http://localhost:3000",
  },
  experimental: {
    agentUpgrade: "security",
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
