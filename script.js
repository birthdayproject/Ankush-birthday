const IMGS=["images/photo1.jpg","images/photo2.jpg","images/photo3.jpg","images/photo4.jpg","images/photo5.jpg"];
const $=s=>document.querySelector(s);
const slides=[...document.querySelectorAll('.slide')];
let cur=0;const hooks={};
function go(i){slides[cur].classList.remove('active');cur=i;slides[i].classList.add('active');slides[i].scrollTop=0;hooks[i]&&hooks[i]()}
function rnd(a,b){return a+Math.random()*(b-a)}

/* floating hearts background */
(function(){const r=$('#rain'),e=['💗','💖','💕','🌸','✨','🧸','🎀','💝','🩷','🎈'];
for(let i=0;i<22;i++){const s=document.createElement('span');s.textContent=e[i%e.length];s.style.left=rnd(0,96)+'%';s.style.fontSize=rnd(16,34)+'px';s.style.animationDuration=rnd(8,16)+'s';s.style.animationDelay=(-rnd(0,16))+'s';r.appendChild(s)}})();

/* teddy */
function teddy(o){
  const f=o.fur,f2=o.fur2,d='#4a2a1c';
  const item=o.item==='gift'?`<g><rect x="56" y="132" width="48" height="36" rx="5" fill="#ff5a9a"/><rect x="75" y="132" width="10" height="36" fill="#ffd45e"/><rect x="52" y="124" width="56" height="14" rx="4" fill="#ff7eb3"/><rect x="75" y="124" width="10" height="14" fill="#ffd45e"/><path d="M80 124c-14-16-26-2-13 2zM80 124c14-16 26-2 13 2z" fill="#ffc83d"/></g>`:
  o.item==='cake'?`<g><ellipse cx="80" cy="168" rx="34" ry="6" fill="#fff"/><rect x="54" y="148" width="52" height="20" rx="5" fill="#6b3a22"/><rect x="60" y="134" width="40" height="16" rx="5" fill="#fff6d6"/><rect x="77" y="120" width="6" height="15" fill="#ff7eb3"/><path d="M80 108c5 5 5 9 0 12-5-3-5-7 0-12z" fill="#ffb02e"/><circle cx="68" cy="158" r="2.5" fill="#ff5a9a"/><circle cx="92" cy="158" r="2.5" fill="#ff5a9a"/></g>`:'';
  return `<svg class="ted ${o.cls||''}" viewBox="0 0 160 190" width="${o.w||130}" aria-hidden="true">
  <circle cx="44" cy="38" r="17" fill="${f}"/><circle cx="44" cy="38" r="9" fill="${f2}"/><circle cx="116" cy="38" r="17" fill="${f}"/><circle cx="116" cy="38" r="9" fill="${f2}"/>
  <ellipse cx="52" cy="176" rx="17" ry="11" fill="${f}"/><ellipse cx="108" cy="176" rx="17" ry="11" fill="${f}"/>
  <ellipse cx="80" cy="140" rx="38" ry="40" fill="${f}"/><ellipse cx="80" cy="148" rx="24" ry="26" fill="${f2}"/>
  <ellipse class="arm" cx="38" cy="124" rx="12" ry="24" fill="${f}" transform="rotate(25 38 124)"/>
  <ellipse class="arm r" cx="122" cy="124" rx="12" ry="24" fill="${f}" transform="rotate(-25 122 124)"/>
  <circle cx="80" cy="72" r="41" fill="${f}"/>
  <ellipse cx="80" cy="86" rx="18" ry="14" fill="${f2}"/><ellipse cx="80" cy="80" rx="6.5" ry="4.5" fill="${d}"/>
  <path d="M80 85v5M80 90q-6 6-12 1M80 90q6 6 12 1" fill="none" stroke="${d}" stroke-width="2.2" stroke-linecap="round"/>
  <circle cx="65" cy="64" r="4.5" fill="${d}"/><circle cx="95" cy="64" r="4.5" fill="${d}"/><circle cx="66.5" cy="62.5" r="1.5" fill="#fff"/><circle cx="96.5" cy="62.5" r="1.5" fill="#fff"/>
  <circle cx="53" cy="80" r="6.5" fill="#ff7aa8" opacity=".55"/><circle cx="107" cy="80" r="6.5" fill="#ff7aa8" opacity=".55"/>
  <path d="M80 114l-14-8v16zM80 114l14-8v16z" fill="${o.bow}"/><circle cx="80" cy="114" r="4" fill="${o.bow}"/>
  ${o.hat?`<polygon points="60,40 100,40 80,2" fill="${o.hat}"/><circle cx="72" cy="28" r="3" fill="#fff"/><circle cx="86" cy="20" r="3" fill="#fff"/><circle cx="80" cy="3" r="5.5" fill="#ffd45e"/>`:''}
  ${item}</svg>`}
const MALE={fur:'#b9774a',fur2:'#f0c9a0',bow:'#3b82f6',hat:'#ff5a9a'};
const FEM={fur:'#e6b07c',fur2:'#fde6cc',bow:'#ff3d8b',hat:'#8b5cf6'};

/* slide 1: passcode */
(function(){
  const pad=$('#pad'),dots=[...document.querySelectorAll('.dot')];let v='',busy=false;
  ['1','2','3','4','5','6','7','8','9','','0','⌫'].forEach(k=>{
    const b=document.createElement('button');b.className='key';b.textContent=k;b.type='button';
    if(!k){b.style.visibility='hidden';b.disabled=true}
    b.onclick=()=>press(k);pad.appendChild(b)});
  function draw(){dots.forEach((d,i)=>{d.textContent=v[i]?'●':'';d.classList.toggle('on',i===v.length)})}
  function press(k){if(busy)return;$('#err').textContent='';
    if(k==='⌫')v=v.slice(0,-1);else if(v.length<4)v+=k;draw();if(v.length===4)check()}
  function check(){
    if(v==='1702'){busy=true;$('#err').textContent='';
      $('#keyel').classList.add('go');
      setTimeout(()=>$('#lockwrap').classList.add('open'),1500);
      setTimeout(()=>{const r=$('#lockwrap').getBoundingClientRect();for(let i=0;i<26;i++)spark(r.left+r.width/2,r.top+100)},1700);
      setTimeout(()=>go(1),2900);
    }else{$('#err').textContent='Incorrect Passcode 💔';const d=$('#dots');d.classList.add('shake');setTimeout(()=>{d.classList.remove('shake');v='';draw()},500)}
  }
  document.addEventListener('keydown',e=>{if(cur!==0)return;if(/^\d$/.test(e.key))press(e.key);else if(e.key==='Backspace')press('⌫')});
  draw();
})();
function spark(x,y,em){const s=document.createElement('span');s.className='fly';s.textContent=em||['💖','✨','💕','🌸','💗'][Math.floor(Math.random()*5)];
  s.style.left=x+'px';s.style.top=y+'px';s.style.fontSize=rnd(16,30)+'px';$('#app').appendChild(s);
  const a=rnd(0,6.28),d=rnd(60,180);
  s.animate([{transform:'translate(-50%,-50%) scale(.3)',opacity:1},{transform:`translate(calc(-50% + ${Math.cos(a)*d}px),calc(-50% + ${Math.sin(a)*d-40}px)) scale(1.2)`,opacity:0}],{duration:rnd(900,1600),easing:'ease-out'}).onfinish=()=>s.remove()}

/* slide 2: hello */
hooks[1]=function(){
  const st=$('#stage1');if(st.dataset.k)return;st.dataset.k=1;
  const mid=`<div class="mid"><svg viewBox="0 0 84 80" aria-hidden="true"><ellipse cx="42" cy="70" rx="40" ry="8" fill="#fff"/><rect x="8" y="46" width="68" height="24" rx="6" fill="#6b3a22"/><rect x="14" y="30" width="56" height="20" rx="6" fill="#fff6d6"/><rect x="39" y="14" width="6" height="17" fill="#ff7eb3"/><path class="flame" d="M42 2c6 5 6 10 0 13-6-3-6-8 0-13z" fill="#ffb02e"/><circle cx="22" cy="58" r="3" fill="#ff5a9a"/><circle cx="62" cy="58" r="3" fill="#ff5a9a"/></svg></div>`;
  st.innerHTML=teddy({...MALE,w:140,cls:'a'})+mid+teddy({...FEM,w:140,cls:'b'});
  setInterval(()=>{if(cur===1){const r=$('#app').getBoundingClientRect();spark(rnd(30,r.width-30),rnd(80,r.height*.5),['🎉','🎊','🎈','💖','✨','🥳'][Math.floor(Math.random()*6)])}},500);
};
$('#yes').onclick=()=>{for(let i=0;i<20;i++)spark(innerWidth/2,innerHeight*.7);setTimeout(()=>go(2),500)};
(function(){const no=$('#no');
  function run(e){e&&e.preventDefault();no.style.position='fixed';
    const w=no.offsetWidth,h=no.offsetHeight,y=$('#yes').getBoundingClientRect();let x,t,n=0;
    do{x=rnd(10,innerWidth-w-10);t=rnd(70,innerHeight-h-10);n++}while(n<20&&x<y.right+10&&x+w>y.left-10&&t<y.bottom+10&&t+h>y.top-10);
    no.style.left=x+'px';no.style.top=t+'px';no.style.transition='left .25s,top .25s'}
  ['pointerenter','pointerdown','touchstart','mouseover','focus','click'].forEach(ev=>no.addEventListener(ev,run,{passive:false}));
  setInterval(()=>{if(no.style.position==='fixed'&&cur===1&&Math.random()<.5)run()},900);
})();

/* slide 3: balloons */
hooks[2]=function(){
  const f=$('#field');if(f.dataset.k)return;f.dataset.k=1;
  const cols=['linear-gradient(145deg,#ff8aa8,#ee2b57)','linear-gradient(145deg,#8fd6ff,#2b8ee8)','linear-gradient(145deg,#ffe27a,#f5a300)','linear-gradient(145deg,#b6f08a,#33b84d)'];
  const pos=[[6,18],[30,2],[54,22],[76,6]];let popped=0;
  const ws=[...document.querySelectorAll('#words span')];
  cols.forEach((c,i)=>{const b=document.createElement('button');b.className='balloon';b.setAttribute('aria-label','Pop balloon '+(i+1));
    b.style.cssText=`background:${c};left:${pos[i][0]}%;top:${pos[i][1]+10}%;animation-delay:${-i*.7}s;width:${i==3?86:74}px;height:${i==3?106:92}px`;
    b.innerHTML='<i></i>';
    b.onclick=()=>{const r=b.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;b.classList.add('pop');
      const app=$('#app').getBoundingClientRect();
      for(let k=0;k<22;k++){const p=document.createElement('span');p.className='piece';p.style.background=c.match(/#\w+/g)[1];p.style.left=cx-app.left+'px';p.style.top=cy-app.top+'px';$('#app').appendChild(p);
        const a=rnd(0,6.28),d=rnd(40,110);p.animate([{transform:'translate(0,0)',opacity:1},{transform:`translate(${Math.cos(a)*d}px,${Math.sin(a)*d}px)`,opacity:0}],{duration:700,easing:'ease-out'}).onfinish=()=>p.remove()}
      const w=ws[i],wr=w.getBoundingClientRect();
      w.style.opacity=1;
      w.animate([{transform:`translate(${cx-(wr.left+wr.width/2)}px,${cy-(wr.top+wr.height/2)}px) scale(.3)`,opacity:0},{opacity:1,offset:.25},{transform:'none',opacity:1}],{duration:1100,easing:'cubic-bezier(.3,1.3,.5,1)',fill:'backwards'});
      if(++popped===4){setTimeout(()=>{$('#words').classList.add('done');for(let k=0;k<24;k++)spark(innerWidth/2,innerHeight*.78)},1200);setTimeout(()=>go(3),3600)}};
    f.appendChild(b)});
};

/* slide 4: cake */
hooks[3]=function(){
  if(window._cakeInit)return;window._cakeInit=1;let done=false;
  function blow(){if(done)return;done=true;$('#cake').classList.add('out');
    const app=$('#app');const em=['💖','💗','💕','🩷','✨','🎉'],cl=['#ff3d8b','#ffc83d','#3bb3ff','#7ee06a','#b36bff','#ff7a3d'];
    for(let i=0;i<60;i++){setTimeout(()=>{const e=document.createElement('div');
      if(i%2){e.className='card';e.style.background=cl[i%6]}else{e.className='em';e.textContent=em[i%6];e.style.fontSize=rnd(20,34)+'px'}
      e.style.left=rnd(0,96)+'%';e.style.animationDuration=rnd(2.4,4.2)+'s';app.appendChild(e);setTimeout(()=>e.remove(),4600)},i*45)}
    setTimeout(()=>{$('#s3').classList.add('blur');$('#wish').classList.add('show')},1400);
    setTimeout(()=>go(4),4600);}
  $('#tapblow').onclick=blow;
  (async()=>{try{const s=await navigator.mediaDevices.getUserMedia({audio:true});
    const ac=new (window.AudioContext||window.webkitAudioContext)(),an=ac.createAnalyser();an.fftSize=512;ac.createMediaStreamSource(s).connect(an);
    const buf=new Uint8Array(an.fftSize);let hits=0;
    (function loop(){if(done){s.getTracks().forEach(t=>t.stop());return}an.getByteTimeDomainData(buf);
      let m=0;for(const x of buf)m+=Math.abs(x-128);m/=buf.length;hits=m>14?hits+1:Math.max(0,hits-1);if(hits>8)blow();requestAnimationFrame(loop)})();
  }catch(e){}})();
};

/* slide 5: bouquet */
hooks[4]=function(){
  const sv=$('#bouq');if(sv.dataset.k)return;sv.dataset.k=1;
  const rose=(x,y,r,c,c2)=>`<g><circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><circle cx="${x}" cy="${y}" r="${r*.72}" fill="${c2}"/><circle cx="${x}" cy="${y}" r="${r*.45}" fill="${c}"/><path d="M${x-r*.3} ${y}q${r*.3}-${r*.4} ${r*.6} 0q-${r*.2} ${r*.35}-${r*.5} ${r*.1}" fill="none" stroke="${c2}" stroke-width="2" stroke-linecap="round"/><path d="M${x-r*.75} ${y-r*.3}q${r*.2}${r*.9} ${r*1.3} ${r*.8}" fill="none" stroke="#fff" opacity=".25" stroke-width="2"/></g>`;
  const leaf=(x,y,a)=>`<ellipse cx="${x}" cy="${y}" rx="26" ry="10" fill="#3fae5b" transform="rotate(${a} ${x} ${y})"/>`;
  sv.innerHTML=leaf(40,110,-35)+leaf(160,110,35)+leaf(55,70,-60)+leaf(145,70,60)+
  `<path d="M28 128L172 128L112 262L88 262Z" fill="#ffe9f3" stroke="#ffb3d1" stroke-width="3" stroke-linejoin="round"/><path d="M44 134L100 258L88 262L28 128Z" fill="#ff9cc6" opacity=".7"/><path d="M172 128L112 262L100 258L156 134Z" fill="#ffc2dc" opacity=".8"/>`+
  rose(100,62,30,'#e8264f','#c4143a')+rose(58,92,25,'#ff6b9a','#e34a7d')+rose(142,92,25,'#ff4f87','#d9306a')+rose(78,124,22,'#ff9bbd','#f06b96')+rose(124,124,22,'#d81b60','#a8124a')+
  `<path d="M100 210c-22-22-40-4-18 4zM100 210c22-22 40-4 18 4z" fill="#ff3d8b"/><circle cx="100" cy="212" r="7" fill="#e8266f"/><text x="22" y="40" font-size="16">✨</text><text x="162" y="52" font-size="14">✨</text>`;
};
$('#b4').onclick=()=>go(5);

/* slide 6: photos */
(function(){
  const caps=["Happiest birthday my babygirl..","I hope you'll be happy in every phase of ur life..","just don't be afraid of anything becoz I'm here to protect you always 😁","stay positive and spread positivity ✨","and finally \"be you\", be childish, be immature, in front of me..coz I love the way you are!! 🤗"];
  const rot=[-3,2.5,-2,3,-2.5],posn=['50% 40%','50% 40%','50% 38%','50% 35%','50% 45%'];let i=-1;
  function show(){i++;const p=$('#pola');p.style.setProperty('--r',rot[i]+'deg');p.style.animation='none';void p.offsetWidth;p.style.animation='';
    const im=$('#pimg');im.src=IMGS[i];im.style.objectPosition=posn[i];$('#pcap').textContent=caps[i];$('#pnum').textContent=(i+1)+' / 5 💗';
    $('#pnext').textContent=i===4?'Next 💌':'Next 💕'}
  hooks[5]=function(){if(i<0)show()};
  $('#pnext').onclick=()=>{if(i<4)show();else go(6)};
})();

/* slide 7: letter */
(function(){
  const T=`Happy Birthday to the person who has become such a beautiful part of my life. ❤️

I don't know how to put everything I feel for you into words, but I hope you know how special you are to me. You're not just someone I love; you're someone I want to share all my little moments, stupid stories, random thoughts, silly fights and beautiful memories with.

I know we're not perfect. We have our differences, misunderstandings and little arguments, but even after all of that, there's a part of me that keeps choosing you. I hope we never stop learning each other, understanding each other and growing together.

I wish you all the happiness, success, peace and love that this world has to offer. I hope you achieve everything you've ever dreamed of, and I hope I get to be there, cheering for you through every little and big milestone.

And honestly, if there's one thing I want you to remember, it's that you don't always have to be strong around me. You can be silly, vulnerable, emotional, confused or simply yourself. I want you to feel loved even on the days when you don't feel your best.

Maybe pyaar vyaar really is a waste of time, but if it's with you, I wouldn't mind wasting my entire lifetime.

Happy Birthday, my favourite human. Here's to another year of you, another year of us, and countless memories that are yet to be made.

I love you, and I'm so glad our paths crossed. ❤️`;
  let started=false,k=0,timer;
  function finish(){clearInterval(timer);$('#txt').textContent=T;k=T.length;$('#b6').hidden=false;const p=$('#paper');p.scrollTop=p.scrollHeight}
  hooks[6]=function(){if(started)return;started=true;
    $('#tl').innerHTML=teddy({...MALE,w:62,hat:null});$('#tr').innerHTML=teddy({...FEM,w:62,hat:null});
    const t=$('#txt');timer=setInterval(()=>{k++;t.innerHTML='';t.append(T.slice(0,k));const c=document.createElement('span');c.className='caret';t.append(c);
      const p=$('#paper');p.scrollTop=p.scrollHeight;if(k>=T.length)finish()},28);};
  $('#paper').addEventListener('click',()=>{if(k<T.length)finish()});
  $('#b6').onclick=()=>go(7);
})();

/* slide 8: gift */
(function(){let open=false;
  $('#pair').innerHTML=teddy({...MALE,w:112,hat:'#ff5a9a',item:'gift'})+teddy({...FEM,w:112,hat:'#8b5cf6',item:'cake',cls:'b'});
  $('#gift').onclick=()=>{if(open)return;open=true;$('#gift').classList.add('opened');$('#tapsub').hidden=true;
    const r=$('#gift').getBoundingClientRect();
    for(let i=0;i<30;i++)spark(r.left+r.width/2,r.top+r.height/3);
    setTimeout(()=>{$('#gift').hidden=true;$('#reveal').classList.add('show');
      let n=0;const iv=setInterval(()=>{spark(rnd(20,innerWidth-20),rnd(60,innerHeight*.8),['🎉','💖','🎈','✨','🥳','💕'][n%6]);if(++n>60)clearInterval(iv)},180)},800)};
})();
