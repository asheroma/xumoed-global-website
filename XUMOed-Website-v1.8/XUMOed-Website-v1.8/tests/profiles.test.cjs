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
    assert.ok(p.photo && fs.existsSync(file(p.photo)),id);
    assert.ok(p.months.every(m=>Number.isInteger(m)&&m>=1&&m<=12),id);
    assert.ok(!('fee' in p || 'basis' in p),id);
    assert.doesNotMatch(JSON.stringify(p), /\b(?:RM|USD|MYR)\s*\d|tuition|fees?|стоимост|to‘lov/i,id);
    const refs = require('../../../research/institutions.json')[id];
    assert.ok(refs.source);
    if (p.rank) assert.ok(refs.qs);
    const {campus,...links} = refs;
    if (p.campus) {
      assert.equal(p.campus.length,3,id);
      assert.ok(p.campus.every(group=>group.length===3 && group.every(Boolean)),id);
      assert.ok(campus.housing,id);
      if (id!=='alfa') assert.ok(campus.exchange && campus.awards,id);
    }
    for (const url of [...Object.values(links),...Object.values(campus||{})]) {
      assert.equal(new URL(url).protocol,'https:');
    }
  }
});

test('public profiles and directory cards have no admissions links or prices', () => {
  for(const file of ['index.html','uz.html','ru.html']){
    assert.doesNotMatch(read(file),/href="https?:\/\/[^"]*(?:edu\.my|utm\.my|ukm\.my|sayfol\.edu)/i);
  }
  for(const file of ['profiles.js','catalogue.js']){
    assert.doesNotMatch(read(file),/https?:|\b(?:RM|USD|MYR)\s*\d|tuition|fees?\b/i);
  }
});
