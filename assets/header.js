/* Site header: burger menu (below 1240px), current-page link and same-page anchors. */
(function(){
  var header=document.getElementById("nav");
  if(!header)return;
  var burger=header.querySelector(".hdr-burger");
  var menu=document.getElementById("hdrNav");
  var path=location.pathname.replace(/index\.html$/,"");

  // On the homepage, scroll to sections instead of reloading; on pages with their
  // own enquiry form, "Contact" and "Get Approval" go to that form.
  var enquiry=document.getElementById("enquiry");
  [].forEach.call(header.querySelectorAll('a[href^="/#"]'),function(a){
    var hash=a.getAttribute("href").slice(1);
    if(path==="/")a.setAttribute("href",hash);
    else if(enquiry&&a.hasAttribute("data-contact"))a.setAttribute("href","#enquiry");
  });
  [].forEach.call(menu.querySelectorAll("a:not(.hdr-cta):not(.hdr-menu-call)"),function(a){
    var href=a.getAttribute("href");
    if(href.charAt(0)==="/"&&href.indexOf("#")<0&&href===path)a.setAttribute("aria-current","page");
  });

  function isOpen(){return burger.getAttribute("aria-expanded")==="true"}
  function setOpen(open,returnFocus){
    burger.setAttribute("aria-expanded",open?"true":"false");
    menu.classList.toggle("open",open);
    document.documentElement.style.overflow=open?"hidden":"";
    if(open){var first=menu.querySelector("a");if(first)first.focus({preventScroll:true})}
    else if(returnFocus)burger.focus();
  }
  burger.addEventListener("click",function(){setOpen(!isOpen())});
  menu.addEventListener("click",function(e){if(e.target.closest("a"))setOpen(false)});
  document.addEventListener("keydown",function(e){
    if((e.key==="Escape"||e.key==="Esc")&&isOpen())setOpen(false,true);
  });
  // Click on the dimmed page outside the menu
  document.addEventListener("click",function(e){
    if(isOpen()&&!menu.contains(e.target)&&!burger.contains(e.target))setOpen(false);
  });
  // Leaving the burger range (e.g. rotating a tablet) closes the menu
  var mq=window.matchMedia("(min-width:1240px)");
  var onMq=function(){if(mq.matches&&isOpen())setOpen(false)};
  if(mq.addEventListener)mq.addEventListener("change",onMq);else if(mq.addListener)mq.addListener(onMq);
})();
