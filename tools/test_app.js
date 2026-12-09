// The iOS app is the web game itself: www/ (Capacitor's webDir) holds the same index.html, byte for byte, and the fonts,
// and the page loads nothing from another server. Usage: node tools/test_app.js (after python3 build.py)
const fs=require('fs'),path=require('path'),assert=require('assert');
const root=path.join(__dirname,'..'),rd=f=>fs.readFileSync(path.join(root,f));
const cfg=JSON.parse(rd('capacitor.config.json'));
assert.deepEqual([cfg.appId,cfg.appName,cfg.webDir,cfg.server],['app.yazgames.rampairport','Ramp: Airport','www',undefined],'the app bundles www/ and loads nothing remote');
const page=rd('index.html');
assert(rd('www/index.html').equals(page),'www/index.html is not the web game: run python3 build.py');
for(const f of fs.readdirSync(path.join(root,'fonts')))assert(rd('fonts/'+f).equals(rd('www/fonts/'+f)),'font '+f);
const s=page.toString();
for(const[,u]of s.matchAll(/url\(([^)#][^)]*)\)/g))assert(!/^(https?:)?\/\//.test(u)&&fs.existsSync(path.join(root,'www',u)),'resource '+u);
assert(!/<(script|link|iframe)\b[^>]*\b(src|href)=/.test(s)&&!/@import/.test(s),'no outside scripts, styles or frames');
// npm run ios copies www/ into the Xcode project: if that copy is there, it must be this build too
const pub='ios/App/App/public/index.html';
if(fs.existsSync(path.join(root,pub)))assert(rd(pub).equals(page),pub+' is an older build: run npm run ios');
console.log('app ok');
