/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [{ protocol: "https", hostname: "storage.googleapis.com" }],
  },
  async redirects() {
    return [
      { source: "/home", destination: "/", permanent: true },
      { source: "/portfolio/:id", destination: "/portfolio?view=:id", permanent: true },
    ];
  },
};

export default nextConfig;
