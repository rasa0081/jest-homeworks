const isTruthyOrFalsy = require('./0-isTruthyOrFalsy');

describe('isTruthyOrFalsy', ()=>{
    test('returns true for truthy values', () => {
        expect(isTruthyOrFalsy(true)).toBe(true);
        expect(isTruthyOrFalsy(1)).toBe(true);
        expect(isTruthyOrFalsy("text")).toBe(true);
        expect(isTruthyOrFalsy({})).toBe(true);
        expect(isTruthyOrFalsy([])).toBe(true);
    });
    test('return false for falsy values', () => {
        expect(isTruthyOrFalsy(false)).toBe(false);      
        expect(isTruthyOrFalsy(0)).toBe(false);      
        expect(isTruthyOrFalsy("")).toBe(false);      
        expect(isTruthyOrFalsy(null)).toBe(false);      
        expect(isTruthyOrFalsy(NaN)).toBe(false);      
        expect(isTruthyOrFalsy(undefined)).toBe(false);      
    })
    
    
})