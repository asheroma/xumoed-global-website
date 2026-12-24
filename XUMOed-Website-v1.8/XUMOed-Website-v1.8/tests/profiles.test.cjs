const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const file = f => path.join(__dirname, '..', f);
const read = f => fs.readFileSync(file(f), 'utf8');
const context = {window:{}};
vm.runInNewContext(read('profiles.js'), context);
const profiles = context.window.XUMO_PROFILES;

test('all three directories have a matching profile for each logo', () => {
  for (const f of ['index.html', 'uz.html', 'ru.html']) {
    const html = read(f);
    const ids = [...html.matchAll(/src="assets\/institutions\/([^"]+)\.webp"/g)].map(m=>m[1]);
    assert.deepEqual(ids.sort(), Object.keys(profiles).sort());
    assert.match(html, /profiles\.js[\s\S]*explorer\.js[\s\S]*src="script\.js"/);
  }
});

test('profile data contains localized admissions information, sources and working local assets', () => {
  for (const [id,p] of Object.entries(profiles)) {
    for (const key of ['programme','entry']) {
      assert.equal(p[key].length,3,id);
      assert.ok(p[key].every(s=>s.trim()),id);
    }
    assert.ok(fs.existsSync(file('assets/institutions/'+id+'.webp')),id);
    if (p.photo) assert.ok(fs.existsSync(file(p.photo)),id);
    assert.ok(p.months.every(m=>Number.isInteger(m)&&m>=1&&m<=12),id);
    assert.ok(!('fee' in p || 'basis' in p),id);
    assert.doesNotMatch(JSON.stringify(p), /\b(?:RM|USD|MYR)\s*\d|tuition|fees?|стоимост|to‘lov/i,id);
    assert.ok(p.source);
    if (p.rank) assert.ok(p.qs);
    for (const url of [p.source,p.study,p.aid,p.housing,p.qs].filter(Boolean)) {
      assert.equal(new URL(url).protocol,'https:');
    }
  }
});
