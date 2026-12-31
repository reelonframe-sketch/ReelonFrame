const studioNumber = '918125035906';
const single = [
 {name:'Single Reel', price:1499, image:'portrait.jpg', label:'THE ESSENTIAL', description:'One beautifully edited highlight of your event.', items:['1 professionally captured reel','Cinematic edit','Social-ready vertical export','Key moments captured on-site','Quick delivery after the event']},
 {name:'RF Premiere Event Films', price:5999, image:'party2.jpg', label:'MULTI-REEL COVERAGE', description:'Four perspectives on one unforgettable event.', items:['One event coverage','4 professionally captured reels','Cinematic edit','Raw footage included','Priority social-ready export']},
 {name:'RF Signature Reel', price:2500, image:'ceremony.jpg', label:'SIGNATURE COVERAGE', description:'A signature film with candid memories included.', items:['One signature reel','Signature edit','Free candid clicks included','Raw footage included','Priority social-ready export']}
];
const weddings = [
 {name:'Full Wedding Collection', price:30000, image:'indian.jpg', label:'16 EVENT REELS', description:'Coverage across your wedding celebrations.', items:['Sangeet — 3 reels','Haldi — 2 reels','Mehndi — 2 reels','Pellikuthuru — 2 reels','Wedding — 4 reels','Reception — 2 reels','Vratham — 1 reel']},
 {name:'ReelonFrame Wedding Signature', price:40000, image:'vows.jpg', label:'SIGNATURE FILMS + VERTICAL REELS', description:'Signature films and vertical reels across the wedding.', items:['Signature films — Sangeet, Haldi, Wedding and Reception (1 each)','Vertical social-ready reels — Sangeet 2, Haldi 2, Mehndi 2, Pellikuthuru 2, Wedding 4, Reception 2, Vratham 1']}
];
const preweddings = [
 {name:'Aerial & iPhone Collection', price:10000, image:'romance.jpg', label:'DRONE + IPHONE', description:'Aerial views and close-up moments for your prewedding shoot.', items:['DJI Mavic 4 Pro professional drone coverage','iPhone coverage','Complimentary 20 edited pictures']},
 {name:'iPhone Story Collection', price:6000, image:'couple.jpg', label:'IPHONE COVERAGE', description:'A prewedding shoot captured on iPhone.', items:['iPhone coverage','Complimentary 15 pictures']}
];
function packageMessage(p, group){
 return ['Hello ReelonFrame, I would like to book a slot.','Collection: '+group,'Package: '+p.name,'Price: ₹'+p.price.toLocaleString('en-IN'), 'Included:',...p.items.map(i=>'• '+i),'Event date: ','Location: '].join('\n');
}
function whatsapp(message){return 'https://wa.me/'+studioNumber+'?text='+encodeURIComponent(message);}
function renderCards(list, id, group){
 const container=document.getElementById(id);
 list.forEach((p,index)=>{
  const card=document.createElement('article');
  card.className='package-card';
  card.innerHTML='<div class="card-image"><img src="assets/'+p.image+'" alt="" loading="lazy"><div class="image-tint"></div><span class="image-index">'+String(index+1).padStart(2,'0')+'</span><span class="image-label">'+p.label+'</span></div><div class="card-body"><h3>'+p.name+'</h3><div class="price">₹'+p.price.toLocaleString('en-IN')+'<small> / package</small></div><p>'+p.description+'</p><ul>'+p.items.map(i=>'<li>'+i+'</li>').join('')+'</ul></div>';
  const link=document.createElement('a');
  link.className='btn primary book-slot';link.textContent='Book slot ↗';
  link.href=whatsapp(packageMessage(p,group));link.target='_blank';link.rel='noopener noreferrer';
  card.querySelector('.card-body').append(link);container.append(card);
 });
}
renderCards(single,'single-cards','Single event');
renderCards(weddings,'wedding-cards','Multiple events & weddings');
renderCards(preweddings,'prewedding-cards','Preweddings');
const dialog=document.getElementById('enquiry');
const form=document.getElementById('enquiry-form');
const select=document.getElementById('enquiry-package');
['Custom enquiry',...single.map(x=>x.name),...weddings.map(x=>x.name),...preweddings.map(x=>x.name)].forEach(name=>{
 const option=document.createElement('option');option.value=name;option.textContent=name;select.append(option);
});
document.querySelectorAll('[data-enquiry]').forEach(b=>b.addEventListener('click',()=>dialog.showModal()));
document.getElementById('close-dialog').onclick=()=>dialog.close();
dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
const today=new Date();
form.elements.date.min=[today.getFullYear(),String(today.getMonth()+1).padStart(2,'0'),String(today.getDate()).padStart(2,'0')].join('-');
form.onsubmit=e=>{
 e.preventDefault();
 const d=Object.fromEntries(new FormData(form));
 const pkg=[...single,...weddings,...preweddings].find(p=>p.name===d.package);
 const message=['Hello ReelonFrame, I would like to enquire about a shoot.','Name: '+d.name,'Phone: '+d.phone,'Occasion: '+d.occasion,'Date: '+d.date,'Location: '+d.location,'Package: '+d.package,...(pkg?['Price: ₹'+pkg.price.toLocaleString('en-IN'),'Included:',...pkg.items.map(i=>'• '+i)]:[]),'Additional details: '+(d.details||'None')].join('\n');
 window.open(whatsapp(message),'_blank','noopener,noreferrer');
 dialog.close();
};
document.getElementById('review-link').href=whatsapp('Hello ReelonFrame, I would like to share feedback about my shoot: ');
const toggle=document.querySelector('.menu-toggle');
const nav=document.getElementById('navigation');
toggle.onclick=()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));};
nav.querySelectorAll('a').forEach(a=>a.onclick=()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');});
document.getElementById('year').textContent=new Date().getFullYear();

/* Add genuine, permissioned customer reviews here when available. */
const customerReviews = [
 {name:'Wedding client · sample',text:'The little moments and the big celebrations came together beautifully in the final reel.'},
 {name:'Birthday client · sample',text:'The vertical edit was perfect for sharing with our friends and family.'},
 {name:'Prewedding client · sample',text:'We loved the mix of aerial views and candid moments from our shoot.'}
];
const reviewContainer = document.getElementById('review-cards');
customerReviews.forEach(review=>{
 const card=document.createElement('article');card.className='review-card';
 const quote=document.createElement('p');quote.textContent='“'+review.text+'”';
 const author=document.createElement('cite');author.textContent=review.name;
 card.append(quote,author);reviewContainer.append(card);
});
if('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches){
 const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
  if(entry.isIntersecting){entry.target.classList.add('entered');observer.unobserve(entry.target);}
 }),{threshold:0.08});
 document.querySelectorAll('.package-card,.extras,.contact-panel').forEach(el=>{
  el.classList.add('enter-ready');observer.observe(el);
 });
}


const tabs=[...document.querySelectorAll('.collection-tabs [role="tab"]')];
const descriptions={
 single:'For one occasion, from a single reel to a full event story.',
 weddings:'For wedding celebrations across multiple events and days.',
 preweddings:'For cinematic couple sessions before the wedding.'
};
function activateCollection(id,updateUrl=false){
 if(!descriptions[id]) id='single';
 tabs.forEach(tab=>{
  const active=tab.getAttribute('aria-controls')===id;
  tab.setAttribute('aria-selected',String(active));
  tab.tabIndex=active?0:-1;
  document.getElementById(tab.getAttribute('aria-controls')).hidden=!active;
 });
 document.getElementById('tab-description').textContent=descriptions[id];
 if(updateUrl && location.hash!=='#'+id) history.pushState(null,'','#'+id);
}
tabs.forEach((tab,index)=>{
 tab.addEventListener('click',()=>activateCollection(tab.getAttribute('aria-controls'),true));
 tab.addEventListener('keydown',e=>{
  let next;
  if(e.key==='ArrowRight') next=(index+1)%tabs.length;
  else if(e.key==='ArrowLeft') next=(index+tabs.length-1)%tabs.length;
  else if(e.key==='Home') next=0;
  else if(e.key==='End') next=tabs.length-1;
  else return;
  e.preventDefault();tabs[next].focus();activateCollection(tabs[next].getAttribute('aria-controls'),true);
 });
});
function syncCollection(){
 const id=location.hash.slice(1);
 if(descriptions[id]) activateCollection(id);
 else if(id==='packages') activateCollection('single');
}
window.addEventListener('hashchange',syncCollection);
window.addEventListener('popstate',syncCollection);
syncCollection();

function updateNavigation(){
 const hash=location.hash||'#home';
 const section=['#single','#weddings','#preweddings'].includes(hash)?'#packages':hash;
 nav.querySelectorAll('a').forEach(a=>{
  if(a.getAttribute('href')===section) a.setAttribute('aria-current','location');
  else a.removeAttribute('aria-current');
 });
}
window.addEventListener('hashchange',updateNavigation);
window.addEventListener('popstate',updateNavigation);
updateNavigation();
