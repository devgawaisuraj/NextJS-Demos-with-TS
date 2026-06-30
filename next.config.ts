import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "media.istockphoto.com",
      },
    ],
  },
  async redirects() {
    return [{ source: "/fontdemo", destination: "/image", permanent: false }];
  },
};

export default nextConfig;
