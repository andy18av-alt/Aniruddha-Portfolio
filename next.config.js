const nextConfig = {
  images: {
    unoptimized: true,
  },
  
  // 1. Moved out of 'experimental' and renamed for Next.js 15+
  serverExternalPackages: ['mongodb'],
  
  // 2. Added to silence the Webpack vs Turbopack error
  turbopack: {},

  webpack(config, { dev }) {
    if (dev) {
      // Reduce CPU/memory from file watching
      config.watchOptions = {
        poll: 2000, // check every 2 seconds
        aggregateTimeout: 300, // wait before rebuilding
        ignored: ['**/node_modules'],
      };
    }
    return config;
  },
  onDemandEntries: {
    maxInactiveAge: 10000,
    pagesBufferLength: 2,
  },
  // Short link without a "#", so sites that drop URL fragments (e.g. LinkedIn)
  // can still send visitors straight to the Voices section.
  async redirects() {
    return [
      { source: "/voices", destination: "/#voices", permanent: false },
    ];
  },
  async rewrites() {
    return [
      { source: "/trust-and-safety", destination: "/trust-and-safety/index.html" },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Frame-Options", value: "ALLOWALL" },
          { key: "Content-Security-Policy", value: "frame-ancestors *;" },
          { key: "Access-Control-Allow-Origin", value: process.env.CORS_ORIGINS || "*" },
          { key: "Access-Control-Allow-Methods", value: "GET, POST, PUT, DELETE, OPTIONS" },
          { key: "Access-Control-Allow-Headers", value: "*" },
        ],
      },
    ];
  },
};

module.exports = nextConfig;