import fs from 'node:fs';
const services=['orthopedic-therapy','heel-pain','foot-and-ankle','post-surgical-rehab','back-and-neck','sports-injuries','manual-therapy','balance-and-gait'];
const posts=['understanding-ankle-pain','when-to-talk-about-nerve-symptoms','a-fresh-look-at-heel-pain','balance-starts-with-your-feet','making-the-most-of-your-first-visit'];
const routes=['/','/services/','/our-team/','/our-doctors/','/offices/','/new-patients/','/request-appointment/','/blog/','/billing-insurance/','/privacy/','/nondiscrimination/','/sitemap/',...services.map(s=>`/services/${s}/`),...posts.map(s=>`/blog/${s}/`),...['los-angeles','huntington-park','reseda'].map(s=>`/offices/${s}/`)];
const html=fs.readFileSync('dist/index.html','utf8');
for(const route of routes.filter(r=>r!=='/')){fs.mkdirSync('dist'+route,{recursive:true});fs.writeFileSync('dist'+route+'index.html',html.replace('https://hubphysicaltherapy.com/"',`https://hubphysicaltherapy.com${route}"`));}
fs.writeFileSync('dist/404.html',html);
fs.writeFileSync('dist/robots.txt','User-agent: *\nDisallow: /\n# Design preview: remove the disallow rule when the real clinic is ready for launch.\n');
fs.writeFileSync('dist/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+routes.filter(r=>r!=='/our-doctors/').map(r=>`<url><loc>https://hubphysicaltherapy.com${r}</loc></url>`).join('')+'</urlset>');
console.log(`Built ${routes.length} pages plus 404. Intended domain: hubphysicaltherapy.com`);
