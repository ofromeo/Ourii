import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  // NOTE: `output: "export"` was removed on purpose.
  // Static export cannot run API routes, and the application form needs a
  // server to talk to MongoDB. Vercel handles this automatically.
  images: {
    unoptimized: true,
  },
}

export default nextConfig
