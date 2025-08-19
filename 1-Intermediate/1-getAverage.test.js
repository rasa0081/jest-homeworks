const getAverage = require('./1-getAverage');

test('average is greater than 5', () => {
    expect(getAverage(6,7,6)).toBeGreaterThan(5);
})
test('average is less than 5', () => {
    expect(getAverage(2,3,4)).toBeLessThan(5);
})
test('average is equal with 5', () => {
    expect(getAverage(4,5,6)).toBe(5);
})


