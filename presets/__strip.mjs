
import fs from 'node:fs';
const LEN_PATTERNS = [
  /字以内/, /字左右/, /不超过\s*\d+\s*字/, /\d+\s*-\s*\d+\s*字/, /\d+\s*字/,
  /每段[^\n]{0,6}行/, /不超过\s*\d+\s*行/, /\d+\s*段/, /分\s*\d+\s*节/, /篇幅/, /字数/,
  /\d+\s*句/, /长段落/, /每段\s*≤/, /段落长度/, /总字数/, /宁短不长/, /写不够/, /写满/,
];
const files = fs.readdirSync('.').filter(f => f.endsWith('.json'));
for (const f of files) {
  const j = JSON.parse(fs.readFileSync(f, 'utf8'));
  let removed = 0;
  for (const p of j.prompts) {
    if (p.identifier === 'len_one') continue;
    const lines = String(p.content).split('\n');
    const kept = lines.filter(line => {
      const hit = LEN_PATTERNS.some(re => re.test(line));
      if (hit) removed++;
      return !hit;
    });
    p.content = kept.join('\n').replace(/\n{3,}/g, '\n\n').trim();
    if (!p.content) p.content = '（本条已清空）';
  }
  fs.writeFileSync(f, JSON.stringify(j, null, 2));
  console.log(f + ' removed lines: ' + removed);
}
