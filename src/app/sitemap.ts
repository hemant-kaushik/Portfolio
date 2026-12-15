import type { MetadataRoute } from 'next';
import { siteConfig } from '@/config/site';
import { getWorkSlugs } from '@/lib/work';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteConfig.url,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1,
    },
    ...getWorkSlugs().map((slug) => ({
      url: `${siteConfig.url}/work/${slug}`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
  ];
}
