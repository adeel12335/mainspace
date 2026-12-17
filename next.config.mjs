/** @type {import('next').NextConfig} */
const nextConfig = {
  // Hostinger runs this as a Node server. Standalone is what that builder
  // publishes, and it is what lets us answer text/markdown and set the
  // Link header AI agents look for. Images stay as shipped files.
  output: "standalone",
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "Link",
            value: '<https://mainspaceadvisory.com/llms.txt>; rel="describedby"',
          },
        ],
      },
    ];
  },
};

export default nextConfig;
