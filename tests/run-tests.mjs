// Foundify demo tests — run: node tests/run-tests.mjs
import {createRequire} from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import {fileURLToPath} from 'node:url';
const root=path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const require=createRequire(import.meta.url);
let pass=0,fail=0;
function check(name,cond){if(cond){pass++;console.log('  ok -',name);}else{fail++;console.error('  FAIL -',name);}}

// --- core logic (app.js exports pure helpers under Node) ---
const core=require(path.join(root,'app.js'));
check('listings loaded (>=40)',core.LISTINGS.length>=40);
check('all 5 modules have listings',['lost','marketplace','rentals','services','giveaway'].every(m=>core.LISTINGS.some(l=>l.module===m)));
check('formatPrice marketplace',core.formatPrice({module:'marketplace',price:32000})==='₹32,000');
check('formatPrice rental unit',core.formatPrice({module:'rentals',price:500,unit:'/day'})==='₹500/day');
check('formatPrice giveaway free',core.formatPrice({module:'giveaway',price:0})==='Free');
check('search by text finds backpack',core.searchListings(core.LISTINGS,'backpack','all','','').length>=2);
check('search module filter',core.searchListings(core.LISTINGS,'','rentals','','').every(l=>l.module==='rentals'));
check('search category filter',core.searchListings(core.LISTINGS,'','all','Electronics','').every(l=>l.cat==='Electronics'));
check('search location filter',core.searchListings(core.LISTINGS,'','all','','Library').every(l=>l.loc==='Library'));
check('search no-match is empty',core.searchListings(core.LISTINGS,'zzzzqq','all','','').length===0);
check('validatePost rejects empty',Object.keys(core.validatePost({type:'lost',title:'',loc:'',desc:''})).length>=3);
check('validatePost requires price for marketplace',!!core.validatePost({type:'marketplace',title:'Chair',price:0,loc:'Hostel',desc:'Good condition chair'}).price);
check('validatePost accepts valid lost post',Object.keys(core.validatePost({type:'lost',title:'Black wallet',loc:'Library',desc:'Lost near library entrance'})).length===0);
check('validateProfile rejects bad mobile',!!core.validateProfile({name:'Mohammed Yaseen',email:'a@b.in',mobile:'123',course:'BCA'}).mobile);
check('validateProfile accepts valid',Object.keys(core.validateProfile({name:'Mohammed Yaseen',email:'2303031460121@paruluniversity.ac.in',mobile:'9876543210',course:'B.Tech CSE (AI & ML)'})).length===0);

// --- assets referenced by data exist on disk ---
const missing=core.LISTINGS.filter(l=>!fs.existsSync(path.join(root,l.img)));
check('all listing images exist'+(missing.length?' (missing: '+missing.map(l=>l.img).join(',')+')':''),missing.length===0);
for(const f of ['index.html','styles.css','app.js','README.md','manifest.webmanifest','icon-192.png','icon-512.png'])check(f+' exists',fs.existsSync(path.join(root,f)));

// --- DOM smoke: load app.js with a minimal stub and render every screen ---
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
check('index loads styles.css + app.js',html.includes('styles.css')&&html.includes('app.js'));
check('index is PWA-ready (manifest + apple capable)',html.includes('manifest.webmanifest')&&html.includes('apple-mobile-web-app-capable'));
const manifest=JSON.parse(fs.readFileSync(path.join(root,'manifest.webmanifest'),'utf8'));
check('manifest standalone + icons',manifest.display==='standalone'&&manifest.icons.length>=2);
const css=fs.readFileSync(path.join(root,'styles.css'),'utf8');
const fontSizes=[...css.matchAll(/font-size:([0-9.]+)px/g)].map(m=>parseFloat(m[1]));
check('compact type scale (max 34px logo, rest <=25px)',Math.max(...fontSizes)<=34&&fontSizes.filter(v=>v>25).length===1);
check('app shell: only #app scrolls, sticky head, absolute nav',css.includes('#app{height:100%;overflow-y:auto')&&css.includes('.app-head{position:sticky')&&css.includes('.bottom-nav{position:absolute'));
check('smooth: content-visibility + reduced motion',css.includes('content-visibility:auto')&&css.includes('prefers-reduced-motion'));
const elements={};
function stubEl(){return{innerHTML:'',textContent:'',classList:{add(){},remove(){}},style:{},dataset:{},addEventListener(){},focus(){},setSelectionRange(){}};}
const sandbox={
  console,localStorage:{_:{},getItem(k){return this._[k]||null;},setItem(k,v){this._[k]=v;},removeItem(k){delete this._[k];}},
  document:{getElementById(id){return elements[id]||(elements[id]=stubEl());},addEventListener(){},querySelectorAll(){return[];}},
  window:{scrollTo(){}},location:{reload(){}},setTimeout,clearTimeout,FileReader:class{}
};
sandbox.globalThis=sandbox;
const src=fs.readFileSync(path.join(root,'app.js'),'utf8');
const harness=`
;const __screens={welcome:scrWelcome,onboarding:scrOnboarding,'select-uni':scrSelectUni,login:scrLogin,'complete-profile':scrCompleteProfile,
 'perm-location':()=>scrPermission('location'),'perm-notifications':()=>scrPermission('notifications'),
 home:scrHome,list:scrList,search:scrSearch,map:scrMap,ai:scrAI,messages:scrMessages,chat:scrChat,
 detail:scrDetail,post:scrPost,reports:scrReports,profile:scrProfile,notifications:scrNotifications};
const __out={};
for(const [name,fn] of Object.entries(__screens)){try{__out[name]=fn();}catch(e){__out[name]='ERROR: '+e.message;}}
S.tab='lost';__out['home-lost']=scrHome();S.tab='marketplace';__out['home-marketplace']=scrHome();
S.tab='rentals';__out['home-rentals']=scrHome();S.tab='services';__out['home-services']=scrHome();
S.tab='giveaway';__out['home-giveaway']=scrHome();S.tab='all';
globalThis.__out=__out;globalThis.__enhance=enhanceImages;`;
vm.createContext(sandbox);
vm.runInContext(src+harness,sandbox);
const out=sandbox.__out;
for(const [name,markup] of Object.entries(out)){
  check('screen renders: '+name,typeof markup==='string'&&markup.length>300&&!markup.startsWith('ERROR'));
}
check('welcome has Get Started',out.welcome.includes('Get Started'));
check('onboarding dots = 4',(out.onboarding.match(/<span/g)||[]).length>=4);
check('home has AI Match + bottom nav',out.home.includes('AI Match')&&out.home.includes('bottom-nav'));
check('lost feed has Handed Over to Security',out['home-lost'].includes('Handed Over to Security'));
check('marketplace hero copy fixed (no "valule")',!out['home-marketplace'].includes('valule')&&out['home-marketplace'].includes('value'));
check('search has categories + locations',out.search.includes('Browse by Category')&&out.search.includes('Popular Locations'));
check('map has pins + Items Near You',out.map.includes('map-pin')&&out.map.includes('Items Near You'));
check('ai screen has upload + match scores',out.ai.includes('Upload a photo')&&out.ai.includes('92%'));
check('messages has conversations',out.messages.includes('Rohan Mehta'));
check('detail has safety note',out.detail.includes('Stay safe'));
check('post has all 6 types',['Lost Item','Found Item','Sell Item','Rent Out','Offer Service','Giveaway'].every(t=>out.post.includes(t)));
check('no undefined/NaN leaks',!Object.values(out).some(m=>m.includes('undefined')||m.includes('NaN')));
const lazyImg=sandbox.__enhance('<img class="card-img" src="x.jpg" alt="">');
check('card images lazy + sized (no layout shift)',lazyImg.includes('loading="lazy"')&&lazyImg.includes('decoding="async"')&&lazyImg.includes('width="300"'));
const heroImg=sandbox.__enhance('<img class="hero-img" src="x.jpg" alt="">');
check('hero image eager + fetchpriority',heroImg.includes('loading="eager"')&&heroImg.includes('fetchpriority="high"'));

console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail?1:0);
