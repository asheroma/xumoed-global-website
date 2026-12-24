const test = require('node:test');
const assert = require('node:assert/strict');
const matches = require('../explorer.js');

test('inclusive ranges include exact years and fractional years', () => {
  for (const value of ['2 years','2.5 years','2 years 6 months','3 years','3.5 years','4 years']) {
    assert.ok(matches(value,'2–4 years'),value);
  }
  for (const value of [undefined,'1.5 years','5 years','6 semesters']) {
    assert.ok(!matches(value,'2–4 years'),value);
  }
});

test('ranges can overlap or touch, slash options stay discrete', () => {
  assert.ok(matches('2–4 years','4 years'));
  assert.ok(matches('3–6 years','2–4 years'));
  assert.ok(matches('1–2 years','2–4 years'));
  assert.ok(!matches('1–1.5 years','2–4 years'));
  assert.ok(matches('1+ year','2–4 years'));
  assert.ok(matches('2.5 / 3 years','2 years 6 months'));
  assert.ok(!matches('2.5 / 3 years','2.75 years'));
  assert.ok(matches('4 semesters','4 semesters'));
  assert.ok(!matches('4 semesters + 1 special semester','4 semesters'));
  assert.ok(matches(undefined,''));
});
