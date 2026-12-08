import type { NextConfig } from 'next'

/**
 * GitHub Pages serves the course from /<repository>/, so the deploy workflow
 * sets PAGES_BASE_PATH. Locally it is empty and the site lives at the root.
 */
const basePath = process.env.PAGES_BASE_PATH ?? ''

const nextConfig: NextConfig = {
  // A static site: pages, answer keys and the Bitcoin snapshot are files
  // written at build time, so GitHub Pages can host it. `next dev` refuses
  // what a static export cannot do (server actions, revalidation).
  output: 'export',
  basePath,
  trailingSlash: true,
  // next/link adds the base path on its own; fetch() calls read this one.
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  // The app lives inside another project's folder, so pin the root here
  // instead of letting Next pick the parent lockfile.
  // Each edition (Spanish at the root, English under /en) has its own root
  // layout, so the 404 page for unmatched URLs is app/global-not-found.tsx.
  experimental: { globalNotFound: true },
  turbopack: {
    root: import.meta.dirname,
  },
}

export default nextConfig
