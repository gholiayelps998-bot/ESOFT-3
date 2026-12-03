const closingFor = new Map([
  ['(', ')'],
  ['[', ']'],
  ['{', '}'],
]);

export function isBalanced(input) {
  const expected = [];
  for (const character of input) {
    if (closingFor.has(character)) {
      expected.push(closingFor.get(character));
    } else if (expected.pop() !== character) {
      return false;
    }
  }
  return expected.length === 0;
}
