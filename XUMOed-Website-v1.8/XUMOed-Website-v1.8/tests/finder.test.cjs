const test = require('node:test');
const assert = require('node:assert/strict');
const shortlist = require('../finder.js');
const context = {window:{}};
require('node:vm').runInNewContext(require('node:fs').readFileSync(require.resolve('../catalogue.js'),'utf8'),context);
const catalogue = context.window.XUMO_CATALOGUE;
const sources = require('../../../research/programmes.json');
test('IIUM applied arts is available in the catalogue and the design finder',()=>{
  const degree = catalogue.iium.find(course=>course.code==='MQA/SWA12894');
  assert.equal(degree.name,'Bachelor of Applied Arts and Design (Honours)');
  assert.equal(degree.duration,'4 years');
  assert.equal(degree.description.length,3);
  assert.ok(find({subject:'design',sector:'public'}).some(row=>row.course===degree));
});
const find = options => shortlist(catalogue, {
  level:'bachelor',subject:'it',english:'5.5',start:'late',sector:'private',...options
});

test('each published course has an internal source, a level and valid month numbers',()=>{
  assert.equal(Object.keys(catalogue).length,11);
  for(const [id,courses] of Object.entries(catalogue)){
    assert.ok(courses.length);
    assert.equal(new Set(courses.map(c=>c.name)).size,courses.length);
    for(const c of courses){
      assert.ok(c.level && c.name);
      assert.ok(c.months.every(m=>Number.isInteger(m)&&m>=1&&m<=12));
      assert.equal(new URL(sources[id][c.name]).protocol,'https:');
    }
  }
});

test('results use the selected level and one actual course per institution',()=>{
  for(const level of ['foundation','diploma','bachelor','master','phd']){
    const rows=find({level,subject:'any'});
    assert.ok(rows.length && rows.length<=5);
    assert.equal(new Set(rows.map(r=>r.id)).size,rows.length);
    for(const row of rows){
      assert.equal(row.course.level,level);
      assert.ok(catalogue[row.id].includes(row.course));
    }
  }
  assert.deepEqual(find({subject:'other'}),[]);
  assert.deepEqual(find({level:'other'}),[]);
});

test('intakes and English scores are specific to a course, missing evidence is neutral',()=>{
  const sample={um:[{name:'Computer Science',level:'bachelor',months:[2,9],english:'6.0'}]};
  const [row]=shortlist(sample,{level:'bachelor',subject:'it',start:'late',english:'5.5'});
  assert.deepEqual(row.intake,[9]);
  assert.ok(row.gap);
  assert.ok(find({english:'none'}).every(r=>!r.gap));
  assert.ok(find({start:'any'}).every(r=>!r.intake.length));
  assert.ok(find({subject:'engineering',level:'master'}).every(r=>/engineering/i.test(r.course.name)));
});
