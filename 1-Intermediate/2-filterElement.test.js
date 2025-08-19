const filterElement = require('./2-filterElement');

test('filter the Grape in an empty array', () => {
  expect(filterElement([],"grape")).toEqual([])
});

test('filter the apple in an array that contains the apple', () => {
  expect(filterElement(["apple"],"apple")).toEqual(["apple"])
})

