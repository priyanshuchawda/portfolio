import type { MetadataRoute } from 'next';
import { siteConfig } from '@/lib/site';

// Keep search/citation, training-preference, and user-requested fetchers in
// separate groups so their existing allow/deny outcomes remain explicit.
const searchCrawlers = [
  'Googlebot',
  'Bingbot',
  'Applebot',
  'OAI-SearchBot',
  'PerplexityBot',
  'Claude-SearchBot',
  'anthropic-ai',
  'DuckAssistBot',
  'Meta-ExternalFetcher',
  'archive.org_bot',
] as const;

const trainingPreferenceTokens = [
  'Google-Extended',
  'GPTBot',
  'ClaudeBot',
] as const;

const userRequestedRetrievalAgents = [
  'ChatGPT-User',
  'Perplexity-User',
  'Claude-User',
  'MistralAI-User',
] as const;

const bulkTrainingBots = [
  'CCBot',
  'Google-CloudVertexBot',
  'Bytespider',
  'TikTok Spider',
  'FacebookBot',
  'Meta-ExternalAgent',
  'Amazonbot',
  'PetalBot',
  'Cloudflare Crawler',
] as const;

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: [...searchCrawlers],
        allow: '/',
        disallow: ['/cdn-cgi/'],
      },
      {
        userAgent: [...trainingPreferenceTokens],
        allow: '/',
        disallow: ['/cdn-cgi/'],
      },
      {
        userAgent: [...userRequestedRetrievalAgents],
        allow: '/',
        disallow: ['/cdn-cgi/'],
      },
      {
        userAgent: [...bulkTrainingBots],
        disallow: '/',
      },
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/cdn-cgi/'],
      },
    ],
    sitemap: `${siteConfig.url}/sitemap.xml`,
    host: siteConfig.url,
  };
}
