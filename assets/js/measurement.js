/* Portfolio interaction measurement. Static allowlists; never send form values or link URLs. */
(() => {
  'use strict';
  const send = (name, params = {}) => {
    if (typeof window.gtag === 'function') window.gtag('event', name, { ...params, send_to: 'G-ZCSLH24PK9' });
  };
  const projects = ['b2b_seo', 'local_seo'];
  const sections = ['objective', 'contributions', 'inspection', 'deliverables'];
  const inspections = [
    ['xml_sitemap', 'robots_txt', 'canonicals', 'indexing', 'metadata', 'json_ld'],
    ['business_profile', 'nap_consistency', 'location_page_seo', 'localbusiness_schema', 'organization_schema', 'analytics_reporting']
  ];
  const capabilities = ['seo', 'marketing_analytics', 'content_strategy', 'market_research', 'digital_strategy', 'ai_in_marketing'];
  const topics = ['ai_in_marketing', 'electric_mobility'];
  const profileDetails = ['seo_experience', 'certifications_tools', 'professional_opportunities'];
  const credentials = new Map([
    ['https://www.credential.net/43be217d-9d97-42d6-842e-7f0648c3bbb1', 'google_analytics'],
    ['https://ahrefs.com/academy/certificate/6e52d1c975794d499a972223feb83484', 'ahrefs_marketing']
  ]);
  document.addEventListener('click', e => {
    if (!e.isTrusted || !(e.target instanceof Element)) return;
    const b = e.target.closest('button');
    if (b) {
      const id = b.getAttribute('aria-controls') || '';
      let m;
      if (b.matches('[data-pj-project]') && (m = /^pj-project-([01])$/.exec(id))) {
        if (b.getAttribute('aria-pressed') !== 'true') send('view_project', { project_type: projects[+m[1]] });
      } else if (b.matches('[data-pj-tab]') && (m = /^pj-([01])-([0-3])$/.exec(id))) {
        if (b.getAttribute('aria-pressed') !== 'true') send('view_project_details', { project_type: projects[+m[1]], detail_type: sections[+m[2]] });
      } else if (b.matches('[data-inspect]') && (m = /^inspect-([01])-([0-5])$/.exec(id))) {
        if (b.getAttribute('aria-pressed') !== 'true') send('view_seo_inspection', { project_type: projects[+m[1]], detail_type: inspections[+m[1]][+m[2]] });
      } else if (b.matches('#about .profile-focus-trigger') && (m = /^about-panel-([0-2])$/.exec(id))) {
        if (b.getAttribute('aria-pressed') !== 'true') send('view_about_detail', { detail_type: profileDetails[+m[1]] });
      } else if (b.matches('.cap-trigger') && (m = /^cap-detail-([0-5])$/.exec(id))) {
        if (b.getAttribute('aria-expanded') !== 'true') send('view_skill', { capability_type: capabilities[+m[1]] });
      } else if (b.matches('#market-research .ri-tab') && (m = /^ri-panel-([01])$/.exec(id))) {
        if (b.getAttribute('aria-selected') !== 'true') send('select_research', { research_topic: topics[+m[1]] });
      } else if (b.matches('button[onclick="window.print()"]') && location.pathname === '/resume/') {
        send('print_resume');
      }
      return;
    }
    const a = e.target.closest('a[href]');
    if (!a) return;
    const href = a.getAttribute('href') || '';
    const capability = a.matches('#capabilities .cap-stack-link') && /^#cap-detail-([0-5])$/.exec(href);
    if (capability) {
      if (a.getAttribute('aria-current') !== 'true') send('view_skill', { capability_type: capabilities[+capability[1]] });
    } else if (href.startsWith('mailto:') || href.startsWith('https://mail.google.com/mail/?')) send('click_email');
    else if (/^https:\/\/www\.linkedin\.com\/in\/karandave-seo\/?$/.test(href)) send('click_linkedin');
    else if (credentials.has(href)) send('verify_certificate', { certificate_type: credentials.get(href) });
    else if (href === '/resume/' && location.pathname === '/') send('open_resume');
    else if (a.matches('#market-research .ri-link') && topics.includes(a.dataset.researchTopic)) send('view_research', { research_topic: a.dataset.researchTopic });
  }, true);

  // The current tab interfaces also activate panels with arrow, Home and End keys.
  document.addEventListener('keydown', e => {
    if (!e.isTrusted || e.altKey || e.ctrlKey || e.metaKey || !(e.target instanceof Element)) return;
    const b = e.target.closest('button, #capabilities .cap-stack-link');
    if (!b) return;
    const id = b.getAttribute('aria-controls') || (b.matches('#capabilities .cap-stack-link') ? (b.getAttribute('href') || '').slice(1) : '');
    let m, values, name, param;
    if (b.matches('.cap-trigger, #capabilities .cap-stack-link') && (m = /^cap-detail-([0-5])$/.exec(id))) {
      values = capabilities;
      name = 'view_skill';
      param = 'capability_type';
    } else if (b.matches('#about .profile-focus-trigger') && (m = /^about-panel-([0-2])$/.exec(id))) {
      values = profileDetails;
      name = 'view_about_detail';
      param = 'detail_type';
    } else if (b.matches('#market-research .ri-tab') && (m = /^ri-panel-([01])$/.exec(id))) {
      values = topics;
      name = 'select_research';
      param = 'research_topic';
    } else return;
    const current = +m[1];
    let next;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = (current + 1) % values.length;
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = (current + values.length - 1) % values.length;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = values.length - 1;
    else return;
    if (next !== current) send(name, { [param]: values[next] });
  }, true);
})();

/* Microsoft Clarity: portfolio only; do not grant cookie consent by default. */
(() => {
  'use strict';
  if (location.hostname !== 'karandave-seo.github.io') return;
  if (window.clarity || document.querySelector('script[src^="https://www.clarity.ms/tag/"]')) return;

  window.clarity = function () {
    (window.clarity.q = window.clarity.q || []).push(arguments);
  };
  window.clarity('consentv2', { ad_Storage: 'denied', analytics_Storage: 'denied' });

  const tag = document.createElement('script');
  tag.async = true;
  tag.src = 'https://www.clarity.ms/tag/zug2z17rns';
  // Keep the resume behavior unchanged. On the homepage, let the hero render
  // before starting session recording, or start early on the first interaction.
  if (location.pathname !== '/') { document.head.appendChild(tag); return; }
  let started = false;
  const start = () => {
    if (started) return;
    started = true;
    window.removeEventListener('pointerdown', start, true);
    window.removeEventListener('keydown', start, true);
    window.removeEventListener('touchstart', start, true);
    document.head.appendChild(tag);
  };
  const afterLoad = () => {
    setTimeout(start, 1800);
    requestAnimationFrame(() => requestAnimationFrame(() => {
      if ('requestIdleCallback' in window) window.requestIdleCallback(start, { timeout: 1200 });
      else setTimeout(start, 0);
    }));
  };
  window.addEventListener('pointerdown', start, { capture: true, passive: true, once: true });
  window.addEventListener('touchstart', start, { capture: true, passive: true, once: true });
  window.addEventListener('keydown', start, { capture: true, once: true });
  if (document.readyState === 'complete') afterLoad();
  else window.addEventListener('load', afterLoad, { once: true });
})();
