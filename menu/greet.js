/* Capuchin monkey rig: draw(t) poses the whole figure for time t (seconds). */
function Capuchin(svg,qr){
  var sd=7;function R(){sd=(sd*16807)%2147483647;return sd/2147483647}
  function f(n){return n.toFixed(1)}
  // fur: short strokes inside an ellipse, lying away from (ox,oy)
  function fur(cx,cy,rx,ry,n,len,cols,ox,oy,edge,test){var d=cols.map(function(){return ''});
    for(var i=0;i<n;i++){var a=R()*6.283,r=edge?(.9+R()*.12):Math.sqrt(R())*.98,x=cx+Math.cos(a)*rx*r,y=cy+Math.sin(a)*ry*r;if(test&&!test(x,y))continue;
      var g=Math.atan2(y-oy,x-ox)+(R()-.5)*.6,l=len*(.6+R()*.7);d[i%cols.length]+='M'+f(x)+' '+f(y)+'q'+f(Math.cos(g)*l*.5+(R()-.5)*3)+' '+f(Math.sin(g)*l*.5+(R()-.5)*3)+' '+f(Math.cos(g)*l)+' '+f(Math.sin(g)*l)}
    return d.map(function(p,i){return '<path d="'+p+'" stroke="'+cols[i]+'" stroke-width="1.7" stroke-linecap="round" fill="none"/>'}).join('')}
  var BR=['#3b241a','#5d3d2b','#7d5740'],CR=['#fff6e2','#e6cba0','#d6b688'],DK=['#22130d','#3a241a','#50362a'];
  function seg(L,w1,w2,fill,cols){var s='<path d="M0 '+(-w1/2)+'L'+L+' '+(-w2/2)+'A'+w2/2+' '+w2/2+' 0 0 1 '+L+' '+w2/2+'L0 '+w1/2+'A'+w1/2+' '+w1/2+' 0 0 1 0 '+(-w1/2)+'Z" fill="'+fill+'"/>',d=['','',''];
    for(var i=0;i<240;i++){var x=R()*(L+6)-4,k=x/L,h=(w1+(w2-w1)*k)/2,y=(R()*2-1)*h*1.02,l=6+R()*7,q=y/h*.45+(R()-.5)*.3;d[i%3]+='M'+f(x)+' '+f(y)+'l'+f(Math.cos(q)*l)+' '+f(Math.sin(q)*l)}
    return s+d.map(function(p,i){return '<path d="'+p+'" stroke="'+cols[i]+'" stroke-width="2" stroke-linecap="round"/>'}).join('')}
  function hand(){var s='';[[-.42,30],[-.14,35],[.14,35],[.42,29]].forEach(function(a){s+='<path d="M'+f(12*Math.cos(a[0]*1.4))+' '+f(16*Math.sin(a[0]*1.6))+'L'+f(a[1]*1.2*Math.cos(a[0]))+' '+f(a[1]*1.25*Math.sin(a[0]))+'" stroke="#8a6048" stroke-width="11" stroke-linecap="round"/>'});
    return '<path d="M6 -10L18 -27" stroke="#8a6048" stroke-width="11" stroke-linecap="round"/>'+s+'<ellipse cx="8" cy="0" rx="18" ry="16.500" fill="#8a6048"/><ellipse cx="10" cy="0" rx="11" ry="10" fill="#b98768" opacity=".75"/>'}
  function foot(m){return '<g transform="scale('+m+' 1)"><ellipse cx="0" cy="0" rx="36" ry="17" fill="#7a523d"/>'+[-24,-9,6,20].map(function(x){return '<ellipse cx="'+x+'" cy="8" rx="8.500" ry="11" fill="#93684f"/>'}).join('')+'<ellipse cx="32" cy="-3" rx="8" ry="11" fill="#93684f" transform="rotate(50 32 -3)"/></g>'}
  var capTest=function(x,y){return y<-34+Math.pow(Math.abs(x)/92,2)*30-(Math.abs(x)<16?-(16-Math.abs(x))*1.5:0)};
  function eyeS(x,id){return '<g transform="translate('+x+' 2)"><ellipse rx="24" ry="25" fill="#c99272" opacity=".55"/><ellipse rx="21" ry="22" fill="#2b150c"/><ellipse rx="19.500" ry="20.500" fill="#fffdf8"/><g id="'+id+'"><circle r="18.500" fill="url(#mI)"/><circle r="12" fill="#140a06"/><circle cx="6" cy="-7.500" r="6.200" fill="#fff"/><circle cx="-6" cy="7" r="3" fill="#fff" opacity=".85"/></g><path class="lid" fill="#f3c5a4"/><path class="ls" stroke="#3b1d12" stroke-width="4" stroke-linecap="round" fill="none"/></g>'}
  function ear(m){return '<g transform="translate('+(m*98)+' 4) scale('+m+' 1)"><ellipse rx="25" ry="31" fill="#d9a482"/><ellipse cx="3" rx="15" ry="20" fill="#b97a5f"/>'+fur(-14,0,16,30,90,11,CR,-34,0)+'</g>'}
  svg.setAttribute('viewBox','0 0 700 640');
  svg.innerHTML='<defs><radialGradient id="mB" cx=".45" cy=".3" r=".85"><stop offset="0" stop-color="#86604a"/><stop offset="1" stop-color="#432a1e"/></radialGradient><radialGradient id="mC" cx=".45" cy=".3" r=".85"><stop offset="0" stop-color="#fff3da"/><stop offset="1" stop-color="#e0c396"/></radialGradient><radialGradient id="mS" cx=".5" cy=".35" r=".8"><stop offset="0" stop-color="#ffdcc0"/><stop offset="1" stop-color="#eab391"/></radialGradient><radialGradient id="mI" cx=".5" cy=".65" r=".6"><stop offset="0" stop-color="#b8722f"/><stop offset="1" stop-color="#4a240f"/></radialGradient><linearGradient id="mA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#93202e"/><stop offset="1" stop-color="#580a14"/></linearGradient></defs>'
  +'<g id="mk"><path id="tl" fill="#4d3225"/><g id="tf"></g><ellipse cx="0" cy="622" rx="150" ry="13" fill="#000" opacity=".3"/>'
  +'<g id="bd"><path d="M0 330C64 330 84 392 92 470C102 560 74 616 0 616S-102 560-92 470C-84 392-64 330 0 330Z" fill="url(#mB)"/>'+fur(0,480,92,132,760,12,BR,0,300)+'<ellipse cx="0" cy="388" rx="70" ry="60" fill="url(#mC)"/>'+fur(0,388,70,60,460,12,CR,0,300)
  +'<path d="M-58 424H58L84 580Q0 606-84 580Z" fill="url(#mA)"/><path d="M-80 564Q0 588 80 564" fill="none" stroke="#e8c98a" stroke-width="3.500"/><path d="M-54 428L-62 352M54 428L62 352" stroke="#6b0f1a" stroke-width="11"/><path d="M0 530V486M0 508l-14-11M0 502l14-11" stroke="#e8c98a" stroke-width="4" stroke-linecap="round" fill="none"/><circle cy="472" r="15" fill="#e8c98a"/><circle cx="-18" cy="481" r="11" fill="#e8c98a"/><circle cx="18" cy="481" r="11" fill="#e8c98a"/></g>'
  +[-1,1].map(function(m){return '<g transform="translate('+m*84+' 572) rotate('+m*14+')"><ellipse rx="54" ry="44" fill="url(#mB)"/>'+fur(0,0,54,44,340,11,BR,-m*20,-60)+'</g><g transform="translate('+m*88+' 612)">'+foot(m)+'</g>'}).join('')
  +'<g id="hd">'+ear(-1)+ear(1)+'<ellipse rx="100" ry="90" fill="url(#mC)"/>'+fur(0,0,98,88,900,13,CR,0,10)+fur(0,0,99,89,420,11,CR,0,10,1)
  +'<path d="M-94 -22C-96 -74 -54 -103 0 -103S96 -74 94 -22C72 -44 36 -44 0 -12C-36 -44 -72 -44 -94 -22Z" fill="#332017"/>'+fur(0,-60,90,44,760,13,DK,0,60)
  +'<path d="M0 -8C24 -34 66 -26 66 8C66 34 50 40 45 54C40 76 20 82 0 82S-40 76-45 54C-50 40-66 34-66 8C-66 -26-24 -34 0 -8Z" fill="url(#mS)"/>'
  +'<ellipse cx="-52" cy="38" rx="13" ry="8" fill="#ee8f7f" opacity=".5"/><ellipse cx="52" cy="38" rx="13" ry="8" fill="#ee8f7f" opacity=".5"/>'
  +eyeS(-32,'e1')+eyeS(32,'e2')+'<path id="b1" stroke="#4d3225" stroke-width="5" stroke-linecap="round" fill="none"/><path id="b2" stroke="#4d3225" stroke-width="5" stroke-linecap="round" fill="none"/>'
  +'<path d="M-13 32Q0 22 13 32Q11 43 0 43T-13 32Z" fill="#c98a72"/><ellipse cx="-5.500" cy="36" rx="3" ry="4" fill="#4d2a20"/><ellipse cx="5.500" cy="36" rx="3" ry="4" fill="#4d2a20"/><path id="mo" stroke="#6b2a22" stroke-width="3.500" stroke-linejoin="round" stroke-linecap="round"/><path id="tg" fill="#ee9486"/></g>'
  +'<g id="bw"><path d="M0 0L-27-15Q-34 0-27 15ZM0 0L27-15Q34 0 27 15Z" fill="#b37637"/><circle r="8" fill="#e8c98a"/></g>'
  +['L','R'].map(function(k){return '<g id="u'+k+'">'+seg(92,48,40,'#dcc096',['#f6e6c6','#b89468','#8a6446'])+'</g><g id="f'+k+'">'+seg(88,40,28,'#553828',BR)+'</g><g id="h'+k+'">'+hand()+'</g>'}).join('')+'<g id="wai">'+[-1,1].map(function(m){return '<g transform="scale('+m+' 1)"><path d="M0 28V-46Q3 -55 9 -48L20 -4Q24 16 15 30Z" fill="#8a6048"/><path d="M9 -44L14 -12" stroke="#6b4632" stroke-width="2.500" stroke-linecap="round"/><path d="M15 14Q26 4 24 -10" stroke="#93684f" stroke-width="9" stroke-linecap="round" fill="none"/></g>'}).join('')+'<path d="M0 -44V28" stroke="#5a3828" stroke-width="2.500"/></g></g>'
  +'<g id="qr"><rect x="-116" y="-132" width="232" height="286" rx="22" fill="#fbf3e4" stroke="#b37637" stroke-width="4"/><rect x="-108" y="-124" width="216" height="270" rx="16" fill="none" stroke="#3f7a4a" stroke-width="1.500"/><image x="-98" y="-116" width="196" height="196" href="'+qr+'"/><text y="106" text-anchor="middle" font-size="22">กล่องรับความคิดเห็น</text><text y="133" text-anchor="middle" font-size="16.500" style="font-weight:500">สแกนด้วยกล้องมือถือ</text></g>';
  var $=function(i){return svg.querySelector('#'+i)},lids=svg.querySelectorAll('.lid'),lss=svg.querySelectorAll('.ls');
  function kf(t,k){if(t<=k[0][0])return k[0][1];for(var i=1;i<k.length;i++)if(t<k[i][0]){var u=(t-k[i-1][0])/(k[i][0]-k[i-1][0]);u=u*u*u*(u*(u*6-15)+10);return k[i-1][1]+(k[i][1]-k[i-1][1])*u}return k[k.length-1][1]}
  function back(t){t=Math.max(0,Math.min(1,t));var p=1.9;return 1+(p+1)*Math.pow(t-1,3)+p*Math.pow(t-1,2)}
  function n(t,a){return Math.sin(t*1.3+a)*.5+Math.sin(t*2.17+a*2.3)*.3+Math.sin(t*3.71+a*.7)*.2}
  function arm(k,sx,sy,hx,hy,bend,ha){var dx=hx-sx,dy=hy-sy,D=Math.min(178,Math.hypot(dx,dy)),a=Math.atan2(dy,dx),c=Math.acos(Math.max(-1,Math.min(1,(92*92+D*D-88*88)/(2*92*D)))),A=a+bend*c,ex=sx+92*Math.cos(A),ey=sy+92*Math.sin(A),B=Math.atan2(sy+D*Math.sin(a)-ey,sx+D*Math.cos(a)-ex),wx=ex+92*Math.cos(B),wy=ey+92*Math.sin(B),g=180/Math.PI;
    $('u'+k).setAttribute('transform','translate('+f(sx)+' '+f(sy)+') rotate('+f(A*g)+')');$('f'+k).setAttribute('transform','translate('+f(ex)+' '+f(ey)+') rotate('+f(B*g)+')');
    $('h'+k).setAttribute('transform','translate('+f(wx)+' '+f(wy)+') rotate('+f(ha)+')'+(k==='L'?' scale(1 -1)':''))}
  var blinks=[.9,2.7,2.95,4.6,6.1,7.7,9.4,11.1,12.8,13.05,15.2,17.4,19.1,21.7];
  // T: phases  wave 1-3.6 | wai 4.2-8.6 | QR from 9.4
  return function(t){
    var tt=t>22?9.4+((t-9.4)%12.6):t; // keep idling with the QR out
    var W=kf(t,[[3.7,0],[4.5,1],[8.5,1],[9.2,0]]),Q=kf(t,[[9,0],[10.1,1]]),V=kf(t,[[.9,0],[1.5,1],[3.5,1],[4.1,0]]);
    var br=Math.sin(t*2.3)*2.2,up=(1-back((t-.15)/.95))*640,x=350-105*Q+n(t*.8,1)*5;
    var bowD=kf(t,[[4.6,0],[5.3,1],[6.1,1],[6.9,.25],[8.5,.1],[9,0]]);
    var hop=0;[10.2].forEach(function(h){var u=(t-h)/.45;if(u>0&&u<1)hop=-26*4*u*(1-u)});
    $('mk').setAttribute('transform','translate('+f(x)+' '+f(up+hop)+')');
    $('bd').setAttribute('transform','translate(0 616) scale('+(1+br*.003)+' '+(1-br*.004+hop*.0008)+') rotate('+f(n(t,2)*1.6+V*2-Q*4)+') translate(0 -616)');
    var hx=n(t,4)*6-Q*8+V*4,hy=238+br*1.4+bowD*44,hr=n(t*.9,5)*5+V*(-7+Math.sin(t*5)*3)+Q*kf(t,[[9,0],[9.8,9],[11.4,9],[12.2,-4],[14.5,-4],[15.4,6]]);
    $('hd').setAttribute('transform','translate('+f(hx)+' '+f(hy)+') rotate('+f(hr)+') scale(1.12 '+f(1.12-bowD*.08)+')');
    $('bw').setAttribute('transform','translate('+f(hx*.35)+' '+f(356+br+bowD*8)+')');
    var gx=n(Math.floor(tt*.9)*7.3,3)*2.2*(1-Q)+Q*kf(t,[[9,0],[9.5,6.5],[11.2,6.5],[11.6,0],[14.2,0],[14.6,6.5],[15.8,6.5],[16.2,0]]),gy=n(Math.floor(tt*.7)*5.1,8)*1.4+bowD*4;
    ['e1','e2'].forEach(function(i){$(i).setAttribute('transform','translate('+f(gx)+' '+f(gy)+')')});
    var b=0;blinks.forEach(function(q){var u=Math.abs(tt-q-.08)/.1;if(u<1)b=Math.max(b,1-u*u)});b=Math.max(b,kf(t,[[4.8,0],[5.2,1],[6.1,1],[6.5,0]]));
    var ly=-17+b*32;lids.forEach(function(l){l.setAttribute('d','M-25 -1A25 26 0 0 1 25 -1Q21 '+f(ly*.6)+' 0 '+f(ly+(b>.6?4:-6))+'T-25 -1Z')});lss.forEach(function(l){l.setAttribute('opacity',b>.45?1:0);l.setAttribute('d','M-22 '+f(-6+b*9)+'Q0 '+f(-30+b*52)+' 22 '+f(-6+b*9))});if(b>.6)lids.forEach(function(l){l.setAttribute('d','M-25 0A25 26 0 1 1 25 0A25 26 0 1 1 -25 0Z')});
    var bo=-28-V*4+n(t,9)*2-Q*2;$('b1').setAttribute('d','M-46 '+f(bo+3)+'Q-34 '+f(bo-6)+' -20 '+f(bo+2));$('b2').setAttribute('d','M46 '+f(bo+3)+'Q34 '+f(bo-6)+' 20 '+f(bo+2));
    var talk=(t>1.1&&t<3.3)||(t>6.7&&t<8.8)||(t>10&&t<13.2)?Math.abs(Math.sin(t*8.3)*.6+Math.sin(t*13.1)*.4):.12,o=5+talk*13;
    $('mo').setAttribute('d','M-21 53Q0 '+f(61)+' 21 53Q'+f(15)+' '+f(58+o)+' 0 '+f(59+o)+'T-21 53Z');$('mo').setAttribute('fill','#7a2620');$('tg').setAttribute('d','M-9 '+f(56+o*.75)+'Q0 '+f(53+o*.55)+' 9 '+f(56+o*.75)+'Q0 '+f(61+o*.95)+' -9 '+f(56+o*.75)+'Z');
    function mix(a,b,u){return a+(b-a)*u}
    var sy=382+br*.8,wv=Math.sin((t-1.2)*9.5);
    var rx=112,ry=520+br,ra=80;rx=mix(rx,170+wv*20,V);ry=mix(ry,262+Math.abs(wv)*5,V);ra=mix(ra,-78+wv*22,V);rx=mix(rx,13,W);ry=mix(ry,430+bowD*14,W);ra=mix(ra,-92,W);rx=mix(rx,190,Q);ry=mix(ry,432+Math.sin(t*2.1)*5,Q);ra=mix(ra,-8,Q);
    var lx=mix(-112,-13,W),lyy=mix(522+br,430+bowD*14,W),la=mix(100,-88,W);
    arm('L',-62,sy,lx,lyy,1,la);arm('R',62,sy,rx,ry,mix(mix(mix(-1,1,V),-1,W),1,Q),ra);var ww=W>.86;$('wai').setAttribute('opacity',ww?1:0);$('hL').setAttribute('opacity',ww?0:1);$('hR').setAttribute('opacity',ww?0:1);$('wai').setAttribute('transform','translate(0 '+f(418+bowD*14)+') scale(1.15)');
    // tail: chain of joints with a travelling wave and a curled tip
    var px=-50,py=590,an=Math.PI*.98,P=[[px,py]],N=22,i;for(i=1;i<=N;i++){var s=i/N;an+=(.085+.2*Math.pow(s,3)*1.7)+Math.sin(t*2.1-i*.33)*.045*(.4+s);px+=Math.cos(an)*14.5;py+=Math.sin(an)*14.5;P.push([px,py])}
    var up1='',dn='',fr=['','',''];for(i=0;i<=N;i++){var q=P[Math.min(N,i+1)],p=P[Math.max(0,i-1)],a2=Math.atan2(q[1]-p[1],q[0]-p[0]),w=17-i*.4,nx=-Math.sin(a2),ny=Math.cos(a2);up1+=(i?'L':'M')+f(P[i][0]+nx*w)+' '+f(P[i][1]+ny*w);dn='L'+f(P[i][0]-nx*w)+' '+f(P[i][1]-ny*w)+dn;
      for(var j=-3;j<=3;j++){var o2=j/3,q2=a2+o2*.7+Math.sin(i*7+j*3)*.2,L2=13+4*Math.sin(i*3+j);fr[(i+j+9)%3]+='M'+f(P[i][0]+nx*w*o2)+' '+f(P[i][1]+ny*w*o2)+'l'+f(Math.cos(q2)*L2)+' '+f(Math.sin(q2)*L2)}}
    $('tl').setAttribute('d',up1+dn+'Z');$('tf').innerHTML=fr.map(function(d,i){return '<path d="'+d+'" stroke="'+BR[i]+'" stroke-width="2.200" stroke-linecap="round"/>'}).join('');
    var qs=back((t-9.9)/.8)*(t>9.9?1:0);$('qr').setAttribute('transform','translate('+f(mix(440,556,Math.min(1,qs)))+' '+f(mix(440,270,Math.min(1,qs))+Math.sin(t*1.7)*5)+') rotate('+f((1-Math.min(1,qs))*-25+Math.sin(t*1.2)*1.2)+') scale('+Math.max(.001,qs).toFixed(3)+')');
  }
}
/* Service charge line on every page + a short cartoon greeting when the menu opens.
   Undo: remove the <script src=".../greet.js"> tag from menu/index.html and menu2/index.html. */
(function(){
  var TH='ราคายังไม่รวมค่าบริการ 6% และ VAT 7% · ค่าบริการคือขวัญกำลังใจให้น้องๆ ที่ตั้งใจทำงาน ขอบคุณจากใจครับ',
      EN='Prices exclude 6% service charge and 7% VAT. Your service charge helps us support our team. Thank you.';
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
    document.body.appendChild(g);var bb=g.querySelector('.bb'),ds=bb.children,draw=Capuchin(g.querySelector('svg'),base+'qr-feedback.png?v=1'),t0=null,raf=0,born=Date.now(),done=false;
    function frame(t){var k=t<3.9?0:t<9.3?1:2;for(var i=0;i<3;i++)ds[i].className=i===k?'v':'';bb.style.transform='scale('+(from?1:Math.max(0,Math.min(1,(t-.9)/.25)))+') translateX('+(k===2?-3:0)+'%)';draw(t)}
    g.__frame=frame;
    function loop(n){if(done)return;if(t0===null)t0=n;var t=(n-t0)/1000+from;if(!window.__greetHold){frame(t);if(!from&&t>17)return close()}raf=requestAnimationFrame(loop)}
    frame(from);g.offsetWidth;g.classList.add('on');raf=requestAnimationFrame(loop);
    function close(){if(done)return;done=true;cancelAnimationFrame(raf);g.classList.remove('on');setTimeout(function(){g.remove();open=false},450)}
    ['touchstart','touchmove','touchend','mousedown','mouseup'].forEach(function(e){g.addEventListener(e,function(v){v.stopPropagation();if(v.cancelable)v.preventDefault();if((e==='touchend'||e==='mouseup')&&Date.now()-born>500)close()},{passive:false})});
  }
  function start(){var d=document.createElement('div');d.id='sc';d.innerHTML='<span></span><i></i><b>ติชม<br>QR</b>';d.firstChild.textContent=TH;d.children[1].textContent=EN;['touchend','click'].forEach(function(e){d.lastChild.addEventListener(e,function(v){v.preventDefault();greet(10.9)})});document.body.appendChild(d);
    greet();
    var hid=0;document.addEventListener('visibilitychange',function(){if(document.hidden)hid=Date.now();else if(hid&&Date.now()-hid>600000)greet()});}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
