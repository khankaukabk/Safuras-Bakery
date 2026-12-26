// File: src/app/sitemap.ts
import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://safuras.growsharecapital.org';
  const lastModified = new Date();

  return [
    { url: baseUrl, lastModified, changeFrequency: 'weekly', priority: 1.0 },
    { url: `${baseUrl}/bakery`, lastModified, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/henna`, lastModified, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/art`, lastModified, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${baseUrl}/booking`, lastModified, changeFrequency: 'weekly', priority: 0.85 },
    { url: `${baseUrl}/waitlist`, lastModified, changeFrequency: 'weekly', priority: 0.7 },
  ];
}
