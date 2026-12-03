
import fs from 'node:fs';
for (const f of fs.readdirSync('.').filter(x => x.endsWith('.json'))) {
  const j = JSON.parse(fs.readFileSync(f, 'utf8'));
  const hits = [];
  for (const p of j.prompts) {
    if (p.identifier === 'len_one') continue;
    if (/字数|字以内|每段.{0,4}行|分\s*\d+\s*节|篇幅/.test(p.content)) hits.push(p.name);
  }
  console.log(f + ' 残留: ' + (hits.join(', ') || '无'));
}
