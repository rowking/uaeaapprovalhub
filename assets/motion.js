/* Subtle motion: fade-and-rise on scroll (once) and header shadow after scrolling.
   Only elements that start below the fold are hidden, and only once this script
   runs, so content stays visible if JavaScript fails and nothing flashes. */
(function(){
  var root=document.documentElement;
  var reduce=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var header=document.querySelector(".site-nav,#nav");
  if(header){
    var onScroll=function(){header.classList.toggle("scrolled",window.scrollY>24)};
    window.addEventListener("scroll",onScroll,{passive:true});
    onScroll();
  }

  if(reduce||!("IntersectionObserver" in window))return;
  // The homepage marks its own .reveal elements; other pages use their sections and cards
  var sel=document.querySelector(".reveal")?".reveal":"main>section,main article>section,.svc-list>li,.related>li,.steps>li,.checklist>li";
  var els=[].slice.call(document.querySelectorAll(sel));
  var vh=window.innerHeight;
  var io=new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}
    });
  },{threshold:.08,rootMargin:"0px 0px -40px 0px"});
  els.forEach(function(el){
    if(el.classList.contains("in")||el.closest(".hero"))return;
    if(el.getBoundingClientRect().top<vh){el.classList.add("in");return}
    // small stagger for items in the same list or grid
    var p=el.parentElement,i=p?[].indexOf.call(p.children,el):0;
    if(i>0)el.style.transitionDelay=Math.min(i%6,5)*60+"ms";
    el.classList.add("rv");
    io.observe(el);
  });
  root.classList.add("motion");
})();
