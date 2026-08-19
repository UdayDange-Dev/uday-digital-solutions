(function () {
  "use strict";

  const cfg = SITE_CONFIG;
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const coarsePointer = window.matchMedia("(pointer: coarse)");

  const ICONS = {
    layout: '<svg viewBox="0 0 24 24" width="22" height="22"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/></svg>',
    layers: '<svg viewBox="0 0 24 24" width="22" height="22"><path d="M12 2 2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>',
    server: '<svg viewBox="0 0 24 24" width="22" height="22"><rect x="3" y="4" width="18" height="6" rx="1.5"/><rect x="3" y="14" width="18" height="6" rx="1.5"/><circle cx="7" cy="7" r="1"/><circle cx="7" cy="17" r="1"/></svg>',
    briefcase: '<svg viewBox="0 0 24 24" width="22" height="22"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>',
    settings: '<svg viewBox="0 0 24 24" width="22" height="22"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.9.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.9-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.9V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>',
    chart: '<svg viewBox="0 0 24 24" width="22" height="22"><path d="M3 3v18h18"/><path d="M7 15l3-3 3 2 5-7"/></svg>',
  };

  function renderNav() {
    const links = cfg.nav.map(item => `<a href="${item.href}" data-section="${item.href.slice(1)}">${item.label}</a>`).join("");
    $("#navLinks").innerHTML = links;
    $("#mobileNavLinks").innerHTML = links;
  }

  function renderHero() {
    $("#heroAvailability").textContent = cfg.personal.availability.toUpperCase();
    const positions = [
      { top: "5%", left: "3%" }, { top: "10%", left: "66%" },
      { top: "30%", left: "-2%" }, { top: "37%", left: "75%" },
      { top: "63%", left: "4%" }, { top: "72%", left: "65%" },
      { top: "88%", left: "22%" }, { top: "55%", left: "82%" },
    ];
    $("#floatingBadges").innerHTML = cfg.heroBadges.map((tech, i) => {
      const pos = positions[i % positions.length];
      return `<span class="f-badge" style="top:${pos.top}; left:${pos.left}; animation-delay:${(i * .35).toFixed(2)}s">${tech}</span>`;
    }).join("");
  }

  function renderConcepts() {
    $("#conceptGrid").innerHTML = cfg.concepts.map((item, i) => `
      <article class="concept-card reactive-card reveal-up" data-delay="${i}">
        <span>${String(i + 1).padStart(2, "0")}</span>
        <h3>${item.title}</h3>
        <p>${item.desc}</p>
      </article>`).join("");
  }

  function renderServices() {
    $("#servicesGrid").innerHTML = cfg.services.map((s, i) => `
      <article class="service-card reactive-card reveal-up" data-delay="${i}">
        <span class="service-number">${String(i + 1).padStart(2, "0")} -</span>
        <div class="service-head">
          <h3>${s.title}</h3>
          <div class="service-icon">${ICONS[s.icon] || ""}</div>
        </div>
        <p>${s.desc}</p>
        <div class="service-tags"><div class="service-tags-inner">${s.features.map(f => `<span>${f}</span>`).join("")}</div></div>
      </article>`).join("");
  }

  function renderTech() {
    $("#techCategories").innerHTML = Object.entries(cfg.techStack).map(([cat, items], i) => `
      <section class="tech-group reactive-card reveal-up" data-delay="${i}">
        <div class="tech-category-label">${cat}</div>
        <div class="tech-list">
          ${items.map(t => `
            <div class="tech-badge">
              <div class="tech-badge-name">${t.name}</div>
              <div class="tech-badge-desc">${t.desc}</div>
            </div>`).join("")}
        </div>
      </section>`).join("");
  }

  function renderProjects() {
    $("#projectsGrid").innerHTML = cfg.projects.map((p, i) => `
      <article class="project-card reactive-card reveal-up" data-id="${p.id}" tabindex="0" role="button" aria-label="Open ${p.name} case study" data-delay="${i}">
        <div class="project-visual">
          <span class="project-category-tag">${p.category}</span>
          <span class="project-glyph">${p.name.split(" ").map(w => w[0]).join("").slice(0, 2).toUpperCase()}</span>
          <span class="project-arrow" aria-hidden="true">-></span>
        </div>
        <div class="project-body">
          <h3>${p.name}</h3>
          <p>${p.short}</p>
          <div class="project-tech">${p.tech.map(t => `<span>${t}</span>`).join("")}</div>
        </div>
      </article>`).join("");

    $("#projectsGrid").addEventListener("click", e => {
      const card = e.target.closest(".project-card");
      if (card) openProjectModal(card.dataset.id);
    });
    $("#projectsGrid").addEventListener("keydown", e => {
      if ((e.key === "Enter" || e.key === " ") && e.target.classList.contains("project-card")) {
        e.preventDefault();
        openProjectModal(e.target.dataset.id);
      }
    });
  }

  function renderWhy() {
    $("#whyGrid").innerHTML = cfg.whyChooseMe.map((w, i) => `
      <article class="why-card reactive-card reveal-up" data-delay="${i}">
        <span class="why-number">${String(i + 1).padStart(2, "0")}</span>
        <h3>${w.title}</h3>
        <p>${w.desc}</p>
      </article>`).join("");
  }

  function renderProcess() {
    $("#timeline").innerHTML = cfg.process.map((step, i) => `
      <article class="timeline-step reveal-up" data-delay="${i}">
        <div class="timeline-marker">${step.step}</div>
        <div class="timeline-text">
          <h3>${step.title}</h3>
          <p>${step.desc}</p>
        </div>
      </article>`).join("");
  }

  function renderContact() {
    const p = cfg.personal;
    $("#contactDetails").innerHTML = `
      <div class="contact-detail-item"><svg width="18" height="18" viewBox="0 0 24 24"><path d="m3 6 9 7 9-7"/><rect x="3" y="4" width="18" height="16" rx="2"/></svg><a href="mailto:${p.email}">${p.email}</a></div>
      <div class="contact-detail-item"><svg width="18" height="18" viewBox="0 0 24 24"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.1-8.7A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.3 1.8.6 2.7a2 2 0 0 1-.4 2.1L8 9.9a16 16 0 0 0 6 6l1.4-1.4a2 2 0 0 1 2.1-.4c.9.3 1.8.5 2.7.6a2 2 0 0 1 1.8 2z"/></svg><span>${p.phone}</span></div>
      <div class="contact-detail-item"><svg width="18" height="18" viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg><span>${p.location}</span></div>
      <div class="contact-detail-item"><svg width="18" height="18" viewBox="0 0 24 24"><path d="M20 6 9 17l-5-5"/></svg><span>${p.availability.toUpperCase()}</span></div>
    `;
    $("#contactWhatsapp").href = `https://wa.me/${p.whatsapp}`;
  }

  function renderFooter() {
    $("#footerRole").textContent = cfg.personal.role;
    $("#footerYear").textContent = new Date().getFullYear();
    $("#footerNav").innerHTML = cfg.nav.map(n => `<li><a href="${n.href}">${n.label}</a></li>`).join("");
    $("#footerContact").innerHTML = `<li>${cfg.personal.email}</li><li>${cfg.personal.phone}</li><li>${cfg.personal.location}</li>`;
    const socials = Object.entries(cfg.social).filter(([, url]) => url);
    $("#footerSocials").innerHTML = socials.map(([key, url]) => `<a href="${url}" target="_blank" rel="noopener" aria-label="${key}">${key.slice(0, 1).toUpperCase()}</a>`).join("");
  }

  function openProjectModal(id) {
    const p = cfg.projects.find(project => project.id === id);
    if (!p) return;
    $("#modalContent").innerHTML = `
      <span class="modal-cat">${p.category}</span>
      <h3 id="modalTitle">${p.name}</h3>
      <div class="modal-block"><h4>Problem</h4><p>${p.case.problem}</p></div>
      <div class="modal-block"><h4>Solution</h4><p>${p.case.solution}</p></div>
      <div class="modal-block"><h4>Technology</h4><p>${p.case.technology}</p></div>
      <div class="modal-block"><h4>Key Features</h4><ul>${p.case.features.map(f => `<li>${f}</li>`).join("")}</ul></div>
      <div class="modal-tech">${p.tech.map(t => `<span>${t}</span>`).join("")}</div>
    `;
    const overlay = $("#projectModal");
    overlay.classList.add("open");
    overlay.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeProjectModal() {
    const overlay = $("#projectModal");
    overlay.classList.remove("open");
    overlay.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function setupTheme() {
    const root = document.documentElement;
    const stored = localStorage.getItem("uday-portfolio-theme");
    root.setAttribute("data-theme", stored || "dark");
    $("#themeToggle").addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      localStorage.setItem("uday-portfolio-theme", next);
    });
  }

  function setupNavbar() {
    const navbar = $("#navbar");
    const backToTop = $("#backToTop");
    const sections = $$("main section[id]");
    const navAnchors = $$(".nav-links a, .mobile-nav-links a");
    let scrollFrame = 0;
    const paintScroll = () => {
      scrollFrame = 0;
      const y = window.scrollY;
      navbar.classList.toggle("scrolled", y > 40);
      backToTop.classList.toggle("visible", y > 700);
      let current = "home";
      sections.forEach(sec => {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= 150 && rect.bottom >= 150) current = sec.id;
      });
      navAnchors.forEach(a => a.classList.toggle("active", a.dataset.section === current));
      updateProcessProgress();
    };
    const onScroll = () => {
      if (!scrollFrame) scrollFrame = requestAnimationFrame(paintScroll);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: prefersReducedMotion.matches ? "auto" : "smooth" }));
    paintScroll();
  }

  function setupMobileMenu() {
    const toggle = $("#menuToggle");
    const menu = $("#mobileMenu");
    toggle.addEventListener("click", () => {
      const open = menu.classList.toggle("open");
      toggle.classList.toggle("open", open);
      toggle.setAttribute("aria-expanded", String(open));
      document.body.style.overflow = open ? "hidden" : "";
    });
    $$("#mobileNavLinks a, .mobile-menu .btn").forEach(a => a.addEventListener("click", () => {
      menu.classList.remove("open");
      toggle.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
    }));
  }

  function setupModal() {
    $("#modalClose").addEventListener("click", closeProjectModal);
    $("#projectModal").addEventListener("click", e => {
      if (e.target.id === "projectModal") closeProjectModal();
    });
    document.addEventListener("keydown", e => {
      if (e.key === "Escape") closeProjectModal();
    });
  }

  function setupContactForm() {
    const form = $("#contactForm");
    const status = $("#formStatus");
    form.addEventListener("submit", e => {
      e.preventDefault();
      if (!form.checkValidity()) {
        status.textContent = "Please fill in the required fields.";
        status.style.color = "var(--danger)";
        return;
      }
      const data = Object.fromEntries(new FormData(form).entries());
      const subject = encodeURIComponent(`New project inquiry from ${data.name}`);
      const body = encodeURIComponent(`Name: ${data.name}\nEmail: ${data.email}\nPhone: ${data.phone || "-"}\nProject Type: ${data.projectType || "-"}\nBudget: ${data.budget || "-"}\n\nMessage:\n${data.message}`);
      window.location.href = `mailto:${cfg.personal.email}?subject=${subject}&body=${body}`;
      status.style.color = "";
      status.textContent = "Opening your email client to send this message...";
      form.reset();
    });
  }

  function setupReveal() {
    const heroTargets = $$(".hero .reveal-up");
    heroTargets.forEach(t => t.classList.add("in-view"));
    const targets = $$(".reveal-up").filter(t => !t.closest(".hero"));
    if (prefersReducedMotion.matches) {
      targets.forEach(t => t.classList.add("in-view"));
      return;
    }
    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const delay = Number(entry.target.dataset.delay || 0) * 70;
        setTimeout(() => entry.target.classList.add("in-view"), delay);
        io.unobserve(entry.target);
      });
    }, { threshold: .16, rootMargin: "0px 0px -60px 0px" });
    targets.forEach(t => io.observe(t));

    const stepIO = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add("in-view");
      });
    }, { threshold: .45 });
    $$(".timeline-step").forEach(t => stepIO.observe(t));
  }

  function setupHeroReveal() {
    const words = $$(".reveal-word");
    if (prefersReducedMotion.matches) return;
    words.forEach((word, i) => {
      word.style.transform = "translateY(110%)";
      word.style.transition = `transform .8s cubic-bezier(.22,1,.36,1) ${0.12 + i * 0.08}s`;
    });
    requestAnimationFrame(() => requestAnimationFrame(() => words.forEach(word => {
      word.style.transform = "translateY(0)";
    })));
  }

  function setupCursorSystem() {
    if (prefersReducedMotion.matches || coarsePointer.matches) return;
    const root = document.documentElement;
    const trail = $("#cursorTrail");
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let trailX = mouseX;
    let trailY = mouseY;
    let hueT = 0;
    let frame = 0;
    let idleFrames = 0;
    const palette = [
      [62, 255, 151],
      [57, 233, 255],
      [55, 125, 255],
      [163, 107, 255],
    ];
    const mix = (a, b, t) => Math.round(a + (b - a) * t);
    const tick = () => {
      frame = 0;
      const scaled = hueT * (palette.length - 1);
      const i = Math.min(palette.length - 2, Math.floor(scaled));
      const t = scaled - i;
      const color = [
        mix(palette[i][0], palette[i + 1][0], t),
        mix(palette[i][1], palette[i + 1][1], t),
        mix(palette[i][2], palette[i + 1][2], t),
      ];
      trailX += (mouseX - trailX) * .16;
      trailY += (mouseY - trailY) * .16;
      root.style.setProperty("--mouse-x", `${mouseX}px`);
      root.style.setProperty("--mouse-y", `${mouseY}px`);
      root.style.setProperty("--glow-color", color.join(" "));
      trail.style.transform = `translate3d(${trailX - 9}px, ${trailY - 9}px, 0)`;
      const stillMoving = Math.abs(mouseX - trailX) + Math.abs(mouseY - trailY) > .8;
      idleFrames = stillMoving ? 0 : idleFrames + 1;
      if (idleFrames < 12) frame = requestAnimationFrame(tick);
    };
    window.addEventListener("pointermove", e => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      hueT = Math.min(1, Math.max(0, (e.clientX / window.innerWidth) * .7 + (e.clientY / window.innerHeight) * .3));
      idleFrames = 0;
      if (!frame) frame = requestAnimationFrame(tick);
    }, { passive: true });
  }

  function setupReactiveCards() {
    if (prefersReducedMotion.matches || coarsePointer.matches) return;
    $$(".reactive-card").forEach(card => {
      let cardFrame = 0;
      let lastEvent = null;
      card.addEventListener("pointermove", e => {
        lastEvent = e;
        if (cardFrame) return;
        cardFrame = requestAnimationFrame(() => {
          cardFrame = 0;
          const rect = card.getBoundingClientRect();
          const x = lastEvent.clientX - rect.left;
          const y = lastEvent.clientY - rect.top;
          const rx = ((y / rect.height) - .5) * -5;
          const ry = ((x / rect.width) - .5) * 5;
          card.style.setProperty("--card-x", `${x}px`);
          card.style.setProperty("--card-y", `${y}px`);
          card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
        });
      });
      card.addEventListener("pointerleave", () => {
        if (cardFrame) cancelAnimationFrame(cardFrame);
        cardFrame = 0;
        card.style.transform = "";
      });
    });
  }

  function setupMagneticButtons() {
    if (prefersReducedMotion.matches || coarsePointer.matches) return;
    $$(".btn-magnetic").forEach(btn => {
      let btnFrame = 0;
      let lastEvent = null;
      btn.addEventListener("pointermove", e => {
        lastEvent = e;
        if (btnFrame) return;
        btnFrame = requestAnimationFrame(() => {
          btnFrame = 0;
          const rect = btn.getBoundingClientRect();
          const x = lastEvent.clientX - rect.left - rect.width / 2;
          const y = lastEvent.clientY - rect.top - rect.height / 2;
          btn.style.transform = `translate(${x * .12}px, ${y * .18}px)`;
        });
      });
      btn.addEventListener("pointerleave", () => {
        if (btnFrame) cancelAnimationFrame(btnFrame);
        btnFrame = 0;
        btn.style.transform = "";
      });
    });
  }

  function setupHeroTilt() {
    const visual = $("#heroVisual");
    const orbit = $(".studio-orbit", visual);
    if (!visual || !orbit || prefersReducedMotion.matches || coarsePointer.matches) return;
    let frame = 0;
    let lastEvent = null;
    visual.addEventListener("pointermove", e => {
      lastEvent = e;
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const rect = visual.getBoundingClientRect();
        const x = (lastEvent.clientX - rect.left) / rect.width - .5;
        const y = (lastEvent.clientY - rect.top) / rect.height - .5;
        orbit.style.transform = `rotateX(${y * -4}deg) rotateY(${x * 5}deg)`;
      });
    });
    visual.addEventListener("pointerleave", () => {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      orbit.style.transform = "";
    });
  }

  function updateProcessProgress() {
    const track = $("#timeline");
    if (!track) return;
    const rect = track.getBoundingClientRect();
    const viewport = window.innerHeight || document.documentElement.clientHeight;
    const progress = Math.min(1, Math.max(0, (viewport * .72 - rect.top) / Math.max(1, rect.height)));
    track.style.setProperty("--process-progress", progress.toFixed(3));
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderNav();
    renderHero();
    renderConcepts();
    renderServices();
    renderTech();
    renderProjects();
    renderWhy();
    renderProcess();
    renderContact();
    renderFooter();

    setupTheme();
    setupNavbar();
    setupMobileMenu();
    setupModal();
    setupContactForm();
    setupHeroReveal();
    setupReveal();
    setupCursorSystem();
    setupReactiveCards();
    setupMagneticButtons();
    setupHeroTilt();
  });
})();
