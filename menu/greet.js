/* Cute chibi น้องโกโก้ from the 26 Dec photos: pale pink face, dark crown cap with a thin
   stripe down the forehead, cream/ash fluffy fur, big round ears, amber eyes. */
function coco(o){
  o=Object.assign({pose:'wai',eyes:'open',tilt:0,id:'a',blink:0,wave:0,tail:0,br:0,hy:0,hp:1,qr:0,qrsrc:'',qx:640},o);var I=o.id;
  var sd=11;function R(){sd=(sd*16807)%2147483647;return sd/2147483647}
  function fluff(cx,cy,rx,ry,n,amp){var d='';for(var i=0;i<=n;i++){var a=i/n*6.2832,a2=(i+.5)/n*6.2832;
    var x=cx+Math.cos(a)*rx,y=cy+Math.sin(a)*ry,xm=cx+Math.cos(a2)*(rx+amp),ym=cy+Math.sin(a2)*(ry+amp);
    d+=(i?'Q'+xm.toFixed(1)+' '+ym.toFixed(1)+' ':'M')+x.toFixed(1)+' '+y.toFixed(1)}return d+'Z'}
  function hairs(cx,cy,rx,ry,n,col,len){var d='';for(var i=0;i<n;i++){var a=R()*6.2832,x=cx+Math.cos(a)*rx,y=cy+Math.sin(a)*ry,l=len*(.5+R()*.6),g=a+(R()-.5)*.5;
    d+='M'+x.toFixed(1)+' '+y.toFixed(1)+'l'+(Math.cos(g)*l).toFixed(1)+' '+(Math.sin(g)*l).toFixed(1)}
    return '<path d="'+d+'" stroke="'+col+'" stroke-width="2.2" stroke-linecap="round" fill="none"/>'}
  var FUR='#efe7da',FUR2='#d8ccbb',SK='#f8ddd6',SK2='#efc3b8',CAP='#3b2b24',BODY='url(#b'+I+')',ARM='#6a4c3c',ARM2='#4d3528',HAND='#5a3e30';
  var defs='<defs><radialGradient id="h'+I+'" cx=".45" cy=".35" r=".75"><stop offset="0" stop-color="#fbf6ee"/><stop offset="1" stop-color="#dcd0bf"/></radialGradient>'
   +'<radialGradient id="b'+I+'" cx=".5" cy=".3" r=".8"><stop offset="0" stop-color="#d2b48e"/><stop offset="1" stop-color="#9a7656"/></radialGradient>'
   +'<radialGradient id="i'+I+'" cx=".5" cy=".62" r=".62"><stop offset="0" stop-color="#e0953c"/><stop offset=".7" stop-color="#9a4f1c"/><stop offset="1" stop-color="#5a2a0e"/></radialGradient>'
   +'<linearGradient id="ap'+I+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8e1b2a"/><stop offset="1" stop-color="#560913"/></linearGradient>'
   +'<radialGradient id="sk'+I+'" cx=".5" cy=".4" r=".7"><stop offset="0" stop-color="#fde9e3"/><stop offset="1" stop-color="#f1cbc0"/></radialGradient><filter id="sf'+I+'" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="2.5"/></filter></defs>';
  var s=defs+'<ellipse cx="300" cy="705" rx="150" ry="14" fill="#000" opacity=".28"/>';
  // tail
  var tw=Math.sin(o.tail)*18,tw2=Math.cos(o.tail*1.3)*10;s+='<path d="M380 650C470 660 '+(520+tw)+' '+(600+tw2)+' '+(500+tw)+' '+(540+tw2)+'C'+(485+tw*1.2)+' 495 '+(440+tw*1.4)+' 500 '+(445+tw*1.3)+' 530C'+(450+tw)+' 560 '+(480+tw)+' 560 '+(478+tw)+' 535" fill="none" stroke="'+ARM2+'" stroke-width="26" stroke-linecap="round"/>';
  // legs + feet
  s+='<ellipse cx="228" cy="655" rx="58" ry="46" fill="'+ARM+'"/><ellipse cx="372" cy="655" rx="58" ry="46" fill="'+ARM+'"/>'
   +'<ellipse cx="215" cy="690" rx="40" ry="18" fill="'+HAND+'"/><ellipse cx="385" cy="690" rx="40" ry="18" fill="'+HAND+'"/>';
  s+='<g transform="translate(300 700) scale('+(1+o.br*.006)+' '+(1+o.br*.018)+') translate(-300 -700)">';
  // body
  s+='<path d="M300 455C385 455 410 530 410 600C410 665 365 700 300 700S190 665 190 600C190 530 215 455 300 455Z" fill="'+BODY+'"/>'
   +hairs(300,580,105,118,160,'#b8946e',10)
   +'<ellipse cx="300" cy="512" rx="62" ry="46" fill="'+FUR+'"/>'
  // apron
   +'<path d="M238 540H362L380 668Q300 690 220 668Z" fill="url(#ap'+I+')"/><path d="M226 656Q300 676 374 656" fill="none" stroke="#d9b36a" stroke-width="3"/>'
   +'<path d="M244 545L236 500M356 545L364 500" stroke="#6b0f1a" stroke-width="9" stroke-linecap="round"/>'
   +'<path d="M300 640V606M300 622l-11-9M300 616l11-9" stroke="#e2bd72" stroke-width="3.5" stroke-linecap="round" fill="none"/>'
   +'<circle cx="300" cy="594" r="12" fill="#e2bd72"/><circle cx="286" cy="601" r="9" fill="#e2bd72"/><circle cx="314" cy="601" r="9" fill="#e2bd72"/>';
  // arms per pose
  function arm(path){return '<path d="'+path+'" fill="none" stroke="'+ARM+'" stroke-width="40" stroke-linecap="round"/>'}
  function paw(x,y,r){return '<circle cx="'+x+'" cy="'+y+'" r="'+(r||24)+'" fill="'+HAND+'"/>'}
  if(o.pose=='wai'){s+=arm('M215 510C200 560 240 590 288 560')+arm('M385 510C400 560 360 590 312 560')
     +'<path d="M282 585C270 560 278 520 300 508C322 520 330 560 318 585Z" fill="'+HAND+'"/><path d="M300 512V584" stroke="#3e2a20" stroke-width="2"/>';}
  if(o.pose=='wave'){s+=arm('M212 512C190 570 230 610 278 600')+paw(282,598)
     +'<g transform="rotate('+o.wave+' 392 505)">'+arm('M388 505C440 490 478 440 482 392')
     +'<g transform="translate(486 362) rotate(14)"><ellipse rx="30" ry="34" fill="'+HAND+'"/>'
     +[-20,-7,7,20].map(function(x){return '<rect x="'+(x-6)+'" y="-66" width="12" height="40" rx="6" fill="'+HAND+'"/>'}).join('')
     +'<rect x="22" y="-14" width="12" height="34" rx="6" fill="'+HAND+'" transform="rotate(-50 28 0)"/></g></g>'
     +'<path d="M530 320q16 8 18 26M542 298q24 12 28 42" stroke="#e2bd72" stroke-width="4" fill="none" stroke-linecap="round"/>';}
  if(o.pose=='heart'){s+=arm('M212 510C200 560 230 590 262 585')+arm('M388 510C400 560 370 590 338 585')
     +'<g transform="translate(300 580) scale('+o.hp+') translate(-300 -580)"><path d="M300 640C250 610 228 585 228 560C228 538 246 524 266 524C282 524 294 534 300 546C306 534 318 524 334 524C354 524 372 538 372 560C372 585 350 610 300 640Z" fill="#c9a24e" stroke="#f3d98f" stroke-width="4"/>'
     +'<path d="M262 548q8-10 20-8" stroke="#fff3cc" stroke-width="5" stroke-linecap="round" fill="none" opacity=".8"/></g>'
     +paw(250,582,22)+paw(350,582,22);}
  s+='</g><ellipse cx="300" cy="'+(470-o.br*6)+'" rx="80" ry="30" fill="#ddd0bd"/>';
  // head group
  s+='<g transform="translate(0 '+(34+o.hy-o.br*6)+') rotate('+o.tilt+' 300 430)">';
  // ears
  [[-1,150],[1,450]].forEach(function(e){s+='<ellipse cx="'+e[1]+'" cy="262" rx="52" ry="58" fill="'+FUR2+'"/><ellipse cx="'+(e[1]-e[0]*4)+'" cy="264" rx="32" ry="38" fill="'+SK2+'"/><path d="M'+(e[1]-e[0]*12)+' 250q'+(e[0]*10)+' 14 0 30" stroke="#d9a395" stroke-width="5" fill="none" stroke-linecap="round"/>'});
  // fluffy head
  s+='<path d="'+fluff(300,280,168,150,34,13)+'" fill="url(#h'+I+')"/>'+hairs(300,280,168,150,110,'#e6dccd',8)+hairs(300,280,150,135,70,'#d7cab8',7);
  // dark crown cap with stripe
  s+='<path d="M196 196C214 146 254 124 300 124S386 146 404 196C376 180 346 180 320 192L306 262Q300 274 294 262L280 192C254 180 224 180 196 196Z" fill="'+CAP+'" filter="url(#sf'+I+')"/>';
  // face mask
  s+='<path d="M300 250C322 228 372 226 392 262C410 296 396 330 372 346C360 384 330 402 300 402S240 384 228 346C204 330 190 296 208 262C228 226 278 228 300 250Z" fill="url(#sk'+I+')"/>';
  s+='<path d="M300 252L296 300" stroke="'+CAP+'" stroke-width="5" stroke-linecap="round" opacity=".55"/>';
  // eyes
  function eye(x){if(o.eyes!='happy'&&o.blink>.5)return '<path d="M'+(x-30)+' 296Q'+x+' 312 '+(x+30)+' 296" stroke="#3b1d12" stroke-width="7" stroke-linecap="round" fill="none"/>';if(o.eyes=='happy')return '<path d="M'+(x-26)+' 300Q'+x+' 268 '+(x+26)+' 300" stroke="#3b1d12" stroke-width="8" stroke-linecap="round" fill="none"/>';
    return '<g transform="translate('+x+' 296)"><circle r="37" fill="#3b1d12"/><circle r="33" fill="url(#i'+I+')"/><circle r="17" fill="#1a0c06"/><circle cx="11" cy="-13" r="11" fill="#fff"/><circle cx="-12" cy="12" r="5" fill="#fff" opacity=".9"/><circle cx="14" cy="10" r="3" fill="#fff" opacity=".7"/></g>'}
  s+=eye(252)+eye(348);
  // brows (light)
  s+='<path d="M224 250q24-12 46-4M330 246q22-8 46 4" stroke="#c99a8c" stroke-width="5" stroke-linecap="round" fill="none"/>';
  // blush
  s+='<ellipse cx="222" cy="348" rx="22" ry="12" fill="#f28d8d" opacity=".55"/><ellipse cx="378" cy="348" rx="22" ry="12" fill="#f28d8d" opacity=".55"/>';
  // nose + mouth
  s+='<path d="M286 338Q300 328 314 338Q312 350 300 352Q288 350 286 338Z" fill="#d98f86"/><ellipse cx="293" cy="341" rx="3.5" ry="2.5" fill="#8a4a44"/><ellipse cx="307" cy="341" rx="3.5" ry="2.5" fill="#8a4a44"/>';
  if(o.eyes=='happy')s+='<path d="M278 362Q300 392 322 362Z" fill="#8a2f36"/><path d="M288 374Q300 384 312 374" fill="#f08a8a"/>';
  else s+='<path d="M282 362Q291 372 300 364Q309 372 318 362" stroke="#8a4a44" stroke-width="4" stroke-linecap="round" fill="none"/>';
  s+='</g>';
  if(o.qr>0){var q=Math.min(1,o.qr),e=1-Math.pow(1-q,3);s+='<g transform="translate('+o.qx+' '+(500+(1-e)*60)+') scale('+(.6+.4*e)+') rotate('+((1-e)*-14)+')" opacity="'+e+'"><rect x="-116" y="-132" width="232" height="286" rx="22" fill="#fbf3e4" stroke="#b37637" stroke-width="4"/><rect x="-108" y="-124" width="216" height="270" rx="16" fill="none" stroke="#3f7a4a" stroke-width="2"/><image href="'+o.qrsrc+'" x="-92" y="-112" width="184" height="184"/><text y="102" text-anchor="middle" font-size="22">กล่องรับความคิดเห็น</text><text y="130" text-anchor="middle" font-size="16.5" style="font-weight:500">สแกนด้วยกล้องมือถือ</text></g>';}
  return s;
}
/* น้องโกโก้ in the menu greeting: wave, wai with the 6% message, heart beside the feedback QR.
   The QR sits in its own layer so it is not redrawn (no flicker) while he moves. */
function Coco(svg,qr){
  svg.setAttribute('viewBox','30 100 760 645');svg.setAttribute('preserveAspectRatio','xMidYMax meet');
  svg.innerHTML='<g></g><g opacity="0"><rect x="-116" y="-132" width="232" height="286" rx="22" fill="#fbf3e4" stroke="#b37637" stroke-width="4"/><rect x="-108" y="-124" width="216" height="270" rx="16" fill="none" stroke="#3f7a4a" stroke-width="2"/><image href="'+qr+'" x="-92" y="-112" width="184" height="184"/><text y="102" text-anchor="middle" font-size="22">กล่องรับความคิดเห็น</text><text y="130" text-anchor="middle" font-size="16.5" style="font-weight:500">สแกนด้วยกล้องมือถือ</text></g>';
  var m=svg.childNodes[0],q=svg.childNodes[1];
  function cl(x){return Math.max(0,Math.min(1,x))}
  function hop(t,t0){var k=(t-t0)/.35;return k>0&&k<1?-14*Math.sin(Math.PI*k):0}
  return function(t){
    var o={id:'co',br:Math.sin(t*2.4),tail:t*1.6,blink:(t%2.9)<.14?1:0};
    if(t<3.9){o.pose='wave';o.eyes='happy';o.wave=16+Math.sin(t*8)*13;o.tilt=-5+Math.sin(t*2)*2.5}
    else if(t<9.3){o.pose='wai';o.hy=Math.sin(Math.PI*cl((t-4.3)/1.1))*16;o.tilt=Math.sin(t*1.4)*2.5}
    else{var h=(t*1.2)%1;o.pose='heart';o.tilt=-9+Math.sin(t*1.3)*3;o.hp=1+.06*(h<.5?Math.sin(h*Math.PI*2):0)}
    var p=cl(t/.8),y=(1-p)*(1-p)*380-(t<1?Math.sin(Math.PI*cl((t-.55)/.45))*18:0)+hop(t,3.9)+hop(t,9.3),s=cl((t-9.3)/.5),x=110*(1-s*s*(3-2*s));
    m.setAttribute('transform','translate('+x.toFixed(1)+' '+y.toFixed(1)+')');m.innerHTML=coco(o);
    var k=cl((t-9.7)/.6),e=1-Math.pow(1-k,3);
    q.setAttribute('opacity',e.toFixed(3));q.setAttribute('transform','translate(640 '+(500+(1-e)*60+Math.sin(t*1.7)*4).toFixed(1)+') scale('+(.6+.4*e).toFixed(3)+') rotate('+((1-e)*-14).toFixed(1)+')');
  }
}
/* Service charge line on every page + a short cartoon greeting when the menu opens.
   Undo: remove the <script src=".../greet.js"> tag from menu/index.html and menu2/index.html. */
(function(){
  var TH='ราคารวม VAT 7% แล้ว ยังไม่รวมค่าบริการ 6% · ค่าบริการคือขวัญกำลังใจให้น้องๆ ที่ตั้งใจทำงาน ขอบคุณจากใจครับ',
      EN='Prices include 7% VAT. A 6% service charge is added. Your service charge helps us support our team. Thank you.';
  var base=document.currentScript.src.replace(/greet\.js.*$/,'');
  var css='@font-face{font-family:GT;src:url('+base+'fonts/noto-serif-thai-thai-500-normal.woff2);font-weight:500}'
  +'@font-face{font-family:GT;src:url('+base+'fonts/noto-serif-thai-thai-600-normal.woff2);font-weight:600}'
  +'@font-face{font-family:GC;src:url('+base+'fonts/cormorant-garamond-latin-600-normal.woff2);font-weight:600}'
  +'@font-face{font-family:GC;src:url('+base+'fonts/cormorant-garamond-latin-600-italic.woff2);font-weight:600;font-style:italic}'
  +':root{--sc:calc(50px + env(safe-area-inset-bottom))}'
  +'#stage,#vp{bottom:var(--sc)!important}#stage{padding-bottom:0!important}'
  +'#hint{bottom:calc(var(--sc) + 12px)!important}#num{bottom:calc(var(--sc) + 6px)!important}'
  +'#sc{position:fixed;left:0;right:0;bottom:0;height:var(--sc);box-sizing:border-box;padding:0 62px env(safe-area-inset-bottom) 10px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;background:linear-gradient(90deg,#250206,#6b0f1a 50%,#250206);color:#f6dfa6;font:600 min(16px,1.93vw)/1.45 GC,GT,serif;font-feature-settings:"lnum";text-align:center;pointer-events:none}'
  +'#sc:before{content:"";position:absolute;left:0;right:0;top:0;height:2px;background:linear-gradient(90deg,#1f4a33,#3f7a4a 25%,#e8c98a 50%,#3f7a4a 75%,#1f4a33)}'
  +'#sc i{font:italic 600 15px/1.2 GC,serif;color:#f0d8bc}'
  +'@media(max-width:700px){#sc{font-size:11px}#sc i{font-size:11px}}'
  +'#gr{position:fixed;inset:0;z-index:50;background:radial-gradient(circle at 50% 60%,rgba(66,5,10,.55),rgba(10,6,5,.86));opacity:0;transition:opacity .45s;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;overflow:hidden}'
  +'#gr.on{opacity:1}'
  +'#gr .bb{position:relative;box-sizing:border-box;width:min(600px,88vw);background:#fbf3e4;border:2px solid #b37637;border-radius:26px;padding:22px 26px 20px;color:#42050a;text-align:center;font:600 23px/1.6 GC,GT,serif;font-feature-settings:"lnum";transform:scale(0);transform-origin:50% 110%;min-height:178px;z-index:2}'
  +'#gr .bb:after{content:"";position:absolute;left:50%;bottom:-15px;width:26px;height:26px;margin-left:-13px;background:#fbf3e4;border-right:2px solid #b37637;border-bottom:2px solid #b37637;transform:rotate(45deg)}'
  +'#gr .bb div{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;opacity:0;transition:opacity .35s;padding:0 14px}#gr .bb div.v{opacity:1}'
  +'#sc b{position:absolute;right:8px;top:7px;padding:3px 9px;border:1px solid #b37637;border-radius:9px;font:600 12px/1.3 GT,serif;color:#f6dfa6;pointer-events:auto}#gr svg text{font-family:GC,GT,serif;font-weight:600;fill:#42050a}'
  +'#gr .bb em{display:block;font:italic 600 19px/1.4 GC,serif;color:#7a4a1e}'
  +'#gr svg{width:min(100vw,86vh);height:min(62vh,91vw);margin-top:10px;flex:none;position:relative;z-index:1}'
  +'#gr .lf{position:absolute;top:-30px;width:15px;height:15px;border-radius:0 100% 0 100%;background:linear-gradient(135deg,#e8c98a,#3f7a4a);animation:glf 5s linear infinite}'
  +'#gr .sk{position:absolute;top:calc(16px + env(safe-area-inset-top));right:18px;color:#e8c98a;font:500 15px GT,serif}'
  +'@keyframes glf{to{transform:translate(70px,115vh) rotate(500deg)}}'
  +'@media(prefers-reduced-motion:reduce){#gr *{animation-duration:.01s!important;animation-iteration-count:1!important}}';
  var s=document.createElement('style');s.textContent=css;document.head.appendChild(s);
  var T=[['สวัสดีครับ<br>น้องโกโก้มาต้อนรับสู่ Cafe de Tree','Welcome! I\'m Coco.'],
    ['ค่าบริการ 6% จากคุณ เป็นขวัญกำลังใจ<br>ให้น้องๆ ที่ตั้งใจทำงานและรักงานบริการ<br>ขอบคุณจากใจครับ','Your 6% service charge means so much to our team. Thank you.'],
    ['ถ้าตรงไหนเรายังดูแลไม่ดีพอ บอกเราได้เลยครับ<br>ทั้งคำติและคำแนะนำ เราอยากฟังทุกเรื่อง','Tell us anything. Scan to share your feedback.']],open=false;
  function greet(from){ if(open||!document.body)return;open=true;from=from||0;
    var g=document.createElement('div');g.id='gr';var l='';for(var i=0;i<9;i++)l+='<span class="lf" style="left:'+(i*12-4)+'%;animation-delay:'+(-(i*1.7)%5)+'s"></span>';
    g.innerHTML=l+'<div class="sk">'+(from?'แตะเพื่อกลับไปที่เมนู':'แตะเพื่อเปิดเมนู')+'</div><div class="bb">'+T.map(function(x){return '<div><span>'+x[0]+'<em>'+x[1]+'</em></span></div>'}).join('')+'</div><svg></svg>';
    document.body.appendChild(g);var bb=g.querySelector('.bb'),ds=bb.children,draw=Coco(g.querySelector('svg'),base+'qr-feedback.png?v=1'),t0=null,last=0,raf=0,born=Date.now(),done=false;
    function frame(t){var k=t<3.9?0:t<9.3?1:2;for(var i=0;i<3;i++)ds[i].className=i===k?'v':'';bb.style.transform='scale('+(from?1:Math.max(0,Math.min(1,(t-.9)/.25)))+') translateX('+(k===2?-3:0)+'%)';draw(t)}
    g.__frame=frame;
    function loop(n){if(done)return;if(t0===null)t0=n;var t=(n-t0)/1000+from;if(!window.__greetHold&&n-last>=30){last=n;frame(t);if(!from&&t>17)return close()}raf=requestAnimationFrame(loop)}
    frame(from);g.offsetWidth;g.classList.add('on');raf=requestAnimationFrame(loop);
    function close(){if(done)return;done=true;cancelAnimationFrame(raf);g.classList.remove('on');setTimeout(function(){g.remove();open=false},450)}
    ['touchstart','touchmove','touchend','mousedown','mouseup'].forEach(function(e){g.addEventListener(e,function(v){v.stopPropagation();if(v.cancelable)v.preventDefault();if((e==='touchend'||e==='mouseup')&&Date.now()-born>500)close()},{passive:false})});
  }
  function start(){var d=document.createElement('div');d.id='sc';d.innerHTML='<span></span><i></i><b>ติชม<br>QR</b>';d.firstChild.textContent=TH;d.children[1].textContent=EN;['touchend','click'].forEach(function(e){d.lastChild.addEventListener(e,function(v){v.preventDefault();greet(10.9)})});document.body.appendChild(d);
    greet();
    var hid=0;document.addEventListener('visibilitychange',function(){if(document.hidden)hid=Date.now();else if(hid&&Date.now()-hid>600000)greet()});}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
