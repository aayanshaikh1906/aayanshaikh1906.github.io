const projects = [
  {
    id: "hospital-analytics",
    index: "01",
    title: "Hospital Analytics",
    repository: "https://github.com/aayanshaikh1906/Hospital-Analytics-Project",
    subtitle: "Healthcare operations",
    description: "Cleaned and modeled 54,966 hospital admission records, then built a five-page interactive Power BI dashboard spanning patient, hospital, financial and healthcare analysis.",
    technologies: ["SQL Server", "T-SQL", "Power BI", "DAX", "ELT", "Data Cleaning"],
    businessProblem: "Hospital admission data needed consistent cleaning and structure so patient, hospital, financial and healthcare questions could be explored across related datasets.",
    objectives: "Organize the data into Bronze, Silver and Gold layers, create four Gold analytical views, and present the analyses in an interactive Power BI dashboard.",
    dataset: "54,966 hospital admission records.",
    transformation: "Removed duplicate records, standardized values, handled missing data, converted data types, and organized the data across Bronze, Silver and Gold layers.",
    insights: "The five-page dashboard covers patient demographics, hospital performance, billing patterns, admission trends and healthcare metrics. These are report topics, not numerical conclusions.",
    image: "./Images/project-screenshots/hospital-overview.png",
    imageLabel: "Hospital Analytics overview dashboard",
    screenshots: [
      { image: "./Images/project-screenshots/hospital-overview.png", label: "Hospital command centre overview" },
      { image: "./Images/project-screenshots/hospital-patient-analysis.png", label: "Patient analysis" },
      { image: "./Images/project-screenshots/hospital-analysis.png", label: "Hospital analysis" },
      { image: "./Images/project-screenshots/hospital-financial-analysis.png", label: "Financial analysis" },
      { image: "./Images/project-screenshots/hospital-healthcare-analysis.png", label: "Healthcare analysis" }
    ],
    previewBackground: "#f5f6f8",
    chart: "#6985e8",
    chart2: "#38a99a",
    bars: [35, 74, 51, 88, 62, 96, 48]
  },
  {
    id: "hotel-reservation-analysis",
    index: "02",
    title: "Hotel Reservation Analysis",
    repository: "https://github.com/aayanshaikh1906/hotel_reservation",
    subtitle: "Booking patterns & revenue",
    description: "Cleaned hotel booking data with SQL Server and built an interactive Power BI dashboard to analyze booking trends, cancellations, market segments, guest types and revenue.",
    technologies: ["SQL Server", "Power BI", "DAX", "Data Cleaning", "Data Visualization"],
    businessProblem: "The project examines booking performance, cancellation patterns and market segments, including a comparison of repeat and new guests.",
    objectives: "Use SQL queries to clean and analyze bookings, then present measures and year-based filters to compare 2018 and 2019.",
    dataset: "Hotel booking records explored with year-based comparisons for 2018 and 2019.",
    transformation: "Removed duplicates and unwanted data, standardized values, and developed calculated columns and DAX measures for the dashboard.",
    insights: "Analysis explored booking distribution by market segment, repeat versus new guests, estimated revenue and monthly cancellation rates; no outcome values are inferred here.",
    image: "./Images/project-screenshots/hotel-dashboard.png",
    imageLabel: "Hotel Reservation dashboard",
    previewBackground: "#aaa",
    chart: "#5276df",
    chart2: "#e0a84d",
    bars: [76, 48, 87, 61, 94, 55, 72]
  },
  {
    id: "e-commerce-data-warehouse",
    index: "03",
    title: "E-commerce Data Warehouse",
    repository: "https://github.com/aayanshaikh1906/E-commerce_Datawarehouse-",
    subtitle: "Dimensional data modelling",
    description: "Designed a three-layer SQL Server data warehouse using ELT, transforming CRM and ERP source data into a Gold-layer star schema for analytical reporting.",
    technologies: ["SQL Server", "T-SQL", "ELT", "Star Schema", "Draw.io"],
    businessProblem: "CRM and ERP source datasets needed a consistent analytical structure while retaining their raw source data and types.",
    objectives: "Build Bronze, Silver and Gold layers, model Gold fact and dimension tables in a star schema, and document the ELT flow.",
    dataset: "Raw CRM and ERP datasets loaded into the Bronze layer.",
    transformation: "Loaded raw source data into Bronze, cleaned duplicates and NULL or blank values, converted data types and standardized values in Silver, then modeled Gold fact and dimension tables.",
    insights: "The Gold layer contains fact and dimension tables for analytical reporting. Data warehouse architecture and data-flow diagrams document the pipeline.",
    image: "./Images/project-screenshots/data-warehouse-architecture.png",
    imageLabel: "E-commerce data warehouse architecture diagram",
    previewBackground: "#111",
    chart: "#806bd7",
    chart2: "#47a99e",
    bars: [50, 83, 63, 91, 43, 76, 97]
  }
];

const contactDetails = {
  linkedin: "https://www.linkedin.com/in/aayan-shaikh-5529182a1",
  github: "https://github.com/aayanshaikh1906",
  email: "aayanshaikh19004@gmail.com"
};

const skills = [
  { name: "SQL", descriptor: "Queries & extraction", symbol: "SQL", tone: "" },
  { name: "Microsoft Excel", descriptor: "Cleaning & analysis", symbol: "XL", tone: "teal" },
  { name: "Power BI", descriptor: "Dashboards & DAX", symbol: "BI", tone: "amber" },
  { name: "Python", descriptor: "Pandas & NumPy", symbol: "Py", tone: "violet" },
  { name: "Data Cleaning", descriptor: "Prepare & validate", symbol: "DC", tone: "teal" },
  { name: "Data Visualization", descriptor: "Communicate insights", symbol: "DV", tone: "violet" },
  { name: "Exploratory Analysis", descriptor: "Explore data patterns", symbol: "EDA", tone: "amber" }
];

const skillGroups = [
  { title: "Database", icon: "database", skills: ["SQL Server", "SQL Queries", "Data Extraction"] },
  { title: "Data Visualization", icon: "chart", skills: ["Power BI", "Dashboard Development", "DAX"] },
  { title: "Spreadsheet", icon: "sheet", skills: ["Microsoft Excel", "Data Cleaning", "Data Analysis"] },
  { title: "Programming", icon: "code", skills: ["Python", "Pandas", "NumPy"] }
];

const icons = {
  briefcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18M10 12v2h4v-2"/>',
  chart: '<path d="M4 19V5m0 14h16M8 15v-4m4 4V7m4 8v-6m4 6V4"/>',
  database: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
  sheet: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h3m2 0h3"/>',
  code: '<path d="m8 8-4 4 4 4m8-8 4 4-4 4m-3-10-2 12"/>',
  spark: '<path d="m12 3 1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7L12 3Zm7 11 .9 2.1L22 17l-2.1.9L19 20l-.9-2.1L16 17l2.1-.9L19 14Z"/>',
  arrow: '<path d="M5 12h14m-6-6 6 6-6 6"/>',
  github: '<path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 6v-3.9a3.4 3.4 0 0 0-.9-2.6c3-.3 6.1-1.5 6.1-6.7a5.2 5.2 0 0 0-1.4-3.6 4.8 4.8 0 0 0-.1-3.6S17.5 1.3 15 3a13 13 0 0 0-7 0C5.5 1.3 4.3 1.6 4.3 1.6a4.8 4.8 0 0 0-.1 3.6 5.2 5.2 0 0 0-1.4 3.6c0 5.2 3.1 6.4 6.1 6.7a3.4 3.4 0 0 0-.9 2.6V22"/>',
  linkedin: '<path d="M4 9v11M4 4v.1M9 20v-6.2c0-2 1.1-3.3 3-3.3s3 1.3 3 3.3V20m0-6.2c0-2 1.1-3.3 3-3.3s3 1.3 3 3.3V20M9 9v11"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>',
  location: '<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
  graduation: '<path d="m2 9 10-5 10 5-10 5L2 9Zm4 2v5c3.5 3 8.5 3 12 0v-5M22 9v6"/>',
  clean: '<path d="M4 7h16M10 3h4M6 7l1 14h10l1-14M10 11v6m4-6v6"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  eye: '<path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z"/><circle cx="12" cy="12" r="2.5"/>',
  download: '<path d="M12 3v11m0 0 4-4m-4 4-4-4M4.5 16v4h15v-4"/>',
  external: '<path d="M14 4h6v6m-11 4L20 4M18 13v6a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h6"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5m-18 5 9 5 9-5"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>'
};

const appContent = document.querySelector("#app-content");
const toast = document.querySelector("#toast");
let toastTimer;

function icon(name, extraClass = "") {
  return `<span class="tiny-icon ${extraClass}"><svg viewBox="0 0 24 24" aria-hidden="true">${icons[name] || icons.chart}</svg></span>`;
}

function previewMarkup(project, extraClass = "") {
  const bars = project.bars.map((height) => `<i style="--bar:${height}%"></i>`).join("");
  const preview = project.image
    ? `<img class="project-screenshot" src="${project.image}" alt="${project.imageLabel}" loading="lazy" decoding="async">`
    : `<div class="preview-frame"><div class="preview-sidebar"></div><div class="preview-content"><span class="preview-heading"></span><div class="preview-kpis"><i></i><i></i><i></i></div><div class="preview-chart">${bars}</div></div></div><span class="preview-label">SCREENSHOT PLACEHOLDER</span>`;
  return `<div class="project-preview ${extraClass}" style="--chart:${project.chart};--chart2:${project.chart2};--preview-bg:${project.previewBackground || "#edf2f8"}">
    ${preview}
  </div>`;
}

function projectCard(project) {
  const tags = project.technologies.map((technology) => `<span class="tag">${technology}</span>`).join("");
  return `<article class="project-card">
    ${previewMarkup(project)}
    <div class="project-body">
      <div class="project-title-row"><h3>${project.title}</h3><span class="project-index">${project.index}</span></div>
      <p>${project.description}</p>
      <div class="tag-list">${tags}</div>
      <div class="project-actions">
        <a class="button button-primary" href="#project/${project.id}"><svg viewBox="0 0 24 24" aria-hidden="true">${icons.eye}</svg>View details</a>
        <a class="button button-secondary" href="${project.repository}" target="_blank" rel="noreferrer"><svg viewBox="0 0 24 24" aria-hidden="true">${icons.github}</svg>GitHub repository</a>
      </div>
    </div>
  </article>`;
}

function renderDashboard() {
  const skillsMarkup = skills.map((skill) => `<div class="skill-card">
    <span class="skill-symbol ${skill.tone}">${skill.symbol}</span>
    <span><strong>${skill.name}</strong><small>${skill.descriptor}</small></span>
  </div>`).join("");

  return `<section class="welcome-panel">
    <div class="welcome-copy">
      <div class="eyebrow">PERSONAL ANALYTICS WORKSPACE</div>
      <h1>Good to see you. I'm <span>Aayan.</span></h1>
      <p>Aspiring Data Analyst | Data Analytics Enthusiast. I turn raw information into clear, useful insights with SQL, Excel, Power BI and Python.</p>
      <div class="welcome-actions">
        <a class="button button-primary" href="#projects">Explore projects <svg viewBox="0 0 24 24" aria-hidden="true">${icons.arrow}</svg></a>
        <a class="button button-secondary" href="#about">About me</a>
      </div>
    </div>
  </section>

  <section class="kpi-grid" aria-label="Portfolio overview">
    <article class="kpi-card"><div class="kpi-top"><span>Featured projects</span><span class="kpi-icon"><svg viewBox="0 0 24 24" aria-hidden="true">${icons.briefcase}</svg></span></div><strong class="kpi-value">03</strong><span class="kpi-sub">Analytics case studies</span></article>
    <article class="kpi-card"><div class="kpi-top"><span>Core toolkit</span><span class="kpi-icon" style="color:var(--teal);background:var(--teal-soft)"><svg viewBox="0 0 24 24" aria-hidden="true">${icons.layers}</svg></span></div><div class="skill-pills"><span class="skill-pill">SQL</span><span class="skill-pill">Excel</span><span class="skill-pill">Power BI</span><span class="skill-pill">Python</span></div><span class="kpi-sub">Tools I work with</span></article>
    <article class="kpi-card"><div class="kpi-top"><span>Graduation</span><span class="kpi-icon" style="color:#795fc6;background:#f2efff"><svg viewBox="0 0 24 24" aria-hidden="true">${icons.graduation}</svg></span></div><strong class="kpi-value">2026</strong><span class="kpi-sub">B.Tech. · Electronics and Telecommunication</span></article>
    <article class="kpi-card"><div class="kpi-top"><span>Availability</span><span class="kpi-icon" style="color:var(--teal);background:var(--teal-soft)"><span class="status-dot"></span></span></div><strong class="kpi-value is-text">Open to opportunities</strong><span class="kpi-sub">Data Analyst · Business Analyst</span></article>
  </section>

  <section class="dashboard-lower">
    <article class="surface-card intro-card">
      <div class="card-title-row"><div><h2>Turning data into direction</h2><p>A little about how I approach analytics</p></div>${icon("spark")}</div>
      <p>I'm an aspiring data analyst who enjoys working with datasets, asking better questions and finding the story behind the numbers. I use SQL, spreadsheets and Python to prepare and explore data, then build clear visualizations and dashboards that make insights easier to act on.</p>
      <div class="insight-note"><svg viewBox="0 0 24 24" aria-hidden="true">${icons.target}</svg>Curious by nature. Focused on useful, understandable analysis.</div>
    </article>
    <article class="surface-card workflow-card">
      <div class="card-title-row"><div><h2>My analytics workflow</h2><p>A practical path from raw data to insight</p></div>${icon("chart", "teal")}</div>
      <div class="workflow" aria-label="Explore, prepare, analyze, communicate">
        <div class="workflow-step"><span class="workflow-dot"><svg viewBox="0 0 24 24" aria-hidden="true">${icons.eye}</svg></span><span>Explore</span></div>
        <div class="workflow-step"><span class="workflow-dot"><svg viewBox="0 0 24 24" aria-hidden="true">${icons.clean}</svg></span><span>Prepare</span></div>
        <div class="workflow-step"><span class="workflow-dot"><svg viewBox="0 0 24 24" aria-hidden="true">${icons.chart}</svg></span><span>Analyze</span></div>
        <div class="workflow-step"><span class="workflow-dot"><svg viewBox="0 0 24 24" aria-hidden="true">${icons.spark}</svg></span><span>Communicate</span></div>
      </div>
    </article>
  </section>

  <section>
    <div class="section-heading"><div><h2>Technical skills</h2><p>Tools and methods in my analytics toolkit</p></div><a class="text-link" href="#about">Full skill set <span aria-hidden="true">→</span></a></div>
    <div class="skill-grid">${skillsMarkup}</div>
  </section>

  <section>
    <div class="section-heading"><div><h2>Featured projects</h2><p>Selected analytics and data modelling work</p></div><a class="text-link" href="#projects">View all projects <span aria-hidden="true">→</span></a></div>
    <div class="project-grid">${projects.map(projectCard).join("")}</div>
  </section>
  <section class="quick-nav"><div><strong>Want to learn more?</strong><p>Explore my background or get in touch about an opportunity.</p></div><div class="quick-actions"><a class="button button-secondary" href="#about">About me</a><a class="button button-primary" href="#contact">Contact me <svg viewBox="0 0 24 24" aria-hidden="true">${icons.arrow}</svg></a></div></section>`;
}

function renderAbout() {
  const categories = skillGroups.map((group) => `<article class="category-card">
    <h3>${icon(group.icon)}${group.title}</h3>
    <div class="tag-list">${group.skills.map((skill) => `<span class="tag">${skill}</span>`).join("")}</div>
  </article>`).join("");
  return `<div class="page-heading"><div><div class="eyebrow">PROFILE OVERVIEW</div><h1>About me</h1><p>My background, education and the tools I use to explore data and communicate findings.</p></div></div>
    <section class="about-grid">
      <article class="surface-card profile-card">
        <div class="profile-main"><img class="avatar avatar-large profile-photo" src="./Images/aayan-profile.jpeg" alt="Portrait of Aayan Nabilal Shaikh"><div><h2>Aayan Nabilal Shaikh</h2><p>Aspiring Data Analyst<br>Data Analytics Enthusiast</p></div></div>
        <div class="profile-meta">
          <div class="meta-row"><span>Location</span><strong>Solapur (Willing to relocate)</strong></div>
          <div class="meta-row"><span>Focus</span><strong>Data &amp; business analysis</strong></div>
          <div class="meta-row"><span>Availability</span><strong>Open to opportunities</strong></div>
        </div>
      </article>
      <article class="surface-card summary-card">
        <h2>Professional summary</h2>
        <p>I am an aspiring data analyst and B.Tech. student graduating in 2026, with a strong interest in using data to answer practical business questions. I enjoy the full analytical process: understanding a problem, cleaning and exploring datasets, using SQL and Python to find patterns, and presenting results through clear dashboards and visualizations.</p>
        <p>My project work includes healthcare analytics, hotel reservation analysis and an e-commerce data warehouse. I am looking for an opportunity to keep learning, contribute careful analysis and help teams make more informed decisions.</p>
      </article>
    </section>
    <section class="surface-card education-card">
      <h2>Education</h2>
      <div class="education-row"><span class="education-icon"><svg viewBox="0 0 24 24" aria-hidden="true">${icons.graduation}</svg></span><span><strong>Bachelor of Technology (B.Tech.)</strong><small>N.B. Navale Sinhgad College of Engineering · CGPA: 8.04</small></span><span class="education-year">2026</span></div>
    </section>
    <section>
      <div class="section-heading"><div><h2>Technical skills</h2><p>Grouped by how I work with data</p></div></div>
      <div class="category-grid">${categories}</div>
    </section>
    <section class="quick-nav"><div><strong>Take a look at my work</strong><p>Browse the project gallery for details on my analytics projects.</p></div><div class="quick-actions"><a class="button button-primary" href="#projects">Explore projects <svg viewBox="0 0 24 24" aria-hidden="true">${icons.arrow}</svg></a></div></section>`;
}

function renderProjects() {
  return `<div class="page-heading"><div><div class="eyebrow">SELECTED WORK</div><h1>Projects</h1><p>Analytics case studies and data modelling work. Explore project screenshots and source repositories.</p></div></div>
    <div class="project-grid">${projects.map(projectCard).join("")}</div>
    <div class="insight-note" style="margin-top:14px"><svg viewBox="0 0 24 24" aria-hidden="true">${icons.spark}</svg>Project scope, methods and dataset details reflect the resume; no unverified outcome claims have been added.</div>`;
}

function renderProjectDetail(project) {
  const screenshots = project.screenshots || [{ image: project.image, label: project.imageLabel }];
  const sections = [
    ["Project Overview", project.description, "chart"],
    ["Business Problem", project.businessProblem, "target"],
    ["Project Objectives", project.objectives, "spark"],
    ["Dataset Description", project.dataset, "database"],
    ["Tools and Technologies", project.technologies.join(" · "), "code"],
    ["Data Cleaning and Transformation", project.transformation, "clean"],
    ["Analysis and Insights", project.insights, "eye"]
  ];
  const cards = sections.map(([title, text, symbol]) => `<article class="detail-info-card"><h2>${icon(symbol)}${title}</h2><p>${text}</p></article>`).join("");
  return `<div class="page-heading"><div class="eyebrow">PROJECT DETAIL</div><a class="text-link" href="#projects">← Back to projects</a></div>
    <section class="project-detail-hero">
      <div><div class="detail-title"><a class="back-button" href="#projects" aria-label="Back to projects"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg></a><div><h1>${project.title}</h1><p>${project.description}</p></div></div><div class="detail-tags">${project.technologies.map((technology) => `<span class="tag">${technology}</span>`).join("")}</div></div>
    </section>
    <section class="detail-section-grid">${cards}</section>
    <section><div class="section-heading"><div><h2>Project screenshots</h2><p>Open a screenshot at full size.</p></div></div>
      <div class="detail-gallery">${screenshots.map((screenshot) => `<a class="gallery-placeholder screenshot-gallery-link" href="${screenshot.image}" target="_blank" rel="noreferrer" aria-label="Open ${screenshot.label} screenshot full size" style="--preview-bg:${project.previewBackground || "#edf2f8"}"><img src="${screenshot.image}" alt="${screenshot.label}" loading="lazy" decoding="async"><span>${screenshot.label} · Open full size ↗</span></a>`).join("")}</div>
    </section>
    <section class="detail-repo" id="repository"><div><strong>Project repository</strong><p>View the source code and project files on GitHub.</p></div><a href="${project.repository}" target="_blank" rel="noreferrer" class="button button-secondary"><svg viewBox="0 0 24 24" aria-hidden="true">${icons.github}</svg>GitHub repository</a></section>`;
}

function renderContact() {
  return `<div class="page-heading"><div><div class="eyebrow">LET'S CONNECT</div><h1>Contact me</h1><p>I'm open to Data Analyst and Business Analyst opportunities. Reach out to start a conversation.</p></div></div>
    <section class="contact-layout">
      <div class="contact-stack">
        <a class="contact-card" href="${contactDetails.linkedin}" target="_blank" rel="noreferrer"><span class="contact-icon"><svg viewBox="0 0 24 24" aria-hidden="true">${icons.linkedin}</svg></span><span><strong>LinkedIn</strong><small>${contactDetails.linkedin.replace("https://www.", "")}</small></span><svg class="contact-arrow" viewBox="0 0 24 24" aria-hidden="true">${icons.external}</svg></a>
        <a class="contact-card" href="${contactDetails.github}" target="_blank" rel="noreferrer"><span class="contact-icon"><svg viewBox="0 0 24 24" aria-hidden="true">${icons.github}</svg></span><span><strong>GitHub</strong><small>${contactDetails.github.replace("https://", "")}</small></span><svg class="contact-arrow" viewBox="0 0 24 24" aria-hidden="true">${icons.external}</svg></a>
        <a class="contact-card" href="mailto:${contactDetails.email}"><span class="contact-icon"><svg viewBox="0 0 24 24" aria-hidden="true">${icons.mail}</svg></span><span><strong>Professional email</strong><small>${contactDetails.email}</small></span><svg class="contact-arrow" viewBox="0 0 24 24" aria-hidden="true">${icons.external}</svg></a>
      </div>
      <article class="surface-card contact-form-card">
        <h2>Send a message</h2><p>Fill in the form to open a pre-addressed email in your default email app.</p>
        <form class="contact-form" id="contact-form">
          <div class="form-field"><label for="contact-name">Name</label><input id="contact-name" name="name" autocomplete="name" placeholder="Your name" required /></div>
          <div class="form-field"><label for="contact-email">Email</label><input id="contact-email" type="email" name="email" autocomplete="email" placeholder="you@example.com" required /></div>
          <div class="form-field full"><label for="contact-subject">Subject</label><input id="contact-subject" name="subject" placeholder="What would you like to discuss?" required /></div>
          <div class="form-field full"><label for="contact-message">Message</label><textarea id="contact-message" name="message" placeholder="Write your message..." required></textarea></div>
          <div class="form-submit"><button type="submit" class="button button-primary">Prepare email <svg viewBox="0 0 24 24" aria-hidden="true">${icons.arrow}</svg></button><small>Your default email app opens with the recipient, subject and message filled in.</small></div>
        </form>
      </article>
    </section>`;
}

function routeInfo() {
  const hash = decodeURIComponent(window.location.hash.slice(1) || "dashboard");
  if (hash.startsWith("project/")) {
    const id = hash.slice("project/".length).split("/")[0];
    return { name: "project", project: projects.find((project) => project.id === id) };
  }
  const name = ["dashboard", "about", "projects", "contact"].includes(hash) ? hash : "dashboard";
  return { name };
}

function navigateToHash() {
  const route = routeInfo();
  const labels = { dashboard: "Dashboard", about: "About me", projects: "Projects", contact: "Contact me", project: "Project details" };
  document.querySelector("#page-breadcrumb").textContent = labels[route.name];
  document.querySelectorAll(".nav-link").forEach((link) => {
    const selected = link.dataset.route === route.name || (route.name === "project" && link.dataset.route === "projects");
    link.classList.toggle("active", selected);
    if (selected) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
  if (route.name === "project" && route.project) appContent.innerHTML = renderProjectDetail(route.project);
  else if (route.name === "project") {
    window.location.hash = "projects";
    return;
  } else {
    const renderers = { dashboard: renderDashboard, about: renderAbout, projects: renderProjects, contact: renderContact };
    appContent.innerHTML = renderers[route.name]();
  }
  appContent.scrollTop = 0;
  window.scrollTo({ top: 0, behavior: "smooth" });
  closeMobileMenu();
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("visible"), 4200);
}

function closeMobileMenu() {
  document.querySelector("#sidebar").classList.remove("open");
  document.querySelector("#sidebar-scrim").classList.remove("visible");
  document.querySelector("#menu-toggle").setAttribute("aria-expanded", "false");
}

window.addEventListener("hashchange", navigateToHash);
document.querySelector("#menu-toggle").addEventListener("click", () => {
  const sidebar = document.querySelector("#sidebar");
  const isOpen = sidebar.classList.toggle("open");
  document.querySelector("#sidebar-scrim").classList.toggle("visible", isOpen);
  document.querySelector("#menu-toggle").setAttribute("aria-expanded", String(isOpen));
});
document.querySelector("#sidebar-scrim").addEventListener("click", closeMobileMenu);
document.addEventListener("submit", (event) => {
  if (event.target.id !== "contact-form") return;
  event.preventDefault();
  const formData = new FormData(event.target);
  const recipient = contactDetails.email;
  if (!recipient) {
    showToast("The form is ready, but no recipient email is configured. Add your professional email in contactDetails in src/app.js.");
    return;
  }
  const subject = encodeURIComponent(formData.get("subject"));
  const body = encodeURIComponent(`From: ${formData.get("name")} (${formData.get("email")})\n\n${formData.get("message")}`);
  window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
});

navigateToHash();
