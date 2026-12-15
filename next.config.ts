import createMDX from '@next/mdx';
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  pageExtensions: ['ts', 'tsx', 'md', 'mdx'],
};

// Case studies in src/content/work/*.mdx are imported as components (see src/lib/work.ts).
const withMDX = createMDX({});

export default withMDX(nextConfig);
