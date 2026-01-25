function formatCurrency(priceCents){
    return Number((Math.round((priceCents)) / 100).toFixed(2));
}
describe('test suite: formatCurrency',()=>{
    it('converts cents into dollars',()=>{
        expect(formatCurrency(2095)).toEqual(20.95);
    });
    it('works with 0',()=>{
        expect(formatCurrency(0)).toEqual(0);
    });
    it('rounds up the nearest cent',()=>{
        expect(formatCurrency(2000.5)).toEqual(20.01);
    });
    it('rounds up the nearest cent',()=>{
        expect(formatCurrency(2000.5)).toEqual(20.01);
    });
});


