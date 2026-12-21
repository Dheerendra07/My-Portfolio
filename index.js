(() => {
  "use strict";

  const data = window.PORTFOLIO_DATA;
  if (!data) {
    document.documentElement.classList.add("data-unavailable");
    return;
  }

  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];
  const escapeHTML = (value = "") => String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
  const linkMarkup = (url, label, className = "row-link") => url
    ? '<a class="' + className + '" href="' + escapeHTML(url) + '" target="_blank" rel="noopener noreferrer">' + escapeHTML(label) + ' <span aria-hidden="true">↗</span></a>'
    : "";

  const projectMap = new Map(data.projects.map((project) => [project.id, project]));
  const featuredRoot = $("#featured-work");
  const projectRoot = $("#project-index");
  const projectSearch = $("#project-search");
  const filters = $("#project-filters");
  let activeFilter = "all";
  let searchTerm = "";

  function renderFeatured() {
    if (!featuredRoot) return;
    featuredRoot.innerHTML = data.featured.map((id, index) => {
      const project = projectMap.get(id);
      if (!project) return "";
      const number = String(index + 1).padStart(2, "0");
      return '<article class="feature-row" data-reveal>' +
        '<div class="feature-number mono">' + number + '<span> / 04</span></div>' +
        '<div class="feature-main">' +
          '<div class="feature-meta mono"><span>' + escapeHTML(project.kind) + '</span><span>' + escapeHTML(project.year) + '</span></div>' +
          '<h3>' + escapeHTML(project.title) + '</h3>' +
          '<p>' + escapeHTML(project.summary) + '</p>' +
          '<div class="feature-stack">' + project.stack.slice(0, 5).map((item) => '<span>' + escapeHTML(item) + '</span>').join("") + '</div>' +
          '<div class="feature-actions">' + linkMarkup(project.demo, project.demo ? "Open project" : "", "feature-link") +
            (project.repo ? linkMarkup(project.repo, "Source repository", "feature-link") : '<span class="source-private mono">SOURCE PRIVATE</span>') +
          '</div>' +
        '</div>' +
        '<div class="feature-side"><span class="status-pill status-' + escapeHTML(project.statusKind) + '">' + escapeHTML(project.status) + '</span><span class="feature-arrow" aria-hidden="true">↗</span></div>' +
      '</article>';
    }).join("");
  }

  function matchesProject(project) {
    const categoryMatch = activeFilter === "all" || project.category === activeFilter;
    const haystack = [project.title, project.kind, project.summary, project.stack.join(" "), project.status].join(" ").toLowerCase();
    return categoryMatch && haystack.includes(searchTerm);
  }

  function renderProjects() {
    if (!projectRoot) return;
    const items = data.projects.filter((project) => !data.featured.includes(project.id) && matchesProject(project));
    const total = activeFilter === "all" && !searchTerm ? items.length + data.featured.length : items.length;
    const countLabel = activeFilter === "all" && !searchTerm ? "PROJECTS IN ARCHIVE" : "MATCHING ENTRIES";
    $("#project-count").textContent = String(total).padStart(2, "0") + " " + countLabel;
    if (!items.length) {
      projectRoot.innerHTML = '<p class="empty-state">No entries match this search. Try another term or filter.</p>';
      return;
    }
    projectRoot.innerHTML = items.map((project, index) => {
      const number = String(data.projects.indexOf(project) + 1).padStart(2, "0");
      return '<article class="project-entry" data-project="' + escapeHTML(project.id) + '">' +
        '<span class="entry-number mono">' + number + '</span>' +
        '<div class="entry-title-wrap"><p class="entry-kicker mono">' + escapeHTML(project.kind) + ' · ' + escapeHTML(project.year) + '</p><h4>' + escapeHTML(project.title) + '</h4></div>' +
        '<span class="entry-status"><i class="status-dot status-dot-' + escapeHTML(project.statusKind) + '"></i>' + escapeHTML(project.status) + '</span>' +
        '<div class="entry-actions">' + linkMarkup(project.demo, "Live", "entry-link") + (project.repo ? linkMarkup(project.repo, "Code", "entry-link") : '<span class="source-private mono">SOURCE PRIVATE</span>') +
          '<button class="entry-expand" type="button" aria-expanded="false" aria-controls="detail-' + escapeHTML(project.id) + '">Details <span aria-hidden="true">+</span></button>' +
        '</div>' +
        '<div class="entry-detail" id="detail-' + escapeHTML(project.id) + '" hidden>' +
          '<p>' + escapeHTML(project.summary) + '</p>' +
          '<div class="detail-meta"><span><b>Contribution</b>' + escapeHTML(project.role) + '</span><span><b>Stack</b>' + escapeHTML(project.stack.join(" · ")) + '</span></div>' +
          '<p class="detail-note">' + escapeHTML(project.note) + '</p>' +
        '</div>' +
      '</article>';
    }).join("");
    observeReveals(projectRoot);
  }

  filters?.addEventListener("click", (event) => {
    const button = event.target.closest("[data-filter]");
    if (!button) return;
    activeFilter = button.dataset.filter;
    $$(".filter-button", filters).forEach((item) => {
      const selected = item === button;
      item.classList.toggle("is-active", selected);
      item.setAttribute("aria-pressed", String(selected));
    });
    renderProjects();
  });

  projectSearch?.addEventListener("input", () => {
    searchTerm = projectSearch.value.trim().toLowerCase();
    renderProjects();
  });

  projectRoot?.addEventListener("click", (event) => {
    const button = event.target.closest(".entry-expand");
    if (!button) return;
    const panel = $("#" + CSS.escape(button.getAttribute("aria-controls")));
    const expanded = button.getAttribute("aria-expanded") === "true";
    button.setAttribute("aria-expanded", String(!expanded));
    button.innerHTML = expanded ? 'Details <span aria-hidden="true">+</span>' : 'Close <span aria-hidden="true">−</span>';
    panel.hidden = expanded;
    button.closest(".project-entry").classList.toggle("is-expanded", !expanded);
  });

  function renderLearningTracks() {
    const root = $("#learning-tracks");
    if (!root || !Array.isArray(data.learningTracks)) return;
    root.innerHTML = data.learningTracks.map((track, index) => {
      const references = (track.references || []).map((item) =>
        linkMarkup(item.url, item.label, "study-reference")
      ).join("");
      const secondaryLinks = [
        linkMarkup(track.notion, "Open Notion notes", "study-notion-link"),
        linkMarkup(track.folder, "Open learning folder", "study-notion-link"),
        linkMarkup(track.capstone, "Open capstone", "study-notion-link")
      ].filter(Boolean).join("");
      return '<article class="study-track" data-reveal>' +
        '<div class="study-track-top"><span class="mono study-track-number">' + String(index + 1).padStart(2, "0") + ' / 0' + data.learningTracks.length + '</span>' +
          '<span class="mono study-track-count">' + escapeHTML(track.count) + '</span></div>' +
        '<p class="study-track-meta mono">' + escapeHTML(track.updated) + '</p>' +
        '<h4>' + escapeHTML(track.title) + '</h4>' +
        '<p class="study-track-subtitle">' + escapeHTML(track.subtitle) + '</p>' +
        '<p class="study-track-summary">' + escapeHTML(track.summary) + '</p>' +
        '<p class="study-track-status"><span class="status-dot"></span>' + escapeHTML(track.status) + '</p>' +
        '<p class="study-track-evidence">' + escapeHTML(track.evidence) + '</p>' +
        (secondaryLinks ? '<div class="study-track-links">' + secondaryLinks + '</div>' : '') +
        '<div class="study-reference-list"><span class="mono">REFERENCE LIBRARY</span>' + references + '</div>' +
      '</article>';
    }).join("");
  }

  function renderTimeline() {
    const root = $("#learning-timeline");
    if (!root) return;
    root.innerHTML = data.learningTimeline.map((entry, index) => {
      const label = entry.state === "gap" ? "ARCHIVE GAP" : entry.state === "event" ? "PROJECT + EVENT RECORD" : "PROJECT / LEARNING RECORD";
      const links = (entry.links || []).map((item) => linkMarkup(item.url, item.label, "timeline-link")).join("");
      return '<article class="timeline-entry timeline-' + escapeHTML(entry.state) + '" data-reveal>' +
        '<div class="timeline-date"><span class="timeline-month">' + escapeHTML(entry.month) + '</span><span class="timeline-year mono">' + escapeHTML(entry.year) + '</span></div>' +
        '<div class="timeline-marker" aria-hidden="true"></div>' +
        '<div class="timeline-content">' +
          '<div class="timeline-label mono"><span class="timeline-label-dot"></span>' + label + '</div>' +
          '<p class="timeline-summary">' + escapeHTML(entry.summary) + '</p>' +
          (entry.used ? '<p class="timeline-used"><b>Applied in</b> ' + escapeHTML(entry.used) + '</p>' : '') +
          '<p class="timeline-source"><b>Record</b> ' + escapeHTML(entry.source) + '</p>' +
          (links ? '<div class="timeline-links">' + links + '</div>' : '') +
        '</div>' +
      '</article>';
    }).join("");
  }

  function renderCredentials() {
    const root = $("#credential-list");
    if (!root) return;
    root.innerHTML = data.credentials.map((credential, index) =>
      '<article class="credential-row" data-reveal>' +
        '<span class="credential-index mono">' + String(index + 1).padStart(2, "0") + '</span>' +
        '<div><h3>' + escapeHTML(credential.title) + '</h3><p>' + escapeHTML(credential.issuer) + ' · ' + escapeHTML(credential.date) + '</p><small>' + escapeHTML(credential.detail) + '</small></div>' +
        linkMarkup(credential.url, "Verify", "credential-link") +
      '</article>'
    ).join("");
  }

  function renderSkills() {
    const root = $("#skill-groups");
    if (!root) return;
    root.innerHTML = data.skillGroups.map((group) =>
      '<div class="skill-group"><h3 class="mono">' + escapeHTML(group.title) + '</h3><div class="skill-tags">' +
      group.items.map((item) => '<span>' + escapeHTML(item) + '</span>').join("") +
      '</div></div>'
    ).join("");
  }

  const menuButton = $(".menu-toggle");
  const nav = $("#primary-nav");
  function closeMenu() {
    menuButton?.setAttribute("aria-expanded", "false");
    menuButton?.setAttribute("aria-label", "Open navigation");
    nav?.classList.remove("is-open");
    document.body.classList.remove("menu-open");
  }
  menuButton?.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
    nav?.classList.toggle("is-open", !isOpen);
    document.body.classList.toggle("menu-open", !isOpen);
  });
  $$("#primary-nav a").forEach((link) => link.addEventListener("click", closeMenu));
  window.addEventListener("resize", () => { if (window.innerWidth > 820) closeMenu(); }, { passive: true });

  function observeReveals(scope = document) {
    const elements = $$("[data-reveal]", scope).filter((element) => !element.dataset.revealBound);
    if (!elements.length) return;
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -36px 0px" });
    elements.forEach((element) => {
      element.dataset.revealBound = "true";
      observer.observe(element);
    });
  }

  const backToTop = $(".back-to-top");
  window.addEventListener("scroll", () => {
    backToTop?.classList.toggle("is-visible", window.scrollY > 650);
    $(".site-header")?.classList.toggle("is-scrolled", window.scrollY > 24);
  }, { passive: true });
  backToTop?.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  renderFeatured();
  renderProjects();
  renderTimeline();
  renderLearningTracks();
  renderCredentials();
  renderSkills();
  observeReveals();
  $("#current-year").textContent = String(new Date().getFullYear());
})();