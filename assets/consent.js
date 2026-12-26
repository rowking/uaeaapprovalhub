/* Cookie consent banner + Google Consent Mode v2 updates.
   Defaults (all denied) are set inline in <head> before the GA4 tag. */
(function(){
  var KEY="cookie_consent";
  function getChoice(){try{return localStorage.getItem(KEY)}catch(e){return null}}
  function setChoice(v){try{localStorage.setItem(KEY,v)}catch(e){}}
  function gt(){if(typeof window.gtag==="function")window.gtag.apply(null,arguments)}
  function clearGaCookies(){
    var host=location.hostname,parts=host.split("."),domains=["",host];
    for(var i=1;i<parts.length-1;i++)domains.push("."+parts.slice(i).join("."));
    document.cookie.split(";").forEach(function(c){
      var n=c.split("=")[0].trim();
      if(n==="_ga"||n.indexOf("_ga_")===0){
        domains.forEach(function(d){document.cookie=n+"=; Max-Age=0; path=/"+(d?"; domain="+d:"")});
      }
    });
  }

  var css=".cc-banner{position:fixed;left:12px;right:12px;bottom:12px;z-index:1000;max-width:760px;margin:0 auto;display:flex;flex-wrap:wrap;align-items:center;gap:12px 18px;padding:16px 18px;border-radius:16px;background:#06060a;border:1px solid rgba(232,198,107,.35);box-shadow:0 12px 40px rgba(0,0,0,.6);color:#f4ecd8;font:14px/1.5 -apple-system,BlinkMacSystemFont,\"Segoe UI\",Roboto,Inter,sans-serif}"+
    ".cc-banner[hidden]{display:none}"+
    ".cc-banner p{flex:1 1 300px;margin:0}"+
    ".cc-banner a{color:#e8c66b;text-decoration:underline}"+
    ".cc-actions{display:flex;gap:10px;flex:1 1 220px}"+
    ".cc-btn{flex:1 1 0;min-height:44px;padding:10px 18px;border-radius:999px;font-family:inherit;font-size:14px;font-weight:600;line-height:1;cursor:pointer;border:1px solid #e8c66b}"+
    ".cc-accept{background:linear-gradient(135deg,#e8c66b,#b8862d);color:#0a0a0a}"+
    ".cc-decline{background:transparent;color:#e8c66b}"+
    ".cc-banner a:focus-visible,.cc-btn:focus-visible{outline:3px solid #fff1b0;outline-offset:3px}"+
    "body.cc-open .wa-float{bottom:calc(var(--cc-h,0px) + 24px)}"+
    "@media (max-width:560px){.cc-banner{left:8px;right:8px;bottom:8px;padding:14px}.cc-actions{flex-basis:100%}}";

  var banner,lastFocus;
  function updateOffset(){
    if(banner&&!banner.hidden)document.documentElement.style.setProperty("--cc-h",banner.offsetHeight+12+"px");
  }
  function build(){
    var s=document.createElement("style");s.textContent=css;document.head.appendChild(s);
    banner=document.createElement("div");
    banner.className="cc-banner";
    banner.setAttribute("role","region");
    banner.setAttribute("aria-label","Cookie consent");
    banner.hidden=true;
    banner.innerHTML='<p>We use analytics cookies to see which pages are useful. You can accept or decline. <a href="/cookie-policy/">Cookie Policy</a></p>'+
      '<div class="cc-actions"><button type="button" class="cc-btn cc-accept">Accept</button><button type="button" class="cc-btn cc-decline">Decline</button></div>';
    document.body.appendChild(banner);
    banner.querySelector(".cc-accept").addEventListener("click",function(){
      setChoice("accepted");
      gt("consent","update",{analytics_storage:"granted"});
      hide();
    });
    banner.querySelector(".cc-decline").addEventListener("click",function(){
      setChoice("declined");
      gt("consent","update",{analytics_storage:"denied"});
      clearGaCookies();
      hide();
    });
    window.addEventListener("resize",updateOffset);
  }
  function show(focus){
    if(!banner)build();
    banner.hidden=false;
    document.body.classList.add("cc-open");
    updateOffset();
    if(focus)banner.querySelector(".cc-accept").focus();
  }
  function hide(){
    banner.hidden=true;
    document.body.classList.remove("cc-open");
    if(lastFocus&&document.contains(lastFocus)){lastFocus.focus();lastFocus=null}
  }

  function init(){
    document.querySelectorAll("[data-cookie-settings]").forEach(function(b){
      b.addEventListener("click",function(){lastFocus=b;show(true)});
    });
    if(!getChoice())show(false);
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();
