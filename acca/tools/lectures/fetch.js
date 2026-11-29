#!/usr/bin/env node
// Collects OpenTuition's free lecture videos for a paper: its chapters (from opentuition.com/acca/<paper>/notes/)
// and, on each chapter's page, the section headings in order with the YouTube videos under each ([id, seconds]). Only ids, titles
// and anchors are kept (nothing of the notes is copied); the result is the working file
// acca/tools/lectures/raw/<paper>.json, from which acca/<paper>/data/lectures.js is made (see match.md).
//   node acca/tools/lectures/fetch.js bt ma fa lw fr tx aa
'use strict';
const fs = require('fs'), path = require('path'), https = require('https');
const OUT = path.join(__dirname, 'raw'); fs.mkdirSync(OUT, { recursive: true });
const BASE = 'https://opentuition.com';
const get = url => new Promise((ok, no) => https.get(url, { headers: { 'User-Agent': 'study-app-link-index' } }, r => {
  if (r.statusCode >= 300 && r.statusCode < 400 && r.headers.location) return get(new URL(r.headers.location, url).href).then(ok, no);
  if (r.statusCode !== 200) return no(new Error(`${r.statusCode} ${url}`));
  let b = ''; r.setEncoding('utf8'); r.on('data', d => { b += d; }); r.on('end', () => ok(b));
}).on('error', no));
const text = s => s.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&#8211;|&ndash;/g, '–').replace(/&#8217;|&rsquo;/g, '’').replace(/&#8216;/g, '‘').replace(/&#8220;|&#8221;/g, '"').replace(/&nbsp;/g, ' ').replace(/&#\d+;/g, '').replace(/\s+/g, ' ').trim();

async function paper(p) {
  const idx = await get(`${BASE}/acca/${p}/notes/`);
  const slugs = [...new Set([...idx.matchAll(new RegExp(`href="(?:${BASE})?/acca/${p}/notes/(${p}-(\\d+)-[a-z0-9-]+)/"`, 'g'))].map(m => m[1]))];
  slugs.sort((a, b) => +a.split('-')[1] - +b.split('-')[1]);
  const chapters = [];
  for (const slug of slugs) {
    const html = await get(`${BASE}/acca/${p}/notes/${slug}/`);
    const title = text((html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/) || [])[1] || slug);
    // Walk the page in order: headings (h2 sections, h3/h4 sub-sections with an id) and videos
    const sections = [{ anchor: '', title: '(intro)', level: 2, videos: [] }];
    const re = /<h([234])\s+id="(ch-[^"]+)"[^>]*>([\s\S]*?)<\/h\1>|data-ot-youtube-src="[^"]*\/embed\/([A-Za-z0-9_-]{11})[^"]*"(?:\s+data-ot-youtube-duration="(\d+)")?/g;
    const seen = new Set();
    let m;
    while ((m = re.exec(html))) {
      if (m[1]) { if (/^ch-(flashcards|practice-questions)$/.test(m[2])) break; sections.push({ anchor: m[2], title: text(m[3]), level: +m[1], videos: [] }); }
      else if (!seen.has(m[4])) { seen.add(m[4]); sections[sections.length - 1].videos.push([m[4], +m[5] || 0]); }
    }
    chapters.push({ n: +slug.split('-')[1], slug, title, sections: sections.filter(s => s.videos.length || s.level === 2) });
    process.stdout.write('.');
  }
  const n = chapters.reduce((a, c) => a + c.sections.reduce((b, s) => b + s.videos.length, 0), 0);
  fs.writeFileSync(path.join(OUT, `${p}.json`), JSON.stringify({ paper: p, fetched: new Date().toISOString().slice(0, 10), chapters }, null, 1));
  console.log(`\n${p}: ${chapters.length} chapters, ${n} videos`);
}
(async () => { for (const p of process.argv.slice(2)) await paper(p); })().catch(e => { console.error(e.message); process.exit(1); });
