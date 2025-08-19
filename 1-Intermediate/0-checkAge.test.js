const checkAge = require("./0-checkAge");

describe("checkAge",()=>{
    test('returns the message if the age is over 18', () => {
      expect(checkAge(20)).toBe("You are eligible")
    });
    test('returns undefined if the age is under or equal 18 ',()=>{
        expect(checkAge(15)).toBeUndefined()
        expect(checkAge(18)).toBeUndefined()
    })
    
})