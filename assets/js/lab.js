(() => {
  'use strict';

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const content = window.LAB_CONTENT || { projects: [], skills: [] };

  const projects = content.projects.slice(0, 3);
  $('#project-grid').innerHTML = projects.map((project) => `
    <article class="project-card reveal" style="--project-accent:${project.accent}">
      <div class="project-art">${project.art}</div>
      <div class="project-body">
        <div class="project-meta"><span class="project-kind">${project.category}</span><span>ORIGINAL / ${project.number}</span></div>
        <h3>${project.name}</h3>
        ${project.description ? `<p>${project.description}</p>` : ''}
        <div class="project-footer"><span>${project.note}</span><a href="${project.url}" target="_blank" rel="noreferrer">SOURCE ↗</a></div>
      </div>
    </article>`).join('');

  const githubProjects = window.GITHUB_PROJECTS || [];
  const repoGrid = $('#github-repo-grid');
  const repoSearch = $('#repo-search');
  const repoCount = $('#github-repo-count');
  const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  function renderRepositories(query = '') {
    const normalized = query.trim().toLowerCase();
    const filtered = githubProjects.filter((repo) => `${repo.name} ${repo.description || ''} ${repo.language || ''}`.toLowerCase().includes(normalized));
    repoCount.textContent = `${filtered.length} / ${githubProjects.length} REPOSITORIES`;
    repoGrid.innerHTML = filtered.map((repo) => `
      <article class="github-repo-card">
        <div class="github-repo-meta"><span>${repo.language ? escapeHtml(repo.language) : 'REPOSITORY'}</span>${repo.fork ? '<span class="repo-fork">FORK</span>' : '<span class="repo-original">ORIGINAL</span>'}</div>
        <h3><a href="${escapeHtml(repo.url)}" target="_blank" rel="noreferrer">${escapeHtml(repo.name)} ↗</a></h3>
        <p>${escapeHtml(repo.description || 'No public description is set for this repository.')}</p>
      </article>`).join('') || '<p class="repo-empty">No repositories match that search.</p>';
  }
  renderRepositories();
  repoSearch.addEventListener('input', () => renderRepositories(repoSearch.value));

  $('#hero-project-list').innerHTML = projects.map((project) => `
    <a class="hero-project" href="#projects">
      <span class="hero-project-number">${project.number}.</span>
      <span class="hero-project-copy"><strong>${project.name}</strong>${project.description ? `<small>${project.description}</small>` : ''}</span>
      <span class="hero-project-kind">${project.category}</span>
    </a>`).join('');

  const skillClusterList = $('#skill-clusters');
  const orbitNodes = $$('.orbit-node');
  const clusterCards = new Map();
  skillClusterList.innerHTML = content.skills.map((skill, index) => `
    <details class="skill-cluster" data-skill-cluster="${escapeHtml(skill.id)}" style="--cluster-accent:${escapeHtml(skill.accent)};--cluster-glow:${escapeHtml(skill.glow)}"${index === 0 ? ' open' : ''}>
      <summary><span class="skill-index">${escapeHtml(skill.index)}</span><span class="skill-name">${escapeHtml(skill.name)}</span><span class="skill-card-toggle" aria-hidden="true">${index === 0 ? '−' : '+'}</span></summary>
      <div class="skill-cluster-body"><div class="tech-badges">${skill.technologies.map((tech, badgeIndex) => `
          <span class="tech-badge" style="--badge-index:${badgeIndex};--brand-accent:${escapeHtml(tech[2])};--cluster-accent:${escapeHtml(skill.accent)}"><span class="tech-badge-mark" aria-hidden="true">${escapeHtml(tech[1])}</span><span>${escapeHtml(tech[0])}</span></span>`).join('')}</div></div>
    </details>`).join('');
  content.skills.forEach((skill) => clusterCards.set(skill.id, skillClusterList.querySelector(`[data-skill-cluster="${skill.id}"]`)));
  $('#supporting-tools').innerHTML = `<span class="supporting-tools-label">ADDITIONAL TOOLS</span><div>${content.supportingTools.map((tool) => `<span class="support-tool"><b style="--brand-accent:${escapeHtml(tool[2])}" aria-hidden="true">${escapeHtml(tool[1])}</b>${escapeHtml(tool[0])}</span>`).join('')}</div>`;

  const timeline = $('#timeline');
  const renderJourneyGroup = (group) => `<section class="journey-group"><h4>${escapeHtml(group.label)}</h4>${group.kind === 'scores'
    ? `<div class="journey-stat-row">${group.items.map((item) => { const [label, value] = item.split(' · '); return `<div><span>${escapeHtml(label)}</span><strong>${escapeHtml(value || '')}</strong></div>`; }).join('')}</div>`
    : `<ul class="journey-bullets">${group.items.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ul>`}</section>`;
  timeline.innerHTML = (content.journey || []).map((chapter, index) => `
    <li class="timeline-chapter ${index % 2 === 0 ? 'is-left' : 'is-right'}" data-journey-item="${escapeHtml(chapter.number)}" style="--chapter-accent:${escapeHtml(chapter.accent)}">
      <span class="timeline-node" aria-hidden="true">${escapeHtml(chapter.number)}</span>
      <article class="journey-story">
        <div class="journey-meta"><span class="eyebrow">${escapeHtml(chapter.label)}</span><time class="journey-date">${escapeHtml(chapter.date)}</time></div>
        <h3 class="journey-title">${escapeHtml(chapter.title)}</h3>
        ${chapter.headline ? `<p class="journey-headline">${escapeHtml(chapter.headline)}</p>` : ''}
        ${chapter.description ? `<p class="journey-summary-description">${escapeHtml(chapter.description)}</p>` : ''}
        ${chapter.degree ? `<p class="journey-degree">${escapeHtml(chapter.degree)}</p>` : ''}
        ${chapter.scores ? `<div class="journey-stat-row">${chapter.scores.map((score) => `<div><span>${escapeHtml(score[0])}</span><strong>${escapeHtml(score[1])}</strong></div>`).join('')}</div>` : ''}
        ${chapter.sections ? chapter.sections.map(renderJourneyGroup).join('') : ''}
        ${chapter.roles ? `<ol class="experience-sequence">${chapter.roles.map((role) => `<li><div><h4>${escapeHtml(role.title)}</h4><p>${escapeHtml(role.organization)}</p><small>${[role.type, role.location, role.mode, role.recognition, role.skills].filter(Boolean).map(escapeHtml).join(' · ')}</small></div><time>${escapeHtml(role.date)}</time></li>`).join('')}</ol>` : ''}
        ${chapter.projects ? `<ul class="journey-project-list" aria-label="Current project focus">${chapter.projects.map((project) => `<li>${escapeHtml(project)}</li>`).join('')}</ul>` : ''}
      </article>
    </li>`).join('');

  const journeyItems = $$('.timeline-chapter', timeline);
  const intersectingJourneyItems = new Set();
  const journeyObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => entry.isIntersecting ? intersectingJourneyItems.add(entry.target) : intersectingJourneyItems.delete(entry.target));
    const visible = [...intersectingJourneyItems].filter((item) => item.isConnected);
    if (!visible.length) return;
    visible.sort((a, b) => {
      const aRect = a.getBoundingClientRect();
      const bRect = b.getBoundingClientRect();
      return Math.abs(aRect.top + aRect.height / 2 - innerHeight * .48) - Math.abs(bRect.top + bRect.height / 2 - innerHeight * .48);
    });
    journeyItems.forEach((item) => {
      const isCurrent = item === visible[0];
      item.classList.toggle('is-current', isCurrent);
      if (isCurrent) item.setAttribute('aria-current', 'step');
      else item.removeAttribute('aria-current');
    });
  }, { rootMargin:'-30% 0px -42% 0px', threshold:0 });
  journeyItems.forEach((item) => journeyObserver.observe(item));
  let journeyProgressFrame = 0;
  function updateJourneyProgress() {
    if (journeyProgressFrame) return;
    journeyProgressFrame = requestAnimationFrame(() => {
      journeyProgressFrame = 0;
      const bounds = timeline.getBoundingClientRect();
      const progress = Math.max(0, Math.min(100, ((innerHeight * .52 - bounds.top) / Math.max(1, bounds.height)) * 100));
      timeline.style.setProperty('--journey-progress', `${progress}%`);
    });
  }
  addEventListener('scroll', updateJourneyProgress, { passive:true });
  addEventListener('resize', updateJourneyProgress, { passive:true });
  updateJourneyProgress();

  function selectSkillCluster(id, expand = true) {
    const selected = content.skills.find((skill) => skill.id === id);
    if (!selected) return;
    $('#capability-orbit').dataset.activeSkill = id;
    orbitNodes.forEach((node) => node.setAttribute('aria-pressed', String(node.dataset.skillSelect === id)));
    content.skills.forEach((skill) => {
      const card = clusterCards.get(skill.id);
      if (skill.id === id && expand) card.open = true;
      else if (skill.id !== id) card.open = false;
      card.classList.remove('is-active','is-revealing');
      card.querySelector('.skill-card-toggle').textContent = card.open ? '−' : '+';
    });
    const activeCard = clusterCards.get(id);
    activeCard.classList.add('is-active','is-revealing');
    setTimeout(() => activeCard.classList.remove('is-revealing'), 650);
  }
  orbitNodes.forEach((node) => node.addEventListener('click', () => selectSkillCluster(node.dataset.skillSelect)));
  content.skills.forEach((skill) => {
    const card = clusterCards.get(skill.id);
    card.addEventListener('toggle', () => {
      card.querySelector('.skill-card-toggle').textContent = card.open ? '−' : '+';
      if (card.open) selectSkillCluster(skill.id, false);
      else {
        card.classList.remove('is-active','is-revealing');
        orbitNodes.find((node) => node.dataset.skillSelect === skill.id)?.setAttribute('aria-pressed','false');
      }
    });
    card.querySelector('summary').addEventListener('click', (event) => {
      event.preventDefault();
      if (card.open) {
        card.open = false;
        card.classList.remove('is-active','is-revealing');
      } else selectSkillCluster(skill.id);
    });
  });
  selectSkillCluster(content.skills[0].id, false);

  const header = $('#topbar');
  const nav = $('#nav-links');
  const menu = $('.menu-toggle');
  const sections = $$('main section[id]');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

  const closeMenu = () => {
    if (!menu) return;
    menu.setAttribute('aria-expanded', 'false');
    menu.setAttribute('aria-label', 'Open navigation');
    nav.classList.remove('open');
  };

  const updateHeader = () => header.classList.toggle('scrolled', scrollY > 18);
  addEventListener('scroll', updateHeader, { passive: true });
  updateHeader();

  if (menu) {
    menu.addEventListener('click', () => {
      const open = menu.getAttribute('aria-expanded') !== 'true';
      menu.setAttribute('aria-expanded', String(open));
      menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
      nav.classList.toggle('open', open);
    });
    nav.addEventListener('click', (event) => { if (event.target.closest('a')) closeMenu(); });
    document.addEventListener('click', (event) => { if (!event.target.closest('.nav')) closeMenu(); });
    addEventListener('resize', () => { if (innerWidth > 820) closeMenu(); }, { passive: true });
  }

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('in-view');
      revealObserver.unobserve(entry.target);
    });
  }, { threshold: 0.12 });
  $$('.reveal, .section-heading, .origin-copy, .flame-card, #timeline > li, .contact-content').forEach((element) => {
    element.classList.add('reveal');
    revealObserver.observe(element);
  });

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      $$('.nav-links a').forEach((link) => {
        if (link.getAttribute('href') === `#${entry.target.id}`) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    });
  }, { rootMargin: '-18% 0px -57% 0px', threshold: [0, 0.2, 0.5] });
  sections.forEach((section) => sectionObserver.observe(section));

  const palette = $('#command-dialog');
  const search = $('#command-search');
  const results = $('#command-results');
  const commands = [
    ['The Pilot / about Amitava', '#about'],
    ['The Originals / three projects', '#projects'],
    ['Toolkit / skills', '#intelligence'],
    ['My Journey', '#evolution'],
    ['Connect on LinkedIn', 'https://www.linkedin.com/in/amitavoo/'],
    ['Open GitHub', 'https://github.com/Amitavoo']
  ];
  let oldFocus = null;
  let selected = 0;

  function renderCommands() {
    const query = search.value.trim().toLowerCase();
    const matches = commands.filter((command) => command[0].toLowerCase().includes(query));
    selected = Math.max(0, Math.min(selected, matches.length - 1));
    results.innerHTML = matches.length ? matches.map((command, index) => `
      <button class="command-option" role="option" aria-selected="${index === selected}" data-href="${command[1]}">
        <span>${command[0]}</span><span>${command[1].replace('#', '')}</span>
      </button>`).join('') : '<div class="command-empty">No matching section.</div>';
  }

  function openPalette() {
    if (palette.open) return;
    oldFocus = document.activeElement;
    palette.showModal();
    search.value = '';
    selected = 0;
    renderCommands();
    requestAnimationFrame(() => search.focus());
  }

  function closePalette() {
    if (palette.open) palette.close();
    if (oldFocus && oldFocus.focus) oldFocus.focus();
  }

  function chooseCommand(href) {
    closePalette();
    if (href.startsWith('#')) $(href)?.scrollIntoView({ behavior: reducedMotion.matches ? 'auto' : 'smooth' });
    else window.open(href, '_blank', 'noopener,noreferrer');
  }

  $('#command-open').addEventListener('click', openPalette);
  $('#command-close').addEventListener('click', closePalette);
  palette.addEventListener('click', (event) => {
    if (event.target === palette) closePalette();
    const option = event.target.closest('[data-href]');
    if (option) chooseCommand(option.dataset.href);
  });
  search.addEventListener('input', () => { selected = 0; renderCommands(); });
  search.addEventListener('keydown', (event) => {
    const count = $$('.command-option', results).length;
    if (event.key === 'ArrowDown' && count) { event.preventDefault(); selected = (selected + 1) % count; renderCommands(); }
    if (event.key === 'ArrowUp' && count) { event.preventDefault(); selected = (selected + count - 1) % count; renderCommands(); }
    if (event.key === 'Enter') { const option = $('.command-option[aria-selected="true"]', results); if (option) { event.preventDefault(); chooseCommand(option.dataset.href); } }
  });
  document.addEventListener('keydown', (event) => {
    const editing = event.target.closest('input, textarea, select, [contenteditable="true"]');
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); openPalette(); }
    else if (!editing && !event.ctrlKey && !event.metaKey && event.key.toLowerCase() === 'j') { event.preventDefault(); openPalette(); }
    else if (event.key === 'Escape' && palette.open) closePalette();
  });

  const portrait = $('.portrait-stage');
  const portraitFrame = $('#reactor-frame');
  if (portrait && portraitFrame && !reducedMotion.matches) {
    portrait.addEventListener('pointermove', (event) => {
      const bounds = portrait.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;
      portraitFrame.style.transform = `perspective(900px) rotateY(${x * 4}deg) rotateX(${-y * 3}deg)`;
    });
    portrait.addEventListener('pointerleave', () => { portraitFrame.style.transform = ''; });
  }

  const egg = $('.easter-egg');
  const message = $('#egg-message');
  egg.addEventListener('click', () => {
    message.hidden = !message.hidden;
    egg.setAttribute('aria-expanded', String(!message.hidden));
    egg.setAttribute('aria-label', message.hidden ? 'Reveal creation in Bengali' : 'Hide creation in Bengali');
  });
  const emailCopyButton = $('#copy-email');
  const emailCopyStatus = $('#copy-email-status');
  if (emailCopyButton && emailCopyStatus) {
    let emailCopyTimer;
    emailCopyButton.addEventListener('click', async () => {
      const address = $('#contact-email').textContent.trim();
      let copied = false;
      try {
        if (navigator.clipboard?.writeText) {
          await navigator.clipboard.writeText(address);
          copied = true;
        }
      } catch (_) { /* Use the local fallback below when clipboard permission is unavailable. */ }
      if (!copied) {
        const field = document.createElement('textarea');
        field.value = address;
        field.setAttribute('readonly', '');
        field.style.position = 'fixed';
        field.style.opacity = '0';
        document.body.append(field);
        field.select();
        try { copied = document.execCommand('copy'); } catch (_) { copied = false; }
        field.remove();
      }
      const label = $('span', emailCopyButton);
      label.textContent = copied ? 'COPIED' : 'COPY FAILED';
      emailCopyStatus.textContent = copied ? 'ADDRESS COPIED' : 'SELECT THE EMAIL TO COPY';
      emailCopyButton.setAttribute('aria-label', copied ? 'Email address copied' : 'Copy email address failed');
      clearTimeout(emailCopyTimer);
      emailCopyTimer = setTimeout(() => {
        label.textContent = 'COPY';
        emailCopyStatus.textContent = '';
        emailCopyButton.setAttribute('aria-label', 'Copy email address');
      }, 2200);
    });
  }
  $('#year').textContent = new Date().getFullYear();
})();
