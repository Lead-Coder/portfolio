import { mkdir, readFile, writeFile } from 'node:fs/promises'

const dist = new URL('../dist/', import.meta.url)
const html = await readFile(new URL('index.html', dist), 'utf8')
const source = await readFile(new URL('../src/data/projects.ts', import.meta.url), 'utf8')
const routes = [
  ['/', 'Madhukar Pai — Engineering Portfolio', 'Explore Madhukar Pai’s work in software engineering, distributed systems and applied AI.'],
  ['/projects', 'Project Constellation — Madhukar Pai', 'Explore seven engineering projects through a spatial exhibition or an editorial collection.'],
  ['/about', 'About & Experience — Madhukar Pai', 'Meet Madhukar Pai and explore his experience, technical interests and engineering approach.'],
  ['/contact', 'Contact — Madhukar Pai', 'Get in touch with Madhukar Pai.'],
  ...[...source.matchAll(/slug: '([a-z0-9-]+)', title: '([^']+)'[\s\S]*?description: '([^']+)'/g)].map(([,slug,title,description]) => ['/projects/'+slug,title+' — Madhukar Pai',description]),
]
const escape = value => value.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const site = process.env.SITE_URL ? new URL(process.env.SITE_URL) : null
if (site && (site.protocol !== 'https:' || site.pathname !== '/' || site.search || site.hash || site.username || site.password)) {
  throw new Error('SITE_URL must be an HTTPS origin such as https://your-domain.com')
}
for (const [path,title,description] of routes) {
  const folder = new URL('.'+path.replace(/\/?$/,'/'),dist)
  await mkdir(folder,{recursive:true})
  const result = html
    .replace(/<title>[^<]*<\/title>/,'<title>'+escape(title)+'</title>')
    .replace(/(<meta (?:name="description"|property="og:description") content=")[^"]*/g,'$1'+escape(description))
    .replace(/(<meta property="og:title" content=")[^"]*/,'$1'+escape(title))
  const page = site ? result
    .replace('content="/social-preview.png"','content="'+escape(site.origin)+'/social-preview.png"')
    .replace('</head>','<link rel="canonical" href="'+escape(site.origin+path)+'" />\n<meta property="og:url" content="'+escape(site.origin+path)+'" />\n</head>') : result
  await writeFile(new URL('index.html',folder),page)
}
if (site) {
  await writeFile(new URL('sitemap.xml',dist),'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+routes.map(([path]) => '<url><loc>'+escape(site.origin+path)+'</loc></url>').join('')+'</urlset>\n')
  await writeFile(new URL('robots.txt',dist),'User-agent: *\nAllow: /\nSitemap: '+site.origin+'/sitemap.xml\n')
}
console.log('Route metadata generated for '+routes.length+' pages.')

