import createBundleAnalyzer from '@next/bundle-analyzer';
import type { NextConfig } from 'next';

const withBundleAnalyzer = createBundleAnalyzer({
    enabled: process.env.ANALYZE === 'true',
});

const nextConfig: NextConfig = {
    output: 'export',
    images: {
        unoptimized: true,
    },
    typedRoutes: true,
};

export default withBundleAnalyzer(nextConfig);
