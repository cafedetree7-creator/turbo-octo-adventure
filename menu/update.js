/* Auto-update for the home-screen menu: checks version.json and reloads itself when a new menu is published. */
(function(){
  var me=document.currentScript.getAttribute('data-ver');
  var url=document.currentScript.src.replace(/update\.js.*$/,'version.json');
  var lastTouch=0,busy=false; /* 0 = nobody has touched the menu since it opened */
  ['touchstart','pointerdown','keydown'].forEach(function(e){addEventListener(e,function(){lastTouch=Date.now()},{passive:true})});
  function check(){
    if(busy)return;busy=true;
    fetch(url+'?t='+Date.now(),{cache:'no-store'}).then(function(r){return r.json()}).then(function(j){
      busy=false;var v=j&&j.v;if(!v||v===me)return;
      if(Date.now()-lastTouch<120000)return; /* customer is browsing: wait until idle */
      /* The host can serve the old page for up to 10 minutes after a publish. Reload only once the new page is really there. */
      return fetch(location.pathname+'?t='+Date.now(),{cache:'no-store'}).then(function(r){return r.text()}).then(function(h){
        if(h.indexOf('data-ver="'+v+'"')<0||Date.now()-lastTouch<120000)return;
        var k='menu-upd-'+v;if((+sessionStorage.getItem(k)||0)>=2)return; sessionStorage.setItem(k,(+sessionStorage.getItem(k)||0)+1);
        location.replace(location.pathname+'?u='+encodeURIComponent(v));
      });
    }).catch(function(){busy=false});
  }
  addEventListener('pageshow',function(){check()});
  document.addEventListener('visibilitychange',function(){if(!document.hidden)check()});
  setInterval(function(){check()},180000);
  setTimeout(function(){check()},1500);
})();
