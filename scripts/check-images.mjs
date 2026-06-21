import fs from 'fs/promises';
const data = JSON.parse(await fs.readFile(new URL('../public/seed-data.json', import.meta.url)));
const urls = (data.destinations || []).map(d => ({slug: d.slug, url: d.image}));

console.log(`Checking ${urls.length} images...`);

for (const {slug, url} of urls) {
  try {
    const controller = new AbortController();
    const id = setTimeout(() => controller.abort(), 10000);
    const res = await fetch(url, { method: 'HEAD', redirect: 'follow', signal: controller.signal });
    clearTimeout(id);
    console.log(`${slug}: ${res.status} ${res.statusText} - ${url}`);
  } catch (e) {
    try {
      const controller2 = new AbortController();
      const id2 = setTimeout(() => controller2.abort(), 10000);
      const res2 = await fetch(url, { method: 'GET', redirect: 'follow', signal: controller2.signal });
      clearTimeout(id2);
      console.log(`${slug}: ${res2.status} ${res2.statusText} (GET) - ${url}`);
    } catch (err) {
      console.log(`${slug}: ERROR - ${err.message} - ${url}`);
    }
  }
}
