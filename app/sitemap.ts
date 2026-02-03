import type { MetadataRoute } from 'next';
export default function sitemap(): MetadataRoute.Sitemap {
    return [
      {
        url: 'https://testyara.ir',
        lastModified: new Date(),
        changeFrequency: 'monthly',
        priority: 1,
      },
      {
        url: 'https://testyara.ir/mosaheh',
        lastModified: new Date(),
        changeFrequency: 'monthly',
        priority: 0.7,
      },
      {
        url: 'https://testyara.ir/darsadgir',
        lastModified: new Date(),
        changeFrequency: 'monthly',
        priority: 0.5,
      },
      {
        url: 'https://testyara.ir/shabih-saz-jalaseh',
        lastModified: new Date(),
        changeFrequency: 'monthly',
        priority: 0.7,
      },
      {
        url: 'https://testyara.ir/takhmin',
        lastModified: new Date(),
        changeFrequency: 'monthly',
        priority: 0.7,
      },
      {
        url: 'https://testyara.ir/takhmin/taraz-to-rank',
        lastModified: new Date(),
        changeFrequency: 'monthly',
        priority: 0.6,
      },
      {
        url: 'https://testyara.ir/takhmin/rank-to-taraz',
        lastModified: new Date(),
        changeFrequency: 'monthly',
        priority: 0.6,
      },
    ];
  }
