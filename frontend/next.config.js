/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      { protocol: "https", hostname: "asset.uniiti.com" },
      { protocol: "https", hostname: "img02.restaurantguru.com" },
    ],
  },
};

module.exports = nextConfig;
