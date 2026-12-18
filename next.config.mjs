/** @type {import('next').NextConfig} */
const nextConfig = {
  // Hostinger runs this as a Node server. Standalone is what that builder
  // publishes, and it is what lets us answer text/markdown and set the
  // Link header AI agents look for. Images stay as shipped files.
  output: "standalone",
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
  // Pages from the static site this replaced. Two were already marked
  // noindex and superseded; sending them on keeps any old links working.
  async redirects() {
    return [
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/method.html", destination: "/editing-standards/", permanent: true },
      { source: "/sample-assessment.html", destination: "/services/notability-assessment/", permanent: true },
    ];
  },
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
