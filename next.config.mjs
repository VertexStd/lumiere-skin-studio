/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" }
    ],
    // Skip Next.js's server-side image optimization proxy. On some Windows/Node
    // setups, the dev server's own DNS resolution can fail (EAI_AGAIN) even when
    // the browser itself has no trouble reaching the same host. Serving the
    // original URLs directly avoids that server-side round-trip entirely.
    unoptimized: true,
  }
};

export default nextConfig;
