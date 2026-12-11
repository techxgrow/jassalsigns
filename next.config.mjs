/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  experimental: {
    optimizePackageImports: ['next/font/google'],
  },
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },
  outputFileTracingExcludes: {
    '/api/**': [
      './public/blogs/**',
      './public/citycard/**',
      './public/citypage/**',
      './public/extraImages/**',
      './public/images/**',
      './public/og/**',
      './public/products/**',
      './public/productsimages/**',
      './public/second/**',
      './public/services/**',
      './public/slider/**',
      './public/testimonials/**',
    ],
  },
  async redirects() {
    const productSlugs = [
      'channelletters',
      'vehiclewraps',
      'pylonsigns',
      'outdoorsigns',
      'indoorsigns',
      'printmedia',
      'otherproducts',
    ];
    const productRedirects = productSlugs.map((slug) => ({
      source: `/${slug}`,
      destination: `/products/${slug}`,
      permanent: true,
    }));
    return [
      ...productRedirects,
      {
        source: '/blogs/edmonton-vehicle-wrap-cost-longevity-guide',
        destination: '/blogs/edmonton-vehicle-wraps-cost-longevity-guide',
        permanent: true,
      },
      {
        source: '/citypage/CALGARY',
        destination: '/citypage/calgary',
        permanent: true,
      },
      {
        source: '/citypage/edmonton',
        destination: '/',
        permanent: true,
      },
      {
        source: '/citypage/EDMONTON',
        destination: '/',
        permanent: true,
      },
    ];
  },
  // Add webpack configuration for better font handling
  webpack: (config, { isServer }) => {
    if (!isServer) {
      config.resolve.fallback = {
        ...config.resolve.fallback,
        fs: false,
      };
    }
    return config;
  },
};

export default nextConfig;
