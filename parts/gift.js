// Günlük giriş hediyesi: one gift of items a day. n counts the days in a row, so the gift grows while the daily streak lives and starts over with it.
// Shared by the game and api/daily.js. From the second week on every gift is double.
const GIFTS=[[['slow',1]],[['long',1]],[['fix',2]],[['ins',1]],[['brk',1]],[['xray',1]],[['life',1],['smart',1]]];
const giftOf=n=>GIFTS[(n-1)%7].map(([id,k])=>[id,n>7?k*2:k]); // [[item, how many]]
if(typeof module!=='undefined')module.exports={GIFTS,giftOf};
