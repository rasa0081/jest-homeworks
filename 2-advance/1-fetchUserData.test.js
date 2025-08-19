const fetchUserData = require("./1-fetchUserData");

describe("fetchUserData",()=>{
    beforeEach(()=>{
        global.fetch = jest.fn();
    });
    afterEach(()=>{
        jest.resetAllMocks()
    });
    it('should fetch user data an return it', async()=>{
        const mockUserId = 1;
        const mockUserData={
            id: 1,
            name:'Lean Graham',
            email: 'Lean@example.com'
        };
        fetch.mockResolvedValue({
            json: jest.fn().mockResolvedValue(mockUserData),
        });
        const result = await fetchUserData(mockUserId);
        expect(fetch).toHaveBeenCalledWith(`https://jsonplaceholder.typicode.com/users/${mockUserId}`);
        expect(result).toEqual(mockUserData);
    });
});