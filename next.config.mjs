/** @type {import('next').NextConfig} */
const nextConfig = {
  // build-time relax
  eslint:  { ignoreDuringBuilds: true },
  typescript: { ignoreBuildErrors: true },
  images: { unoptimized: true },

  /** 
   * Redirect global: prinde orice cale care are cel puțin
   * un segment după „/”, EXCEPTÂND rutele tehnice (_next),
   * API-urile și fișierele statice (robots, sitemap, favicon).
   * Returnează 301 pentru transfer SEO.
   */
  async redirects() {
    return [
      {
        source:
          '/((?!_next/|api/|favicon\\.ico$|robots\\.txt$|sitemap\\.xml$).+)', // REGEX negativ
        destination: '/',
        permanent: true, // 301 – recomandat pentru SEO
      },
    ];
  },
};

export default nextConfig;
