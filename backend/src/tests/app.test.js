const sum = require('./test.app.js');

describe('sum function tests', () => {

  test('should correctly add 1 + 2', () => {
    // The expect function checks the result of our sum function.
    // .toBe() is a "matcher" that checks for exact equality.
    expect(sum(1, 2)).toBe(3);
  });

  test('should correctly add -5 + 10', () => {
    expect(sum(-5, 10)).toBe(5);
  });

});