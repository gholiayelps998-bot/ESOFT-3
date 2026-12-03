import test from 'node:test';
import assert from 'node:assert/strict';
import { isBalanced } from './brackets.mjs';

const cases = [
  ['', true], ['()', true], ['()[]{}', true], ['(]', false],
  ['([)]', false], ['{[]}', true], [')(', false], ['(', false],
  [']', false], ['(()', false], ['(a)', false], ['{[()]}[]', true],
];

for (const [input, expected] of cases) {
  test(JSON.stringify(input), () => assert.equal(isBalanced(input), expected));
}

test('10 000 characters at maximum valid nesting depth', () => {
  const opening = '('.repeat(5000);
  assert.equal(isBalanced(opening + ')'.repeat(5000)), true);
  assert.equal(isBalanced(opening + ')'.repeat(4999) + ']'), false);
});
