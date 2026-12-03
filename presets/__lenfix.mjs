
import fs from 'node:fs';
const files = ['mirage-flagship.json','mirage-flagship-64k.json','mirage-flagship-32k.json','mirage-deepseek-standard.json','mirage-compact.json'];
for (const f of files) {
  if (!fs.existsSync(f)) continue;
  const j = JSON.parse(fs.readFileSync(f, 'utf8'));
  const p = j.prompts.find(x => x.identifier === 'len_one' || x.name === '字数');
  if (p) {
    p.content = '本次以不少于 2000 字来记叙。';
    p.name = '字数';
    p.enabled = true;
  } else {
    j.prompts.unshift({ identifier: 'len_one', name: '字数', role: 'system', system_prompt: true, marker: false, enabled: true, content: '本次以不少于 2000 字来记叙。' });
  }
  // 确保 prompt_order 里启用
  if (j.prompt_order && j.prompt_order[0]) {
    j.prompt_order[0].order = j.prompts.map(x => ({ identifier: x.identifier, enabled: x.enabled !== false }));
    j.prompt_order[0].order.push({ identifier: 'main', enabled: true }, { identifier: 'chatHistory', enabled: true });
  }
  fs.writeFileSync(f, JSON.stringify(j, null, 2));
  console.log(f + ' 字数=' + (j.prompts.find(x => x.identifier === 'len_one').content));
}
