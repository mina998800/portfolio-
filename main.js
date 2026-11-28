(function(){
var $=function(s,c){return(c||document).querySelector(s)},$$=function(s,c){return[].slice.call((c||document).querySelectorAll(s))};
document.getElementById('yr').textContent=new Date().getFullYear();
var T={
en:{nav1:"Work",navV:"Videos",vlead:"AI films and montage work from my two channels.",v1t:"Three Men, One Map: How Yalta 1945 Carved Up Europe",v1d:"A short on the Yalta conference and how it redrew Europe.",v2t:"Yalta 1945 vs Today: Are We Repeating History?",v2d:"The long version: 1945 and the world now, side by side.",v3t:"Sonic Needs $20,000 to Save Baby Sonic!",v3d:"AI animation: a full story episode with sound design.",v4t:"Sonic vs Shadow vs Knuckles vs Tails: The Elemental Tournament",v4d:"Four characters, four elements, one tournament.",v5t:"Shadow Sacrificed Himself to Save Baby Sonic",v5d:"An emotional AI animation scene, cut and scored.",v6t:"Blue Flash - Sonic & Shadow (8K Epic Animation Music Video)",v6d:"A music-video style AI animation with fast cuts.",nav2:"About",nav3:"Contact",eye:"Developer · Designer · Video editor",h1:"I build sites that <g>move</g> and stay in memory",lead:"Five real projects, live right now: an audio library, an online restaurant, an interactive quiz, a live news site and a radio player with 38 stations. All with motion and detail built from scratch.",cta1:"See the work",cta2:"Talk to me",p1t:"Coptic Audio Library",p1d:"A library of hymns and chants with an audio player, a cinematic intro with a glowing cross, and a mobile-first experience.",p2t:"Cuba Burger",p2d:"An ordering site for a restaurant: photo menu, cart, ordering on the site, an instant owner email with a one-tap confirm, an owner dashboard, phone+code order tracking and a brand intro video.",p2tag:"Order online",p3t:"Who Will Win the Kingdom?",p3d:"A quiz with 166 questions in 4 sections and 3 levels, animated answers with explanations and sources, titles and a confetti result.",p4t:"Fi Lahza - News in a Moment",p4d:"A live Arabic news site: real headlines from 8 sources, auto-updated every 30 minutes, a breaking ticker, live TV channels, dark mode and a share card.",p5t:"Mawj - Live Radio",p5d:"A bilingual Arabic/English radio player: 38 Egyptian, world and Coptic Orthodox stations grouped by type, playing right inside the page with favourites, search and a live waveform.",open:"Open site",code:"Code",play:"Play now",about:"An accountant who started building. I translate, edit video, write code and make AI films. For me an idea starts with motion, and the rest is built around it.",s1:"live projects",s2:"quiz questions",s3:"skills",k1:"Programming",k2:"Video editing",k3:"AI films",k4:"Translation",k5:"Accounting",c1:"Got an idea?",c2:"Let's build it",mail:"Email",foot:"Built with love and motion."},
ar:{nav1:"الأعمال",navV:"فيديوهات",vlead:"أفلام AI ومونتاج من قناتيّ.",v1t:"Three Men, One Map: How Yalta 1945 Carved Up Europe",v1d:"شورت عن مؤتمر يالتا 1945 وإزاي رسم خريطة أوروبا من جديد.",v2t:"Yalta 1945 vs Today: Are We Repeating History?",v2d:"النسخة الطويلة: 1945 والعالم دلوقتي جنب بعض.",v3t:"Sonic Needs $20,000 to Save Baby Sonic!",v3d:"أنيميشن AI: حلقة كاملة بقصة وتصميم صوت.",v4t:"Sonic vs Shadow vs Knuckles vs Tails: The Elemental Tournament",v4d:"أربع شخصيات وأربع عناصر في بطولة واحدة.",v5t:"Shadow Sacrificed Himself to Save Baby Sonic",v5d:"مشهد أنيميشن AI عاطفي بمونتاج وموسيقى.",v6t:"Blue Flash - Sonic & Shadow (8K Epic Animation Music Video)",v6d:"أنيميشن AI على شكل فيديو كليب بمونتاج سريع.",nav2:"عني",nav3:"تواصل",eye:"مطوّر ومصمم ومونتير",h1:"أبني مواقع <g>بتتحرك</g> وبتفضل في الذاكرة",lead:"خمس مشاريع حقيقية شغّالة دلوقتي: مكتبة صوتيات، مطعم أونلاين، مسابقة تفاعلية، موقع أخبار مباشر، وراديو بيبث 38 إذاعة. كلها بحركة وتفاصيل من الصفر.",cta1:"شوف الأعمال",cta2:"كلمني",p1t:"مكتبة الصوتيات القبطية",p1d:"مكتبة ألحان وترانيم بمشغّل صوت، انترو سينمائي بصليب مضيء، وتجربة مصممة للموبايل أولاً.",p2t:"كوبا برجر",p2d:"موقع طلبات لمطعم: منيو بالصور، سلة، طلب من الموقع، إيميل فوري للمالك بلينك تأكيد، لوحة تحكم للمالك، متابعة الطلب بالموبايل والكود، وفيديو انترو.",p2tag:"اطلب أونلاين",p3t:"من سيربح الملكوت؟",p3d:"مسابقة بـ166 سؤال في 4 أقسام و3 مستويات، إجابات متحركة وشرح ومصدر، ألقاب ونتيجة بكونفيتي.",p4t:"في لحظة",p4d:"موقع أخبار عربي مباشر: أخبار حقيقية من 8 مصادر بتتحدث لوحدها كل 30 دقيقة، شريط عاجل، قنوات بث مباشر، وضع ليلي وكارت مشاركة بصورة.",p5t:"موج — راديو مباشر",p5d:"مشغّل راديو بالعربي والإنجليزي: 38 إذاعة مصرية وعالمية وقبطية أرثوذكسية مقسّمة بالنوع، بتشتغل جوه الصفحة نفسها، مع مفضلة وبحث وموجة متحركة.",open:"افتح الموقع",code:"الكود",play:"العب الآن",about:"محاسب بدأ يبني. بترجم، بعمل مونتاج، بكتب كود، وبصنع أفلام بالذكاء الاصطناعي. الفكرة عندي بتبدأ بحركة، والباقي بيتبني حواليها.",s1:"مشاريع شغّالة",s2:"سؤال في المسابقة",s3:"مهارات",k1:"برمجة",k2:"مونتاج",k3:"أفلام AI",k4:"ترجمة",k5:"حسابات",c1:"عندك فكرة؟",c2:"خلّينا نبنيها",mail:"إيميل",foot:"اتبنى بالحب والحركة."},
fr:{nav1:"Projets",navV:"Vidéos",vlead:"Films IA et montage de mes deux chaînes.",v1t:"Three Men, One Map: How Yalta 1945 Carved Up Europe",v1d:"Un short sur la conférence de Yalta et le redécoupage de l'Europe.",v2t:"Yalta 1945 vs Today: Are We Repeating History?",v2d:"La version longue : 1945 et le monde d'aujourd'hui, côte à côte.",v3t:"Sonic Needs $20,000 to Save Baby Sonic!",v3d:"Animation IA : un épisode complet avec design sonore.",v4t:"Sonic vs Shadow vs Knuckles vs Tails: The Elemental Tournament",v4d:"Quatre personnages, quatre éléments, un tournoi.",v5t:"Shadow Sacrificed Himself to Save Baby Sonic",v5d:"Une scène d'animation IA émotionnelle, montée et mise en musique.",v6t:"Blue Flash - Sonic & Shadow (8K Epic Animation Music Video)",v6d:"Une animation IA façon clip, au montage rapide.",nav2:"À propos",nav3:"Contact",eye:"Développeur · Designer · Monteur vidéo",h1:"Je crée des sites qui <g>bougent</g> et restent en mémoire",lead:"Cinq vrais projets en ligne : une bibliothèque audio, un restaurant en ligne, un quiz interactif, un site d'actualités en direct et un lecteur radio de 38 stations. Tout est animé et conçu de zéro.",cta1:"Voir les projets",cta2:"Me contacter",p1t:"Bibliothèque audio copte",p1d:"Une bibliothèque d'hymnes et de chants avec lecteur audio, une intro cinématique avec une croix lumineuse, pensée d'abord pour le mobile.",p2t:"Cuba Burger",p2d:"Un site de commande pour un restaurant : menu photo, panier, commande sur le site, e-mail instantané au propriétaire avec confirmation en un clic, tableau de bord, suivi par téléphone + code et vidéo d'intro.",p2tag:"Commander en ligne",p3t:"Qui gagnera le Royaume ?",p3d:"Un quiz de 166 questions en 4 sections et 3 niveaux, réponses animées avec explications et sources, titres et résultat avec confettis.",p4t:"Fi Lahza - L'info en un instant",p4d:"Un site d'actualités arabes en direct : de vrais titres de 8 sources, mis à jour toutes les 30 minutes, bandeau urgent, chaînes en direct, mode sombre et carte de partage.",p5t:"Mawj - Radio en direct",p5d:"Un lecteur radio bilingue arabe/anglais : 38 stations égyptiennes, internationales et coptes orthodoxes classées par genre, lues directement dans la page, avec favoris, recherche et onde animée.",open:"Ouvrir le site",code:"Code",play:"Jouer",about:"Un comptable qui s'est mis à créer. Je traduis, je monte des vidéos, j'écris du code et je réalise des films IA. Pour moi, une idée commence par le mouvement, le reste se construit autour.",s1:"projets en ligne",s2:"questions du quiz",s3:"compétences",k1:"Programmation",k2:"Montage vidéo",k3:"Films IA",k4:"Traduction",k5:"Comptabilité",c1:"Une idée ?",c2:"Construisons-la",mail:"E-mail",foot:"Créé avec passion et mouvement."}
};

// video cards: click to load the YouTube player in place
$$('.vthumb').forEach(function(btn){btn.addEventListener('click',function(){
  var id=btn.dataset.yt;if(!id)return;
  var f=document.createElement('iframe');
  f.src='https://www.youtube-nocookie.com/embed/'+id+'?autoplay=1&rel=0';
  f.allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
  f.allowFullscreen=true;f.title='YouTube video';
  btn.innerHTML='';btn.appendChild(f);btn.classList.add('loaded');
})});

var DIR={en:'ltr',ar:'rtl',fr:'ltr'};
function setLang(l){var d=T[l];document.documentElement.lang=l;document.documentElement.dir=DIR[l];try{sessionStorage.setItem('lang',l)}catch(e){}
  $$('[data-i]').forEach(function(e){e.textContent=d[e.dataset.i]});
  var h=$('#h1');h.innerHTML=d.h1.replace(/<g>(.*?)<\/g>/,'<span class="grad">$1</span>');
  var out=[];(function walk(n,cls){n.childNodes.forEach(function(c){if(c.nodeType===3){c.textContent.split(/\s+/).filter(Boolean).forEach(function(w){out.push([w,cls])})}else walk(c,c.className)})})(h,'');
  h.innerHTML=out.map(function(o,i){return '<span class="word"><i class="'+o[1]+'" style="transition-delay:'+(0.9+i*0.12)+'s">'+o[0]+'</i></span> '}).join('')}
var started=false;
function enter(l){if(started)return;started=true;setLang(l);$('#lang').classList.remove('show');
  document.body.classList.remove('loading');document.body.classList.add('ready');
  $$('.hero .rv').forEach(function(e,i){setTimeout(function(){e.classList.add('in')},1400+i*180)})}
$$('.lg-b').forEach(function(b){b.addEventListener('click',function(){enter(b.dataset.l)})});
$('#swl').addEventListener('click',function(){var o=['en','ar','fr'],c=document.documentElement.lang;setLang(o[(o.indexOf(c)+1)%3])});
setLang('ar');
// loader
var n=0,ldn=$('#ldn'),bar=$('#ldbar');
var fast=/[?&]t=1/.test(location.search);if(fast)n=99;
var t=setInterval(function(){n+=Math.ceil(Math.random()*7);if(n>=100){n=100;clearInterval(t);setTimeout(function(){$('#loader').style.opacity=0;$('#lang').classList.add('show');var q=/[?&]l=(en|ar|fr)/.exec(location.search);if(q)enter(q[1])},300)}
  ldn.textContent=n;bar.style.width=n+'%'},45);
// reveal
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');if(e.target.querySelector('[data-n]'))count(e.target);io.unobserve(e.target)}})},{threshold:.15});
$$('.rv').forEach(function(e){if(!e.closest('.hero'))io.observe(e)});
function count(box){$$('[data-n]',box).forEach(function(b){var to=+b.dataset.n,s=performance.now();(function f(now){var p=Math.min(1,(now-s)/1500);b.textContent=Math.round(to*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f)})(s)})}
// progress + parallax
var prog=$('#progress'),orb=$('.orbit');
addEventListener('scroll',function(){var h=document.documentElement;prog.style.width=(scrollY/(h.scrollHeight-innerHeight)*100)+'%';
  if(orb)orb.style.transform='translateY('+(scrollY*.25)+'px)';
  $$('.shot').forEach(function(s){var r=s.getBoundingClientRect();s.style.setProperty('--py',((r.top-innerHeight/2)*-.06)+'px');s.firstElementChild.style.marginTop=((r.top-innerHeight/2)*-.05)+'px'})},{passive:true});
// cursor
var cur=$('#cursor'),dot=$('#cursor-dot'),x=0,y=0,cx=0,cy=0;
if(matchMedia('(hover:hover) and (pointer:fine)').matches){
  addEventListener('mousemove',function(e){x=e.clientX;y=e.clientY;document.body.classList.add('has-cursor');dot.style.transform='translate('+x+'px,'+y+'px)'});
  (function l(){cx+=(x-cx)*.16;cy+=(y-cy)*.16;cur.style.transform='translate('+cx+'px,'+cy+'px)';requestAnimationFrame(l)})();
  $$('a,.btn,.skills span').forEach(function(a){a.addEventListener('mouseenter',function(){cur.classList.add('big')});a.addEventListener('mouseleave',function(){cur.classList.remove('big')})});
  // magnetic
  $$('.mag').forEach(function(m){m.addEventListener('mousemove',function(e){var r=m.getBoundingClientRect();m.style.transform='translate('+((e.clientX-r.left-r.width/2)*.25)+'px,'+((e.clientY-r.top-r.height/2)*.35)+'px)'});m.addEventListener('mouseleave',function(){m.style.transform=''})});
}
// tilt (mouse + touch + gyro-free)
$$('.tilt').forEach(function(s){var p=s.firstElementChild;
  function mv(cx,cy){var r=s.getBoundingClientRect(),dx=(cx-r.left)/r.width-.5,dy=(cy-r.top)/r.height-.5;p.style.transform='rotateY('+(-dx*28)+'deg) rotateX('+(dy*22)+'deg)'}
  s.addEventListener('mousemove',function(e){mv(e.clientX,e.clientY)});
  s.addEventListener('touchmove',function(e){mv(e.touches[0].clientX,e.touches[0].clientY)},{passive:true});
  ['mouseleave','touchend'].forEach(function(ev){s.addEventListener(ev,function(){p.style.transform=''})})});
// particles canvas, reacting to pointer/touch
var cv=$('#fx'),g=cv.getContext('2d'),W,H,P=[],mx=-999,my=-999;
function rs(){W=cv.width=innerWidth;H=cv.height=innerHeight}rs();addEventListener('resize',rs);
for(var i=0;i<(innerWidth<600?45:90);i++)P.push({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.3,vy:-Math.random()*.5-.1,r:Math.random()*1.8+.4,c:Math.random()<.5?'255,200,97':'255,95,162'});
function pt(e){var q=e.touches?e.touches[0]:e;mx=q.clientX;my=q.clientY}
addEventListener('mousemove',pt);addEventListener('touchmove',pt,{passive:true});
addEventListener('touchstart',function(e){pt(e);var q=e.touches[0],r=document.createElement('i');r.className='ripple';r.style.left=q.clientX+'px';r.style.top=q.clientY+'px';document.body.appendChild(r);setTimeout(function(){r.remove()},800)},{passive:true});
addEventListener('click',function(e){if(e.pointerType==='touch')return;var r=document.createElement('i');r.className='ripple';r.style.left=e.clientX+'px';r.style.top=e.clientY+'px';document.body.appendChild(r);setTimeout(function(){r.remove()},800)});
(function d(){g.clearRect(0,0,W,H);P.forEach(function(p){var dx=p.x-mx,dy=p.y-my,dd=dx*dx+dy*dy;if(dd<14000){var f=(1-dd/14000)*2.2,m=Math.sqrt(dd)||1;p.x+=dx/m*f;p.y+=dy/m*f}
  p.x+=p.vx;p.y+=p.vy;if(p.y<-5){p.y=H+5;p.x=Math.random()*W}if(p.x<-5)p.x=W+5;if(p.x>W+5)p.x=-5;
  g.beginPath();g.arc(p.x,p.y,p.r,0,6.3);g.fillStyle='rgba('+p.c+',.8)';g.shadowBlur=8;g.shadowColor='rgba('+p.c+',1)';g.fill()});requestAnimationFrame(d)})();
})();
