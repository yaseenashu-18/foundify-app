'use strict';
/* Foundify Phase 1 demo — vanilla JS, sample data, localStorage persistence.
   Real auth/database/chat/AI are Phase 2 (see README). */
const ICONS={
  search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
  bell:'<path d="M6 9a6 6 0 0 1 12 0c0 5 2 6 2 6H4s2-1 2-6"/><path d="M10 20a2 2 0 0 0 4 0"/>',
  sparkles:'<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 15l.9 2.6L22.5 18.5l-2.6.9L19 22l-.9-2.6-2.6-.9 2.6-.9z"/>',
  grid:'<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',
  tag:'<path d="M3 12V4a1 1 0 0 1 1-1h8l9 9-9 9z"/><circle cx="8" cy="8" r="1.6"/>',
  cart:'<circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/><path d="M2 3h3l2.6 12.5a1 1 0 0 0 1 .5h8.9a1 1 0 0 0 1-.8L20.5 7H6"/>',
  laptop:'<rect x="5" y="5" width="14" height="10" rx="1.5"/><path d="M3 19h18"/>',
  wrench:'<path d="M14.7 6.3a4.5 4.5 0 0 0-6 6L3 18l3 3 5.7-5.7a4.5 4.5 0 0 0 6-6L14 13l-3-3z"/>',
  gift:'<rect x="3" y="8" width="18" height="4"/><path d="M5 12v9h14v-9M12 8v13M12 8s-4.5.2-4.5-2.3C7.5 3.4 12 3.6 12 8zm0 0s4.5.2 4.5-2.3C16.5 3.4 12 3.6 12 8z"/>',
  home:'<path d="m3 11 9-8 9 8"/><path d="M5 9.5V21h14V9.5"/>',
  reports:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h4"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  message:'<path d="M21 12a8 8 0 0 1-8 8H4l2.3-2.9A8 8 0 1 1 21 12z"/><path d="M8.5 11h.01M12 11h.01M15.5 11h.01"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 5-5.5 8-5.5s6.5 1.5 8 5.5"/>',
  heart:'<path d="M12 20.5C7 16.5 3 13.3 3 9.3A4.8 4.8 0 0 1 12 6a4.8 4.8 0 0 1 9 3.3c0 4-4 7.2-9 11.2z"/>',
  pin:'<path d="M12 21s-7-5.6-7-11a7 7 0 0 1 14 0c0 5.4-7 11-7 11z"/><circle cx="12" cy="10" r="2.6"/>',
  back:'<path d="M19 12H5m6-7-7 7 7 7"/>',
  chev:'<path d="m9 5 7 7-7 7"/>',
  arrow:'<path d="M4 12h15m-6-7 7 7-7 7"/>',
  camera:'<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
  image:'<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="1.8"/><path d="m5 19 5-5 3 3 3-3 3 3"/>',
  send:'<path d="M21 3 10 14M21 3l-7 18-4-7-7-4z"/>',
  check:'<path d="m4 12.5 5 5L20 6.5"/>',
  shield:'<path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z"/><path d="m9 12 2 2 4-4"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  phone:'<path d="M5 4h4l2 5-2.5 1.5a12 12 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
  book:'<path d="M4 19V5a2 2 0 0 1 2-2h14v16H6a2 2 0 0 0-2 2zm0 0a2 2 0 0 0 2 2h14"/>',
  cap:'<path d="m2 9 10-5 10 5-10 5z"/><path d="M6 11.5V16c0 1.7 2.7 3 6 3s6-1.3 6-3v-4.5M22 9v5"/>',
  sliders:'<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2.2"/><circle cx="9" cy="17" r="2.2"/>',
  wallet:'<rect x="3" y="6" width="18" height="13" rx="2.5"/><path d="M3 10h18M16.5 15h.01"/>',
  key:'<circle cx="8" cy="15" r="4.5"/><path d="m11.2 11.8 8.3-8.3M17 6l3 3M14.5 8.5l2.5 2.5"/>',
  layers:'<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>',
  target:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/>',
  nav:'<path d="M21 3 10.5 13.5M21 3l-6.8 18-3.7-7.5L3 9.8z"/>',
  users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c1-3.6 3.8-5 6.5-5s5.5 1.4 6.5 5M16 5.2a3.5 3.5 0 0 1 0 6.3M18.5 15.4c1.6.7 2.7 2.1 3.2 4.1"/>',
  settings:'<circle cx="12" cy="12" r="3.2"/><path d="M12 2.8v3M12 18.2v3M2.8 12h3M18.2 12h3M5.5 5.5l2.1 2.1M16.4 16.4l2.1 2.1M18.5 5.5l-2.1 2.1M7.6 16.4l-2.1 2.1"/>',
  logout:'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',
  bag:'<path d="M5 8h14l-1.2 12H6.2z"/><path d="M8.5 10V6.5a3.5 3.5 0 0 1 7 0V10"/>'
};
function icon(n,cls){return '<svg class="ic '+(cls||'')+'" viewBox="0 0 24 24" aria-hidden="true">'+(ICONS[n]||'')+'</svg>';}
function logo(size){return '<span class="logo" '+(size?'style="font-size:'+size+'px"':'')+'>Found<span class="ify">ify</span></span>';}
const A='assets/';
const PEOPLE={
  aditi:{name:'Aditi S.',avatar:A+'avatar-2.jpg'},rohan:{name:'Rohan K.',avatar:A+'avatar-1.jpg'},
  priya:{name:'Priya M.',avatar:A+'avatar-4.jpg'},karthik:{name:'Karthik S.',avatar:A+'avatar-5.jpg'},
  arjun:{name:'Arjun M.',avatar:A+'avatar-3.jpg'},sneha:{name:'Sneha R.',avatar:A+'avatar-2.jpg'},
  vikram:{name:'Vikram P.',avatar:A+'avatar-1.jpg'},meera:{name:'Meera N.',avatar:A+'avatar-4.jpg'},
  rohanMehta:{name:'Rohan Mehta',avatar:A+'avatar-1.jpg'},snehaPatel:{name:'Sneha Patel',avatar:A+'avatar-2.jpg'},
  arjunVerma:{name:'Arjun Verma',avatar:A+'avatar-3.jpg'},neha:{name:'Neha Sharma',avatar:A+'avatar-4.jpg'},
  karan:{name:'Karan Singh',avatar:A+'avatar-5.jpg'},you:{name:'Mohammed Yaseen',avatar:A+'profile-yaseen.jpg'}
};
let LISTINGS=[
 {id:'lf-airpods-case',module:'lost',status:'Found',title:'AirPods (Case)',img:A+'item-airpods-case.jpg',dist:'0.4 km',time:'12 mins ago',person:'aditi',loc:'Cafeteria',cat:'Electronics',desc:'White AirPods case found near the cafeteria seating area. Tell me a detail only the owner would know and it is yours.'},
 {id:'lf-backpack',module:'lost',status:'Lost',title:'Black Backpack',img:A+'item-black-backpack.jpg',dist:'0.6 km',time:'28 mins ago',person:'rohan',loc:'Main Gate',cat:'Bags',desc:'Lost my black backpack near the main gate steps. It has notebooks and a water bottle inside.'},
 {id:'lf-bottle',module:'lost',status:'Found',title:'Water Bottle',img:A+'item-water-bottle.jpg',dist:'1.1 km',time:'42 mins ago',person:'priya',loc:'Library',cat:'Accessories',desc:'Steel water bottle found on a bench outside the library.'},
 {id:'lf-textbook',module:'lost',status:'Lost',title:'Textbook',img:A+'item-textbook.jpg',dist:'1.3 km',time:'1 hour ago',person:'karthik',loc:'Library',cat:'Documents',desc:'Lost my Atomic Habits book somewhere around the library reading hall.'},
 {id:'lf-keys',module:'lost',status:'Lost',title:'Keys',img:A+'item-keys.jpg',dist:'0.2 km',time:'2 hours ago',person:'vikram',loc:'Hostel',cat:'Keys',desc:'Bunch of three keys with a black keyring, lost near Hostel A.'},
 {id:'lf-id',module:'lost',status:'Found',title:'Student ID Card',img:A+'item-id-card.jpg',dist:'0.5 km',time:'3 hours ago',person:'sneha',loc:'CSE Block',cat:'Documents',desc:'Found a student ID card near CSE Block. Message me with the name on the card to collect it.'},
 {id:'lf-glasses',module:'lost',status:'Lost',title:'Glasses',img:A+'item-glasses.jpg',dist:'0.8 km',time:'4 hours ago',person:'arjun',loc:'Sports Complex',cat:'Accessories',desc:'Black-frame glasses lost near the sports complex.'},
 {id:'lf-notebook',module:'lost',status:'Found',title:'Notebook',img:A+'item-notebook.jpg',dist:'1.1 km',time:'5 hours ago',person:'meera',loc:'Library',cat:'Documents',desc:'Black notebook found in the library. Handed to the front desk if unclaimed today.'},
 {id:'sec-laptop',module:'lost',status:'Found',title:'Laptop (MacBook)',img:A+'item-laptop-security.jpg',dist:'Security desk',time:'Today, 10:30 AM',person:'rohanMehta',loc:'Admin Block',cat:'Electronics',security:true,desc:'Handed over to campus security at the Admin Block desk. Carry your ID card to collect.'},
 {id:'sec-wallet',module:'lost',status:'Found',title:'Wallet',img:A+'item-wallet.jpg',dist:'Security desk',time:'Today, 9:15 AM',person:'snehaPatel',loc:'Main Gate',cat:'Wallets',security:true,desc:'Black wallet handed over to security at the main gate.'},
 {id:'sec-watch',module:'lost',status:'Found',title:'Smartwatch',img:A+'item-smartwatch.jpg',dist:'Security desk',time:'Yesterday, 4:20 PM',person:'arjunVerma',loc:'Sports Complex',cat:'Electronics',security:true,desc:'Smartwatch handed over to security near the sports complex.'},
 {id:'sec-earphones',module:'lost',status:'Found',title:'Earphones',img:A+'item-earphones.jpg',dist:'Security desk',time:'Yesterday, 1:10 PM',person:'neha',loc:'Cafeteria',cat:'Electronics',security:true,desc:'Earphones case handed over to the cafeteria counter staff.'},
 {id:'lf-iphone',module:'lost',status:'Found',title:'iPhone 13 – Space Black',img:A+'item-iphone13.jpg',dist:'0.3 km',time:'2 hours ago',person:'rohanMehta',loc:'Main Gate',cat:'Electronics',desc:'Found near Parul University Gate, Vadodara. AI Match score 92% with a lost report.'},
 {id:'lf-airpods-pro',module:'lost',status:'Found',title:'AirPods Pro',img:A+'item-airpods-pro.jpg',dist:'0.4 km',time:'1 day ago',person:'arjunVerma',loc:'Cafeteria',cat:'Electronics',desc:'AirPods Pro found near the cafeteria. A claim request is under review.'},
 {id:'mk-macbook',module:'marketplace',title:'MacBook Air M1',price:32000,img:A+'item-macbook.jpg',dist:'0.5 km',time:'2 hours ago',person:'aditi',loc:'Hostel',cat:'Electronics',desc:'MacBook Air M1, 8GB RAM, 256GB SSD. Battery health 89%. Selling because I upgraded. Meet on campus to check it.'},
 {id:'mk-shoes',module:'marketplace',title:'Nike Air Force 1',price:1200,img:A+'item-shoes.jpg',dist:'0.7 km',time:'4 hours ago',person:'rohan',loc:'Hostel',cat:'Clothing',desc:'White sneakers, UK 9, lightly used for one semester.'},
 {id:'mk-keyboard',module:'marketplace',title:'Mechanical Keyboard',price:2500,img:A+'item-keyboard.jpg',dist:'0.4 km',time:'5 hours ago',person:'priya',loc:'CSE Block',cat:'Electronics',desc:'Hot-swappable mechanical keyboard with RGB, barely used.'},
 {id:'mk-chair',module:'marketplace',title:'Study Chair',price:800,img:A+'item-study-chair.jpg',dist:'0.9 km',time:'6 hours ago',person:'karthik',loc:'Hostel',cat:'Others',desc:'Comfortable study chair, perfect for hostel rooms.'},
 {id:'mk-ipad',module:'marketplace',title:'iPad 9th Gen',price:18000,img:A+'item-ipad.jpg',dist:'0.6 km',time:'3 hours ago',person:'sneha',loc:'Library',cat:'Electronics',desc:'iPad 9th generation, 64GB Wi-Fi, with cover and charger.'},
 {id:'mk-books',module:'marketplace',title:'Engineering Books',price:600,img:A+'item-books.jpg',dist:'0.3 km',time:'5 hours ago',person:'vikram',loc:'Library',cat:'Documents',desc:'Data Structures, Machine Learning and Computer Networks textbooks as a set.'},
 {id:'mk-airpods',module:'marketplace',title:'AirPods (2nd Gen)',price:3500,img:A+'item-airpods.jpg',dist:'0.5 km',time:'7 hours ago',person:'meera',loc:'Cafeteria',cat:'Electronics',desc:'AirPods 2nd generation with charging case, working perfectly.'},
 {id:'mk-backpack',module:'marketplace',title:'College Backpack',price:1800,img:A+'item-college-backpack.jpg',dist:'0.8 km',time:'9 hours ago',person:'arjun',loc:'Main Gate',cat:'Bags',desc:'Sturdy college backpack with laptop sleeve, used one semester.'},
 {id:'rt-dslr',module:'rentals',title:'DSLR Camera',price:500,unit:'/day',img:A+'item-dslr.jpg',dist:'0.2 km',time:'2 hours ago',person:'aditi',loc:'Admin Block',cat:'Electronics',desc:'Canon DSLR with 18-55mm lens. Great for events and shoots. Campus ID required.'},
 {id:'rt-macbook',module:'rentals',title:'MacBook Air M1',price:400,unit:'/day',img:A+'item-macbook-rent.jpg',dist:'0.4 km',time:'4 hours ago',person:'rohan',loc:'CSE Block',cat:'Electronics',desc:'Rent a MacBook Air M1 for assignments, hackathons or presentations.'},
 {id:'rt-projector',module:'rentals',title:'Projector',price:300,unit:'/day',img:A+'item-projector.jpg',dist:'0.6 km',time:'5 hours ago',person:'priya',loc:'Library',cat:'Electronics',desc:'HD projector for movie nights and presentations.'},
 {id:'rt-tent',module:'rentals',title:'Camping Tent',price:250,unit:'/day',img:A+'item-tent.jpg',dist:'0.8 km',time:'6 hours ago',person:'karthik',loc:'Sports Complex',cat:'Others',desc:'2-person camping tent, easy to pitch.'},
 {id:'rt-console',module:'rentals',title:'Gaming Console',price:300,unit:'/day',img:A+'item-console.jpg',dist:'0.3 km',time:'1 hour ago',person:'sneha',loc:'Hostel',cat:'Electronics',desc:'Gaming console with two controllers for weekend sessions.'},
 {id:'rt-table',module:'rentals',title:'Study Table',price:200,unit:'/day',img:A+'item-study-table.jpg',dist:'0.5 km',time:'3 hours ago',person:'vikram',loc:'Hostel',cat:'Others',desc:'Study table and chair set, available for short-term rent.'},
 {id:'rt-bicycle',module:'rentals',title:'Bicycle',price:150,unit:'/day',img:A+'item-bicycle.jpg',dist:'0.7 km',time:'5 hours ago',person:'meera',loc:'Parking',cat:'Others',desc:'Cycle for getting around campus and nearby areas.'},
 {id:'rt-actioncam',module:'rentals',title:'Action Camera',price:250,unit:'/day',img:A+'item-action-camera.jpg',dist:'0.9 km',time:'7 hours ago',person:'arjun',loc:'Sports Complex',cat:'Electronics',desc:'Action camera with mounts, ideal for trips and reels.'},
 {id:'sv-project',module:'services',title:'Project Development',price:200,unit:'/hour',img:A+'svc-project.jpg',dist:'0.2 km',time:'2 hours ago',person:'arjun',loc:'CSE Block',cat:'Others',desc:'Help building and debugging college projects — web, Python and ML.'},
 {id:'sv-tutoring',module:'services',title:'Subject Tutoring',price:150,unit:'/hour',img:A+'svc-tutoring.jpg',dist:'0.4 km',time:'3 hours ago',person:'sneha',loc:'Library',cat:'Others',desc:'One-to-one tutoring for DSA, DBMS and core CSE subjects.'},
 {id:'sv-design',module:'services',title:'Graphic Design',price:200,unit:'/design',img:A+'svc-design.jpg',dist:'0.6 km',time:'4 hours ago',person:'karthik',loc:'Admin Block',cat:'Others',desc:'Posters, banners and social media creatives for clubs and events.'},
 {id:'sv-photo',module:'services',title:'Photo & Video Edit',price:150,unit:'/session',img:A+'svc-photo-video.jpg',dist:'0.8 km',time:'5 hours ago',person:'rohan',loc:'Sports Complex',cat:'Electronics',desc:'Photo shoots and video editing for fests, clubs and profiles.'},
 {id:'sv-resume',module:'services',title:'Resume Building',price:100,unit:'/service',img:A+'svc-resume.jpg',dist:'0.3 km',time:'1 hour ago',person:'priya',loc:'Library',cat:'Documents',desc:'ATS-friendly resume building and review for placements.'},
 {id:'sv-assignment',module:'services',title:'Assignment Help',price:100,unit:'/subject',img:A+'svc-assignment.jpg',dist:'0.5 km',time:'3 hours ago',person:'vikram',loc:'Hostel',cat:'Documents',desc:'Guidance and doubt-solving for assignments — learn while you finish.'},
 {id:'sv-app',module:'services',title:'App/Website Development',price:300,unit:'/project',img:A+'svc-app.jpg',dist:'0.7 km',time:'6 hours ago',person:'meera',loc:'CSE Block',cat:'Electronics',desc:'Portfolio websites and small apps built for students and clubs.'},
 {id:'sv-career',module:'services',title:'Career Guidance',price:150,unit:'/session',img:A+'svc-career.jpg',dist:'0.9 km',time:'7 hours ago',person:'arjun',loc:'Admin Block',cat:'Others',desc:'Placement preparation, mock interviews and career planning sessions.'},
 {id:'gv-books',module:'giveaway',title:'Engineering Books',price:0,img:A+'give-books.jpg',dist:'0.2 km',time:'2 hours ago',person:'arjun',loc:'Library',cat:'Documents',desc:'Free engineering books for juniors. First come, first served.'},
 {id:'gv-lamp',module:'giveaway',title:'Study Lamp',price:0,img:A+'give-lamp.jpg',dist:'0.4 km',time:'3 hours ago',person:'sneha',loc:'Hostel',cat:'Others',desc:'Working study lamp, free for anyone who needs it.'},
 {id:'gv-chair',module:'giveaway',title:'Chair',price:0,img:A+'give-chair.jpg',dist:'0.6 km',time:'4 hours ago',person:'karthik',loc:'Hostel',cat:'Others',desc:'Office chair in good condition, free to take.'},
 {id:'gv-backpack',module:'giveaway',title:'Backpack',price:0,img:A+'give-backpack.jpg',dist:'0.8 km',time:'6 hours ago',person:'rohan',loc:'Main Gate',cat:'Bags',desc:'Spare backpack, free for a fellow student.'},
 {id:'gv-calculator',module:'giveaway',title:'Calculator',price:0,img:A+'give-calculator.jpg',dist:'0.1 km',time:'1 hour ago',person:'priya',loc:'CSE Block',cat:'Electronics',desc:'Scientific calculator, free — batteries included.'},
 {id:'gv-labcoat',module:'giveaway',title:'Lab Coat',price:0,img:A+'give-labcoat.jpg',dist:'0.3 km',time:'3 hours ago',person:'vikram',loc:'Medical Center',cat:'Clothing',desc:'Clean lab coat, size M, free for first-years.'},
 {id:'gv-bottle',module:'giveaway',title:'Water Bottle',price:0,img:A+'give-bottle.jpg',dist:'0.5 km',time:'5 hours ago',person:'meera',loc:'Cafeteria',cat:'Accessories',desc:'Unused steel water bottle, free to take.'},
 {id:'gv-stationery',module:'giveaway',title:'Stationery Set',price:0,img:A+'give-stationery.jpg',dist:'0.7 km',time:'7 hours ago',person:'arjun',loc:'Library',cat:'Documents',desc:'Pens, pencils and notebooks — a small stationery set, free.'}
];
const MODULES=[
 {id:'all',label:'All',icon:'grid'},{id:'lost',label:'Lost & Found',icon:'tag'},
 {id:'marketplace',label:'Marketplace',icon:'cart'},{id:'rentals',label:'Rentals',icon:'laptop'},
 {id:'services',label:'Services',icon:'wrench'},{id:'giveaway',label:'Giveaway',icon:'gift'}
];
const CATEGORIES=[['Wallets','wallet'],['Electronics','phone'],['Bags','bag'],['Documents','reports'],['Keys','key'],['Accessories','clock'],['Clothing','tag'],['Others','grid']];
const LOCATIONS=['Library','Cafeteria','CSE Block','Parking','Hostel','Auditorium','Sports Complex','Medical Center','Main Gate','Admin Block'];
const UNIVERSITIES=[
 {name:'Parul University',place:'Vadodara, Gujarat, India',badge:'PU',color:'#b91c1c'},
 {name:'IIT Kanpur',place:'Kanpur, India',badge:'IITK',color:'#7c2d12'},
 {name:'IIT Madras',place:'Chennai, India',badge:'IITM',color:'#1e3a8a'},
 {name:'IIT Bombay',place:'Mumbai, India',badge:'IITB',color:'#9a3412'},
 {name:'Lovely Professional University (LPU)',place:'Phagwara, Punjab, India',badge:'LPU',color:'#c2410c'}
];
/* pure logic (unit-tested in tests/) */
function formatPrice(l){if(l.module==='lost')return l.status||'';if(!l.price)return 'Free';return '₹'+Number(l.price).toLocaleString('en-IN')+(l.unit||'');}
function searchListings(list,q,module,cat,loc){
  q=(q||'').trim().toLowerCase();
  return list.filter(l=>{
    if(module&&module!=='all'&&l.module!==module)return false;
    if(cat&&l.cat!==cat)return false;
    if(loc&&l.loc!==loc)return false;
    if(!q)return true;
    return (l.title+' '+l.cat+' '+l.loc+' '+l.module+' '+(l.status||'')).toLowerCase().includes(q);
  });
}
function validatePost(d){
  const e={};
  if(!d.type)e.type='Choose a post type';
  if(!d.title||d.title.trim().length<3)e.title='Enter a title (at least 3 characters)';
  if(['marketplace','rentals','services'].includes(d.type)&&!(Number(d.price)>0))e.price='Enter a price above ₹0';
  if(!d.loc)e.loc='Choose a campus location';
  if(!d.desc||d.desc.trim().length<10)e.desc='Add a short description (at least 10 characters)';
  return e;
}
function validateProfile(d){
  const e={};
  if(!d.name||d.name.trim().length<3)e.name='Enter your full name';
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email||''))e.email='Enter a valid email';
  if(!/^[6-9]\d{9}$/.test((d.mobile||'').replace(/\s/g,'')))e.mobile='Enter a valid 10-digit mobile number';
  if(!d.course)e.course='Select your course / program';
  return e;
}
if(typeof module!=='undefined'&&module.exports){module.exports={LISTINGS,MODULES,formatPrice,searchListings,validatePost,validateProfile};}

/* ---------- state ---------- */
const store={
  get(k,d){try{if(typeof localStorage==='undefined')return d;const v=localStorage.getItem('foundify-'+k);return v?JSON.parse(v):d;}catch(e){return d;}},
  set(k,v){try{if(typeof localStorage!=='undefined')localStorage.setItem('foundify-'+k,JSON.stringify(v));}catch(e){}}
};
const S={
  screen:'welcome',tab:'all',nav:'home',onb:0,uni:null,uniQuery:'',
  favs:new Set(store.get('favs',[])),myPosts:store.get('posts',[]),
  profile:store.get('profile',{name:'Mohammed Yaseen',email:'2303031460121@paruluniversity.ac.in',mobile:'',university:'Parul University',course:''}),
  settings:store.get('settings',{notifications:true,location:true}),
  search:{q:'',module:'all',cat:'',loc:''},mapModule:'all',mapZoom:1,
  detailId:null,listTitle:'',listItems:[],chatId:null,msgTab:'messages',
  ai:{preview:'',analyzing:false,done:false},matchState:store.get('matchState',{}),
  postType:'lost',postImg:'',notifRead:store.get('notifRead',false),
  chats:store.get('chats',null),history:[]
};
S.myPosts.forEach(p=>{if(!LISTINGS.some(l=>l.id===p.id))LISTINGS.unshift(p);});
if(!S.chats){S.chats=[
 {id:'c-rohan',person:'rohanMehta',ctx:'Regarding iPhone 13',cls:'',time:'10:30 AM',unread:2,msgs:[{from:'them',text:'Hi Yaseen, I found your lost iPhone 13 post....',time:'10:28 AM'},{from:'them',text:'I have it with me near the main gate. Can you describe the wallpaper to confirm?',time:'10:30 AM'}]},
 {id:'c-sneha',person:'snehaPatel',ctx:'Regarding Black Wallet',cls:'',time:'Yesterday',unread:1,msgs:[{from:'them',text:'Hello! I have some updates about your wallet.',time:'Yesterday'}]},
 {id:'c-arjun',person:'arjunVerma',ctx:'Matched Item',cls:'alt',time:'2 days ago',unread:0,msgs:[{from:'them',text:'Great! Glad we could connect. Let me know...',time:'2 days ago'}]},
 {id:'c-support',person:null,ctx:'Support',cls:'',time:'3 days ago',unread:0,msgs:[{from:'them',text:"Thanks for reaching out! We're here to help...",time:'3 days ago'}]},
 {id:'c-neha',person:'neha',ctx:'Regarding Headphones',cls:'warn',time:'4 days ago',unread:0,msgs:[{from:'them',text:'Is it still available? I can come and pick it up.',time:'4 days ago'}]},
 {id:'c-karan',person:'karan',ctx:'Regarding Backpack',cls:'blue',time:'5 days ago',unread:0,msgs:[{from:'them',text:"Thanks a lot! You're a great help.",time:'5 days ago'}]}
];}
const NOTIFS=[
 {icon:'sparkles',title:'AI Match Found!',body:'We found a possible match for your lost item — iPhone 13, match score 92%.',time:'2 hours ago',go:'ai'},
 {icon:'user',title:'Claim Request Received',body:'Arjun Verma claimed the AirPods Pro. Please review the claim.',time:'1 day ago',go:'ai'},
 {icon:'message',title:'New message from Rohan Mehta',body:'Regarding iPhone 13 — "I have it with me near the main gate."',time:'10:30 AM',go:'messages'},
 {icon:'shield',title:'Handed over to security',body:'A MacBook was handed over to security at the Admin Block desk today.',time:'Today, 10:30 AM',go:'lost-feed'},
 {icon:'gift',title:'New giveaways near you',body:'Engineering Books, a study lamp and more were posted free on campus.',time:'Yesterday',go:'giveaway-feed'}
];
const app=typeof document!=='undefined'?document.getElementById('app'):null;
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function toast(msg){const t=document.getElementById('toast');t.textContent=msg;t.classList.add('show');clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('show'),2600);}
function scrollTop(){if(app)app.scrollTop=0;}
function scrollBottom(){if(app)requestAnimationFrame(()=>{app.scrollTop=app.scrollHeight;});}
function debounce(fn,ms){let h;return(...args)=>{clearTimeout(h);h=setTimeout(()=>fn(...args),ms);};}
/* Images: lazy + async decode by default; only the first/hero image is eager.
   width/height reserve space so cards never jump while photos load. */
function enhanceImages(html){return html.replace(/<img\b([^>]*)>/g,(m,attrs)=>{
  const cls=(attrs.match(/class="([^"]*)"/)||[])[1]||'';
  const hero=/welcome-photo|hero-img|detail-img|gate-photo|onb-photo/.test(cls);
  let add=' decoding="async"';
  if(!/loading=/.test(attrs))add+=' loading="'+(hero?'eager':'lazy')+'"';
  if(hero&&!/fetchpriority=/.test(attrs))add+=' fetchpriority="high"';
  if(!/width=/.test(attrs)){const wh=/card-img/.test(cls)?[300,200]:/welcome|hero|onb|gate|detail|map|upload-preview/.test(cls)?[800,600]:[96,96];
    add+=' width="'+wh[0]+'" height="'+wh[1]+'"';}
  return '<img'+attrs+add+'>';});}
function go(screen,push=true){if(push&&S.screen!==screen)S.history.push(S.screen);S.screen=screen;render(false);scrollTop();}
function back(){const prev=S.history.pop();S.screen=prev||'home';render(false);scrollTop();}
function personOf(l){return PEOPLE[l.person]||PEOPLE.you;}
function unreadTotal(){return S.chats.reduce((n,c)=>n+(c.unread||0),0);}
function saveAll(){store.set('favs',[...S.favs]);store.set('posts',S.myPosts);store.set('profile',S.profile);store.set('settings',S.settings);store.set('chats',S.chats);store.set('matchState',S.matchState);store.set('notifRead',S.notifRead);}

/* ---------- shared UI ---------- */
function bottomNav(){
  const items=[['home','Home','home'],['reports','Reports','reports'],['post','Post','plus'],['messages','Messages','message'],['profile','Profile','user']];
  return '<nav class="bottom-nav" aria-label="Main">'+items.map(([id,label,ic])=>{
    if(id==='post')return '<button class="nav-post" data-action="nav" data-id="post" aria-label="Create a post"><span class="plus">'+icon('plus')+'</span>Post</button>';
    const badge=id==='messages'&&unreadTotal()?'<span class="nav-badge">'+unreadTotal()+'</span>':'';
    return '<button class="nav-item '+(S.nav===id?'on':'')+'" data-action="nav" data-id="'+id+'" aria-label="'+label+'" '+(S.nav===id?'aria-current="page"':'')+'>'+icon(ic)+label+badge+'</button>';
  }).join('')+'</nav>';
}
function appHead(){
  const ph=S.tab==='lost'?'Search lost items on campus...':'Search items, services, or marketplace...';
  return '<header class="app-head"><div class="head-row"><div>'+logo(22)+
  '<button class="uni-select" data-action="change-uni" aria-label="Change university">'+icon('pin')+esc(S.profile.university||'Parul University')+'<svg class="ic" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></svg></button></div>'+
  '<div class="head-actions"><button class="icon-btn bell-wrap" data-action="notifications" aria-label="Notifications">'+icon('bell')+(S.notifRead?'':'<span class="bell-dot"></span>')+'</button>'+
  '<button class="ai-pill" data-action="ai">'+icon('sparkles')+'AI Match</button></div></div>'+
  '<button class="home-search" data-action="search" aria-label="Search Foundify">'+icon('search')+'<span>'+ph+'</span><span class="mic" aria-hidden="true">'+icon('mic')+'</span></button>'+
  '<div class="cat-tabs" role="tablist" aria-label="Categories">'+MODULES.map(m=>'<button role="tab" aria-selected="'+(S.tab===m.id)+'" class="cat-tab '+(S.tab===m.id?'on':'')+'" data-action="tab" data-id="'+m.id+'">'+icon(m.icon)+m.label+'</button>').join('')+'</div></header>';
}
function card(l){
  const p=personOf(l),fav=S.favs.has(l.id);
  const badge=l.module==='lost'?'<span class="badge badge-'+(l.status==='Lost'?'lost':'found')+'">'+l.status+'</span>':'';
  const priceLine=l.module==='lost'?'':'<div class="card-price">'+formatPrice(l)+'</div>';
  return '<article class="card"><button data-action="detail" data-id="'+l.id+'" aria-label="Open '+esc(l.title)+'" style="display:block;width:100%;text-align:left;padding:0">'+
  '<span class="card-img-wrap" style="display:block"><img class="card-img" src="'+l.img+'" alt="'+esc(l.title)+'" loading="lazy">'+badge+
  '<span class="dist">'+icon('pin')+esc(l.dist)+'</span></span>'+
  '<span class="card-body" style="display:block">'+priceLine+'<span class="card-title" style="display:block">'+esc(l.title)+'</span>'+
  '<span class="card-time" style="display:block">'+esc(l.time)+'</span></span></button>'+
  '<div class="card-foot" style="padding:0 9px 9px;margin-top:-2px"><img src="'+p.avatar+'" alt=""><span>'+esc(p.name)+'</span>'+
  '<button class="heart '+(fav?'on':'')+'" data-action="fav" data-id="'+l.id+'" aria-label="'+(fav?'Remove from':'Add to')+' favourites: '+esc(l.title)+'" aria-pressed="'+fav+'">'+icon('heart')+'</button></div></article>';
}
function section(title,items,viewKey){
  if(!items.length)return '';
  return '<div class="section"><div class="section-head"><h2>'+title+'</h2><button class="view-all" data-action="view-all" data-id="'+viewKey+'" data-title="'+esc(title)+'">View all '+icon('chev')+'</button></div></div>'+
  '<div class="card-row">'+items.map(card).join('')+'</div>';
}
function byModule(m){return LISTINGS.filter(l=>l.module===m&&!l.security);}
function hero(kind,kicker,title,sub,btn,action,img){
  return '<section class="hero hero-'+kind+'"><div class="hero-text">'+(kicker?'<div class="hero-kicker">'+kicker+'</div>':'')+
  '<h2>'+title+'</h2><p>'+sub+'</p><button class="btn btn-black" data-action="'+action+'">'+btn+' '+icon('arrow')+'</button></div>'+
  '<img class="hero-img" src="'+img+'" alt=""></section>';
}
function cta(title,sub,btn,action,img){
  return '<section class="cta"><h3>'+title+'</h3><p>'+sub+'</p><button class="btn btn-black" data-action="'+action+'">'+btn+' '+icon('arrow')+'</button><img src="'+img+'" alt=""></section>';
}
function subHead(title,sub,extra){
  return '<div class="sub-head"><button class="icon-btn" data-action="back" aria-label="Go back">'+icon('back')+'</button><div style="flex:1"><h1>'+title+'</h1>'+(sub?'<div class="sub">'+sub+'</div>':'')+'</div>'+(extra||'')+'</div>';
}

/* ---------- onboarding / auth ---------- */
const ONB=[
 {img:A+'onb-lost.jpg',h:'Lost something<br>on your campus?',p:'Report it or find it easily<br>within your campus community.'},
 {img:A+'onb-buy.jpg',h:'Buy and sell<br>within your campus.',p:'Find affordable items from<br>students around you.'},
 {img:A+'onb-rent.jpg',h:'Rent what you need.',p:'Borrow useful items from<br>students near you.'},
 {img:A+'onb-share.jpg',h:'Get help or share what<br>you have.',p:'Offer services, get help, or give away<br>items to fellow students.'}
];
function scrWelcome(){
  const pills=[['search','Lost & Found'],['bag','Marketplace'],['home','Rentals'],['users','Services'],['gift','Giveaways']];
  return '<div class="screen no-nav welcome"><div class="welcome-top">'+logo(34)+'<div class="tag">Everything your campus needs</div>'+
  '<div class="module-pills">'+pills.map(p=>'<span class="pill">'+icon(p[0])+p[1]+'</span>').join('')+'</div></div>'+
  '<img class="welcome-photo" src="'+A+'welcome-campus.jpg" alt="Students walking through a green university campus">'+
  '<div class="welcome-sheet"><div class="sheet-grip"></div><h1>A safer, smarter<br>campus together.</h1>'+
  '<p>Find, buy, rent, offer and help — all in one place for your campus community.</p>'+
  '<button class="btn btn-green btn-block" data-action="get-started">Get Started '+icon('arrow')+'</button>'+
  '<p class="small muted" style="text-align:center;margin:12px 0 2px">Demo app with sample campus data</p></div></div>';
}
function scrOnboarding(){
  const o=ONB[S.onb];
  return '<div class="screen no-nav" style="background:#fff"><img class="onb-photo" src="'+o.img+'" alt="">'+
  '<div class="onb-body"><h1>'+o.h+'</h1><p>'+o.p+'</p>'+
  '<div class="dots" aria-label="Step '+(S.onb+1)+' of 4">'+ONB.map((_,i)=>'<span class="'+(i===S.onb?'on':'')+'"></span>').join('')+'</div>'+
  '<div class="onb-actions"><button class="skip" data-action="onb-skip">Skip</button>'+
  '<button class="next-round" data-action="onb-next" aria-label="Next">'+icon('arrow')+'</button></div></div></div>';
}
function scrSelectUni(){
  const q=S.uniQuery.toLowerCase();
  const list=UNIVERSITIES.filter(u=>(u.name+' '+u.place).toLowerCase().includes(q));
  return '<div class="screen no-nav form-screen"><div class="back-row"><button class="icon-btn" data-action="back" aria-label="Go back">'+icon('back')+'</button></div>'+
  '<h1>Select Your <span class="accent">University</span></h1><p class="form-sub">Choose your university to get started and connect with your campus community.</p>'+
  '<div class="search-box">'+icon('search')+'<input id="uni-search" type="search" placeholder="Search your university..." value="'+esc(S.uniQuery)+'" aria-label="Search your university"></div>'+
  '<div class="uni-list">'+(list.length?list.map(u=>'<button class="uni-card '+(S.uni===u.name?'sel':'')+'" data-action="pick-uni" data-id="'+esc(u.name)+'" aria-pressed="'+(S.uni===u.name)+'"><span class="uni-badge" style="background:'+u.color+'">'+u.badge+'</span><span><b>'+esc(u.name)+'</b><span>'+esc(u.place)+'</span></span></button>').join(''):'<div class="empty"><h3>No university found</h3><p>Try another name. More campuses are coming in Phase 2.</p></div>')+'</div>'+
  '<button class="btn btn-green btn-block" data-action="uni-continue" '+(S.uni?'':'disabled')+'>Continue</button>'+
  '<p class="small muted" style="text-align:center;margin-top:14px">Demo: Parul University is the fully working campus.</p></div>';
}
function scrLogin(){
  const uni=S.uni||'Parul University';
  return '<div class="screen no-nav" style="background:#fff;position:relative"><button class="icon-btn" data-action="back" aria-label="Go back" style="position:absolute;top:18px;left:16px;z-index:2">'+icon('back')+'</button>'+
  '<img class="gate-photo" src="'+A+'parul-gate.jpg" alt="Parul University entrance gate">'+
  '<div class="login-body"><h1>Continue with<br>'+esc(uni)+'</h1>'+
  '<button class="google-btn" data-action="google-login"><span class="g-logo" aria-hidden="true">G</span>Continue with Google</button>'+
  '<p class="muted" style="line-height:1.55;margin:0">Use your official '+esc(uni)+' Google account<br>to access your campus community.</p>'+
  '<p class="small muted" style="margin-top:12px">Demo login — no real account is accessed.</p></div></div>';
}
function field(id,label,inner,err){
  return '<div class="field" id="f-'+id+'"><label for="in-'+id+'">'+label+'</label><div class="input-wrap">'+inner+'</div><div class="err" role="alert">'+err+'</div></div>';
}
function scrCompleteProfile(){
  const p=S.profile;
  const courses=['B.Tech CSE (AI & ML)','B.Tech CSE','B.Tech IT','BCA','MCA','MBA','B.Pharm','Other'];
  return '<div class="screen no-nav form-screen"><div class="back-row"><button class="icon-btn" data-action="back" aria-label="Go back">'+icon('back')+'</button></div>'+
  '<h1>Complete your profile</h1><p class="form-sub">Just a few details to personalize your experience on Foundify.</p>'+
  '<div class="avatar-wrap"><img id="profile-photo" src="'+A+'profile-yaseen.jpg" alt="Your profile photo"><br>'+
  '<label class="change-photo" for="photo-input" style="cursor:pointer">Change photo</label><input id="photo-input" type="file" accept="image/*" hidden></div>'+
  '<form id="profile-form" novalidate>'+
  field('name','Full name',icon('user')+'<input id="in-name" value="'+esc(p.name)+'" autocomplete="name">','Enter your full name')+
  field('email','Email',icon('mail')+'<input id="in-email" type="email" value="'+esc(p.email)+'" autocomplete="email">','Enter a valid email')+
  field('mobile','Mobile number <span class="req">*</span>',icon('phone')+'<input id="in-mobile" type="tel" inputmode="numeric" maxlength="10" placeholder="Enter your mobile number" value="'+esc(p.mobile)+'" autocomplete="tel">','Enter a valid 10-digit mobile number')+
  field('university','University',icon('cap')+'<input id="in-university" value="'+esc(p.university)+'" readonly>','')+
  field('course','Course / Program <span class="req">*</span>',icon('book')+'<select id="in-course"><option value="">Select your course</option>'+courses.map(c=>'<option '+(p.course===c?'selected':'')+'>'+c+'</option>').join('')+'</select>','Select your course / program')+
  '<button class="btn btn-green btn-block" type="submit" style="margin-top:8px">Save &amp; Continue '+icon('arrow')+'</button></form></div>';
}
function scrPermission(kind){
  const loc=kind==='location';
  return '<div class="screen no-nav" style="background:#fff"><img class="onb-photo" style="height:44dvh;min-height:280px" src="'+A+(loc?'perm-location.jpg':'perm-notifications.jpg')+'" alt="">'+
  '<div class="perm-body"><h1>'+(loc?'Allow Location<br>Access':'Stay Updated')+'</h1>'+
  '<p>'+(loc?'Helps you find and post lost &amp; found items near your campus, and see relevant opportunities around you.':'Get important updates about your lost &amp; found items, messages and relevant campus activity.')+'</p>'+
  '<button class="btn btn-black btn-block" data-action="perm-allow" data-id="'+kind+'">'+(loc?'Allow Location Access':'Allow Notifications')+' '+icon('arrow')+'</button>'+
  '<button class="btn btn-white btn-block" data-action="perm-skip" data-id="'+kind+'">Not Now</button></div></div>';
}

/* ---------- home feeds ---------- */
function scrHome(){
  let body='';
  const lost=byModule('lost'),mk=byModule('marketplace'),rt=byModule('rentals'),sv=byModule('services'),gv=byModule('giveaway');
  if(S.tab==='all'){
    body=hero('all','A kinder campus','Find what <span class="accent">matters</span><br>on your campus','Lost or found, buy or sell, rent, get services and more — all in one place.','Explore Now','explore',A+'hero-all.jpg')
      +section('Recently Around You',lost.slice(0,6),'lost')
      +section('Marketplace for You',mk.slice(0,6),'marketplace')
      +cta('Have something to sell?','List it on Foundify Marketplace','Post Now','post-marketplace',A+'hero-marketplace.jpg')
      +section('Rentals Near You',rt.slice(0,6),'rentals')
      +section('Giveaways On Campus',gv.slice(0,6),'giveaway');
  }else if(S.tab==='lost'){
    body=hero('lost','','Lost something<br><span class="accent">on campus?</span>',"Let's get it back. Report lost items or help others find what they've lost.",'Open Campus Map','map',A+'hero-lost.jpg')
      +section('Recent Activities',lost.slice(0,6),'lost')
      +section('Lost & Found Near You',lost.slice(4,10),'lost')
      +section('Handed Over to Security',LISTINGS.filter(l=>l.security),'security')
      +cta('Found something?','Post it so the owner can find it faster with AI Match.','Post Found Item','post-found',A+'hero-all.jpg');
  }else if(S.tab==='marketplace'){
    body=hero('marketplace','Campus Marketplace','Buy, Sell,<br>Exchange on<br><span class="accent">Your Campus</span>','Pre-loved items, student essentials and more — all from your campus community.','Sell an Item','post-marketplace',A+'hero-marketplace.jpg')
      +section('Recently Listed',mk.slice(0,6),'marketplace')
      +section('Popular on Campus',mk.slice(4,10),'marketplace')
      +cta('Got something to sell?','Turn your unused items into value for another student.','Post Now','post-marketplace',A+'hero-giveaway.jpg');
  }else if(S.tab==='rentals'){
    body=hero('rentals','','Rent<br><span class="accent">On Campus</span>','Everything you need, for a smarter campus life.','Rent Now','explore-rentals',A+'hero-rentals.jpg')
      +section('Popular Rentals',rt.slice(0,6),'rentals')
      +section('Recommended for You',rt.slice(4,10),'rentals')
      +cta('Your Essentials<br><span style="color:var(--gold)">Just a Rent Away</span>','Save money. Share more.','Rent Now','explore-rentals',A+'hero-rentals.jpg');
  }else if(S.tab==='services'){
    body=hero('services','','Campus<br>Services','Get things done, right here on campus.','Add Service','post-services',A+'hero-services.jpg')
      +section('Popular Services',sv.slice(0,6),'services')
      +section('More Campus Services',sv.slice(4,10),'services')
      +cta('Need a Service?','Find trusted students on campus for everyday help.','Add Service','post-services',A+'hero-services.jpg');
  }else if(S.tab==='giveaway'){
    body=hero('giveaway','Giveaways','Giveaways<br>On Campus','Give, take, reuse. Because good things should keep moving.','Post a Giveaway','post-giveaway',A+'hero-giveaway.jpg')
      +section('Free Items Near You',gv.slice(0,6),'giveaway')
      +section('More Giveaways',gv.slice(4,10),'giveaway')
      +cta('Have something to give away?','Help a fellow student. Give it a new home on campus.','Post a Giveaway','post-giveaway',A+'hero-giveaway.jpg');
  }
  return '<div class="screen">'+appHead()+body+'</div>'+bottomNav();
}
function scrList(){
  return '<div class="screen">'+subHead(esc(S.listTitle),S.listItems.length+' items on campus')+
  (S.listItems.length?'<div class="grid">'+S.listItems.map(card).join('')+'</div>':'<div class="empty"><h3>Nothing here yet</h3><p>New posts will appear here.</p></div>')+
  '</div>'+bottomNav();
}
/* ---------- search ---------- */
function scrSearch(){
  const s=S.search,results=searchListings(LISTINGS,s.q,s.module,s.cat,s.loc);
  const counts={};LISTINGS.forEach(l=>counts[l.cat]=(counts[l.cat]||0)+1);
  return '<div class="screen">'+subHead('Search','', '<button class="icon-btn" data-action="filters" aria-label="Filters">'+icon('sliders')+'</button>')+
  '<div style="padding:4px 16px 0"><div class="search-box" style="background:#fff;border-radius:999px">'+icon('search')+
  '<input id="search-input" type="search" placeholder="Search lost or found items..." value="'+esc(s.q)+'" aria-label="Search items, services or marketplace">'+
  '<button data-action="voice" aria-label="Voice search" style="color:var(--green)">'+icon('mic')+'</button></div></div>'+
  '<div class="chips" role="tablist" aria-label="Search module">'+MODULES.map(m=>'<button class="chip '+(s.module===m.id?'on':'')+'" data-action="search-module" data-id="'+m.id+'">'+icon(m.icon)+m.label+'</button>').join('')+'</div>'+
  '<div class="section"><div class="section-head"><h2 style="font-size:16.5px">Browse by Category</h2><button class="view-all" data-action="clear-filters" style="color:var(--green)">See All</button></div></div>'+
  '<div class="cat-grid">'+CATEGORIES.map(([c,ic])=>'<button class="cat-cell" data-action="search-cat" data-id="'+c+'" aria-pressed="'+(s.cat===c)+'" style="'+(s.cat===c?'border-color:var(--green);background:#eef8f1':'')+'"><span class="ic-wrap">'+icon(ic)+'</span><b>'+c+'</b><span>'+(counts[c]||0)+' posts</span></button>').join('')+'</div>'+
  '<div class="section"><div class="section-head"><h2 style="font-size:16.5px">Popular Locations</h2><button class="view-all" data-action="clear-filters" style="color:var(--green)">See All</button></div></div>'+
  '<div class="loc-chips">'+LOCATIONS.slice(0,8).map(l=>'<button class="loc-chip '+(s.loc===l?'on':'')+'" data-action="search-loc" data-id="'+l+'">'+icon('pin')+l+'</button>').join('')+'</div>'+
  '<div class="section"><div class="section-head"><h2 style="font-size:16.5px">'+(s.q||s.cat||s.loc?'Results':'Around Campus')+'</h2><span class="muted small">'+results.length+' found</span></div></div>'+
  (results.length?'<div class="grid">'+results.map(card).join('')+'</div>':'<div class="empty"><h3>No matches found</h3><p>Try a different search, category or location — or post what you are looking for.</p><button class="btn btn-green" data-action="nav" data-id="post" style="margin-top:12px">Post on Foundify</button></div>')+
  '</div>'+bottomNav();
}
/* ---------- map ---------- */
const PINS=[
 {id:'rt-macbook',label:'Laptop · 0.1 km',x:56,y:24},{id:'lf-backpack',label:'Backpack · 0.2 km',x:24,y:38},
 {id:'lf-textbook',label:'Library · 0.3 km',x:84,y:40},{id:'lf-iphone',label:'Phone · 0.4 km',x:76,y:56},
 {id:'lf-airpods-case',label:'AirPods · 0.1 km',x:18,y:58},{id:'lf-bottle',label:'Bottle · 0.2 km',x:18,y:74},
 {id:'sec-wallet',label:'Wallet · 0.3 km',x:74,y:74},{id:'lf-keys',label:'Keys · 0.1 km',x:50,y:84}
];
function scrMap(){
  const items=searchListings(LISTINGS,'',S.mapModule,'','').slice(0,6);
  return '<div class="screen"><div class="sub-head"><button class="icon-btn" data-action="back" aria-label="Go back">'+icon('back')+'</button>'+
  '<div style="flex:1">'+logo(21)+'<div class="sub">'+icon('pin')+' '+esc(S.profile.university)+'</div></div>'+
  '<button class="icon-btn" data-action="search" aria-label="Search">'+icon('search')+'</button></div>'+
  '<div class="chips">'+MODULES.map(m=>'<button class="chip '+(S.mapModule===m.id?'on':'')+'" data-action="map-module" data-id="'+m.id+'">'+icon(m.icon)+m.label+'</button>').join('')+'</div>'+
  '<div class="map-wrap"><img class="map-img" src="'+A+'campus-map.jpg" alt="Illustrated Parul University campus map with item locations" style="transform:scale('+S.mapZoom+')">'+
  '<button class="my-loc" data-action="my-location">'+icon('nav')+'My Location</button>'+
  PINS.map(p=>'<button class="map-pin" style="left:'+p.x+'%;top:'+p.y+'%" data-action="detail" data-id="'+p.id+'" aria-label="'+esc(p.label)+'">'+icon('pin')+esc(p.label)+'</button>').join('')+
  '<div class="map-controls"><button data-action="map-layers" aria-label="Map layers">'+icon('layers')+'</button>'+
  '<button data-action="map-zoom-in" aria-label="Zoom in">+</button><button data-action="map-zoom-out" aria-label="Zoom out">−</button>'+
  '<button data-action="map-reset" aria-label="Reset map view">'+icon('target')+'</button></div></div>'+
  '<div class="section"><div class="section-head"><h2>Items Near You</h2><button class="view-all" data-action="view-all" data-id="'+S.mapModule+'" data-title="Items Near You">View all '+icon('chev')+'</button></div></div>'+
  '<div class="card-row">'+items.map(card).join('')+'</div></div>'+bottomNav();
}
/* ---------- AI match ---------- */
function matchCard(key,kind,title,img,meta,score,actions){
  const st=S.matchState[key];
  return '<article class="match-card '+(kind==='claim'?'claim':'good')+'"><div class="match-top"><h3 style="color:'+(kind==='claim'?'#be123c':'var(--green-dark)')+'">'+title+(st?'':'<span class="new-tag">New</span>')+'</h3><span class="when">'+meta.when+'</span></div>'+
  '<p class="muted small" style="margin:6px 0 0">'+meta.note+'</p><div class="match-main"><img src="'+img+'" alt="">'+
  '<div class="match-meta"><b>'+meta.name+'</b><br>'+icon('pin')+' '+meta.place+'<br>'+icon('clock')+' '+meta.date+'<br>'+icon('user')+' '+meta.by+'<br>Category: '+meta.cat+'<br># Match Score: <span class="score">'+score+'%</span></div></div>'+
  (st?'<p style="margin:14px 0 0;font-weight:700;color:var(--green-dark)">'+icon('check')+' '+esc(st)+'</p>':'<div class="match-actions">'+actions+'</div>')+'</article>';
}
function scrAI(){
  const ai=S.ai;
  let result='';
  if(ai.analyzing)result='<div class="analyzing"><span class="spinner"></span>AI is matching your photo with campus reports…</div>';
  else if(ai.done)result=matchCard('upload-match','match','AI Match Found!',A+'item-black-backpack.jpg',
    {when:'Just now',note:'We found a possible match for your uploaded photo with a high match score.',name:'Black Backpack',place:'Found near Main Gate, Parul University',date:'Found today',by:'Found by Rohan K.',cat:'Bags'},94,
    '<button class="btn btn-green" data-action="detail" data-id="lf-backpack">View Details</button><button class="btn btn-outline-green" data-action="match-state" data-id="upload-match" data-msg="Marked as not your item. We will keep looking.">Not My Item</button>');
  return '<div class="screen">'+subHead(icon('sparkles')+' AI Match','Find matching lost and found items on campus')+
  '<section class="ai-hero"><div class="kicker">AI MATCH</div><h2>Find matching<br>items using AI</h2><p>Upload a photo or let our AI automatically match lost and found reports on campus. You’ll get a notification if a strong match is found.</p><img src="'+A+'item-black-backpack.jpg" alt=""></section>'+
  '<div class="upload-box">'+(ai.preview?'<img class="upload-preview" src="'+ai.preview+'" alt="Your uploaded item photo">':icon('image')+'<h3>Upload a photo</h3><p class="muted small" style="margin:0 0 16px">JPG, PNG up to 10 MB</p>')+
  '<label class="btn btn-black" for="ai-input" style="cursor:pointer">'+(ai.preview?'Choose Another Photo':'Choose Photo')+'</label><input id="ai-input" type="file" accept="image/*" hidden></div>'+
  '<div class="upload-actions"><label class="btn btn-white" for="ai-camera" style="cursor:pointer">'+icon('camera')+'Take Photo</label><input id="ai-camera" type="file" accept="image/*" capture="environment" hidden>'+
  '<label class="btn btn-white" for="ai-input" style="cursor:pointer">'+icon('image')+'Choose from Gallery</label></div>'+result+
  '<div class="section"><div class="section-head"><div><h2>AI Match Updates</h2><div class="muted small" style="margin-top:4px">Notifications about matches for your items and claim requests.</div></div></div></div>'+
  matchCard('iphone','match','AI Match Found!',A+'item-iphone13.jpg',{when:'2 hours ago',note:'We found a possible match for your lost item with a high match score.',name:'iPhone 13 – Space Black',place:'Found near Parul University Gate, Vadodara',date:'Found today at 1:45 PM',by:'Found by Rohan Mehta',cat:'Electronics'},92,
    '<button class="btn btn-green" data-action="detail" data-id="lf-iphone">View Details</button><button class="btn btn-outline-green" data-action="match-state" data-id="iphone" data-msg="Marked as not your item. We will keep looking.">Not My Item</button>')+
  matchCard('airpods-claim','claim','Claim Request Received!',A+'item-airpods-pro.jpg',{when:'1 day ago',note:'Someone has claimed this item. Please review the claim.',name:'AirPods Pro',place:'Claimed near Parul University Gate, Vadodara',date:'Claimed yesterday at 9:15 AM',by:'Claimed by Arjun Verma',cat:'Electronics'},88,
    '<button class="btn btn-green" data-action="claim-review">View Claim</button><button class="btn btn-outline-red" data-action="match-state" data-id="airpods-claim" data-msg="Claim rejected. The item stays listed as found.">Reject Claim</button>')+
  matchCard('wallet','match','AI Match Found!',A+'item-wallet.jpg',{when:'3 days ago',note:'We found a possible match for your lost item with a high match score.',name:'Black Wallet',place:'Found near Admin Block, Parul University',date:'Found 3 days ago at 6:30 PM',by:'Found by Sneha Patel',cat:'Wallets'},90,
    '<button class="btn btn-green" data-action="detail" data-id="sec-wallet">View Details</button><button class="btn btn-outline-green" data-action="match-state" data-id="wallet" data-msg="Marked as not your item. We will keep looking.">Not My Item</button>')+
  '<p class="demo-note">Demo AI Match: scores are simulated in Phase 1. Real image matching comes in Phase 2.</p></div>'+bottomNav();
}
/* ---------- messages ---------- */
function convoName(c){return c.person?PEOPLE[c.person].name:'Foundify Support';}
function convoAvatar(c){return c.person?PEOPLE[c.person].avatar:A+'hero-all.jpg';}
function scrMessages(){
  if(S.msgTab==='ai')return '<div class="screen"><div class="sub-head"><div style="flex:1"><h1>Messages</h1></div><button class="icon-btn bell-wrap" data-action="notifications" aria-label="Notifications">'+icon('bell')+(S.notifRead?'':'<span class="bell-dot"></span>')+'</button></div>'+
    '<div class="msg-tabs"><button data-action="msg-tab" data-id="messages">Messages</button><button class="on" data-action="msg-tab" data-id="ai">AI Match</button></div>'+
    '<div class="empty"><h3>AI Match updates live here</h3><p>Matches and claim requests for your items.</p><button class="btn btn-green" data-action="ai" style="margin-top:12px">Open AI Match</button></div></div>'+bottomNav();
  return '<div class="screen"><div class="sub-head"><div style="flex:1"><h1>Messages</h1></div><button class="icon-btn bell-wrap" data-action="notifications" aria-label="Notifications">'+icon('bell')+(S.notifRead?'':'<span class="bell-dot"></span>')+'</button></div>'+
  '<div style="padding:4px 16px 0;display:flex;gap:8px"><div class="search-box" style="flex:1;background:#fff;border-radius:14px">'+icon('search')+'<input id="msg-search" type="search" placeholder="Search messages..." aria-label="Search messages"></div>'+
  '<button class="icon-btn" data-action="filters" aria-label="Message filters" style="width:44px;height:44px;border-radius:12px">'+icon('sliders')+'</button></div>'+
  '<div class="msg-tabs"><button class="on" data-action="msg-tab" data-id="messages">Messages</button><button data-action="msg-tab" data-id="ai">AI Match</button></div>'+
  '<div class="section"><div class="section-head"><h2 style="font-size:16.5px">Conversations</h2><button class="view-all" data-action="msg-see-all" style="color:var(--green)">See All</button></div></div>'+
  '<div id="convo-list">'+S.chats.map(c=>{const last=c.msgs[c.msgs.length-1];return '<button class="convo" data-action="open-chat" data-id="'+c.id+'" data-name="'+esc(convoName(c).toLowerCase())+'"><img src="'+convoAvatar(c)+'" alt=""><span class="convo-main"><span class="convo-top"><b>'+esc(convoName(c))+(c.person?'':' ✓')+'</b><span>'+esc(c.time)+'</span></span><span class="ctx-tag '+c.cls+'">'+esc(c.ctx)+'</span><p>'+esc(last?last.text:'')+'</p></span>'+(c.unread?'<span class="unread">'+c.unread+'</span>':'')+'</button>';}).join('')+'</div></div>'+bottomNav();
}
function scrChat(){
  const c=S.chats.find(x=>x.id===S.chatId)||S.chats[0];
  return '<div class="screen no-nav" style="background:var(--bg)"><div class="sub-head" style="background:#fff;border-bottom:1px solid var(--line);padding-bottom:10px">'+
  '<button class="icon-btn" data-action="back" aria-label="Back to messages">'+icon('back')+'</button><img src="'+convoAvatar(c)+'" alt="" style="width:40px;height:40px;border-radius:50%;object-fit:cover">'+
  '<div style="flex:1"><h1 style="font-size:16px">'+esc(convoName(c))+'</h1><div class="sub"><span class="ctx-tag '+c.cls+'">'+esc(c.ctx)+'</span></div></div>'+
  '<button class="icon-btn" data-action="chat-safety" aria-label="Chat safety options">'+icon('shield')+'</button></div>'+
  '<div class="chat-body" id="chat-body">'+c.msgs.map(m=>'<div class="bubble '+(m.from==='me'?'me':'')+'">'+esc(m.text)+'<time>'+esc(m.time)+'</time></div>').join('')+'</div>'+
  '<form class="chat-input" id="chat-form"><input id="chat-text" placeholder="Message..." aria-label="Type a message" autocomplete="off"><button class="send-btn" type="submit" aria-label="Send message">'+icon('send')+'</button></form></div>';
}

/* ---------- detail / post / reports / profile / notifications ---------- */
function primaryAction(l){
  if(l.module==='lost')return l.status==='Found'?['Claim This Item','claim']:['I Found This','found-it'];
  if(l.module==='marketplace')return ['Buy / Meet Seller','buy'];
  if(l.module==='rentals')return ['Rent This Item','rent'];
  if(l.module==='services')return ['Book Service','book'];
  return ['Request Giveaway','giveaway-req'];
}
function scrDetail(){
  const l=LISTINGS.find(x=>x.id===S.detailId)||LISTINGS[0],p=personOf(l),fav=S.favs.has(l.id),pa=primaryAction(l);
  const modLabel=(MODULES.find(m=>m.id===l.module)||{}).label||'';
  return '<div class="screen"><div class="detail-wrap"><img class="detail-img" src="'+l.img+'" alt="'+esc(l.title)+'">'+
  '<div class="detail-head"><button class="icon-btn" data-action="back" aria-label="Go back">'+icon('back')+'</button>'+
  '<button class="icon-btn heart '+(fav?'on':'')+'" data-action="fav" data-id="'+l.id+'" aria-label="Toggle favourite" aria-pressed="'+fav+'">'+icon('heart')+'</button></div></div>'+
  '<div class="detail-body"><span class="badge '+(l.module==='lost'?'badge-'+(l.status==='Lost'?'lost':'found'):'badge-module')+'" style="position:static">'+esc(l.module==='lost'?l.status+' · Lost & Found':modLabel)+'</span>'+
  '<h1 style="margin-top:10px">'+esc(l.title)+'</h1>'+(l.module!=='lost'?'<div class="detail-price">'+formatPrice(l)+'</div>':'')+
  '<div class="meta-list"><div>'+icon('pin')+esc(l.loc)+', Parul University · '+esc(l.dist)+'</div><div>'+icon('clock')+'Posted '+esc(l.time)+'</div><div>'+icon('tag')+'Category: '+esc(l.cat)+'</div>'+
  (l.security?'<div>'+icon('shield')+'Handed over to campus security</div>':'')+'</div>'+
  '<h3 style="font-size:15px;margin-bottom:6px">Description</h3><p class="muted" style="line-height:1.6;margin:0">'+esc(l.desc)+'</p>'+
  '<div class="poster"><img src="'+p.avatar+'" alt=""><div style="flex:1"><b>'+esc(p.name)+'</b><div class="muted small">Parul University student</div></div><span class="status-tag st-matched">Verified campus</span></div>'+
  '<div class="detail-actions"><button class="btn btn-white" data-action="message-poster" data-id="'+l.id+'">'+icon('message')+'Message</button>'+
  '<button class="btn btn-green" data-action="'+pa[1]+'" data-id="'+l.id+'">'+pa[0]+'</button></div>'+
  '<div class="safety"><b>Stay safe:</b> meet in a public place on campus, verify the item before paying, and never share OTPs or advance payments with strangers.</div>'+
  '</div></div>'+bottomNav();
}
const POST_TYPES=[['lost','Lost Item','search'],['found','Found Item','check'],['marketplace','Sell Item','cart'],['rentals','Rent Out','laptop'],['services','Offer Service','wrench'],['giveaway','Giveaway','gift']];
function scrPost(){
  const needsPrice=['marketplace','rentals','services'].includes(S.postType);
  return '<div class="screen"><div class="sub-head"><div style="flex:1"><h1>Post on Foundify</h1><div class="sub">Reach students across your campus</div></div></div>'+
  '<form id="post-form" novalidate style="padding:10px 16px 0"><div class="type-grid" role="radiogroup" aria-label="Post type">'+
  POST_TYPES.map(t=>'<button type="button" role="radio" aria-checked="'+(S.postType===t[0])+'" class="type-card '+(S.postType===t[0]?'sel':'')+'" data-action="post-type" data-id="'+t[0]+'">'+icon(t[2])+t[1]+'</button>').join('')+'</div>'+
  field('ptitle','Title <span class="req">*</span>',icon('tag')+'<input id="in-ptitle" placeholder="e.g. Black wallet near library">','Enter a title (at least 3 characters)')+
  field('pcat','Category',icon('grid')+'<select id="in-pcat">'+CATEGORIES.map(c=>'<option>'+c[0]+'</option>').join('')+'</select>','')+
  (needsPrice?field('pprice','Price (₹) <span class="req">*</span>',icon('wallet')+'<input id="in-pprice" type="number" min="1" inputmode="numeric" placeholder="e.g. 500">','Enter a price above ₹0'):'')+
  field('ploc','Campus location <span class="req">*</span>',icon('pin')+'<select id="in-ploc"><option value="">Select location</option>'+LOCATIONS.map(l=>'<option>'+l+'</option>').join('')+'</select>','Choose a campus location')+
  field('pdesc','Description <span class="req">*</span>',icon('reports')+'<textarea id="in-pdesc" rows="3" placeholder="Condition, details, where to meet..."></textarea>','Add a short description (at least 10 characters)')+
  '<div class="field"><label>Photo</label><label class="upload-box" for="post-photo" style="display:block;margin:0;cursor:pointer;padding:16px">'+(S.postImg?'<img class="upload-preview" src="'+S.postImg+'" alt="Your post photo">':'')+icon('camera')+'<h3 style="font-size:15px">'+(S.postImg?'Change photo':'Add a photo')+'</h3><p class="muted small" style="margin:4px 0 0">Optional — a clear photo gets faster responses</p></label><input id="post-photo" type="file" accept="image/*" hidden></div>'+
  '<button class="btn btn-green btn-block" type="submit" style="margin-top:6px">Publish Post '+icon('arrow')+'</button></form></div>'+bottomNav();
}
function myReportRows(){
  const sample=[
   {id:'lf-iphone',status:'Matched',cls:'st-matched',note:'AI Match found · 92% score'},
   {id:'lf-backpack',status:'Open',cls:'st-open',note:'Waiting for a finder'},
   {id:'sec-wallet',status:'With Security',cls:'st-security',note:'Collect from Admin Block desk'}
  ];
  const mine=S.myPosts.map(p=>({id:p.id,status:p.module==='lost'?'Open':'Live',cls:p.module==='lost'?'st-open':'st-live',note:'Posted by you · '+p.time}));
  return mine.concat(sample);
}
function scrReports(){
  const rows=myReportRows();
  return '<div class="screen"><div class="sub-head"><div style="flex:1"><h1>My Reports</h1><div class="sub">Track your lost, found and posted items</div></div>'+
  '<button class="ai-pill" data-action="ai">'+icon('sparkles')+'AI Match</button></div><div style="height:6px"></div>'+
  rows.map(r=>{const l=LISTINGS.find(x=>x.id===r.id);if(!l)return '';
    return '<div class="list-row"><img src="'+l.img+'" alt=""><div style="flex:1;min-width:0"><b>'+esc(l.title)+'</b><span>'+esc(r.note)+'</span><span>'+esc(l.loc)+' · '+esc(l.time)+'</span></div>'+
    '<div style="display:grid;gap:8px;justify-items:end"><span class="status-tag '+r.cls+'">'+r.status+'</span>'+
    '<button class="view-all" data-action="detail" data-id="'+l.id+'">View '+icon('chev')+'</button>'+
    (r.status==='Open'?'<button class="view-all" data-action="resolve" data-id="'+l.id+'" style="color:var(--green)">Mark resolved</button>':'')+'</div></div>';}).join('')+
  '<div style="padding:6px 16px"><button class="btn btn-green btn-block" data-action="nav" data-id="post">+ New Report / Post</button></div></div>'+bottomNav();
}
function scrProfile(){
  const p=S.profile,favItems=LISTINGS.filter(l=>S.favs.has(l.id));
  return '<div class="screen"><div class="profile-head"><img src="'+A+'profile-yaseen.jpg" alt="Profile photo of '+esc(p.name)+'"><h1>'+esc(p.name)+'</h1>'+
  '<p class="muted" style="margin:6px 0 0">'+esc(p.course||'B.Tech CSE (AI & ML)')+' · '+esc(p.university)+'</p><p class="muted small" style="margin:4px 0 0">'+esc(p.email)+'</p></div>'+
  '<div class="stats"><div class="stat"><b>'+S.myPosts.length+'</b><span>My Posts</span></div><div class="stat"><b>'+favItems.length+'</b><span>Favourites</span></div><div class="stat"><b>'+myReportRows().length+'</b><span>Reports</span></div></div>'+
  (favItems.length?section('My Favourites',favItems,'favourites'):'')+
  (S.myPosts.length?section('My Listings',S.myPosts,'mine'):'')+
  '<div class="section"><div class="section-head"><h2>Settings</h2></div></div>'+
  '<button class="menu-row" data-action="edit-profile">'+icon('user')+'Edit Profile<span class="chev">'+icon('chev')+'</span></button>'+
  '<div class="menu-row">'+icon('bell')+'Notifications<button class="switch '+(S.settings.notifications?'on':'')+'" data-action="toggle-setting" data-id="notifications" role="switch" aria-checked="'+S.settings.notifications+'" aria-label="Notifications"></button></div>'+
  '<div class="menu-row">'+icon('pin')+'Location Access<button class="switch '+(S.settings.location?'on':'')+'" data-action="toggle-setting" data-id="location" role="switch" aria-checked="'+S.settings.location+'" aria-label="Location access"></button></div>'+
  '<button class="menu-row" data-action="map">'+icon('nav')+'Campus Map<span class="chev">'+icon('chev')+'</span></button>'+
  '<button class="menu-row" data-action="safety">'+icon('shield')+'Safety Guidelines<span class="chev">'+icon('chev')+'</span></button>'+
  '<button class="menu-row" data-action="restart-demo">'+icon('settings')+'Restart Demo<span class="chev">'+icon('chev')+'</span></button>'+
  '<button class="menu-row" data-action="logout" style="color:#be123c">'+icon('logout')+'Log Out</button>'+
  '<p class="demo-note">Foundify Phase 1 demo — sample data only. Real accounts, database and AI matching arrive in Phase 2.</p></div>'+bottomNav();
}
function scrNotifications(){
  return '<div class="screen">'+subHead('Notifications','Updates about your items and campus')+'<div style="height:8px"></div>'+
  NOTIFS.map(n=>'<button class="notif-row '+(S.notifRead?'':'unread-row')+'" data-action="notif-go" data-id="'+n.go+'"><span class="notif-ic">'+icon(n.icon)+'</span><span><b>'+esc(n.title)+'</b><p>'+esc(n.body)+'</p><time>'+esc(n.time)+'</time></span></button>').join('')+
  '</div>'+bottomNav();
}
/* ---------- modal ---------- */
function showModal(html){document.getElementById('modal-root').innerHTML='<div class="modal-back" data-action="modal-back"><div class="modal" role="dialog" aria-modal="true"><div class="sheet-grip"></div>'+html+'</div></div>';}
function closeModal(){document.getElementById('modal-root').innerHTML='';}
function successModal(title,body,btn,action){
  showModal('<div style="text-align:center"><div class="success-ic">'+icon('check')+'</div><h2>'+title+'</h2><p>'+body+'</p>'+
  '<button class="btn btn-green btn-block" data-action="'+action+'" style="margin-top:18px">'+btn+'</button></div>');
}
function claimModal(l){
  showModal('<h2>Claim this item</h2><p>To protect the owner, tell us one detail only the real owner would know about <b>'+esc(l.title)+'</b> — for example a mark, sticker, or what is inside.</p>'+
  '<form id="claim-form" style="margin-top:12px">'+field('claim','Your proof <span class="req">*</span>',icon('shield')+'<textarea id="in-claim" rows="3" placeholder="e.g. There is a blue sticker inside the case..."></textarea>','Add a detail only the owner would know')+
  '<button class="btn btn-green btn-block" type="submit">Submit Claim</button>'+
  '<button class="btn btn-white btn-block" type="button" data-action="modal-close" style="margin-top:10px">Cancel</button></form>');
}
/* ---------- render ---------- */
function render(preserveScroll=true){
  const y=preserveScroll&&app?app.scrollTop:0;
  const map={welcome:scrWelcome,onboarding:scrOnboarding,'select-uni':scrSelectUni,login:scrLogin,'complete-profile':scrCompleteProfile,
    'perm-location':()=>scrPermission('location'),'perm-notifications':()=>scrPermission('notifications'),
    home:scrHome,list:scrList,search:scrSearch,map:scrMap,ai:scrAI,messages:scrMessages,chat:scrChat,
    detail:scrDetail,post:scrPost,reports:scrReports,profile:scrProfile,notifications:scrNotifications};
  app.innerHTML=enhanceImages((map[S.screen]||scrHome)());
  if(preserveScroll&&app)app.scrollTop=y;
  bindForms();
}
function markInvalid(id,bad){const f=document.getElementById('f-'+id);if(f)f.classList.toggle('invalid',!!bad);return !bad;}
function readPhoto(file,cb){if(!file)return;if(file.size>10*1024*1024){toast('Photo is over 10 MB — choose a smaller one.');return;}
  const r=new FileReader();r.onload=()=>cb(r.result);r.readAsDataURL(file);}
function bindForms(){
  const uni=document.getElementById('uni-search');
  if(uni){const onUni=debounce(()=>{const pos=uni.selectionStart;S.uniQuery=uni.value;render();const n=document.getElementById('uni-search');if(n){n.focus();n.setSelectionRange(pos,pos);}},120);
    uni.addEventListener('input',onUni,{passive:true});}
  const si=document.getElementById('search-input');
  if(si){const onSearch=debounce(()=>{const pos=si.selectionStart;S.search.q=si.value;render();const n=document.getElementById('search-input');if(n){n.focus();n.setSelectionRange(pos,pos);}},120);
    si.addEventListener('input',onSearch,{passive:true});}
  const ms=document.getElementById('msg-search');
  if(ms){const onMsg=debounce(()=>{const q=ms.value.toLowerCase();document.querySelectorAll('#convo-list .convo').forEach(el=>{el.style.display=el.dataset.name.includes(q)?'':'none';});},80);
    ms.addEventListener('input',onMsg,{passive:true});}
  const pf=document.getElementById('profile-form');
  if(pf)pf.addEventListener('submit',e=>{e.preventDefault();
    const d={name:document.getElementById('in-name').value,email:document.getElementById('in-email').value,
      mobile:document.getElementById('in-mobile').value,university:document.getElementById('in-university').value,course:document.getElementById('in-course').value};
    const err=validateProfile(d);let ok=true;
    ['name','email','mobile','course'].forEach(k=>{if(!markInvalid(k,err[k]))ok=false;});
    if(!ok){toast('Please fix the highlighted fields.');return;}
    S.profile=d;saveAll();toast('Profile saved. Welcome to Foundify, '+d.name.split(' ')[0]+'!');if(S.nav==='profile'&&S.history.includes('profile')){S.history=[];go('profile',false);}else go('perm-location');});
  const photo=document.getElementById('photo-input');
  if(photo)photo.addEventListener('change',e=>readPhoto(e.target.files[0],src=>{document.getElementById('profile-photo').src=src;toast('Profile photo updated (demo).');}));
  ['ai-input','ai-camera'].forEach(id=>{const el=document.getElementById(id);
    if(el)el.addEventListener('change',e=>readPhoto(e.target.files[0],src=>{S.ai.preview=src;S.ai.analyzing=true;S.ai.done=false;render();
      setTimeout(()=>{S.ai.analyzing=false;S.ai.done=true;if(S.screen==='ai')render();toast('AI found a possible match — 94% score.');},1400);}));});
  const pp=document.getElementById('post-photo');
  if(pp)pp.addEventListener('change',e=>readPhoto(e.target.files[0],src=>{S.postImg=src;render();}));
  const post=document.getElementById('post-form');
  if(post)post.addEventListener('submit',e=>{e.preventDefault();
    const priceEl=document.getElementById('in-pprice');
    const d={type:S.postType,title:document.getElementById('in-ptitle').value,cat:document.getElementById('in-pcat').value,
      price:priceEl?priceEl.value:'',loc:document.getElementById('in-ploc').value,desc:document.getElementById('in-pdesc').value};
    const err=validatePost(d);let ok=true;
    if(!markInvalid('ptitle',err.title))ok=false;
    if(priceEl&&!markInvalid('pprice',err.price))ok=false;
    if(!markInvalid('ploc',err.loc))ok=false;
    if(!markInvalid('pdesc',err.desc))ok=false;
    if(!ok){toast('Please fix the highlighted fields.');return;}
    const isLost=['lost','found'].includes(d.type);
    const listing={id:'my-'+Date.now(),module:isLost?'lost':d.type,status:d.type==='found'?'Found':(d.type==='lost'?'Lost':undefined),
      title:d.title.trim(),price:d.type==='giveaway'?0:Number(d.price||0),unit:d.type==='rentals'?'/day':(d.type==='services'?'/session':''),
      img:S.postImg&&S.postImg.length<400000?S.postImg:A+'hero-all.jpg',dist:'0.1 km',time:'Just now',person:'you',loc:d.loc,cat:d.cat,desc:d.desc.trim(),mine:true};
    LISTINGS.unshift(listing);S.myPosts.unshift(listing);S.postImg='';saveAll();
    S.detailId=listing.id;successModal('Post published!','Your post is now live on Foundify for '+esc(S.profile.university)+' students. (Demo: saved on this device.)','View My Post','view-my-post');});
  const chat=document.getElementById('chat-form');
  if(chat)chat.addEventListener('submit',e=>{e.preventDefault();const inp=document.getElementById('chat-text');const text=inp.value.trim();if(!text)return;
    const c=S.chats.find(x=>x.id===S.chatId);const now=new Date().toLocaleTimeString('en-IN',{hour:'numeric',minute:'2-digit'});
    c.msgs.push({from:'me',text,time:now});c.time=now;saveAll();render();scrollBottom();
    setTimeout(()=>{c.msgs.push({from:'them',text:'Thanks for messaging! I am on campus — shall we meet at a public place like the library entrance?',time:now});saveAll();if(S.screen==='chat'){render();scrollBottom();}},1300);});
  const claim=document.getElementById('claim-form');
  if(claim)claim.addEventListener('submit',e=>{e.preventDefault();const v=document.getElementById('in-claim').value.trim();
    if(v.length<8){markInvalid('claim',true);return;}
    closeModal();successModal('Claim submitted','The finder will review your proof. You will get a notification when they respond. Meet only in a public place on campus.','Done','modal-close');});
}
function openList(key,title){
  let items;
  if(key==='security')items=LISTINGS.filter(l=>l.security);
  else if(key==='favourites')items=LISTINGS.filter(l=>S.favs.has(l.id));
  else if(key==='mine')items=S.myPosts;
  else if(key==='all')items=LISTINGS;
  else items=byModule(key);
  S.listItems=items;S.listTitle=title||'Items';go('list');
}
function startPost(type){S.postType=type;S.nav='post';go('post');}
function messagePoster(l){
  let c=S.chats.find(x=>x.ctx==='Regarding '+l.title);
  if(!c){c={id:'c-'+l.id,person:l.person==='you'?null:l.person,ctx:'Regarding '+l.title,cls:'',time:'Now',unread:0,
    msgs:[{from:'them',text:'Hi! Thanks for your interest in "'+l.title+'". How can I help?',time:'Now'}]};S.chats.unshift(c);saveAll();}
  S.chatId=c.id;S.nav='messages';go('chat');
}
/* ---------- events ---------- */
if(typeof document!=='undefined')document.addEventListener('click',e=>{
  const el=e.target.closest('[data-action]');if(!el)return;
  const a=el.dataset.action,id=el.dataset.id;
  const listing=LISTINGS.find(l=>l.id===id);
  switch(a){
    case 'get-started':S.onb=0;go('onboarding');break;
    case 'onb-next':if(S.onb<3){S.onb++;render(false);scrollTop();}else go('select-uni');break;
    case 'onb-skip':go('select-uni');break;
    case 'pick-uni':S.uni=id;document.querySelectorAll('.uni-card').forEach(c=>{const on=c.dataset.id===id;c.classList.toggle('sel',on);c.setAttribute('aria-pressed',on);});
      {const cont=document.querySelector('[data-action="uni-continue"]');if(cont)cont.disabled=false;}break;
    case 'uni-continue':S.profile.university=S.uni;saveAll();go('login');break;
    case 'change-uni':go('select-uni');break;
    case 'google-login':toast('Demo login successful as '+S.profile.email);go('complete-profile');break;
    case 'perm-allow':S.settings[id==='location'?'location':'notifications']=true;saveAll();
      toast(id==='location'?'Location access allowed (demo).':'Notifications allowed (demo).');
      if(id==='location')go('perm-notifications');else{S.nav='home';S.tab='all';go('home');}break;
    case 'perm-skip':if(id==='location')go('perm-notifications');else{S.nav='home';S.tab='all';go('home');}break;
    case 'back':back();break;
    case 'nav':S.nav=id;S.history=[];go(id==='home'?'home':id,false);break;
    case 'tab':S.tab=id;S.nav='home';if(S.screen!=='home')go('home');else{render(false);scrollTop();}break;
    case 'search':go('search');break;
    case 'ai':go('ai');break;
    case 'notifications':S.notifRead=true;saveAll();go('notifications');break;
    case 'map':go('map');break;
    case 'explore':S.tab='lost';render(false);scrollTop();break;
    case 'explore-rentals':openList('rentals','Rentals Near You');break;
    case 'detail':S.detailId=id;go('detail');break;
    case 'fav':e.stopPropagation();{const on=!S.favs.has(id);if(on)S.favs.add(id);else S.favs.delete(id);saveAll();
      document.querySelectorAll('[data-action="fav"][data-id="'+id+'"]').forEach(h=>{h.classList.toggle('on',on);h.setAttribute('aria-pressed',on);});
      toast(on?'Added to favourites.':'Removed from favourites.');
      if(S.screen==='profile')render();}break;
    case 'view-all':openList(id,el.dataset.title);break;
    case 'post-marketplace':startPost('marketplace');break;
    case 'post-found':startPost('found');break;
    case 'post-services':startPost('services');break;
    case 'post-giveaway':startPost('giveaway');break;
    case 'post-type':S.postType=id;document.querySelectorAll('.type-card').forEach(c=>{const on=c.dataset.id===id;c.classList.toggle('sel',on);c.setAttribute('aria-checked',on);});break;
    case 'search-module':S.search.module=id;render();break;
    case 'search-cat':S.search.cat=S.search.cat===id?'':id;render();break;
    case 'search-loc':S.search.loc=S.search.loc===id?'':id;render();break;
    case 'clear-filters':S.search={q:'',module:'all',cat:'',loc:''};render();toast('Filters cleared.');break;
    case 'filters':toast('Use the category and location filters below to narrow results.');break;
    case 'voice':toast('Voice search is simulated in this demo — type to search instead.');break;
    case 'map-module':S.mapModule=id;render();break;
    case 'map-zoom-in':S.mapZoom=Math.min(1.8,S.mapZoom+0.2);render();break;
    case 'map-zoom-out':S.mapZoom=Math.max(1,S.mapZoom-0.2);render();break;
    case 'map-reset':S.mapZoom=1;render();toast('Map view reset to your location.');break;
    case 'map-layers':toast('Demo map: item pins show Lost & Found, Marketplace and more.');break;
    case 'my-location':S.mapZoom=1;render();toast('You are here — central campus, Parul University (demo).');break;
    case 'msg-tab':S.msgTab=id;render();break;
    case 'msg-see-all':toast('Showing all '+S.chats.length+' conversations.');break;
    case 'open-chat':{const c=S.chats.find(x=>x.id===id);if(c){c.unread=0;saveAll();}S.chatId=id;go('chat');break;}
    case 'chat-safety':showModal('<h2>Chat safety</h2><p>Meet in a public place on campus, verify the item before paying, and never share OTPs, passwords or advance payments. Report anything suspicious to Foundify Support.</p><button class="btn btn-green btn-block" data-action="modal-close" style="margin-top:12px">Got it</button>');break;
    case 'message-poster':if(listing)messagePoster(listing);break;
    case 'claim':if(listing)claimModal(listing);break;
    case 'claim-review':showModal('<h2>Review claim</h2><p><b>Arjun Verma</b> claimed the AirPods Pro and says: “The case has a small scratch near the hinge and my name sticker inside the lid.” AI Match score: <b>88%</b>.</p><div class="match-actions"><button class="btn btn-green" data-action="match-state" data-id="airpods-claim" data-msg="Claim approved. Arjun has been notified to arrange a public meetup.">Approve Claim</button><button class="btn btn-outline-red" data-action="match-state" data-id="airpods-claim" data-msg="Claim rejected. The item stays listed as found.">Reject</button></div>');break;
    case 'match-state':S.matchState[id]=el.dataset.msg;saveAll();closeModal();render();toast('Updated.');break;
    case 'found-it':successModal('Thank you!','You told the owner you may have found their item. Message them to arrange a safe, public handover on campus.','Message Owner','message-current');break;
    case 'buy':successModal('Meet the seller','Foundify demo has no in-app payment. Message the seller, meet in a public place on campus, check the item, then pay.','Message Seller','message-current');break;
    case 'rent':successModal('Rental requested','Your rental request was sent (demo). Carry your campus ID and agree the return time before taking the item.','Message Owner','message-current');break;
    case 'book':successModal('Service requested','Your booking request was sent (demo). Confirm time, place and price in chat before the session.','Message Provider','message-current');break;
    case 'giveaway-req':successModal('Giveaway requested','Your request was sent (demo). The giver will confirm a public pickup spot on campus.','Message Giver','message-current');break;
    case 'message-current':{closeModal();const l=LISTINGS.find(x=>x.id===S.detailId);if(l)messagePoster(l);break;}
    case 'view-my-post':closeModal();go('detail');break;
    case 'resolve':successModal('Marked resolved','Great — this report is now closed. Thanks for keeping the campus community updated.','Done','modal-close');break;
    case 'edit-profile':go('complete-profile');break;
    case 'toggle-setting':S.settings[id]=!S.settings[id];saveAll();el.classList.toggle('on',S.settings[id]);el.setAttribute('aria-checked',S.settings[id]);toast((id==='notifications'?'Notifications':'Location access')+' turned '+(S.settings[id]?'on':'off')+' (demo).');break;
    case 'safety':showModal('<h2>Safety guidelines</h2><p>• Only use your university community and meet in public campus places.<br>• Verify items and claims before handing anything over.<br>• Never share OTPs, passwords or advance payments.<br>• Hand valuable found items to campus security.<br>• Report suspicious posts or messages to Foundify Support.</p><button class="btn btn-green btn-block" data-action="modal-close" style="margin-top:12px">Got it</button>');break;
    case 'restart-demo':Object.keys(localStorage).filter(k=>k.startsWith('foundify-')).forEach(k=>localStorage.removeItem(k));location.reload();break;
    case 'logout':S.history=[];go('welcome',false);toast('Logged out (demo). Your demo data stays on this device.');break;
    case 'notif-go':
      if(id==='ai')go('ai');else if(id==='messages'){S.nav='messages';go('messages');}
      else if(id==='lost-feed'){S.tab='lost';S.nav='home';go('home');}
      else if(id==='giveaway-feed'){S.tab='giveaway';S.nav='home';go('home');}break;
    case 'modal-close':closeModal();break;
    case 'modal-back':if(e.target===el)closeModal();break;
  }
});
if(typeof document!=='undefined')document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal();});
if(typeof document!=='undefined'&&document.getElementById('app'))render();
