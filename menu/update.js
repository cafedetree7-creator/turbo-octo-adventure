/* Auto-update for the home-screen menu: checks version.json and reloads itself when a new menu is published. */
(function(){
  var me=document.currentScript.getAttribute('data-ver');
  var url=document.currentScript.src.replace(/update\.js.*$/,'version.json');
  var lastTouch=Date.now(),busy=false;
  ['touchstart','pointerdown','keydown'].forEach(function(e){addEventListener(e,function(){lastTouch=Date.now()},{passive:true})});
  function check(force){
    if(busy)return;busy=true;
    fetch(url+'?t='+Date.now(),{cache:'no-store'}).then(function(r){return r.json()}).then(function(j){
      busy=false;var v=j&&j.v;if(!v||v===me)return;
      if(!force&&Date.now()-lastTouch<120000)return; /* customer is browsing: wait until idle */
      var k='menu-upd-'+v;if((+sessionStorage.getItem(k)||0)>=2)return; sessionStorage.setItem(k,(+sessionStorage.getItem(k)||0)+1);
      var u=location.pathname+'?u='+encodeURIComponent(v);
      location.replace(u);
    }).catch(function(){busy=false});
  }
  addEventListener('pageshow',function(){check(true)});
  document.addEventListener('visibilitychange',function(){if(!document.hidden)check(true)});
  setInterval(function(){check(false)},180000);
  setTimeout(function(){check(true)},1500);
})();
