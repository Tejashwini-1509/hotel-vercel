/** @type {import('next').NextConfig} */
const nextConfig = {
  // NOTE: no longer `output: "export"` — the admin panel and gallery need
  // API routes + MongoDB, so this now runs as a Node.js Next.js app.
  images: {
    unoptimized: true,
    remotePatterns: [{ protocol: "https", hostname: "static.wixstatic.com" }],
  },
};

export default nextConfig;
