import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",

  images: {
    unoptimized: true, // OBLIGATOIRE en export statique
  },

  trailingSlash: true, // important pour Apache
  basePath: "/nextjs",
  assetPrefix: "/nextjs/",

};

export default nextConfig;
