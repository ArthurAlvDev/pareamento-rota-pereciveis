import test from 'node:test';
import assert from 'node:assert/strict';
import { prioritizePerishables } from '../app.js';

test('sorts donations by fewest hoursLeft first', () => {
  const sorted = prioritizePerishables([{ item: 'A', hoursLeft: 12 }, { item: 'B', hoursLeft: 3 }]);
  assert.equal(sorted[0].item, 'B');
});
