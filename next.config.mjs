/** @type {import('next').NextConfig} */
const nextConfig = {
  // A fully static build, so the site can go on the same hosting as before.
  // Drop this line (and `images.unoptimized`) to deploy on a Node host and the
  // forms can move to a server action.
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
};

export default nextConfig;
