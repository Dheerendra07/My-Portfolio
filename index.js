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
  let activeStatus = "all";
  let activeShowcaseFilter = "all";
  let activeCredentialFilter = "all";
  let searchTerm = "";

    const showcaseGroups = {
    "project-autopsy": ["development", "ai"],
    labtrace: ["research", "ai"],
    "family-archive": ["web"],
    "aktu-portal": ["web"]
  };
  function matchesFeaturedProject(project) {
    const groupMatch = activeShowcaseFilter === "all" || (showcaseGroups[project.id] || []).includes(activeShowcaseFilter);
    const haystack = [project.title, project.kind, project.summary, project.stack.join(" ")].join(" ").toLowerCase();
    return groupMatch && haystack.includes(searchTerm);
  }

  function renderProjectArt(project) {
    const art = {
      "project-autopsy": '<div class="art-browser"><div class="art-browser-bar"><span class="art-dots"><i></i><i></i><i></i></span><span>PROJECT AUTOPSY / WORKSPACE</span><b>INTERFACE STUDY</b></div><div class="art-app-layout"><aside class="art-app-rail"><span>WORKSPACE</span><strong>Overview</strong><span>Repository</span><span>Architecture</span><span>Dependencies</span><span>History</span></aside><div class="art-app-main"><div class="art-app-heading"><div><small>REPOSITORY ANALYSIS</small><strong>System overview</strong></div><span class="art-small-pill">LOCAL VIEW</span></div><div class="art-map"><div class="art-map-node art-node-main">Application</div><div class="art-map-branches"><span></span><span></span><span></span></div><div class="art-map-nodes"><div class="art-map-node">API layer</div><div class="art-map-node">Data layer</div><div class="art-map-node">Services</div></div></div><div class="art-code-lines"><i></i><i></i><i></i><i></i><i></i></div></div></div></div>',
      "labtrace": '<div class="art-browser"><div class="art-browser-bar"><span class="art-dots"><i></i><i></i><i></i></span><span>LABTRACE / RESEARCH DESK</span><b>INTERFACE STUDY</b></div><div class="art-research-layout"><aside><small>LIBRARY</small><span>Research inbox</span><span>Saved papers</span><span>Experiments</span><span>Lab notes</span></aside><div class="art-paper"><small>RESEARCH NOTE / SOURCE VIEW</small><h4>Understanding the evidence</h4><p>Paper summary and linked findings</p><div class="art-paper-rule"></div><i></i><i></i><i></i><div class="art-citation"><span>01</span><div><b>Source reference</b><small>Page-level citation · version tracked</small></div></div><div class="art-citation"><span>02</span><div><b>Supporting passage</b><small>Evidence linked to the answer</small></div></div></div><div class="art-source-panel"><small>SOURCES</small><b>Linked records</b><span></span><span></span><span></span></div></div></div>',
      "family-archive": '<div class="art-browser"><div class="art-browser-bar"><span class="art-dots"><i></i><i></i><i></i></span><span>FAMILY ARCHIVE / PRIVATE SPACE</span><b>INTERFACE STUDY</b></div><div class="art-family-layout"><div class="art-family-heading"><small>YOUR FAMILY SPACE</small><strong>Memories, kept together.</strong><span>Albums · Stories · People</span></div><div class="art-album-grid"><div class="art-album art-album-one"><span></span><b>Family moments</b><small>Shared album</small></div><div class="art-album art-album-two"><span></span><b>Celebrations</b><small>Photo collection</small></div><div class="art-album art-album-three"><span></span><b>Everyday stories</b><small>Family memories</small></div></div></div></div>',
      "aktu-portal": '<div class="art-browser"><div class="art-browser-bar"><span class="art-dots"><i></i><i></i><i></i></span><span>AKTU / STUDY PORTAL</span><b>INTERFACE STUDY</b></div><div class="art-aktu-layout"><div class="art-aktu-top"><small>STUDENT RESOURCE INDEX</small><strong>Find your next subject.</strong><span>Course material / syllabus / previous papers</span></div><div class="art-aktu-search">⌕ <span>Search course, subject or semester</span></div><div class="art-aktu-row"><span>SEM 07</span><b>Software Engineering</b><small>SYLLABUS ↗</small></div><div class="art-aktu-row"><span>SEM 07</span><b>Cloud Computing</b><small>NOTES ↗</small></div><div class="art-aktu-row"><span>SEM 07</span><b>Project Work</b><small>RESOURCES ↗</small></div></div></div>'
    };
    return '<div class="showcase-visual" aria-label="Illustrative project interface preview"><div class="showcase-visual-note mono">PROJECT SNAPSHOT / ILLUSTRATIVE UI</div>' +
      (art[project.id] || '<div class="art-fallback"><span>DS / WORK</span><strong>' + escapeHTML(project.title) + '</strong><small>PROJECT SNAPSHOT</small></div>') + '</div>';
  }

  function renderFeatured() {
    if (!featuredRoot) return;
    const icon = {
      "project-autopsy": '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="m23 14-17 18 17 18 7-7-11-11 11-11-7-7ZM41 14l-7 7 11 11-11 11 7 7 17-18-17-18Z"/><path d="M37 9h9v46h-9z" opacity=".0"/></svg>',
      labtrace: '<svg viewBox="0 0 64 64" aria-hidden="true"><rect x="9" y="34" width="10" height="21" rx="4"/><rect x="27" y="22" width="10" height="33" rx="4"/><rect x="45" y="10" width="10" height="45" rx="4"/></svg>',
      "family-archive": '<svg viewBox="0 0 64 64" aria-hidden="true"><rect x="8" y="14" width="48" height="38" rx="8"/><circle cx="22" cy="27" r="5"/><path d="m13 45 13-12 9 8 7-7 10 11H13Z"/></svg>',
      "aktu-portal": '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="m4 24 28-13 28 13-28 13L4 24Z"/><path d="M15 30v13c9 9 25 9 34 0V30L32 39 15 30Z"/><path d="M58 26v17" stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round"/></svg>'
    };
    const labels = {
      "project-autopsy": "Featured",
      labtrace: "Research",
      "family-archive": "Private app",
      "aktu-portal": "Web"
    };
    const statusLabels = {
      deployed: "Deployed",
      preview: "Research preview",
      attention: "Runtime check",
      building: "In development",
      legacy: "Legacy",
      prototype: "Prototype"
    };
    const cardDescriptions = {
      "project-autopsy": "Explore a repository through its architecture, dependencies, code changes and runtime signals—brought together as a clear, evidence-backed engineering history.",
      "family-archive": "A private family space to organise albums, preserve stories and share everyday memories, with clear access boundaries for every family member.",
      labtrace: "Research papers, datasets, experiments and lab notes in one traceable workspace, with source evidence and uncertainty visible alongside AI-assisted answers.",
      "aktu-portal": "Find syllabus, subject material and previous-year resources through a student-first academic index built for quick search and clear navigation."
    };
    const displayOrder = ["project-autopsy", "family-archive", "labtrace", "aktu-portal"];
    const matches = displayOrder
      .map((id) => projectMap.get(id))
      .filter((project) => project && matchesFeaturedProject(project));
    featuredRoot.hidden = matches.length === 0;
    featuredRoot.classList.toggle("is-filtered", activeShowcaseFilter !== "all" || Boolean(searchTerm));
    featuredRoot.innerHTML = matches.map((project) => {
      const cardClass = "showcase-project showcase-project--" + escapeHTML(project.id);
      const status = statusLabels[project.statusKind] || project.status;
      return '<article class="' + cardClass + '" data-reveal>' +
        '<div class="showcase-card-top"><span class="project-feature-label"><i></i>' + labels[project.id] + '</span>' +
        '<span class="status-pill status-' + escapeHTML(project.statusKind) + '">' + escapeHTML(status) + '</span></div>' +
        '<div class="showcase-card-copy"><h3>' + escapeHTML(project.title) + '</h3>' +
        '<p class="showcase-summary">' + escapeHTML(cardDescriptions[project.id] || project.summary) + '</p></div>' +
        '<div class="showcase-card-bottom"><span class="showcase-icon">' + (icon[project.id] || "") + '</span>' +
        (project.demo ? '<a class="showcase-open" href="' + escapeHTML(project.demo) + '" target="_blank" rel="noopener noreferrer" aria-label="Open ' + escapeHTML(project.title) + '">↗</a>' : '<span class="showcase-open showcase-open-disabled" aria-hidden="true">—</span>') +
        '</div></article>';
    }).join("");
    observeReveals(featuredRoot);
  }

function matchesProject(project) {
    const categoryMatch = activeFilter === "all" || project.category === activeFilter;
    const statusMatch = activeStatus === "all" || project.statusKind === activeStatus;
    const haystack = [project.title, project.kind, project.summary, project.stack.join(" "), project.status].join(" ").toLowerCase();
    return categoryMatch && statusMatch && haystack.includes(searchTerm);
  }

  function renderProjects() {
    if (!projectRoot) return;
    const featuredIds = new Set(data.featured);
    const featuredMatches = data.featured.map((id) => projectMap.get(id)).filter((project) => project && matchesProject(project));
    const archiveItems = data.projects.filter((project) => !featuredIds.has(project.id) && matchesProject(project));
    const isDefaultArchive = activeFilter === "all" && activeStatus === "all" && !searchTerm;
    const totalMatches = featuredMatches.length + archiveItems.length;

    $("#project-count").textContent = isDefaultArchive
      ? String(archiveItems.length).padStart(2, "0") + " more projects · " + String(featuredMatches.length).padStart(2, "0") + " featured above · Tracked and updated across 2026"
      : String(totalMatches).padStart(2, "0") + " matching projects · " + String(featuredMatches.length).padStart(2, "0") + " featured above";

    if (!archiveItems.length) {
      projectRoot.innerHTML = totalMatches
        ? '<p class="archive-empty-note">All matching projects are displayed in the featured section above.</p>'
        : '<p class="empty-state">No projects match this view. Try another search or filter.</p>';
      return;
    }

    projectRoot.innerHTML = archiveItems.map((project) => {
      const number = String(data.projects.indexOf(project) + 1).padStart(2, "0");
      const categoryLabel = project.category === "web" ? "Web & UI" : project.category === "product" ? "Product" : project.category === "prototype" ? "Prototype" : "Research";
      return '<article class="project-entry" data-project="' + escapeHTML(project.id) + '">' +
        '<span class="entry-number mono">' + number + '</span>' +
        '<div class="entry-title-wrap"><p class="entry-kicker mono">' + escapeHTML(project.kind) + '</p><h4>' + escapeHTML(project.title) + '</h4><p class="entry-summary">' + escapeHTML(project.summary) + '</p></div>' +
        '<span class="entry-category">' + escapeHTML(project.year) + ' · ' + categoryLabel + '</span>' +
        '<span class="entry-status status-text status-' + escapeHTML(project.statusKind) + '"><i></i>' + escapeHTML(project.status) + '</span>' +
        '<div class="entry-actions">' + linkMarkup(project.demo, "Live", "entry-link") + (project.repo ? linkMarkup(project.repo, "Code", "entry-link") : '') +
          '<button class="entry-expand" type="button" aria-expanded="false" aria-controls="detail-' + escapeHTML(project.id) + '">Details <span aria-hidden="true">+</span></button>' +
        '</div>' +
        '<div class="entry-detail" id="detail-' + escapeHTML(project.id) + '" hidden>' +
          '<p>' + escapeHTML(project.summary) + '</p>' +
          '<div class="detail-meta"><span><b>Contribution</b>' + escapeHTML(project.role) + '</span><span><b>Stack</b>' + escapeHTML(project.stack.join(" · ")) + '</span></div>' +
          '<p class="detail-note">' + escapeHTML(project.note) + '</p></div></article>';
    }).join("");
    observeReveals(projectRoot);
  }

  const workFilters = $("#work-filters");
  workFilters?.addEventListener("click", (event) => {
    const button = event.target.closest("[data-work-filter]");
    if (!button) return;
    activeShowcaseFilter = button.dataset.workFilter;
    $$(".work-filter", workFilters).forEach((item) => {
      const selected = item === button;
      item.classList.toggle("is-active", selected);
      item.setAttribute("aria-pressed", String(selected));
    });
    renderFeatured();
  });

  filters?.addEventListener("click", (event) => {
    const button = event.target.closest("[data-filter]");
    if (!button) return;
    activeFilter = button.dataset.filter;
    $$(".filter-button", filters).forEach((item) => {
      const selected = item === button;
      item.classList.toggle("is-active", selected);
      item.setAttribute("aria-pressed", String(selected));
    });
    renderFeatured();
    renderProjects();
  });

  projectSearch?.addEventListener("input", () => {
    searchTerm = projectSearch.value.trim().toLowerCase();
    renderFeatured();
    renderProjects();
  });

  $("#project-status-filter")?.addEventListener("change", (event) => {
    activeStatus = event.target.value;
    renderFeatured();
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
    const records = new Map(data.learningTimeline.map(entry => [entry.month,entry]));
    const groups = [
      { period:"JUN 2026", title:"Frontend foundations", months:["June"] },
      { period:"JUL — AUG 2026", title:"JavaScript, databases & AI workflows", months:["July","August"] },
      { period:"SEP — OCT 2026", title:"Learning products & application architecture", months:["September","October"] },
      { period:"NOV — DEC 2026", title:"Events, research & deeper engineering", months:["November","December"] }
    ];
    const archiveGap = records.get("Jan–May");
    root.innerHTML = (archiveGap ? '<div class="journey-archive-note"><span class="mono">JAN — MAY 2026</span><p>Earlier activity is not included until dated records can be verified.</p></div>' : '') +
      '<div class="journey-groups">' + groups.map((group,index) => {
        const monthContent = group.months.map(month => records.get(month)).filter(Boolean).map(entry => {
          const links = (entry.links || []).map(item => linkMarkup(item.url,item.label,"timeline-link")).join("");
          return '<div class="journey-month-record"><div class="journey-month-label"><span class="mono">' + escapeHTML(entry.month.toUpperCase()) + ' ’' + escapeHTML(entry.year.slice(-2)) + '</span><i></i></div>' +
            '<p class="timeline-summary">' + escapeHTML(entry.summary) + '</p>' +
            (entry.used ? '<p class="timeline-used"><b>APPLIED</b> ' + escapeHTML(entry.used) + '</p>' : '') +
            '<details class="journey-source-details"><summary>Sources &amp; evidence</summary><p>' + escapeHTML(entry.source) + '</p>' + (links ? '<div class="timeline-links">' + links + '</div>' : '') + '</details></div>';
        }).join("");
        return '<article class="journey-group" data-reveal><div class="journey-group-index"><span class="mono">' + String(index+1).padStart(2,"0") + '</span><i></i></div>' +
          '<div class="journey-group-content"><div class="journey-group-heading"><span class="mono">' + escapeHTML(group.period) + '</span><h3>' + escapeHTML(group.title) + '</h3></div>' +
          '<div class="journey-month-records">' + monthContent + '</div></div></article>';
      }).join("") + '</div>';
  }

  function renderCredentials() {
    const root = $("#credential-list");
    const filtersRoot = $("#credential-filters");
    if (!root) return;
    const credentials = data.credentials.filter((credential) =>
      activeCredentialFilter === "all" || credential.category === activeCredentialFilter
    );
    const categoryLabels = { certification: "Certification", badge: "Badge", simulation: "Simulation" };
    root.innerHTML = credentials.map((credential) => {
      const originalIndex = data.credentials.indexOf(credential) + 1;
      const mark = credential.issuer.includes("Google Cloud") ? "GC" :
        credential.issuer.includes("Google") ? "G" :
        credential.issuer.includes("HP LIFE") ? "hp" :
        credential.issuer.includes("Deloitte") ? "D" : "F";
      return '<article class="credential-card credential-card--' + escapeHTML(credential.category) + '" data-reveal>' +
        '<div class="credential-card-top"><span class="mono credential-index">' + String(originalIndex).padStart(2, "0") + ' · ' + categoryLabels[credential.category] + '</span>' +
          '<a class="credential-link" href="' + escapeHTML(credential.url) + '" target="_blank" rel="noopener noreferrer">Profile ↗</a></div>' +
        '<div class="credential-provider-row"><span class="credential-provider-mark credential-mark-' + escapeHTML(credential.category) + '">' + mark + '</span>' +
          '<div><h3>' + escapeHTML(credential.title) + '</h3><p>' + escapeHTML(credential.issuer) + ' · ' + escapeHTML(credential.date) + '</p></div></div>' +
        '<div class="credential-proof"><span class="proof-check">✓</span><span>' + escapeHTML(credential.detail) + '</span></div>' +
        '</article>';
    }).join("");
    if (filtersRoot) {
      $$(".credential-filter", filtersRoot).forEach((button) => {
        const active = button.dataset.credentialFilter === activeCredentialFilter;
        button.classList.toggle("is-active", active);
        button.setAttribute("aria-pressed", String(active));
      });
    }
    observeReveals(root);
  }

  $("#credential-filters")?.addEventListener("click", (event) => {
    const button = event.target.closest("[data-credential-filter]");
    if (!button) return;
    activeCredentialFilter = button.dataset.credentialFilter;
    renderCredentials();
  });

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