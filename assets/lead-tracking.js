(function(){
  try {
    document.addEventListener('click', function(e){
      try {
        var t = e.target;
        if (!t || !t.closest) return;
        var a = t.closest('a[href]');
        if (!a) return;
        var href = a.getAttribute('href') || '';
        var name = null;
        if (href.indexOf('tel:') === 0) name = 'call_click';
        else if (href.indexOf('wa.me/') !== -1 || href.indexOf('api.whatsapp.com') !== -1) name = 'whatsapp_click';
        else if (href.indexOf('mailto:') === 0) name = 'email_click';
        if (!name) return;
        var place = a.closest('header') ? 'header' : (a.closest('footer') ? 'footer' : 'page');
        if (typeof window.gtag === 'function') {
          window.gtag('event', name, { page_path: location.pathname, link_place: place });
        }
      } catch (err) {}
    }, true);
  } catch (err) {}

  // Contact-form lead: every form posts via fetch (site-forms.js / homepage
  // handleSubmit) and dispatches "lead:submitted" only when the response is OK.
  // Only the selected service is sent; never name, phone, email or message.
  try {
    document.addEventListener('lead:submitted', function(e){
      try {
        var service = (e && e.detail && e.detail.service) || 'not_set';
        if (typeof window.gtag === 'function') {
          window.gtag('event', 'generate_lead', {
            form_name: 'contact',
            form_service: service,
            page_location: location.origin + location.pathname
          });
        }
      } catch (err) {}
    });
  } catch (err) {}
})();
