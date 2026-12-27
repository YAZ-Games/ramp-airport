// codes players read out: right length and alphabet, never a word on the list; the codes printed on the board pass the same list
const assert=require('assert'),fs=require('fs'),path=require('path'),{newCode,clean}=require('../api/_code');
for(let i=0;i<20000;i++){const c=newCode(8);assert(/^[A-HJKMNP-Z2-9]{8}$/.test(c)&&clean(c),c)}
assert(!clean('XDCK42')&&!clean('AMK234'));
const board=fs.readFileSync(path.join(__dirname,'../parts/sim.js'),'utf8').match(/const DEST=.*/)[0].match(/\['([A-Z]{3})'/g).map(s=>s.slice(2,5));
assert.equal(board.length,23);for(const c of board)assert(clean(c),c);
const tags=fs.readFileSync(path.join(__dirname,'../parts/b.js'),'utf8').match(/const CODE='([A-Z ]+)'/)[1].split(' ');
assert.equal(tags.length,50);assert.equal(new Set(tags).size,50);for(const c of tags)assert(clean(c),c);
const sim=new Function(fs.readFileSync(path.join(__dirname,'../parts/sim.js'),'utf8')+';return{TINT,tint}')();
for(const c of[...board,...tags])assert.equal(sim.TINT.join(' ').split(' ').filter(x=>x===c).length,1,c+' needs exactly one colour');
console.log('codes ok');
