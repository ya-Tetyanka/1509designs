(function(){var ID='G-YHKTSB78EJ',K='1509-consent',c=null;
try{c=localStorage.getItem(K)}catch(e){}
window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}
gtag('consent','default',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
function load(){if(document.getElementById('ga4'))return;var s=document.createElement('script');s.id='ga4';s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+ID;document.head.appendChild(s);gtag('js',new Date());gtag('consent','update',{analytics_storage:'granted'});gtag('config',ID)}
if(c==='yes')load();
if(!c){var d=document.createElement('div');d.setAttribute('role','dialog');d.setAttribute('aria-label','Analytics consent');
d.style.cssText='position:fixed;left:16px;right:16px;bottom:16px;max-width:420px;z-index:900;background:#fafbf9;color:#17191b;border:1px solid #17191b;padding:18px;font:400 14px/1.5 Inter,Arial,sans-serif';
d.innerHTML='<p style="margin:0 0 14px">I use Google Analytics to see which pages get read, only if you say yes. <a href="privacy.html">Privacy</a></p><button data-v="yes">Accept</button> <button data-v="no">Decline</button>';
[].forEach.call(d.querySelectorAll('button'),function(b){var y=b.dataset.v==='yes';b.style.cssText='font:500 13px "IBM Plex Mono",monospace;border:1px solid #17191b;background:'+(y?'#17191b':'none')+';color:'+(y?'#fafbf9':'#17191b')+';padding:10px 16px;cursor:pointer;margin-right:8px';
b.onclick=function(){try{localStorage.setItem(K,b.dataset.v)}catch(e){}if(y)load();d.remove()}});
document.addEventListener('DOMContentLoaded',function(){document.body.appendChild(d)})}})();