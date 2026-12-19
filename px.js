/* Pixel da Meta da ACL. Coloque o ID do conjunto de dados abaixo. Vazio = nada é enviado. */
(function(){
  var PIXEL_ID = '';
  window.aclTrack = function(ev, custom){ try{ if(window.fbq) fbq(custom ? 'trackCustom' : 'track', ev); }catch(e){} };
  if(PIXEL_ID){
    !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
    fbq('init', PIXEL_ID);
    fbq('track', 'PageView');
  }
  /* Todo clique que abre o WhatsApp conta como Contact */
  document.addEventListener('click', function(e){
    var a = e.target.closest && e.target.closest('a[href*="wa.me"],a[href*="whatsapp"]');
    if(a) window.aclTrack('Contact');
  }, true);
})();
