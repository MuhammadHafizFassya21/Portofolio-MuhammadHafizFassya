/* Project and certificate cards, built from data/*.json (edited in admin/). */
(function () {
  'use strict';

  function esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  // The CMS stores /images/..., but GitHub Pages serves the site from a subfolder.
  function asset(path) {
    return esc(path).replace(/^\//, '');
  }

  // Without a translation, the main text is used.
  function text(item, field, lang) {
    return item[field + '_' + lang] || item[field] || '';
  }

  function projectCard(p, i) {
    var title = esc(p.title);
    var image = asset(p.image);
    var tags = (p.tags || []).map(function (tag) {
      return '<span class="px-2 py-1 rounded text-xs font-medium" style="background-color: #0b0f14; color: #94a3b8;">' + esc(tag) + '</span>';
    }).join('');
    var iconLink = function (href, icon, label) {
      return href ? `<a href="${esc(href)}" target="_blank" aria-label="${label}: ${title}"
        class="px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 focus:outline-none focus:ring-2"
        style="background-color: #0b0f14; color: #94a3b8; border: 1px solid #334155;" rel="noopener noreferrer"><i class="${icon}"></i></a>` : '';
    };

    return `<article
      class="project-card group flex flex-col h-full rounded-xl overflow-hidden transition-all duration-300 hover:-translate-y-2 focus-within:ring-2 focus-within:ring-offset-2"
      style="background-color: #1a1f2e; border: 1px solid #334155;" data-category="${esc(p.category)}">
      <div class="relative aspect-video overflow-hidden cursor-pointer" style="background-color: #0b0f14;"
        data-cert-modal data-cert-title="${title}" data-cert-img="${image}">
        <img src="${image}" alt="${title}" class="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" loading="lazy">
        <span class="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-semibold"
          style="background-color: rgba(0, 255, 136, 0.2); color: #00ff88;">${esc(p.category)}</span>
        ${p.status ? `<span class="health-badge health-badge-${esc(p.status)}">${esc(p.status)}</span>` : ''}
      </div>
      <div class="p-5 flex flex-col flex-1 space-y-4">
        <h3 class="text-xl font-bold line-clamp-2" style="color: #f8fafc;" data-field="title">${title}</h3>
        <p class="text-sm line-clamp-2" style="color: #94a3b8;" data-field="description">${esc(p.description)}</p>
        <div class="flex flex-wrap gap-2">${tags}</div>
        <div class="flex flex-wrap gap-3 pt-2 mt-auto">
          <button
            class="flex-1 px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 hover:opacity-90 focus:outline-none focus:ring-2"
            style="background-color: #00ff88; color: #0b0f14;" onclick="openProjectModal(${i})" data-project-details>Details</button>
          ${iconLink(p.github, 'fab fa-github', 'GitHub')}
          ${iconLink(p.demo, 'fas fa-external-link-alt', 'Demo')}
        </div>
      </div>
    </article>`;
  }

  function certCard(c) {
    var title = esc(c.title);
    var image = asset(c.image);
    var skills = (c.skills || []).map(function (skill) {
      return '<span class="px-2 py-0.5 rounded-md bg-[#0b0f14] border border-[#334155] text-[10px] text-[#cbd5e1]">' + esc(skill) + '</span>';
    }).join('');

    return `<div
      class="cert-card group relative bg-[#1a1f2e] border border-[#334155] rounded-2xl overflow-hidden hover:border-[#00ff88]/40 transition-all duration-300 transform hover:-translate-y-2 cursor-pointer shadow-[0_18px_45px_rgba(15,23,42,0.8)] hover:shadow-[0_20px_50px_rgba(15,23,42,0.95),0_0_30px_rgba(45,212,191,0.28)] flex flex-col justify-between"
      data-cert-modal data-cert-title="${title}" data-cert-img="${image}">
      <div>
        <div class="aspect-[16/10] overflow-hidden bg-[#0b0f14]">
          <img src="${image}" alt="${title}" class="w-full h-full object-cover grayscale-[0.2] group-hover:grayscale-0 transition-all duration-500" loading="lazy">
        </div>
        <div class="p-5 border-t border-[#334155] group-hover:border-[#00ff88]/20">
          <span class="text-[#00ff88] text-[10px] font-bold uppercase tracking-widest mb-1 block" data-field="type">${esc(c.type)}</span>
          <h3 class="text-[#f8fafc] font-semibold text-base group-hover:text-[#00ff88] transition-colors line-clamp-1">${title}</h3>
          <p class="text-[#94a3b8] text-xs mt-1">${esc(c.issuer)}</p>
          ${c.date ? `<p class="text-[#64748b] text-[10px] mt-0.5">${esc(c.date)}</p>` : ''}
          ${c.takeaway || skills ? `<div class="mt-3.5 pt-3 border-t border-[#334155]/60 flex flex-col gap-2.5 text-left">
            ${c.takeaway ? `<div>
              <div class="text-[10px] font-semibold text-[#00ff88] uppercase tracking-wider flex items-center gap-1.5 mb-1">
                <i class="fas fa-bullseye text-[9px]"></i> Pencapaian / Key Takeaways
              </div>
              <p class="text-[#94a3b8] text-[11px] leading-relaxed">${esc(c.takeaway)}</p>
            </div>` : ''}
            ${skills ? `<div>
              <div class="text-[10px] font-semibold text-[#38bdf8] uppercase tracking-wider flex items-center gap-1.5 mb-1.5">
                <i class="fas fa-check-circle text-[9px]"></i> Keterampilan yang Divalidasi
              </div>
              <div class="flex flex-wrap gap-1.5">${skills}</div>
            </div>` : ''}
          </div>` : ''}
        </div>
      </div>
    </div>`;
  }

  // Resolves to the items on display. A failure in one section leaves the other working.
  function load(gridId, file, card) {
    var grid = document.getElementById(gridId);
    if (!grid) return Promise.resolve([]);
    // no-cache: GitHub Pages lets browsers keep files for 10 minutes, which would hide new content.
    return fetch(file, { cache: 'no-cache' }).then(function (response) {
      if (!response.ok) throw new Error(file + ': ' + response.status);
      return response.json();
    }).then(function (items) {
      // The CMS appends new entries; visitors see the newest first.
      items.reverse();
      grid.innerHTML = items.map(card).join('');
      return items;
    }).catch(function (error) {
      console.error(error);
      grid.innerHTML = '<p class="text-center" style="color: #94a3b8; grid-column: 1 / -1;">Konten belum bisa dimuat. Silakan muat ulang halaman.</p>';
      return [];
    });
  }

  var portfolio = window.portfolio = { esc: esc, asset: asset, text: text, projectCard: projectCard, certCard: certCard, projects: [], certificates: [] };
  portfolio.ready = Promise.all([
    load('projectsGrid', 'data/projects.json', projectCard).then(function (items) { portfolio.projects = items; }),
    load('cert-grid', 'data/certificates.json', certCard).then(function (items) { portfolio.certificates = items; })
  ]);
})();
