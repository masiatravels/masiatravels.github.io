/* Masia quote page (approved 28.12.2026). All text is in the page itself; this only moves between screens, switches the option and counts opens and button presses. */
(function(){
var $=function(s){return [].slice.call(document.querySelectorAll(s))},s=document.querySelector('.s'),nv=document.querySelector('.nv'),n=document.getElementById('n'),b=document.getElementById('b'),w=document.getElementById('w'),c=-1,slug=document.body.dataset.slug,wa=JSON.parse(document.body.dataset.wa);
function P(){return $('.s>section').filter(function(e){return !e.hidden})}
function go(i){s.scrollTo({left:-i*s.clientWidth,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})}
function st(force){var k=Math.round(Math.abs(s.scrollLeft)/s.clientWidth),p=P();if(k===c&&force!==1)return;c=k;var last=c>=p.length-1;
 document.querySelector('.top').innerHTML=p.map(function(_,i){return '<i class="'+(i<=c?'on':'')+'"></i>'}).join('');
 nv.style.display=last?'none':'';document.body.classList.toggle('last',last);nv.classList.toggle('f',!c);b.hidden=!c;w.hidden=!c;p.forEach(function(e,i){e.inert=i!==c});n.textContent=last?'':p[c+1].dataset.t}
function pick(k){$('[data-o]').forEach(function(e){var y=e.dataset.o===k;e.setAttribute('aria-checked',y);e.tabIndex=y?0:-1});$('[data-if]').forEach(function(e){e.hidden=e.dataset.if.split(' ').indexOf(k)<0});
 $('.wa').forEach(function(a){a.href='https://wa.me/972552991289?text='+encodeURIComponent(wa[k])});st(1)}
$('[data-o]').forEach(function(e,i,all){e.onclick=function(){pick(e.dataset.o)};e.onkeydown=function(v){if(/^Arrow/.test(v.key)){v.preventDefault();var t=all[(i+(/Down|Left/.test(v.key)?1:all.length-1))%all.length];pick(t.dataset.o);t.focus()}}});
$('.g').forEach(function(g){var big=g.querySelector('img'),t=[].slice.call(g.querySelectorAll('.th button'));t.forEach(function(x){x.onclick=function(){big.src=x.firstChild.src;big.alt=x.firstChild.alt;t.forEach(function(y){y.setAttribute('aria-pressed',y===x)})}})});
s.addEventListener('scroll',st,{passive:true});addEventListener('resize',function(){go(c)});n.onclick=function(){go(c+1)};b.onclick=document.getElementById('bk').onclick=function(){go(c-1)};
pick(Object.keys(wa)[0]);
/* counting: page name and a random number only, nothing about the person. ?agent=1 (our own checks) is not counted. */
if(/[?&]agent=1/.test(location.search)||location.hostname!=='masiatravels.github.io')return;
var id;try{id=localStorage.getItem('mq');if(!id){id=Math.random().toString(36).slice(2)+Date.now().toString(36);localStorage.setItem('mq',id)}}catch(e){id=Math.random().toString(36).slice(2)+Date.now().toString(36)}
function hit(k){try{fetch('https://yjraxxxnbtduwjchxuoj.supabase.co/rest/v1/rpc/quote_hit',{method:'POST',keepalive:true,headers:{apikey:'sb_publishable_Z5-dFmB3SITu4zJqUsGqmg_XSuCKXld','Content-Type':'application/json'},body:JSON.stringify({p_slug:slug,p_kind:k,p_session:id,p_screen:c+1})}).catch(function(){})}catch(e){}}
hit('open');$('.wa').forEach(function(a){a.addEventListener('click',function(){hit('whatsapp')})});$('a[href^="tel:"]').forEach(function(a){a.addEventListener('click',function(){hit('call')})});
})();
