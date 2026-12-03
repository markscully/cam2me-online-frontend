const BASE = 'https://cam2me.online';

export default function Sitemap() {}

export async function getServerSideProps({ res }) {
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${BASE}/</loc><changefreq>daily</changefreq><priority>1.0</priority></url>
  <url><loc>${BASE}/login</loc><changefreq>monthly</changefreq><priority>0.5</priority></url>
  <url><loc>${BASE}/register</loc><changefreq>monthly</changefreq><priority>0.5</priority></url>
  <url><loc>${BASE}/tokens</loc><changefreq>monthly</changefreq><priority>0.4</priority></url>
</urlset>`;

  res.setHeader('Content-Type', 'text/xml');
  res.write(sitemap);
  res.end();
  return { props: {} };
}
