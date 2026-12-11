import { data } from '../../assets/data.js';
import { cityData } from '../lib/cityData';

const URL = 'https://www.jassalsignsedm.com';
const DEFAULT_PAGE_LASTMOD = '2026-12-11';

const PAGE_LASTMOD = {
  '': '2026-12-11',
  about: '2026-12-11',
  contact: '2026-12-11',
  services: '2026-12-11',
  franchise: '2026-12-11',
  gallery: '2026-12-11',
  blogs: '2026-12-11',
  products: '2026-12-11',
};

function getFormattedDate(dateStr) {
  try {
    if (!dateStr) return '2026-05-26';
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return '2026-05-26';
    return d.toISOString().split('T')[0];
  } catch (e) {
    return '2026-05-26';
  }
}

function generateSiteMap() {
  // 1. Static Pages
  const staticPages = [
    { path: '', changefreq: 'daily', priority: '1.0' },
    { path: 'about', changefreq: 'monthly', priority: '0.8' },
    { path: 'contact', changefreq: 'monthly', priority: '0.8' },
    { path: 'services', changefreq: 'weekly', priority: '0.8' },
    { path: 'franchise', changefreq: 'monthly', priority: '0.8' },
    { path: 'gallery', changefreq: 'weekly', priority: '0.8' },
    { path: 'blogs', changefreq: 'weekly', priority: '0.8' },
    { path: 'products', changefreq: 'weekly', priority: '0.9' }
  ];

  const staticUrls = staticPages.map(page => `
  <url>
    <loc>${URL}/${page.path}</loc>
    <lastmod>${PAGE_LASTMOD[page.path] || DEFAULT_PAGE_LASTMOD}</lastmod>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
  </url>`).join('');

  // 2. Dynamic Product Pages
  const productKeys = Object.keys(data.productPage);
  const productUrls = productKeys.map(key => `
  <url>
    <loc>${URL}/products/${key}</loc>
    <lastmod>${PAGE_LASTMOD[`products/${key}`] || DEFAULT_PAGE_LASTMOD}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>`).join('');

  // 3. Dynamic Blog Pages
  const blogUrls = data.blogPage.map(blog => `
  <url>
    <loc>${URL}/blogs/${blog.id}</loc>
    <lastmod>${getFormattedDate(blog.dateModified || blog.datePublished || blog.date)}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>`).join('');

  // 4. City Pages (only included when city.live is true)
  const liveCities = Object.values(cityData).filter(city => city.live === true);
  const cityUrls = liveCities.map(city => `
  <url>
    <loc>${URL}/citypage/${city.slug.toLowerCase()}</loc>
    <lastmod>${PAGE_LASTMOD[`citypage/${city.slug.toLowerCase()}`] || DEFAULT_PAGE_LASTMOD}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${city.slug === 'EDMONTON' ? '0.9' : '0.8'}</priority>
  </url>`).join('');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${staticUrls}${productUrls}${blogUrls}${cityUrls}
</urlset>
`;
}

export async function getServerSideProps({ res }) {
  const sitemap = generateSiteMap();

  res.setHeader('Content-Type', 'text/xml');
  res.write(sitemap);
  res.end();

  return {
    props: {},
  };
}

export default function SiteMap() {}
