const delayPromise = require("./0-delayPromise");

describe("delayPromise", ()=>{
    test('returns correct user obj', async() => {
      expect(await delayPromise(6)).toEqual({id :6, name:'User 6'});
    });
    test('resolves at least after 1000 ms', async() => {
        const start = Date.now()
        await delayPromise(1)
        const duration = Date.now()-start;
        expect(duration).toBeGreaterThanOrEqual(1000);
    });

    test('returns correct user obj', () => {
        return delayPromise(3).then((user)=>{
            expect(user).toEqual({id:3, name:"User 3"})
        })
      
    })
    
    
    
})