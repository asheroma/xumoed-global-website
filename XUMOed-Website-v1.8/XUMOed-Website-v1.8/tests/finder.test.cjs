const test = require('node:test');
const assert = require('node:assert/strict');
const shortlist = require('../finder.js');
global.window = {};
require('../profiles.js');
const profiles = window.XUMO_PROFILES;
const find = options => shortlist(profiles, {
  level:'bachelor',subject:'it',certificate:'alevel',english:'5.5',start:'late',sector:'private',...options
});

test('preferences order programme examples without making admissions decisions',()=>{
  const rows = find();
  assert.equal(rows.length,5);
  assert.equal(rows[0].id,'taylors');
  assert.equal(rows[0].qualification,true);
  assert.deepEqual(rows[0].intake,[9]);
  assert.equal(rows.find(r=>r.id==='sunway').gap,true);
  assert.equal(rows.find(r=>r.id==='um').gap,false);
  assert.equal(find({sector:'public'})[0].id,'um');
  assert.ok(find({english:'none'}).every(r=>!r.gap));
  assert.ok(find({start:'any'}).every(r=>!r.intake.length));
});

test('other subjects are separated from relevant examples and levels never mix',()=>{
  const rows = find({subject:'engineering'});
  assert.equal(rows.length,3);
  assert.equal(rows[0].id,'unikl');
  assert.ok(rows.slice(1).every(r=>!r.relevant));
  assert.deepEqual(find({level:'master',subject:'gis'}).map(r=>r.id),['uitm']);
  assert.deepEqual(find({level:'diploma',subject:'design'}).map(r=>r.id),['alfa']);
  assert.deepEqual(find({level:'master'}),[]);
  assert.deepEqual(find({subject:'other'}),[]);
  assert.deepEqual(find({level:'other'}),[]);
});

test('open search covers every university example without school cards',()=>{
  const ids = new Set();
  for (const subject of ['it','economics','agriculture','engineering','gis','design','any']) {
    for (const sector of ['public','private','any']) {
      for (const row of find({level:'any',subject,sector})) if (row.relevant) ids.add(row.id);
    }
  }
  assert.deepEqual(ids,new Set(['um','iium','utm','ukm','upm','unikl','uitm','sunway','apu','alfa','taylors']));
});
