(function(){
  const nav = document.querySelector('nav');
  let main = document.querySelector('main');
  const spinner = document.getElementById('spinner');

  function showSpinner(){
    if(spinner){ spinner.removeAttribute('hidden'); spinner.setAttribute('aria-hidden','false'); }
  }
  function hideSpinner(){
    if(spinner){ spinner.setAttribute('hidden', ''); spinner.setAttribute('aria-hidden','true'); }
  }

  function isSameOrigin(url){
    try { const u = new URL(url, window.location.href); return u.origin === window.location.origin; } catch(e){ return false; }
  }

  function updateActive(linkHref){
    document.querySelectorAll('nav a').forEach(a=>{
      if(new URL(a.href, location.href).pathname === new URL(linkHref, location.href).pathname){
        a.classList.add('active');
        a.setAttribute('aria-current','page');
      } else {
        a.classList.remove('active');
        a.removeAttribute('aria-current');
      }
    });
  }

  async function navigate(url, push=true){
    if(new URL(url, location.href).href === location.href && push) return;
    if(!main) return location.href = url; // fallback
    showSpinner();
    try {
      const res = await fetch(url, {headers:{'X-Requested-With':'fetch'}});
      if(!res.ok) throw new Error('HTTP '+res.status);
      const html = await res.text();
      const parser = new DOMParser();
      const doc = parser.parseFromString(html, 'text/html');
      const newMain = doc.querySelector('main');
      const newTitle = doc.querySelector('title');
      if(!newMain){ throw new Error('No <main> found'); }

      // Swap content
      main.replaceWith(newMain);
      // Rebind main reference
      main = newMain;
      // Ensure spinner element remains in DOM
      document.body.appendChild(spinner); // keep overlay at body root

      // Update title
      if(newTitle){ document.title = newTitle.textContent; }

      // Re-bind events after content swap
      bindLinks();

      if(push){
        history.pushState({url}, '', url);
      }
      updateActive(url);
      // Focus first heading for a11y
      const h = main.querySelector('h1,h2');
      if(h) h.focus?.();
    } catch(e){
      // graceful fallback
      location.href = url;
    } finally {
      hideSpinner();
    }
  }

  function onClick(e){
    const a = e.target.closest('a');
    if(!a) return;
    const href = a.getAttribute('href');
    if(!href) return;
    if(a.target === '_blank' || a.download) return; // let it pass
    // Only intercept top-nav links and same-origin document links to .html
    if(isSameOrigin(a.href) && /\.html?(#.*)?$/.test(href)){
      e.preventDefault();
      navigate(a.href, true);
    }
  }

  function bindLinks(){
    // Bind on nav only to avoid capturing content external links
    nav?.removeEventListener('click', onClick);
    nav?.addEventListener('click', onClick);
  }

  window.addEventListener('popstate', (ev)=>{
    const url = (ev.state && ev.state.url) || location.href;
    navigate(url, false);
  });

  // Initial
  bindLinks();
  updateActive(location.href);
})();
