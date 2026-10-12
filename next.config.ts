import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
    qualities: [70, 80],
    formats: ["image/avif", "image/webp"],
    remotePatterns: [new URL("https://i.ytimg.com/vi/**")],
  },
  async redirects() {
    return [
      // Old WordPress URLs and links that were already broken on the live site.
      { source: "/contact-2", destination: "/contact", permanent: true },
      { source: "/contact-iain-grysak", destination: "/contact", permanent: true },
      { source: "/ashtanga-vinyasa-full-immersion", destination: "/ashtanga-immersion-course", permanent: true },
      { source: "/blog", destination: "/writing", permanent: true },
      { source: "/home", destination: "/", permanent: true },
      { source: "/category/:path*", destination: "/writing", permanent: true },
      { source: "/tag/:path*", destination: "/writing", permanent: true },
      { source: "/author/:path*", destination: "/iain-grysak", permanent: true },
      { source: "/comments/feed", destination: "/feed", permanent: true },
      { source: "/:slug/feed", destination: "/feed", permanent: true },
      // Keep externally shared image links working for migrated uploads.
      { source: "/wp-content/uploads/:path*", destination: "/images/wp/:path*", permanent: true },
    ];
  },
};

export default nextConfig;
