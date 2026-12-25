/* Kasua website: menu, suspects, tomato game, prices, weekly planner, seller score, message starters.
   Each part runs only on the page that has it. */
(function(){
  var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};

  var nav=$('.nav'),bg=$('.burger');
  function bar(){nav.classList.toggle('on',scrollY>40)}
  addEventListener('scroll',bar,{passive:true});bar();
  function menu(o){nav.classList.toggle('open',o);bg.setAttribute('aria-expanded',o);bg.textContent=o?'Close':'Menu'}
  bg.onclick=function(){menu(!nav.classList.contains('open'))};
  addEventListener('keydown',function(e){if(e.key==='Escape')menu(false)});

  var sus=$$('.suspects button'),ver=$('.verdict');
  var lines=['','One down. Keep going.','Two. This was not a one person job.','Three. Somebody is still smiling.','Case closed. All four did it. Give us the market run and take your Saturday back.'];
  sus.forEach(function(b){b.onclick=function(){
    b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');
    ver.textContent=lines[sus.filter(function(x){return x.getAttribute('aria-pressed')==='true'}).length];
  }});

  var tray=$('.tray');if(tray)(function(){
  var count=$('.count'),again=$('.again'),PICK=5,BAD=4,picked,bad;
  function pic(n,c){return '<img class="'+c+'" src="assets/brand/tomato-'+n+'.webp" alt="" draggable="false">'}
  function deal(){
    picked=0;bad=0;again.hidden=true;tray.classList.remove('over');tray.innerHTML='';count.textContent=PICK+' to pick.';
    var set=[];for(var i=0;i<10;i++)set.push(i<BAD);
    for(i=9;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=set[i];set[i]=set[j];set[j]=t}
    set.forEach(function(isBad,i){
      var b=document.createElement('button');b.className='tom';b.type='button';b.setAttribute('aria-label','Tomato '+(i+1));
      b.innerHTML=pic('plain','front')+pic(isBad?'bad':(i%2?'wink':'happy'),'back');
      b.onclick=function(){
        if(b.classList.contains('up')||picked>=PICK)return;
        b.classList.add('up');picked++;if(isBad)bad++;
        b.setAttribute('aria-label','Tomato '+(i+1)+(isBad?', bad':', good'));
        if(picked<PICK){count.textContent=(isBad?'Ah. That one was lying. ':'Good one. ')+(PICK-picked)+' to pick.';return}
        tray.classList.add('over');
        $$('.tom',tray).forEach(function(x){x.disabled=true;x.classList.add('show')});
        count.textContent=bad?('You took home '+bad+' bad '+(bad>1?'ones':'one')+'. Our job is to turn every one over before it gets to you.'):'Five good ones. You have market eyes. Come and work for us.';
        again.hidden=false;
      };
      tray.appendChild(b);
    });
  }
  again.onclick=function(){deal();$('.tom',tray).focus({preventScroll:true})};deal();
  })();

  var P={tomato:['Tomato basket',2500],tatashe:['Tatashe',1500],rodo:['Rodo',1000],onion:['Onions',1800],chicken:['Whole chicken',6500],efo:['Efo shoko',600],okra:['Okra',900],catfish:['Fresh catfish, 1kg',3500]};
  var M=[['Jollof rice','tomatoBasket.jpg',['tomato','tatashe','rodo','onion']],['Chicken stew','stew.jpg',['tomato','tatashe','rodo','onion','chicken']],['Efo riro','efo.jpg',['efo','tatashe','rodo','onion']],['Okra soup','okra.jpg',['okra','rodo','onion','catfish']]];
  var pots=$('.cook .pots'),slip=$('.slip'),dish=$('.dish img'),N=function(n){return '₦'+n.toLocaleString('en-NG')};
  function cook(i,first){
    var m=M[i],sum=0;
    slip.innerHTML=m[2].map(function(k){sum+=P[k][1];return '<div><span>'+P[k][0]+'</span><span>'+N(P[k][1])+'</span></div>'}).join('')+'<div class="sum"><span>'+m[0]+'</span><span>'+N(sum)+'</span></div>';
    $$('button',pots).forEach(function(b,j){b.setAttribute('aria-pressed',i===j)});
    dish.src='assets/images/'+m[1];if(!first){dish.classList.remove('in');void dish.offsetWidth;dish.classList.add('in')}
  }
  if(pots){M.forEach(function(m,i){var b=document.createElement('button');b.type='button';b.textContent=m[0];b.onclick=function(){cook(i)};pots.appendChild(b)});cook(0,true)}

  if(pots)addEventListener('load',function(){M.forEach(function(m){new Image().src='assets/images/'+m[1]})});

  /* one-of-many buttons */
  function choose(box,cb){var bs=$$('button',box);bs.forEach(function(b,i){b.onclick=function(){bs.forEach(function(x){x.setAttribute('aria-pressed',x===b)});cb(b,i)}})}

  /* market list, read from the same catalogue as the app */
  var goods=$('.goods');
  if(goods)addEventListener('DOMContentLoaded',function(){
    var box=$('.filters'),F=[['Everything fresh',''],['Stew base','stew'],['Soup greens','greens'],['Vegetables','veg'],['Roots','roots'],['Fruit','fruit'],['Protein','protein'],['Kits','kits'],['Pantry','pantry']];
    function show(c){
      var go=function(){goods.innerHTML=KASU.PRODUCTS.filter(function(p){return c?p.cat===c:p.cat!=='pantry'}).map(function(p){
        var g=p.soon||p.sealed;
        return '<li><div class="pic">'+(g?KI.icon(p.glyph)+(p.soon?'<small>Photo coming</small>':''):'<img src="assets/images/'+p.img+'" alt="" loading="lazy">')+'</div><div class="t"><span>'+p.name+'</span><span>'+N(p.price)+'</span></div><p>'+p.unit+'</p></li>'}).join('')};
      if(document.startViewTransition&&!matchMedia('(prefers-reduced-motion:reduce)').matches&&goods.innerHTML)document.startViewTransition(go);else go();
    }
    box.innerHTML=F.map(function(f,i){return '<button type="button" aria-pressed="'+(!i)+'">'+f[0]+'</button>'}).join('');
    choose(box,function(b,i){show(F[i][1])});show('');
  });

  /* weekly basket */
  var tick=$('.ticket');
  if(tick){
    var K={stew:['Stew base',6300,6800],soup:['Soup greens',2300,2500]},D={Mon:'Monday',Wed:'Wednesday',Fri:'Friday',Sat:'Saturday'},kit='stew',day='Wed';
    var draw=function(first){var k=K[kit];tick.innerHTML='<b>'+k[0]+', every '+D[day]+'.</b><p>We will shop for it, check it, and bring it. You just open the door.</p><div class="cost"><span>Sample price a week<br><s>'+N(k[2])+'</s></span><strong>'+N(k[1])+'</strong></div><a class="btn" href="app.html#/buy/packages">Try it in the demo</a>';
      if(!first){tick.classList.remove('swap');void tick.offsetWidth;tick.classList.add('swap')}};
    choose($('.kits'),function(b){kit=b.dataset.kit;draw()});choose($('.days'),function(b){day=b.textContent;draw()});draw(true);
  }

  /* seller score */
  var rej=$('#rej');
  if(rej){
    var face=$('.face img'),out=$('output'),call=$('.call'),mood='';['happy','wink','bad'].forEach(function(m){new Image().src='assets/brand/tomato-'+m+'.webp'});
    var move=function(){var v=+rej.value,m=v<8?'happy':v<15?'wink':'bad';
      out.textContent=v+' sent back out of 100';if(m!==mood){mood=m;face.src='assets/brand/tomato-'+m+'.webp'}
      face.style.transform='rotate('+(v-6)*1.6+'deg) scale('+(1.05-v*.008)+')';
      call.textContent=v<8?'Excellent. This seller gets our biggest orders.':v<15?'We will talk. There is still time to fix it.':'Two weeks like this and we stop buying. Same rule for everybody.'};
    rej.oninput=move;move();
  }

  /* message starters */
  var said=$('.copied');
  if(said)$$('.lines button').forEach(function(b){b.onclick=function(){
    var tx=b.textContent,ok=function(){$$('.lines button').forEach(function(x){x.classList.toggle('done',x===b)});said.textContent='Copied. Now paste it in our Instagram chat.'},no=function(){said.textContent='Copying did not work here. Press and hold the text instead.'};
    if(navigator.clipboard)navigator.clipboard.writeText(tx).then(ok,no);else no();
  }});
})();
