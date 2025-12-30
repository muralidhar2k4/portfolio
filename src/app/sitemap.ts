import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: 'https://muralidhar-portfolio.vercel.app/',
      lastModified: new Date(),
    },
    {
      url: 'https://muralidhar-portfolio.vercel.app/about',
      lastModified: new Date(),
    },
    {
      url: 'https://muralidhar-portfolio.vercel.app/blogs',
      lastModified: new Date(),
    },
    {
      url: 'https://muralidhar-portfolio.vercel.app/projects',
      lastModified: new Date(),
    },
    {
      url: 'https://muralidhar-portfolio.vercel.app/contact',
      lastModified: new Date(),
    },
  ]
}