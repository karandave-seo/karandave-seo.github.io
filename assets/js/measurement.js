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
  document.addEventListener('click', e => {
    if (!e.isTrusted || !(e.target instanceof Element)) return;
    const b = e.target.closest('button');
    if (b) {
      const id = b.getAttribute('aria-controls') || '';
      let m;
      if (b.matches('[data-pj-project]') && (m = /^pj-project-([01])$/.exec(id))) {
        if (b.getAttribute('aria-pressed') !== 'true') send('project_select', { project_type: projects[+m[1]] });
      } else if (b.matches('[data-pj-tab]') && (m = /^pj-([01])-([0-3])$/.exec(id))) {
        if (b.getAttribute('aria-pressed') !== 'true') send('project_detail_select', { project_type: projects[+m[1]], detail_type: sections[+m[2]] });
      } else if (b.matches('[data-inspect]') && (m = /^inspect-([01])-([0-5])$/.exec(id))) {
        if (b.getAttribute('aria-pressed') !== 'true') send('project_inspection_select', { project_type: projects[+m[1]], detail_type: inspections[+m[1]][+m[2]] });
      } else if (b.matches('.cap-trigger') && (m = /^cap-detail-([0-5])$/.exec(id))) {
        if (b.getAttribute('aria-expanded') !== 'true') send('capability_expand', { capability_type: capabilities[+m[1]] });
      } else if (b.matches('.mr-spine') && (m = /^mr-volume-([01])$/.exec(id))) {
        send('research_select', { research_topic: topics[+m[1]] });
      } else if (b.matches('.mr-open') && (m = /^mr-details-([01])$/.exec(id))) {
        if (b.getAttribute('aria-expanded') !== 'true') send('research_open', { research_topic: topics[+m[1]] });
      } else if (b.matches('button[onclick="window.print()"]') && location.pathname === '/resume/') {
        send('resume_print_click');
      }
      return;
    }
    const a = e.target.closest('a[href]');
    if (!a) return;
    const href = a.getAttribute('href') || '';
    if (href.startsWith('mailto:') || href.startsWith('https://mail.google.com/mail/?')) send('email_contact_click');
    else if (href === '/resume/' && location.pathname === '/') send('resume_link_click');
  }, true);
})();
