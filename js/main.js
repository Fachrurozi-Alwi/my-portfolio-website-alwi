/* Logsfolio – plain JS. Renders everything from js/data.js */
(function () {
  const D = PORTFOLIO_DATA;
  const inBlog = document.body.dataset.page === "blog";
  const root = inBlog ? "../" : "";
  const esc = (s) =>
    String(s).replace(
      /[&<>"]/g,
      (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c],
    );
  const $ = (s) => document.querySelector(s);

  const icons = {
    github:
      '<svg width="15" height="15" viewBox="0 0 15 15" fill="currentColor"><path fill-rule="evenodd" clip-rule="evenodd" d="M7.5.25a7.25 7.25 0 00-2.29 14.13c.36.07.49-.16.49-.35v-1.22c-2.01.44-2.44-.97-2.44-.97-.33-.83-.8-1.05-.8-1.05-.65-.45.05-.44.05-.44.72.05 1.1.74 1.1.74.64 1.1 1.69.78 2.1.6.06-.47.25-.78.46-.96-1.6-.18-3.28-.8-3.28-3.57 0-.79.28-1.43.74-1.93-.07-.18-.32-.92.07-1.91 0 0 .6-.19 1.98.74a6.8 6.8 0 013.6 0c1.37-.93 1.97-.74 1.97-.74.4.99.15 1.73.07 1.91.46.5.74 1.14.74 1.93 0 2.77-1.69 3.38-3.3 3.56.26.23.49.67.49 1.35v2c0 .19.13.42.5.35A7.25 7.25 0 007.5.25z"/></svg>',
    twitter:
      '<svg width="15" height="15" viewBox="0 0 15 15" fill="currentColor"><path d="M7.23 5.5L11.5 1h-1.1L6.74 4.85 3.9 1H.5l4.46 6.15L.5 12.5h1.1l3.9-4.2 3.1 4.2h3.4L7.23 5.5zm-1.4 1.5l-.45-.62L2.1 1.85h1.55l2.9 4 .45.62 3.76 5.18H9.2L5.83 7z"/></svg>',
    linkedin:
      '<svg width="15" height="15" viewBox="0 0 15 15" fill="currentColor"><path fill-rule="evenodd" clip-rule="evenodd" d="M2 1a1 1 0 00-1 1v11a1 1 0 001 1h11a1 1 0 001-1V2a1 1 0 00-1-1H2zm1.2 3.7a1.1 1.1 0 110-2.2 1.1 1.1 0 010 2.2zM2.3 5.6h1.8V12H2.3V5.6zm3 0h1.7v.9c.3-.5.95-1.05 1.95-1.05 2.05 0 2.45 1.35 2.45 3.1V12H9.6V8.9c0-.75-.01-1.7-1.04-1.7-1.04 0-1.2.8-1.2 1.65V12H5.3V5.6z"/></svg>',
    mail: '<svg width="15" height="15" viewBox="0 0 15 15" fill="none" stroke="currentColor"><rect x=".5" y="2.5" width="14" height="10" rx="1.5"/><path d="M1 3l6.5 5L14 3"/></svg>',
    globe:
      '<svg viewBox="0 0 15 15" fill="none" stroke="currentColor"><circle cx="7.5" cy="7.5" r="6.5"/><path d="M1 7.5h13M7.5 1c-2 2-2 11 0 13M7.5 1c2 2 2 11 0 13"/></svg>',
    sun: '<svg class="sun" width="15" height="15" viewBox="0 0 15 15" fill="currentColor"><path d="M7.5 0a.5.5 0 01.5.5v2a.5.5 0 01-1 0v-2A.5.5 0 017.5 0zm0 12a.5.5 0 01.5.5v2a.5.5 0 01-1 0v-2a.5.5 0 01.5-.5zM0 7.5A.5.5 0 01.5 7h2a.5.5 0 010 1h-2A.5.5 0 010 7.5zm12 0a.5.5 0 01.5-.5h2a.5.5 0 010 1h-2a.5.5 0 01-.5-.5zM7.5 4a3.5 3.5 0 100 7 3.5 3.5 0 000-7zM3.1 2.4a.5.5 0 10-.7.7l1.4 1.4a.5.5 0 00.7-.7L3.1 2.4zm8.8 8.8a.5.5 0 10-.7.7l1.4 1.4a.5.5 0 00.7-.7l-1.4-1.4zM12.6 3.1a.5.5 0 00-.7-.7l-1.4 1.4a.5.5 0 00.7.7l1.4-1.4zM4.5 11.2a.5.5 0 00-.7 0l-1.4 1.4a.5.5 0 00.7.7l1.4-1.4a.5.5 0 000-.7z"/></svg>',
    moon: '<svg class="moon" width="15" height="15" viewBox="0 0 15 15" fill="none" stroke="currentColor"><path d="M2.9 7.5a4.6 4.6 0 006.2 4.3A4.6 4.6 0 017.3 2.9 4.6 4.6 0 002.9 7.5z" stroke-linejoin="round"/></svg>',
    menu: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>',
    close:
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6L6 18M6 6l12 12"/></svg>',
    phone:
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
  };
  const toggle =
    '<button class="theme-toggle" type="button" aria-label="Toggle theme">' +
    icons.moon +
    icons.sun +
    "</button>";

  /* Theme */
  const getTheme = () => {
    try {
      return localStorage.getItem("globalTheme") || "light";
    } catch (e) {
      return "light";
    }
  };
  const applyTheme = (t) =>
    document.body.classList.toggle("dark", t === "dark");
  applyTheme(getTheme());

  /* Navbar + footer (shared) */
  const linkItems = D.visual.navbar.links.map(
    (l) =>
      '<a href="' +
      (inBlog ? root + "index.html" : "") +
      esc(l.path) +
      '">' +
      esc(l.label) +
      "</a>",
  );
  const links = linkItems.join("");
  const mobileLinks = [...linkItems];
  mobileLinks.unshift(toggle);
  $("#navbar").outerHTML =
    '<header class="navbar"><div class="navbar-inner">' +
    '<nav class="nav-links">' +
    links +
    "</nav>" +
    '<div class="navbar-actions">' +
    toggle +
    '<button class="menu-btn" type="button" aria-label="Toggle navigation menu">' +
    icons.menu +
    "</button></div>" +
    "</div></header>" +
    '<div class="overlay"></div>' +
    '<aside class="mobile-menu"><button class="close" type="button" aria-label="Close">' +
    icons.close +
    "</button>" +
    '<div class="mobile-menu-links">' +
    mobileLinks.join("") +
    "</div></aside>" +
    '<div class="spacer"></div>';
  $("#footer").outerHTML =
    '<footer class="footer"><p>© 2026 Fachrurozi Alwi. Made with HTML, CSS, and JavaScript';

  document.querySelectorAll(".theme-toggle").forEach((b) =>
    b.addEventListener("click", () => {
      const t = document.body.classList.contains("dark") ? "light" : "dark";
      try {
        localStorage.setItem("globalTheme", t);
      } catch (e) {}
      applyTheme(t);
    }),
  );
  const setMenu = (open) => document.body.classList.toggle("menu-open", open);
  $(".menu-btn").addEventListener("click", () => setMenu(true));
  $(".overlay").addEventListener("click", () => setMenu(false));
  $(".mobile-menu .close").addEventListener("click", () => setMenu(false));
  document
    .querySelectorAll(".mobile-menu a")
    .forEach((a) => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener(
    "keydown",
    (e) => e.key === "Escape" && setMenu(false),
  );

  if (inBlog) return;

  /* Home sections */
  const sec = D.visual.home.sections;
  const iconBtn = (href, icon, label) =>
    '<a href="' +
    esc(href) +
    '" aria-label="' +
    label +
    '" class="btn btn-secondary btn-icon">' +
    icon +
    "</a>";
  const c = D.contactInfo,
    p = D.personalInfo;
  let html = "";

  if (sec.banner)
    html +=
      '<section id="home" class="section"><div class="hero">' +
      '<div class="hero-photo"><img src="assets/profile.jpeg" width="280" height="280" alt="Developer"></div>' +
      '<div class="hero-text"><h1>Hello, ' +
      esc(p.name) +
      " here 🙌" +
      "</h1><p>" +
      esc(p.bio) +
      "</p>" +
      '<div class="social">' +
      iconBtn(c.github, icons.github, "GitHub") +
      iconBtn(c.linkedin, icons.linkedin, "LinkedIn") +
      iconBtn("mailto:" + c.email, icons.mail, "Email") +
      (p.cvUrl
        ? '<a href="' +
          esc(p.cvUrl) +
          '" target="_blank" rel="noopener" class="btn">Download CV</a>'
        : "") +
      "</div></div></div></section>";

  if (sec.experience)
    html +=
      '<section id="experience" class="section"><h2 class="section-title">Work Experience</h2><div class="timeline">' +
      D.workExperience
        .map(
          (e) =>
            '<div class="timeline-item"><h4>' +
            esc(e.role) +
            ' @<a href="' +
            esc(e.companyWebsite) +
            '">' +
            esc(e.company) +
            "</a></h4>" +
            '<div class="date">' +
            esc(e.startDate) +
            " - " +
            esc(e.endDate) +
            "</div>" +
            '<div class="resp"><h6>Key Responsibilities:</h6><ul>' +
            e.keyResponsibilities
              .map((r) => "<li>" + esc(r) + "</li>")
              .join("") +
            "</ul></div></div>",
        )
        .join("") +
      "</div></section>";

  if (sec.project)
    html +=
      '<section id="projects" class="section"><h2 class="section-title">My Projects</h2><div class="projects">' +
      D.projects
        .map(
          (pr) =>
            '<div class="card project"><div class="project-cover"><img src="' +
            esc(pr.cover) +
            '" width="300" height="200" alt="' +
            esc(pr.title) +
            '"></div>' +
            '<div class="project-body"><div class="card-header"><h3 class="card-title">' +
            esc(pr.title) +
            "</h3>" +
            '<div class="tags">' +
            pr.technologies
              .map((t) => '<span class="badge">' + esc(t) + "</span>")
              .join("") +
            "</div></div>" +
            '<div class="card-content"><p class="card-desc">' +
            esc(pr.description) +
            "</p></div>" +
            '<div class="card-footer"><div class="project-actions">' +
            pr.links
              .map(
                (l, i) =>
                  '<a href="' +
                  esc(l.url) +
                  '"' +
                  (/^https?:/.test(l.url)
                    ? ' target="_blank" rel="noopener"'
                    : "") +
                  ' class="btn btn-sm' +
                  (i ? " btn-outline" : "") +
                  '">' +
                  (l.github ? icons.github : icons.globe) +
                  esc(l.github || l.label) +
                  "</a>",
              )
              .join("") +
            "</div></div></div></div>",
        )
        .join("") +
      "</div></section>";

  if (sec.education)
    html +=
      '<section id="education" class="section"><h2 class="section-title">Education</h2><div class="timeline">' +
      D.education
        .map(
          (e) =>
            '<div class="timeline-item"><h4>' +
            esc(e.degree) +
            "</h4><h5>" +
            esc(e.institution) +
            "</h5>" +
            '<div class="date">' +
            [e.startDate, e.endDate].filter(Boolean).map(esc).join(" - ") +
            "</div>" +
            (e.description
              ? '<p class="desc">' + esc(e.description) + "</p>"
              : "") +
            "</div>",
        )
        .join("") +
      "</div></section>";

  if (sec.skill) {
    const labels = {
      manualTesting: "Manual Testing",
      apiTesting: "API Testing",
      automation: "Automation",
      supportingTools: "Supporting Tools",
    };
    const title = (k) =>
      labels[k] ||
      k.replace(/([A-Z])/g, " $1").replace(/^./, (m) => m.toUpperCase());
    html +=
      '<section id="skills" class="section"><h2 class="section-title">Skills</h2><div class="skills">' +
      Object.entries(D.skills)
        .map(
          ([k, list]) =>
            '<div class="card skill-card"><div class="card-header"><h3 class="card-title">' +
            esc(title(k)) +
            "</h3>" +
            '<p class="card-desc">' +
            list.length +
            (list.length === 1 ? " skill" : " skills") +
            "</p></div>" +
            '<div class="card-content"><div class="tags">' +
            list
              .map((t) => '<span class="badge">' + esc(t) + "</span>")
              .join("") +
            "</div></div></div>",
        )
        .join("") +
      "</div></section>";
  }

  if (sec.documentation) {
    const q = D.qaDocumentation;
    const field = (k, v) =>
      '<p class="doc-field"><strong>' + k + ":</strong> " + v + "</p>";
    const list = (arr) =>
      "<ol>" + arr.map((s) => "<li>" + esc(s) + "</li>").join("") + "</ol>";
    const b = q.bugReport,
      a = q.apiTesting;
    const st = (s) =>
      '<span class="badge status ' +
      (/^pass/i.test(s) ? "pass" : /^fail/i.test(s) ? "fail" : "") +
      '">' +
      esc(s) +
      "</span>";
    html +=
      '<section id="documentation" class="section"><h2 class="section-title">QA Documentation</h2>' +
      '<h3 class="sub-title">Test Case</h3>' +
      '<div class="card"><div class="table-wrap"><table class="doc-table"><thead><tr>' +
      "<th>ID</th><th>Test Case</th><th>Steps</th><th>Expected Result</th><th>Actual Result</th><th>Status</th></tr></thead><tbody>" +
      q.testCases
        .map(
          (t) =>
            "<tr><td>" +
            esc(t.id) +
            "</td><td>" +
            esc(t.testCase) +
            "</td><td>" +
            list(t.steps) +
            "</td><td>" +
            esc(t.expected) +
            "</td><td>" +
            esc(t.actual) +
            "</td><td>" +
            st(t.status) +
            "</td></tr>",
        )
        .join("") +
      "</tbody></table></div></div>" +
      '<h3 class="sub-title">Bug Report</h3>' +
      '<div class="card"><div class="card-header"><h4 class="card-title">' +
      esc(b.title) +
      "</h4>" +
      '<div class="tags"><span class="badge">' +
      esc(b.id) +
      '</span><span class="badge">Severity: ' +
      esc(b.severity) +
      '</span><span class="badge">Priority: ' +
      esc(b.priority) +
      "</span></div></div>" +
      '<div class="card-content">' +
      field("Environment", esc(b.environment)) +
      '<p class="doc-field"><strong>Steps to Reproduce:</strong></p>' +
      list(b.steps) +
      field("Actual Result", esc(b.actual)) +
      field("Expected Result", esc(b.expected)) +
      field(
        "Attachments",
        '<a class="doc-link" href="' +
          esc(b.attachment.url) +
          '" target="_blank" rel="noopener">' +
          esc(b.attachment.label) +
          "</a>",
      ) +
      field(
        "Report",
        '<a class="doc-link" href="' +
          esc(b.attachment2.url) +
          '" target="_blank" rel="noopener">' +
          esc(b.attachment2.label) +
          "</a>",
      ) +
      "</div></div>" +
      '<h3 class="sub-title">API Testing</h3>' +
      '<div class="card"><div class="table-wrap"><table class="doc-table"><thead><tr>' +
      "<th>ID</th><th>Test Scenario</th><th>Request Data</th><th>Expected Result</th><th>Status</th></tr></thead><tbody>" +
      a.testCases
        .map(
          (t) =>
            "<tr><td>" +
            esc(t.id) +
            "</td><td>" +
            esc(t.scenario) +
            '</td><td><pre class="doc-code">' +
            esc(t.request) +
            "</pre></td><td>" +
            esc(t.expected) +
            "</td><td>" +
            st(t.status) +
            "</td></tr>",
        )
        .join("") +
      "</tbody></table></div></div></section>";
  }

  html +=
    '<section id="contact" class="section"><h2 class="section-title">Contact</h2><div class="contact">' +
    "<p>" +
    esc(D.contact.text) +
    "</p>" +
    '<div class="contact-links">' +
    D.contact.links
      .map(
        (l, i) =>
          '<a href="' +
          esc(l.url) +
          '"' +
          (/^https?:/.test(l.url) ? ' target="_blank" rel="noopener"' : "") +
          ' class="btn' +
          (i ? " btn-outline" : "") +
          '">' +
          esc(l.label) +
          "</a>",
      )
      .join("") +
    "</div></div></section>";

  $("#app").innerHTML = html;
  document.title = p.name + " | " + p.title;
})();
