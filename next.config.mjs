/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ["themesflat.co", "balmy-dev.envaglo.net"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "balmy-dev.envaglo.net",
        port: "",
        pathname: "*",
      },
    ],
  },
};
export default nextConfig;
