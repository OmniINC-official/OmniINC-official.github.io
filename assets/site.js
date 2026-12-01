(() => {
  'use strict';
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const header = $('.site-header');
  const toggle = $('.menu-toggle');
  const nav = $('#main-navigation');
  function closeMenu() {
    toggle?.setAttribute('aria-expanded', 'false');
    toggle?.setAttribute('aria-label', 'Menü öffnen');
    nav?.classList.remove('is-open');
    document.body.classList.remove('menu-open');
  }
  toggle?.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Menü schließen' : 'Menü öffnen');
    nav.classList.toggle('is-open', open);
    document.body.classList.toggle('menu-open', open);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && document.body.classList.contains('menu-open')) {
      closeMenu(); toggle.focus();
    }
    if (event.key === 'Tab' && document.body.classList.contains('menu-open')) {
      const controls = [toggle, ...$$('a', nav)];
      if (event.shiftKey && document.activeElement === controls[0]) {
        event.preventDefault(); controls.at(-1).focus();
      } else if (!event.shiftKey && document.activeElement === controls.at(-1)) {
        event.preventDefault(); controls[0].focus();
      }
    }
  });
  $$('a', nav || document.createElement('div')).forEach(a => a.addEventListener('click', closeMenu));
  matchMedia('(min-width: 901px)').addEventListener('change', e => { if (e.matches) closeMenu(); });
  const topButton = $('.back-top');
  const progress = $('.reading-progress');
  const article = $('.article-body');
  let queued = false;
  function onScroll() {
    header?.classList.toggle('scrolled', scrollY > 20);
    topButton?.classList.toggle('visible', scrollY > 650);
    if (progress && article) {
      const r = article.getBoundingClientRect();
      const ratio = Math.max(0, Math.min(1, (innerHeight - r.top) / r.height));
      progress.style.transform = `scaleX(${ratio})`;
      progress.setAttribute('aria-valuenow', String(Math.round(ratio * 100)));
    }
    queued = false;
  }
  addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(onScroll); } }, {passive:true});
  onScroll();
  topButton?.addEventListener('click', () => scrollTo({top:0,behavior:reduceMotion?'instant':'smooth'}));
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('in-view'); revealObserver.unobserve(entry.target); }
    }), {threshold:0.08});
    $$('.reveal').forEach(el => revealObserver.observe(el));
    if (article) {
      const links = $$('.article-toc a');
      const tocObserver = new IntersectionObserver(entries => entries.forEach(e => {
        if(e.isIntersecting) links.forEach(a=>a.classList.toggle('active',a.hash === '#' + e.target.id));
      }), {rootMargin:'-15% 0px -65% 0px',threshold:0});
      $$('h2[id]', article).forEach(h => tocObserver.observe(h));
    }
  } else { $$('.reveal').forEach(el => el.classList.add('in-view')); }
  $$('[role=tablist]').forEach(tablist => {
    const tabs = $$('[role=tab]', tablist);
    function activate(tab, focus) {
      tabs.forEach(t => {
        const chosen = t === tab;
        t.setAttribute('aria-selected', String(chosen)); t.tabIndex = chosen ? 0 : -1;
        $('#' + t.getAttribute('aria-controls')).hidden = !chosen;
      });
      if (focus) tab.focus();
    }
    tabs.forEach((tab,i) => {
      tab.addEventListener('click', () => activate(tab,false));
      tab.addEventListener('keydown', e => {
        let n;
        if(e.key==='ArrowRight') n=(i+1)%tabs.length;
        if(e.key==='ArrowLeft') n=(i-1+tabs.length)%tabs.length;
        if(e.key==='Home') n=0;
        if(e.key==='End') n=tabs.length-1;
        if(n!==undefined){e.preventDefault();activate(tabs[n],true);}
      });
    });
    activate(tabs[0],false);
  });
  const filterRoot = $('[data-filter-root]');
  if (filterRoot) {
    const items = $$('[data-filter-item]', filterRoot);
    const search = $('[data-search]', filterRoot);
    const filters = $$('[data-filter]', filterRoot);
    const counter = $('[data-result-count]', filterRoot);
    const empty = $('[data-empty]', filterRoot);
    let category = 'Alle';
    const normalize = text => text.toLocaleLowerCase('de-DE').normalize('NFD').replace(/[\u0300-\u036f]/g,'');
    function update() {
      const query = normalize(search?.value.trim() || '');
      let visible = 0;
      items.forEach(item => {
        const show = (category === 'Alle' || item.dataset.category === category) && normalize(item.textContent).includes(query);
        item.hidden = !show; if(show) visible++;
      });
      if(counter) counter.textContent = `${visible} von ${items.length} ${filterRoot.dataset.kind === 'faq' ? 'Fragen' : 'Artikeln'}`;
      if(empty) empty.hidden = visible !== 0;
    }
    filters.forEach(button => button.addEventListener('click', () => {
      category = button.dataset.filter;
      filters.forEach(b=>b.setAttribute('aria-pressed',String(b===button))); update();
    }));
    search?.addEventListener('input', update);
    $('[data-reset]',filterRoot)?.addEventListener('click',()=>{
      if(search) search.value=''; category='Alle';
      filters.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter==='Alle'))); update(); search?.focus();
    });
    const expand = $('[data-expand-all]',filterRoot);
    expand?.addEventListener('click',()=>{
      const visible = items.filter(x=>!x.hidden);
      const open = !visible.every(x=>x.open);
      visible.forEach(x=>x.open=open);
      expand.textContent = open?'Alle schließen':'Alle öffnen';
    });
    update();
  }
  const dialog = $('#document-dialog');
  const launch = $('[data-open-document]');
  launch?.addEventListener('click',()=>{
    if(dialog?.showModal){dialog.showModal();document.body.style.overflow='hidden';}
    else window.open(launch.dataset.pdf,'_blank','noopener');
  });
  $('[data-close-document]')?.addEventListener('click',()=>dialog.close());
  dialog?.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});
  dialog?.addEventListener('close',()=>{document.body.style.overflow='';launch?.focus();});
  const toast = $('.toast'); let toastTimer;
  function notify(message){ if(!toast)return;toast.textContent=message;toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),3000); }
  $('[data-copy-address]')?.addEventListener('click', async () => {
    const address='900 WILSHIRE BLVD, LOS ANGELES, CALIFORNIA 90017';
    try {await navigator.clipboard.writeText(address);notify('Adresse in die Zwischenablage kopiert.');}
    catch {const el=$('.address');if(el){const range=document.createRange();range.selectNodeContents(el);const selection=getSelection();selection.removeAllRanges();selection.addRange(range);}notify('Adresse markiert. Bitte manuell kopieren.');}
  });
  const contacts = window.OMNI_CONTACT || {};
  $$('[data-contact]').forEach(placeholder => {
    const type = placeholder.dataset.contact;
    const value = String(contacts[type] || '').trim();
    if(!value)return;
    let href;
    if(type === 'email') {
      if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))return;
      href='mailto:'+value;
    } else {
      try {const url = new URL(value); if(url.protocol!=='https:'&&url.protocol!=='http:')return;href=url.href;} catch{return;}
    }
    const a=document.createElement('a');
    a.className=placeholder.className; a.dataset.contact=type; a.href=href;
    if(type!=='email'){a.target='_blank';a.rel='noopener noreferrer';}
    if(placeholder.classList.contains('social-item')){
      a.innerHTML=placeholder.innerHTML;const small=$('small',a);if(small)small.textContent='Profil öffnen ↗';
      a.setAttribute('aria-label',`Omni Chain Trading Center INC auf ${$('strong',a).textContent} (neuer Tab)`);
    } else {a.textContent=type==='email'?value:value.replace(/^https?:\/\//,'').replace(/\/$/,'');a.classList.add('text-link');}
    placeholder.replaceWith(a);
  });
})();
