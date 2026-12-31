// Market and Başarılar: prices and rewards in prim, shared by the game (market.js) and api/shop.js. U is about a seventh of a good shift's score;
// every Ramp game has its own U and the same rules (yaz-games/basari-market/kurallar.md). The items' own prices are in ITEMS (sim.js).
const U=150,HEART=2*U,REW=[2*U,6*U,20*U]; // REW: what the 1st, 2nd and 3rd star of an achievement pays
const quarter=[13,25,50]; // a quarter, half and all of the 50 airports
const ACH=[['shift',[10,50,200]],['lv',quarter],['full',quarter],['day',[3,7,30]],['login',[3,7,30]]]; // what each of the three stars takes
if(typeof module!=='undefined')module.exports={U,HEART,REW,ACH};
