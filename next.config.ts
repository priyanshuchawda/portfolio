import type { NextConfig } from 'next';
import createMDX from '@next/mdx';

const scriptSources = [
  "'self'",
  "'unsafe-inline'",
  ...(process.env.NODE_ENV === 'production' ? [] : ["'unsafe-eval'"]),
  'https://static.cloudflareinsights.com',
].join(' ');

const cspHeader = `
    default-src 'self';
    script-src ${scriptSources};
    style-src 'self' 'unsafe-inline';
    img-src 'self' blob: data: https://avatars.githubusercontent.com;
    font-src 'self';
    object-src 'none';
    base-uri 'self';
    form-action 'self';
    frame-ancestors 'none';
    connect-src 'self';
    media-src 'self';
    worker-src 'self' blob:;
    child-src 'none';
    upgrade-insecure-requests;
`;

const nextConfig: NextConfig = {
  distDir: process.env['PORTFOLIO_BUILD_DIR'] ?? '.next',
  pageExtensions: ['js', 'jsx', 'md', 'mdx', 'ts', 'tsx'],
  experimental: {
    useTypeScriptCli: true,
  },
  turbopack: {
    root: __dirname,
  },
  poweredByHeader: false,
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [
          {
            type: 'host',
            value: 'www.priyanshuworks.tech',
          },
        ],
        destination: 'https://priyanshuworks.tech/:path*',
        permanent: true,
      },
      {
        source: '/projects/reposentinel-mcp',
        destination: '/projects/codeaudit',
        permanent: true,
      },
      {
        source: '/projects/gemma_control',
        destination: '/projects/gemma-control',
        permanent: true,
      },
      {
        source: '/projects/screen_recorder',
        destination: '/projects/screen-recorder',
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'Content-Security-Policy',
            value: cspHeader.replace(/\s{2,}/g, ' ').trim(),
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-DNS-Prefetch-Control',
            value: 'on',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains; preload',
          },
          {
            key: 'Permissions-Policy',
            value:
              'camera=(), microphone=(), geolocation=(), browsing-topics=(), interest-cohort=()',
          },
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block',
          },
          {
            key: 'Cross-Origin-Opener-Policy',
            value: 'same-origin',
          },
          {
            key: 'Cross-Origin-Embedder-Policy',
            value: 'require-corp',
          },
          {
            key: 'Cross-Origin-Resource-Policy',
            value: 'same-origin',
          },
        ],
      },
    ];
  },
};

const withMDX = createMDX({
  options: {
    remarkPlugins: ['remark-gfm'],
    rehypePlugins: [
      'rehype-slug',
      ['rehype-autolink-headings', { behavior: 'wrap' }],
      [
        '@shikijs/rehype',
        {
          themes: { light: 'github-light', dark: 'github-dark' },
          langs: ['bash', 'json', 'typescript', 'tsx', 'javascript', 'jsx'],
          addLanguageClass: true,
        },
      ],
    ],
  },
});

export default withMDX(nextConfig);
