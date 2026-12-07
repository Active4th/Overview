import type {NextConfig} from 'next';

const isStaticExport =
  process.env.GITHUB_PAGES === 'true' || process.env.GITHUB_ACTIONS === 'true';

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: false,
  },
  ...(isStaticExport
    ? {
        output: 'export',
        trailingSlash: true,
        ...(basePath ? {basePath} : {}),
        images: {
          unoptimized: true,
        },
      }
    : {
        output: 'standalone',
        images: {
          remotePatterns: [
            {
              protocol: 'https',
              hostname: 'picsum.photos',
              port: '',
              pathname: '/**',
            },
          ],
        },
      }),
  transpilePackages: ['motion'],
  webpack: (config, {dev}) => {
    // HMR is disabled in AI Studio via DISABLE_HMR env var.
    if (dev && process.env.DISABLE_HMR === 'true') {
      config.watchOptions = {
        ignored: /.*/,
      };
    }
    return config;
  },
};

export default nextConfig;
