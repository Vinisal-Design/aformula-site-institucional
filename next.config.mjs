/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  sassOptions: {
    // Permite @use "@/styles/tokens" em qualquer .module.scss
    includePaths: ["./src"],
  },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "admin.aformulabr.com.br" },
    ],
  },
};

export default nextConfig;
