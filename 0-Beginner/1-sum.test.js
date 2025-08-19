const simpleSum = require("./1-sum");

describe("simpleSum",()=>{
    test('adds two positive numbers', () => {
        expect(simpleSum(6,4)).toBe(10);
    });
    test("adds two negative numbers",()=>{
        expect(simpleSum(-5,-6)).toBe(-11);
    });
    test("adds one positive and one negative",()=>{
        expect(simpleSum(5,-3)).toBe(2);
    });
    test("adds zero ",()=>{
        expect(simpleSum(0,5)).toBe(5);
    })
    
})