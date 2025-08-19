const sum2 = require("./2-sum2");

describe("sum2",()=>{
     test('adds two positive numbers', () => {
        expect(sum2(6,4)).toBe(10);
    });
    test("adds two negative numbers",()=>{
        expect(sum2(-5,-6)).toBe(-11);
    });
    test("adds one positive and one negative",()=>{
        expect(sum2(5,-3)).toBe(2);
    });
    test("adds zero ",()=>{
        expect(sum2(0,5)).toBe(5);
    });
    test("throws an error if the first input is not a number",()=>{
        expect(()=>sum2('hey',2)).toThrow(TypeError);
        expect(()=>sum2("hello",5)).toThrow('Input must be numbers');
        expect(()=>sum2(null,2)).toThrow(TypeError);
        expect(()=>sum2(null,5)).toThrow('Input must be numbers');
        expect(()=>sum2(undefined,2)).toThrow(TypeError);
        expect(()=>sum2(undefined,5)).toThrow('Input must be numbers');
    });
    test("throws an error if the second input is not a number",()=>{
        expect(()=>sum2(5,"happy")).toThrow(TypeError);
        expect(()=>sum2(8,"sad")).toThrow('Input must be numbers');
        expect(()=>sum2(6,null)).toThrow(TypeError);
        expect(()=>sum2(9,null)).toThrow('Input must be numbers');
        expect(()=>sum2(6,undefined)).toThrow(TypeError);
        expect(()=>sum2(9,undefined)).toThrow('Input must be numbers');
    });
    test('throws an error if both inputs are not numbers', () => {
        expect(()=>sum2("he he","happy")).toThrow(TypeError);
        expect(()=>sum2("woohoo","sad")).toThrow('Input must be numbers');
        expect(()=>sum2("boom",null)).toThrow(TypeError);
        expect(()=>sum2("WTF",null)).toThrow('Input must be numbers');
        expect(()=>sum2(null,undefined)).toThrow(TypeError);
        expect(()=>sum2(undefined,undefined)).toThrow('Input must be numbers');
    });
    
    
});