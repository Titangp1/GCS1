/* =========================================================
   GCS1 — SCRIPT COMMUN (header, footer, animations, pages)
   Pas besoin de modifier ce fichier : tout se règle dans data.js
   ========================================================= */
(function () {
  "use strict";

  /* =========================================================
     OUTILS
     ========================================================= */
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const val = (v) => (v === undefined || v === null || String(v).trim() === "" ? "—" : v);
  const pad = (n) => String(n).padStart(2, "0");
  const PAGE = document.body.dataset.page;

  const ICONS = {
    left: '<path d="M15 5l-7 7 7 7"/>',
    right: '<path d="M9 5l7 7-7 7"/>',
    down: '<path d="M5 9l7 7 7-7"/>',
    up: '<path d="M5 15l7-7 7 7"/>',
    close: '<path d="M6 6l12 12M18 6L6 18"/>',
    pin: '<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
    calendar: '<rect x="3.5" y="5" width="17" height="15" rx="1"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
    ticket: '<path d="M3 8a2 2 0 0 0 0 4v0a2 2 0 0 1 0 4v2h18v-2a2 2 0 0 1 0-4 2 2 0 0 0 0-4V6H3z"/><path d="M14 6v12" stroke-dasharray="2 2"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.5-3.6 3.2-6 6.5-6s6 2.4 6.5 6"/><path d="M16 4.7a3.5 3.5 0 0 1 0 6.6M18 14.3c2 .9 3.2 2.9 3.5 5.7"/>',
    instagram: '<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r=".6" fill="currentColor"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    play: '<path d="M8 5.5v13l11-6.5z" fill="currentColor"/>',
    shield: '<path d="M12 3l7.5 3v5.5c0 4.6-3.2 8.3-7.5 9.5-4.3-1.2-7.5-4.9-7.5-9.5V6z"/>',
  };
  const icon = (n, cls = "") => `<svg class="ic ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n] || ""}</svg>`;

  const SIL = `<svg class="silhouette" viewBox="0 0 200 240" fill="currentColor" aria-hidden="true"><path d="M100 14c23 0 40 18 40 42 0 17-7.5 30.5-19 37.5v11c35 6.5 62 31 68 66l9 69.5H2l9-69.5c6-35 33-59.5 68-66v-11C67.5 86.5 60 73 60 56c0-24 17-42 40-42z"/></svg>`;
  const photo = (f) => (f && f.photo ? `<img src="${esc(f.photo)}" alt="${esc(fullName(f))}" loading="lazy">` : SIL);
  const fullName = (f) => (f ? [f.prenom, f.nom].filter(Boolean).join(" ") : "À définir");
  const byId = (id) => COMBATTANTS.find((f) => f.id === id);
  const disc = (id) => DISCIPLINES.find((d) => d.id === id);
  const chip = (id, cls = "") => { const d = disc(id); return d ? `<span class="chip chip--${d.id} ${cls}">${esc(d.nom)}</span>` : ""; };
  const profil = (f) => `combattant.html?id=${encodeURIComponent(f.id)}`;
  const recParts = (r) => String(r || "0-0-0").split("-").map((n) => parseInt(n, 10) || 0);
  const nextBout = (id) => FIGHT_CARD.find((b) => b.rouge === id || b.bleu === id);
  const opponent = (b, id) => (b ? byId(b.rouge === id ? b.bleu : b.rouge) : null);
  const eventDate = () => { const d = EVENEMENT.date ? new Date(EVENEMENT.date) : null; return d && !isNaN(d) ? d : null; };
  const fmtLong = (d) => d.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  const fmtShort = () => { const d = eventDate(); return d ? d.toLocaleDateString("fr-FR", { day: "numeric", month: "short", year: "numeric" }) : "Date à venir"; };
  const dateTxt = () => (eventDate() ? fmtLong(eventDate()) : "Date à venir");
  const logo = () => `<span class="logo__gcs">GCS</span><span class="logo__num">1</span>`;
  const boutTitle = (b) => `${b && byId(b.rouge) ? byId(b.rouge).prenom : "À définir"} vs ${b && byId(b.bleu) ? byId(b.bleu).prenom : "À définir"}`;
  const discLabel = DISCIPLINES.map((d) => d.nom).join(" · ");

  /* =========================================================
     HEADER + MENU
     ========================================================= */
  const MENU = {
    left: [
      { label: "Événement", href: "evenement.html", page: "evenement", sub: [
        { label: "Fight card", href: "evenement.html#fightcard" },
        { label: "Infos pratiques", href: "evenement.html#infos" },
        { label: "Trashtalk", href: "trashtalk.html" },
      ] },
      { label: "Classement", href: "classement.html", page: "classement", sub: [
        { label: "Tableau du tournoi", href: "classement.html#tableau" },
        { label: "Classements", href: "classement.html#classements" },
      ] },
      { label: "Combattants", href: "combattants.html", page: "combattants", sub: [
        { label: "Tous les combattants", href: "combattants.html#roster" },
        { label: "Classement", href: "classement.html" },
      ] },
    ],
    right: [
      { label: "Trashtalk", href: "trashtalk.html", page: "trashtalk" },
      { label: "Disciplines", href: "disciplines.html", page: "disciplines", sub: DISCIPLINES.map((d) => ({ label: d.nom, href: `disciplines.html#${d.id}` })) },
      { label: "Le club", href: "club.html", page: "club", sub: [
        { label: "Entraînements", href: "club.html#entrainements" },
        { label: "Règlement", href: "club.html#regles" },
        { label: "FAQ", href: "club.html#faq" },
      ] },
      { label: "Rejoindre", href: "club.html#rejoindre", cta: true },
    ],
  };
  const PAGE_NAMES = { accueil: "Accueil", evenement: "Événement", classement: "Classement", combattants: "Combattants", combattant: "Combattants", disciplines: "Disciplines", club: "Le club", trashtalk: "Trashtalk" };
  const activePage = PAGE === "combattant" ? "combattants" : PAGE;

  const navItem = (it) => `
    <div class="hdr__item">
      <a href="${it.href}" class="hdr__link ${it.cta ? "hdr__link--cta" : ""} ${it.page === activePage ? "is-active" : ""}">${it.label}${it.sub ? icon("down", "hdr__chev") : ""}</a>
      ${it.sub ? `<div class="hdr__sub">${it.sub.map((s) => `<a href="${s.href}">${s.label}</a>`).join("")}</div>` : ""}
    </div>`;

  const header = document.createElement("header");
  header.className = "hdr";
  header.innerHTML = `
    <a class="skip" href="#main">Aller au contenu principal</a>
    <div class="hdr__in">
      <nav class="hdr__nav hdr__nav--left" aria-label="Navigation principale">${MENU.left.map(navItem).join("")}</nav>
      <a href="index.html" class="logo hdr__logo" aria-label="GCS1 — accueil">${logo()}</a>
      <nav class="hdr__nav hdr__nav--right" aria-label="Navigation secondaire">${MENU.right.map(navItem).join("")}</nav>
      <button class="hdr__menu" aria-label="Ouvrir le menu" aria-expanded="false">
        <span class="hdr__menu-txt">${PAGE_NAMES[PAGE] || "Menu"}</span>${icon("down", "hdr__menu-ic")}
      </button>
    </div>`;
  document.body.prepend(header);
  const mainEl = $("main"); if (mainEl) mainEl.id = "main";

  const mnav = document.createElement("nav");
  mnav.className = "mnav";
  mnav.setAttribute("aria-label", "Menu mobile");
  mnav.innerHTML = `<div class="mnav__in">${[{ label: "Accueil", href: "index.html", page: "accueil" }, ...MENU.left, ...MENU.right]
    .map((it) => `<div class="mnav__grp"><a href="${it.href}" class="${it.page === activePage ? "is-active" : ""}">${it.label}</a>${(it.sub || []).map((s) => `<a class="is-sub" href="${s.href}">${s.label}</a>`).join("")}</div>`)
    .join("")}</div>`;
  header.after(mnav);
  $$(".mnav__grp", mnav).forEach((a, i) => (a.style.transitionDelay = `${0.08 + i * 0.04}s`));

  const menuBtn = $(".hdr__menu", header);
  const toggleMenu = (open) => {
    mnav.classList.toggle("is-open", open);
    menuBtn.classList.toggle("is-open", open);
    menuBtn.setAttribute("aria-expanded", open);
    header.classList.toggle("is-open", open);
    document.body.style.overflow = open ? "hidden" : "";
  };
  menuBtn.addEventListener("click", () => toggleMenu(!mnav.classList.contains("is-open")));
  mnav.addEventListener("click", (e) => e.target.tagName === "A" && toggleMenu(false));
  addEventListener("keydown", (e) => e.key === "Escape" && toggleMenu(false));

  /* header : masqué au scroll vers le bas, réaffiché vers le haut */
  let lastY = scrollY, ticking = false;
  const totop = document.createElement("button");
  totop.className = "totop"; totop.setAttribute("aria-label", "Revenir en haut"); totop.innerHTML = icon("up");
  totop.addEventListener("click", () => scrollTo({ top: 0 }));
  document.body.append(totop);
  const progress = document.createElement("div");
  progress.className = "progress"; header.append(progress);
  const onScroll = () => {
    const y = scrollY;
    if (!mnav.classList.contains("is-open")) {
      header.classList.toggle("is-hidden", y > lastY && y > 320);
      header.classList.toggle("is-solid", y > 40);
    }
    totop.classList.toggle("is-on", y > 900);
    const h = document.documentElement.scrollHeight - innerHeight;
    progress.style.transform = `scaleX(${h > 0 ? y / h : 0})`;
    lastY = y; ticking = false;
  };
  addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();

  /* =========================================================
     FOOTER
     ========================================================= */
  const footer = document.createElement("footer");
  footer.className = "ftr";
  footer.innerHTML = `
    <div class="wrap">
      <div class="ftr__top">
        <a href="index.html" class="logo ftr__logo" aria-label="GCS1 — accueil">${logo()}</a>
        <div class="ftr__loc">${icon("pin")} ${esc(EVENEMENT.lieu)}</div>
      </div>
      <div class="ftr__main">
        <div><h4>GCS1</h4><ul>
          <li><a href="evenement.html">Événement</a></li>
          <li><a href="evenement.html#fightcard">Fight card</a></li>
          <li><a href="evenement.html#infos">Infos pratiques</a></li>
          <li><a href="trashtalk.html">Trashtalk</a></li>
        </ul></div>
        <div><h4>Combattants</h4><ul>
          <li><a href="combattants.html">Tous les combattants</a></li>
          <li><a href="classement.html">Classement</a></li>
        </ul></div>
        <div><h4>Disciplines</h4><ul>
          ${DISCIPLINES.map((d) => `<li><a href="disciplines.html#${d.id}">${esc(d.nom)}</a></li>`).join("")}
        </ul></div>
        <div><h4>Le club</h4><ul>
          <li><a href="club.html#entrainements">Entraînements</a></li>
          <li><a href="club.html#regles">Règlement</a></li>
          <li><a href="club.html#faq">FAQ</a></li>
          <li><a href="club.html#rejoindre">Rejoindre</a></li>
        </ul></div>
      </div>
      <div class="ftr__bottom">
        <span>© ${new Date().getFullYear()} GCS1 · ${esc(EVENEMENT.edition)} · Classe × BDE</span>
        <span>Projet étudiant non affilié à une organisation professionnelle.</span>
      </div>
    </div>`;
  document.body.append(footer);

  /* transition douce entre les pages */
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a[href]");
    if (!a || a.target || e.ctrlKey || e.metaKey || e.shiftKey || e.button) return;
    const href = a.getAttribute("href");
    if (!href || href.startsWith("#") || /^(https?:|mailto:)/.test(href)) return;
    const url = new URL(href, location.href);
    if (url.pathname === location.pathname && url.search === location.search) return;
    e.preventDefault();
    document.body.classList.add("is-leaving");
    setTimeout(() => (location.href = url.href), 260);
  });
  addEventListener("pageshow", () => document.body.classList.remove("is-leaving"));

  /* =========================================================
     ANIMATIONS AU SCROLL + COMPTEURS
     ========================================================= */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const el = e.target;
      el.classList.add("is-in");
      $$("[data-count]", el).forEach(countUp);
      if (el.matches("[data-count]")) countUp(el);
      $$(".rc-fg", el).forEach((c) => (c.style.strokeDashoffset = c.dataset.offset));
      io.unobserve(el);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  function observe() { $$("[data-anim]:not(.is-in), [data-observe]:not(.is-in)").forEach((el) => io.observe(el)); }
  function countUp(el) {
    if (el.dataset.done) return; el.dataset.done = 1;
    const end = +el.dataset.count, t0 = performance.now(), dur = 1300;
    const step = (t) => { const p = Math.min(1, (t - t0) / dur); el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }

  /* =========================================================
     COMPOSANTS PARTAGÉS
     ========================================================= */

  /* Compte à rebours façon flip */
  function flipClock(el) {
    if (!el) return;
    const d = eventDate();
    if (!d || d < new Date()) { el.innerHTML = `<div class="date-tba">${d ? "C'est parti !" : "Date annoncée bientôt"}</div>`; return; }
    const units = [["j", "Jours"], ["h", "Heures"], ["m", "Min"], ["s", "Sec"]];
    el.innerHTML = `<div class="flip">${units.map(([k, l], i) => `${i ? '<span class="flip__sep">:</span>' : ""}<div class="flip__unit"><div class="flip__digits" data-u="${k}"><span class="flip__d">0</span><span class="flip__d">0</span></div><span class="flip__label">${l}</span></div>`).join("")}</div>`;
    const tick = () => {
      const s = Math.max(0, Math.floor((d - new Date()) / 1000));
      const v = { j: Math.floor(s / 86400), h: Math.floor((s % 86400) / 3600), m: Math.floor((s % 3600) / 60), s: s % 60 };
      for (const k in v) {
        const str = pad(Math.min(v[k], 99));
        $$(`[data-u="${k}"] .flip__d`, el).forEach((sp, i) => {
          if (sp.textContent !== str[i]) { sp.textContent = str[i]; sp.classList.remove("is-flip"); void sp.offsetWidth; sp.classList.add("is-flip"); }
        });
      }
    };
    tick(); setInterval(tick, 1000);
  }

  /* Carrousel horizontal (stories) */
  function rail(root) {
    if (!root) return;
    const track = $(".rail__track", root);
    const scope = root.closest("section") || document;
    const prev = $("[data-rail-prev]", scope), next = $("[data-rail-next]", scope);
    const step = () => (track.firstElementChild?.getBoundingClientRect().width || 300) + 20;
    const upd = () => {
      if (prev) prev.disabled = track.scrollLeft < 5;
      if (next) next.disabled = track.scrollLeft + track.clientWidth > track.scrollWidth - 5;
    };
    prev?.addEventListener("click", () => track.scrollBy({ left: -step() }));
    next?.addEventListener("click", () => track.scrollBy({ left: step() }));
    track.addEventListener("scroll", upd, { passive: true });
    addEventListener("resize", upd); upd();
  }

  /* Hero plein écran en carrousel (page Combattants) */
  function heroCarousel(el, slides) {
    el.innerHTML = slides.map((s, i) => `
      <div class="hero__slide ${i === 0 ? "is-active" : ""}" aria-hidden="${i !== 0}">
        <div class="hero__bg ${s.bg || ""}" ${s.img ? `style="background-image:url('${esc(s.img)}')"` : ""}></div>
        ${s.ghost ? `<span class="hero__ghost" aria-hidden="true">${s.ghost}</span>` : ""}
        <div class="hero__overlay"></div>
        <div class="hero__inner">
          <div class="hero__prefix">${s.prefix}</div>
          <div class="hero__title">${s.title}</div>
          <div class="hero__suffix">${s.suffix}</div>
          <div class="hero__actions">${s.btns.map(([h, l]) => `<a href="${h}" class="btn btn--white">${l}</a>`).join("")}</div>
        </div>
      </div>`).join("") + `
      <div class="hero__nav">
        <button class="hero__arrow" data-dir="-1" aria-label="Précédent">${icon("left")}</button>
        <div class="hero__pager">${slides.map((_, i) => `<button class="hero__dot" aria-label="Diapo ${i + 1}"><span></span></button>`).join("")}</div>
        <button class="hero__arrow" data-dir="1" aria-label="Suivant">${icon("right")}</button>
      </div>
      <div class="hero__count"><b class="hero__i">01</b> / ${pad(slides.length)}</div>`;
    const sl = $$(".hero__slide", el), dots = $$(".hero__dot", el);
    let cur = 0, timer;
    const DUR = 7000;
    const go = (n) => {
      cur = (n + sl.length) % sl.length;
      sl.forEach((s, i) => { s.classList.toggle("is-active", i === cur); s.setAttribute("aria-hidden", i !== cur); });
      dots.forEach((d, i) => { d.classList.remove("is-active"); d.classList.toggle("is-done", i < cur); });
      void dots[cur].offsetWidth; dots[cur].classList.add("is-active");
      dots[cur].style.setProperty("--dur", DUR + "ms");
      $(".hero__i", el).textContent = pad(cur + 1);
      clearTimeout(timer); timer = setTimeout(() => go(cur + 1), DUR);
    };
    dots.forEach((d, i) => d.addEventListener("click", () => go(i)));
    $$(".hero__arrow", el).forEach((b) => b.addEventListener("click", () => go(cur + +b.dataset.dir)));
    let sx = 0;
    el.addEventListener("touchstart", (e) => (sx = e.touches[0].clientX), { passive: true });
    el.addEventListener("touchend", (e) => { const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 50) go(cur + (dx < 0 ? 1 : -1)); });
    go(0);
  }

  /* Visionneuse d'images (affiches) */
  let lb;
  function lightbox(src, alt) {
    if (!lb) {
      lb = document.createElement("div");
      lb.className = "lightbox";
      lb.innerHTML = `<button class="lightbox__close" aria-label="Fermer">${icon("close")}</button><img alt="">`;
      lb.addEventListener("click", (e) => { if (e.target.tagName !== "IMG") lb.classList.remove("is-open"); });
      addEventListener("keydown", (e) => e.key === "Escape" && lb.classList.remove("is-open"));
      document.body.append(lb);
    }
    const img = $("img", lb); img.src = src; img.alt = alt || "";
    requestAnimationFrame(() => lb.classList.add("is-open"));
    $(".lightbox__close", lb).focus();
  }
  document.addEventListener("click", (e) => {
    const t = e.target.closest("[data-lightbox]");
    if (t) { e.preventDefault(); lightbox(t.dataset.lightbox, t.dataset.alt); }
  });

  const titleBout = (id) => FIGHT_CARD.find((b) => b.ceinture && (b.rouge === id || b.bleu === id));
  /* Un combat peut mélanger plusieurs disciplines : discipline: ["grappling", "muay-thai"] */
  const discList = (x) => [].concat(x || []).filter(Boolean);
  const discChip = (x) => discList(x).map((id) => chip(id)).join("") || '<span class="chip chip--tbd">Discipline à confirmer</span>';
  const boutFormat = (b) => b.format || disc(discList(b.discipline)[0])?.duree || "";
  const belt = (txt = "Title fight") => `<span class="belt">${icon("shield")} ${txt}</span>`;

  const storyCard = (f, i) => `
    <a class="story" href="${profil(f)}" data-anim="fade-up" style="--d:${Math.min(i, 5) * 0.07}s">
      <div class="story__media">${photo(f)}</div>
      ${titleBout(f.id) ? belt() : f.discipline ? chip(f.discipline, "story__label") : ""}
      <div class="story__content">
        <div class="line-decorator"></div>
        <div class="story__title">${esc(fullName(f))}</div>
        <div class="story__sub">${[f.categorie, f.taille].filter(Boolean).map(esc).join(" · ") || "Catégorie à venir"}</div>
      </div>
    </a>`;

  const cornerHTML = (id, side) => {
    const f = id ? byId(id) : null;
    return `
      <div class="corner corner--${side} ${f ? "" : "is-tbd"}">
        <div class="corner__img">${photo(f)}</div>
        <div class="corner__txt">
          <div class="corner__side">Coin ${side === "red" ? "rouge" : "bleu"}</div>
          <div class="corner__name">${f ? `<a href="${profil(f)}">${esc(fullName(f))}</a>` : "À définir"}</div>
          <div class="corner__rec">${f ? [f.categorie, f.taille, f.record + " (V-D-N)"].filter(Boolean).map(esc).join(" · ") : "&nbsp;"}</div>
        </div>
      </div>`;
  };

  const boutHTML = (b, i) => {
    return `
    <article class="bout ${i === 0 ? "bout--main" : ""}" data-anim="fade-up">
      <div class="bout__head">
        <div class="bout__tags"><span class="t-tag">${esc(b.titre)}</span>${b.ceinture ? belt() : ""}</div>
        <div class="bout__cls">${discChip(b.discipline)}<span>${esc(b.categorie || "Catégorie à définir")}</span></div>
      </div>
      <div class="bout__row">
        ${cornerHTML(b.rouge, "red")}
        <div class="bout__vs"><b>VS</b><span>${esc(boutFormat(b))}</span></div>
        ${cornerHTML(b.bleu, "blue")}
      </div>
    </article>`;
  };

  /* "Tale of the tape" : comparatif de deux combattants */
  const tale = (r, b) => {
    const rows = [["Catégorie", r.categorie, b.categorie], ["Taille", r.taille, b.taille], ["Record", r.record, b.record], ["Discipline", disc(r.discipline)?.nom, disc(b.discipline)?.nom]];
    return `<dl class="tale">${rows.map(([k, x, y]) => `<div><dd>${esc(val(x))}</dd><dt>${k}</dt><dd>${esc(val(y))}</dd></div>`).join("")}</dl>`;
  };

  /* Affiche d'un combat (carte cliquable qui s'ouvre en grand) */
  const posterCard = (b, i) => `
    <figure class="pcard" data-anim="fade-up" style="--d:${i * 0.12}s">
      <button class="pcard__img" data-lightbox="${esc(b.affiche)}" data-alt="Affiche ${esc(boutTitle(b))}" aria-label="Agrandir l'affiche ${esc(boutTitle(b))}">
        <img src="${esc(b.affiche)}" alt="Affiche ${esc(boutTitle(b))}" loading="lazy">
        <span class="pcard__zoom">${icon("plus")}</span>
      </button>
      <figcaption>
        <div class="bout__tags"><span class="t-tag">${esc(b.titre)}</span>${b.ceinture ? belt() : ""}</div>
        <div class="pcard__title">${esc(boutTitle(b))}</div>
        <div class="muted">${esc(b.categorie || "")}</div>
      </figcaption>
    </figure>`;


  /* Vidéos "Trashtalk" */
  const allVideos = () => FIGHT_CARD.flatMap((b) => (b.videos || []).map((v) => ({ ...v, bout: b })));
  /* Un trashtalk peut aussi être une photo : { combattant, type: "photo", src, citation } */
  const ttCountTxt = (list) => {
    const p = list.filter((v) => v.type === "photo").length, n = list.length - p;
    const parts = [n ? `${n} vidéo${n > 1 ? "s" : ""}` : "", p ? `${p} photo${p > 1 ? "s" : ""}` : ""].filter(Boolean);
    return parts.join(" · ") || "0 vidéo";
  };
  const ttCard = (v, side, i) => `
      <figure class="tt tt--${side}${v.type === "photo" ? " tt--photo" : ""}${v.paysage ? " tt--wide" : ""}" data-anim="fade-up" style="--d:${i * 0.1}s">
        <div class="tt__phone">
          ${v.type === "photo"
            ? `<button class="tt__img" data-lightbox="${esc(v.src)}" data-alt="${esc(v.citation || "Trashtalk")}"><img src="${esc(v.src)}" alt="${esc(v.citation || "Trashtalk")}" loading="lazy"></button>`
            : `<video src="${esc(v.src)}" ${v.poster ? `poster="${esc(v.poster)}"` : ""} playsinline preload="none" loop></video>
          <button class="tt__play" aria-label="Lire la vidéo">${icon("play")}</button>`}
          <span class="tt__tag">Trashtalk</span>
        </div>
        ${v.citation ? `<figcaption><q>${esc(v.citation)}</q></figcaption>` : ""}
      </figure>`;
  const ttEmpty = (side, f) => `
      <figure class="tt tt--${side} tt--empty" data-anim="fade-up">
        <div class="tt__phone"><div class="tt__soon">${f ? photo(f) : ""}<span>Vidéo à venir</span><small>${f ? esc(f.prenom) + " n'a pas encore répondu" : ""}</small></div></div>
      </figure>`;
  const ttCol = (b, id, side) => {
    const f = byId(id);
    const vids = (b.videos || []).filter((v) => v.combattant === id);
    return `
      <div class="tt-col tt-col--${side}">
        <div class="tt-col__head">
          ${f ? `<span class="tt__av">${photo(f)}</span>` : ""}
          <div><small>Coin ${side === "red" ? "rouge" : "bleu"}</small>${f ? `<a href="${profil(f)}">${esc(fullName(f))}</a>` : "<b>À définir</b>"}</div>
          <span class="tt-col__count">${ttCountTxt(vids)}</span>
        </div>
        <div class="tt-col__vids ${vids.length > 1 ? "is-multi" : ""}">${vids.length ? vids.map((v, i) => ttCard(v, side, i)).join("") : ttEmpty(side, f)}</div>
      </div>`;
  };
  /* bouts : liste de combats à afficher */
  function renderTrashtalk(el, bouts) {
    if (!el || !bouts.length) return false;
    el.innerHTML = bouts.map((b) => `
        <article class="tt-bout" id="tt-${FIGHT_CARD.indexOf(b) + 1}">
          <div class="tt-bout__head" data-anim="fade-up">
            <div class="bout__tags"><span class="t-tag">${esc(b.titre)}</span>${b.ceinture ? belt() : ""}${b.categorie ? `<span class="t-tag">${esc(b.categorie)}</span>` : ""}</div>
            <h3 class="tt-bout__title">${esc(boutTitle(b))}</h3>
          </div>
          <div class="tt-cols">
            ${ttCol(b, b.rouge, "red")}
            <div class="tt-vs" data-anim="zoom">VS</div>
            ${ttCol(b, b.bleu, "blue")}
          </div>
        </article>`).join("");
    return true;
  }
  const boutsWithVideos = () => FIGHT_CARD.filter((b) => (b.videos || []).length);
  document.addEventListener("click", (e) => {
    const btn = e.target.closest(".tt__play");
    if (!btn) return;
    const vid = btn.parentElement.querySelector("video");
    $$(".tt video").forEach((v) => { if (v !== vid) { v.pause(); } });
    vid.controls = true; btn.hidden = true; vid.play();
  });
  document.addEventListener("pause", (e) => { if (e.target.closest && e.target.closest(".tt")) e.target.closest(".tt").classList.remove("is-playing"); }, true);
  document.addEventListener("play", (e) => {
    if (!e.target.closest || !e.target.closest(".tt")) return;
    $$(".tt video").forEach((v) => { if (v !== e.target) v.pause(); });
    e.target.closest(".tt").classList.add("is-playing");
  }, true);

  /* =========================================================
     PAGES
     ========================================================= */
  const pages = {};

  /* ---------- ACCUEIL ---------- */
  pages.accueil = () => {
    const ready = FIGHT_CARD.filter((b) => byId(b.rouge) && byId(b.bleu));
    const tbd = FIGHT_CARD.length - ready.length;
    const titles = ready.filter((b) => b.ceinture);
    const NB = ["Zéro", "Un", "Deux", "Trois", "Quatre", "Cinq", "Six", "Sept", "Huit"];
    const nb = (n) => NB[n] || String(n);

    /* 1. Hero plein écran */
    $("#xhero").innerHTML = `
      <div class="xhero__media ${EVENEMENT.image ? "" : "bg-ring"}">${EVENEMENT.image ? `<img src="${esc(EVENEMENT.image)}" alt="Les combattants de ${esc(EVENEMENT.nom)}" fetchpriority="high">` : ""}</div>
      <div class="xhero__shade"></div>
      <div class="wrap xhero__in">
        <div class="xhero__txt">
          <div class="xhero__tags"><span class="chip chip--live">Bientôt</span><span class="xhero__pre">${esc(EVENEMENT.nom)} · ${esc(EVENEMENT.edition)}</span></div>
          <h1 class="xhero__title">${nb(FIGHT_CARD.length)} combats${titles.length ? `,<br><em>${nb(titles.length).toLowerCase()} ceinture${titles.length > 1 ? "s" : ""}</em>` : ""}</h1>
          <p class="xhero__sub">${ready.map((b) => `<b>${b.ceinture ? icon("shield", "xhero__belt") : ""}${esc(boutTitle(b))}</b>`).join('<i>·</i>')}</p>
          <div class="xhero__actions">
            <a href="evenement.html#fightcard" class="btn btn--red">Voir la fight card</a>
            <a href="combattants.html" class="btn btn--ghost">Les combattants</a>
          </div>
        </div>
        <aside class="xhero__card">
          <div class="xhero__card-pre">Prochain événement</div>
          <div class="logo">${logo()}</div>
          <ul class="side-list">
            <li>${icon("calendar")}<div><small>Date</small>${esc(dateTxt())}</div></li>
            <li>${icon("pin")}<div><small>Lieu</small>${esc(EVENEMENT.lieu)}</div></li>
            <li>${icon("ticket")}<div><small>Entrée</small>${esc(EVENEMENT.entree)}</div></li>
          </ul>
          <div id="flip-home"></div>
        </aside>
      </div>
      <a href="#card" class="xhero__scroll" aria-label="Descendre vers la main card"><span></span></a>`;
    flipClock($("#flip-home"));

    /* 2. Main card : face-à-face + tale of the tape */
    $("#matches").innerHTML = ready.map((b, i) => {
      const r = byId(b.rouge), bl = byId(b.bleu);
      return `
      <article class="match" data-anim="fade-up" style="--d:${i * 0.1}s">
        <a class="match__link" href="evenement.html#fightcard" aria-label="${esc(boutTitle(b))}"></a>
        <div class="match__f match__f--red">${photo(r)}</div>
        <div class="match__mid">
          <div class="bout__tags"><span class="t-tag">${esc(b.titre)}</span>${b.ceinture ? belt() : ""}</div>
          <h3 class="match__names"><a href="${profil(r)}">${esc(r.prenom)}</a><b>vs</b><a href="${profil(bl)}">${esc(bl.prenom)}</a></h3>
          <div class="match__meta">${discChip(b.discipline)}<span>${esc(b.categorie)}</span></div>
          ${tale(r, bl)}
        </div>
        <div class="match__f match__f--blue">${photo(bl)}</div>
      </article>`;
    }).join("") + (tbd ? `
      <a class="match-more" href="evenement.html#fightcard" data-anim="fade-up">
        <span><b>+${tbd}</b> combat${tbd > 1 ? "s" : ""} à annoncer</span>
        <span class="link-arrow">Toute la fight card</span>
      </a>` : "");

    /* 2 bis. Trashtalk */
    if ($("#tt-sec")) $("#tt-sec").hidden = !renderTrashtalk($("#trashtalk"), boutsWithVideos());

    /* 3. Affiches */
    const posters = FIGHT_CARD.filter((b) => b.affiche);
    $("#posters").innerHTML = posters.map(posterCard).join("");
    $("#posters-sec").hidden = !posters.length;

    /* 4. Combattants */
    $("#stories").innerHTML = COMBATTANTS.map(storyCard).join("");
    rail($("#stories").closest(".rail"));

    /* 5. Disciplines */
    $("#disc-strip").innerHTML = DISCIPLINES.map((d, i) => `
      <a class="dcard dcard--${d.id}" href="disciplines.html#${d.id}" data-anim="fade-up" style="--d:${i * 0.08}s">
        <span class="dcard__n">${pad(i + 1)}</span>
        <span class="dcard__ghost" aria-hidden="true">${esc(d.nom)}</span>
        <div class="dcard__body">
          <div class="line-decorator"></div>
          <p class="dcard__acc">${esc(d.accroche)}</p>
          <h3 class="dcard__name">${esc(d.nom)}</h3>
          <p class="dcard__txt">${esc(d.description)}</p>
          <span class="link-arrow">Les règles</span>
        </div>
      </a>`).join("");

    /* 6. À la une : grille + colonne */
    const rest = ACTUS.length - 3;
    $("#lgrid").innerHTML = ACTUS.map((a, i) => {
      let cls = i === 0 ? "gitem--full" : i <= 2 ? "gitem--vhalf" : "gitem--hfifty";
      if (i > 2 && rest % 2 === 1 && i === ACTUS.length - 1) cls += " gitem--span";
      const media = a.image ? `<img src="${esc(a.image)}" alt="" loading="lazy">` : `<div class="art art--${(i % 5) + 1}"><span>GCS<em>1</em></span></div>`;
      return `
        <article class="gitem ${cls}" data-anim="fade-up" style="--d:${(i % 2) * 0.1}s">
          <a class="gitem__link" href="${esc(a.lien || "#")}">${esc(a.titre)}</a>
          <div class="gitem__media">${media}</div>
          <div class="gitem__body">
            <div class="line-decorator"></div>
            <div class="gitem__meta"><b>${esc(a.categorie)}</b><span>${esc(a.date)}</span></div>
            <h3 class="gitem__title">${esc(a.titre)}</h3>
            ${a.texte && i === 0 ? `<p class="gitem__text">${esc(a.texte)}</p>` : ""}
          </div>
        </article>`;
    }).join("");

    $("#lside").innerHTML = `
      <div class="side-card side-card--stats" data-anim="fade-up">
        <div class="line-decorator"></div>
        <h3 class="side-card__title">${esc(EVENEMENT.nom)} en chiffres</h3>
        <dl class="kpis">
          <div><dt>Combattants</dt><dd data-count="${COMBATTANTS.length}">0</dd></div>
          <div><dt>Disciplines</dt><dd data-count="${DISCIPLINES.length}">0</dd></div>
          <div><dt>Combats</dt><dd data-count="${FIGHT_CARD.length}">0</dd></div>
          <div><dt>Ceintures</dt><dd data-count="${titles.length}">0</dd></div>
        </dl>
      </div>
      <div class="side-card side-card--red" data-anim="fade-up" style="--d:.1s">
        <h3 class="side-card__title">Entraînements</h3>
        <ul class="side-sched">${ENTRAINEMENTS.map((e) => `<li><b>${esc(e.jour)}</b>${chip(e.discipline)}</li>`).join("")}</ul>
        <a href="club.html#entrainements" class="link-arrow">Le planning</a>
      </div>`;
  };

  /* ---------- COMBATTANTS (comme la page "athlètes") ---------- */
  pages.combattants = () => {
    const m = FIGHT_CARD[0];
    const ttl = FIGHT_CARD.filter((b) => b.ceinture && byId(b.rouge) && byId(b.bleu));
    heroCarousel($("#hero"), [
      { img: EVENEMENT.image, bg: EVENEMENT.image ? "" : "bg-split", prefix: `${esc(EVENEMENT.nom)} · ${ttl.length} title fight${ttl.length > 1 ? "s" : ""}`, title: esc(boutTitle(m)), suffix: `${esc(m?.categorie || "")} · ${esc(fmtShort())} · ${esc(EVENEMENT.lieu)}`,
        btns: [["evenement.html#fightcard", "Voir la fight card"], ["evenement.html#infos", "Comment venir"]] },
      ...ttl.slice(1).map((b) => ({ img: b.affiche, bg: "hero__bg--poster", prefix: `${esc(b.titre)} · Title fight`, title: esc(boutTitle(b)), suffix: `${esc(b.categorie || "")} · ${esc(EVENEMENT.lieu)}`,
        btns: [["evenement.html#fightcard", "Voir le combat"], ["classement.html", "Classement"]] })),
      { bg: "bg-ring", ghost: "GCS1", prefix: DISCIPLINES.map((d) => esc(d.nom)).join(" · "), title: `${DISCIPLINES.length} disciplines`, suffix: "Choisis ton style, apprends les règles et viens t'entraîner avec la classe.",
        btns: [["disciplines.html", "Les disciplines"], ["club.html#entrainements", "Entraînements"]] },
    ]);
    $("#in-action").innerHTML = `<a href="evenement.html">Voir ces combattants en action lors de ${esc(EVENEMENT.nom)} ${icon("right")}</a>`;

    $("#f-tabs").innerHTML = [{ id: "", nom: "Tous" }, ...DISCIPLINES]
      .map((d, i) => `<button class="ftab ${i ? "" : "is-active"}" data-d="${d.id}">${esc(d.nom)} <span>${d.id ? COMBATTANTS.filter((f) => f.discipline === d.id).length : COMBATTANTS.length}</span></button>`).join("");
    const cats = [...new Set(COMBATTANTS.map((f) => f.categorie).filter(Boolean))].sort((a, b) => parseInt(a.replace(/\D/g, "")) - parseInt(b.replace(/\D/g, "")));
    $("#f-cat").innerHTML = `<option value="">Toutes les catégories</option>` + cats.map((c) => `<option>${esc(c)}</option>`).join("");
    let curD = "";
    const norm = (s) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
    const render = () => {
      const q = norm($("#f-q").value.trim());
      const list = COMBATTANTS.filter((f) => (!q || norm(`${f.prenom} ${f.nom} ${f.surnom}`).includes(q)) && (!curD || f.discipline === curD) && (!$("#f-cat").value || f.categorie === $("#f-cat").value));
      $("#listing").innerHTML = list.length ? list.map((f, i) => {
        const nb = nextBout(f.id), opp = opponent(nb, f.id);
        return `
        <li class="lrow" data-anim="fade-up" style="--d:${Math.min(i, 4) * 0.06}s">
          <div class="lrow__class">
            <div class="lrow__chips">${titleBout(f.id) ? belt() : ""}${chip(f.discipline)}</div>
            <strong>${esc(f.categorie || "Catégorie à venir")}</strong>
            <span>${f.taille ? "Taille " + esc(f.taille) : "Taille à venir"}</span>
          </div>
          <a class="lrow__img" href="${profil(f)}" tabindex="-1">${photo(f)}</a>
          <div class="lrow__info">
            <div class="lrow__nick">${f.surnom ? `"${esc(f.surnom)}"` : "&nbsp;"}</div>
            <a class="lrow__name" href="${profil(f)}">${esc(fullName(f))}</a>
            <div class="lrow__rec">${esc(f.record)} (V-D-N)</div>
            <div class="lrow__last"><strong>Prochain combat :</strong> ${nb ? `${esc(fullName(f))} vs ${esc(opp ? fullName(opp) : "À définir")}` : "à venir"}</div>
          </div>
          <div class="lrow__cta">
            ${f.instagram
              ? `<div class="follow"><span class="follow__txt">Suivre</span><a class="follow__ig" href="https://instagram.com/${encodeURIComponent(f.instagram)}" target="_blank" rel="noopener" aria-label="Instagram de ${esc(f.prenom)}">${icon("instagram")}</a></div>`
              : ""}
            <a class="btn btn--outline btn--sm" href="${profil(f)}">Profil</a>
          </div>
        </li>`;
      }).join("") : `<li class="empty">Aucun combattant trouvé</li>`;
      observe();
    };
    $$(".ftab").forEach((t) => t.addEventListener("click", () => {
      curD = t.dataset.d;
      $$(".ftab").forEach((x) => x.classList.toggle("is-active", x === t));
      render();
    }));
    $("#f-q").addEventListener("input", render);
    $("#f-cat").addEventListener("change", render);
    render();
  };

  /* ---------- GALERIE D'ENTRAÎNEMENT (profil) ---------- */
  const galType = (it) => (it.type === "video" ? "video" : "photo");
  const galItem = (it, f, i) => {
    const alt = it.legende || "Entraînement de " + f.prenom;
    const cap = [it.legende, it.date].filter(Boolean).map(esc).join(" · ");
    const media = galType(it) === "video"
      ? `<video src="${esc(it.src)}" ${it.poster ? `poster="${esc(it.poster)}"` : ""} controls playsinline preload="metadata"></video><span class="gal__type">${icon("play")} Vidéo</span>`
      : `<button class="gal__zoom" data-lightbox="${esc(it.src)}" data-alt="${esc(alt)}"><img src="${esc(it.src)}" alt="${esc(alt)}" loading="lazy"></button>`;
    return `<figure class="gal__item" data-anim="fade-up" style="--d:${Math.min(i, 6) * 0.06}s">
        <div class="gal__media">${media}</div>${cap ? `<figcaption>${cap}</figcaption>` : ""}</figure>`;
  };
  function renderGalerie(f) {
    const el = $("#gal"), tabs = $("#gal-tabs");
    if (!el) return;
    const items = (typeof GALERIE !== "undefined" && GALERIE[f.id]) || [];
    if (!items.length) {
      tabs.innerHTML = "";
      el.innerHTML = `<div class="empty gal__empty">Les photos et vidéos d'entraînement de ${esc(f.prenom)} arrivent bientôt</div>`;
      return;
    }
    const n = (t) => items.filter((it) => galType(it) === t).length;
    const list = [["", "Tout", items.length], ["photo", "Photos", n("photo")], ["video", "Vidéos", n("video")]].filter(([k, , c]) => !k || c);
    tabs.innerHTML = list.length > 2 ? list.map(([k, l, c], i) => `<button class="ftab ${i ? "" : "is-active"}" data-g="${k}">${l} <span>${c}</span></button>`).join("") : "";
    const show = (k) => {
      el.innerHTML = items.filter((it) => !k || galType(it) === k).map((it, i) => galItem(it, f, i)).join("");
      observe();
    };
    tabs.onclick = (e) => {
      const b = e.target.closest(".ftab"); if (!b) return;
      $$(".ftab", tabs).forEach((x) => x.classList.toggle("is-active", x === b));
      show(b.dataset.g);
    };
    show("");
  }

  /* ---------- PROFIL ---------- */
  pages.combattant = () => {
    const id = new URLSearchParams(location.search).get("id");
    const idx = Math.max(0, COMBATTANTS.findIndex((f) => f.id === id));
    const f = COMBATTANTS[idx];
    const prev = COMBATTANTS[(idx - 1 + COMBATTANTS.length) % COMBATTANTS.length];
    const next = COMBATTANTS[(idx + 1) % COMBATTANTS.length];
    document.title = `${fullName(f)} | GCS1`;
    const [w, l, d] = recParts(f.record), total = w + l + d;
    const pct = total ? Math.round((w / total) * 100) : 0;
    const dd = disc(f.discipline);

    $("#phero").innerHTML = `
      <div class="phero__bg bg-ring"></div>
      <span class="phero__ghost" aria-hidden="true">${esc(f.prenom)}</span>
      <div class="phero__in">
        <div class="phero__txt" data-anim="fade-left">
          <div class="phero__tags">${titleBout(f.id) ? belt() : ""}${chip(f.discipline)}<span class="t-prefix">${esc(f.categorie || "Catégorie à venir")}</span></div>
          <div class="phero__nick">${f.surnom ? `"${esc(f.surnom)}"` : "&nbsp;"}</div>
          <h1 class="phero__name">${esc(f.prenom)}${f.nom ? "<br>" + esc(f.nom) : ""}</h1>
          <div class="phero__divider"><span>${esc(f.record)} (V-D-N)</span><span>${esc(f.categorie || "Catégorie à venir")}</span><span>${esc(f.taille || "Taille à venir")}</span></div>
          <div class="phero__pn">
            <a class="btn btn--ghost btn--sm" href="${profil(prev)}">${icon("left")} ${esc(prev.prenom)}</a>
            <a class="btn btn--white btn--sm" href="${profil(next)}">${esc(next.prenom)} ${icon("right")}</a>
          </div>
        </div>
        <div class="phero__img" data-anim="fade-right">${photo(f)}</div>
      </div>`;

    $("#p-stats").innerHTML = `<div><b data-count="${w}">0</b><span>Victoires</span></div><div><b data-count="${l}">0</b><span>Défaites</span></div><div><b data-count="${d}">0</b><span>Nuls</span></div>`;
    const C = 2 * Math.PI * 80;
    $("#p-ring").innerHTML = `
      <div class="ring-chart__c">
        <svg viewBox="0 0 190 190"><circle class="rc-bg" cx="95" cy="95" r="80"/><circle class="rc-fg" cx="95" cy="95" r="80" stroke-dasharray="${C}" stroke-dashoffset="${C}" data-offset="${C * (1 - pct / 100)}"/></svg>
        <div class="ring-chart__v"><div><b>${pct}%</b><small>Victoires</small></div></div>
      </div>
      <div><div class="t-tag">Combats disputés</div><div class="sec__title">${total}</div><p class="muted">${total ? "" : `Premier combat officiel lors de ${esc(EVENEMENT.nom)}.`}</p></div>`;

    $("#p-bio").innerHTML = [["Discipline", dd?.nom], ["Catégorie", f.categorie], ["Taille", f.taille], ["Âge", f.age], ["Allonge", f.allonge], ["Garde", f.garde], ["Club", "GCS"], ["Instagram", f.instagram ? "@" + f.instagram : ""]]
      .map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(val(v))}</dd></div>`).join("");

    if ($("#tt-sec")) $("#tt-sec").hidden = !renderTrashtalk($("#trashtalk"), boutsWithVideos().filter((b) => b.rouge === f.id || b.bleu === f.id));
    renderGalerie(f);
    const nb = nextBout(f.id);
    $("#p-next").innerHTML = nb ? boutHTML(nb, 1) : `<div class="empty">Adversaire annoncé bientôt</div>`;

    $("#others").innerHTML = COMBATTANTS.filter((x) => x.id !== f.id).map(storyCard).join("");
    rail($("#others").closest(".rail"));
  };

  /* ---------- ÉVÉNEMENT ---------- */
  pages.evenement = () => {
    const main = FIGHT_CARD[0] || {};
    const r = byId(main.rouge), b = byId(main.bleu);
    $("#ehero").innerHTML = `
      <div class="ehero__bg bg-split"></div>
      <div class="t-prefix t-prefix--white" data-anim="fade-up">${esc(EVENEMENT.edition)} · ${esc(main.titre || "")} ${main.ceinture ? belt() : ""}</div>
      <h1 class="masthead__title" data-anim="fade-up" style="--d:.1s">${esc(EVENEMENT.nom)} · Fight night</h1>
      <div class="ehero__vs">
        <div class="ehero__f" data-anim="fade-left" style="--d:.2s">${photo(r)}<div class="ehero__fname">${esc(r ? r.prenom : "À définir")}</div></div>
        <div class="ehero__x" data-anim="zoom" style="--d:.35s">VS</div>
        <div class="ehero__f" data-anim="fade-right" style="--d:.2s">${photo(b)}<div class="ehero__fname">${esc(b ? b.prenom : "À définir")}</div></div>
      </div>
      <div class="ehero__meta" data-anim="fade-up" style="--d:.4s">
        <div>${icon("calendar")}<span><small>Date</small><b>${esc(dateTxt())}</b></span></div>
        <div>${icon("pin")}<span><small>Lieu</small><b>${esc(EVENEMENT.lieu)}</b></span></div>
        <div>${icon("users")}<span><small>Combats</small><b>${FIGHT_CARD.length}</b></span></div>
      </div>
      <div id="flip-event" data-anim="fade-up" style="--d:.5s"></div>`;
    flipClock($("#flip-event"));
    if ($("#tt-sec")) $("#tt-sec").hidden = !renderTrashtalk($("#trashtalk"), boutsWithVideos());
    const posters = FIGHT_CARD.filter((b) => b.affiche);
    if ($("#posters")) { $("#posters").innerHTML = posters.map(posterCard).join(""); $("#posters-sec").hidden = !posters.length; }

    const groups = [["main", "Main card", FIGHT_CARD.slice(0, 2)], ["prelims", "Préliminaires", FIGHT_CARD.slice(2)]].filter((g) => g[2].length);
    $("#tabs").innerHTML = groups.map((g, i) => `<button class="tab ${i ? "" : "is-active"}" role="tab" aria-selected="${!i}" data-tab="${g[0]}">${g[1]}</button>`).join("");
    $("#panels").innerHTML = groups.map((g, i) => `<div class="tabpanel" role="tabpanel" data-panel="${g[0]}" ${i ? "hidden" : ""}>${g[2].map((bt) => boutHTML(bt, FIGHT_CARD.indexOf(bt))).join("")}</div>`).join("");
    $$(".tab").forEach((t) => t.addEventListener("click", () => {
      $$(".tab").forEach((x) => { x.classList.toggle("is-active", x === t); x.setAttribute("aria-selected", x === t); });
      $$(".tabpanel").forEach((p) => (p.hidden = p.dataset.panel !== t.dataset.tab));
      observe();
    }));

    $("#infos-grid").innerHTML = [
      ["calendar", "Date", dateTxt(), "La date officielle sera annoncée par le BDE et la classe."],
      ["pin", "Lieu", EVENEMENT.lieu, "Au sein du bâtiment : suivez le fléchage GCS1 le jour J."],
      ["ticket", "Entrée", EVENEMENT.entree, "Places limitées autour de la zone de combat : venez tôt."],
    ].map(([ic, t, big, p], i) => `<div class="info" data-anim="fade-up" style="--d:${i * 0.1}s">${icon(ic, "info__ic")}<div class="t-tag">${t}</div><div class="big">${esc(big)}</div><p>${p}</p></div>`).join("");
  };


  /* ---------- TABLEAU DU TOURNOI ---------- */
  function renderBracket(el) {
    if (!el || typeof TABLEAU === "undefined") return;
    const M = Object.fromEntries(TABLEAU.matchs.map((m) => [m.id, m]));
    const winner = (m) => (m && m.vainqueur ? byId(m.vainqueur) : null);
    const loser = (m) => { const [a, b] = players(m); return m && m.vainqueur && a.f && b.f ? (a.f.id === m.vainqueur ? b.f : a.f) : null; };
    function players(m) {
      if (!m.de) return [{ f: byId(m.rouge), lbl: "À définir" }, { f: byId(m.bleu), lbl: "À définir" }];
      return m.de.map((src) => ({ f: m.perdants ? loser(M[src]) : winner(M[src]), lbl: `${m.perdants ? "P" : "V"} ${src}` }));
    }
    const TOUR = { quart: "Quart de finale", demi: "Demi-finale", finale: "Finale", bronze: "Petite finale" };
    const pill = (m) => {
      if (!m) return "";
      const [a, b] = players(m), w = m.vainqueur;
      const side = (p) => `<span class="${p.f && w === p.f.id ? "is-win" : p.f && w ? "is-lose" : ""}">${p.f ? esc(p.f.prenom) : esc(p.lbl)}</span>`;
      const known = a.f && b.f;
      const tip = `${TOUR[m.tour] || ""} · ${a.f ? fullName(a.f) : a.lbl} vs ${b.f ? fullName(b.f) : b.lbl}`;
      return `
        <div class="br-m br-m--${m.tour} ${m.cote ? "br-m--" + m.cote : ""} ${w ? "is-done" : ""}" title="${esc(tip)}">
          ${known ? `<span class="br-m__av">${photo(a.f)}</span>` : ""}
          <span class="br-m__txt"><b>${esc(m.id)}</b><small>${side(a)} <i>v</i> ${side(b)}</small></span>
          ${known ? `<span class="br-m__av">${photo(b.f)}</span>` : ""}
        </div>`;
    };
    const by = (tour, cote) => TABLEAU.matchs.filter((m) => m.tour === tour && m.cote === cote);
    const side = (cote) => {
      const q = by("quart", cote), d = by("demi", cote);
      const pairs = []; for (let i = 0; i < q.length; i += 2) pairs.push(q.slice(i, i + 2));
      return `
        <div class="br-side br-side--${cote}">
          <div class="br-col br-col--qf">${pairs.map((p) => `<div class="br-pair">${p.map(pill).join("")}</div>`).join("")}</div>
          <div class="br-col br-col--sf">${d.map((m) => `<div class="br-one">${pill(m)}</div>`).join("")}</div>
        </div>`;
    };
    const fin = TABLEAU.matchs.find((m) => m.tour === "finale"), bronze = TABLEAU.matchs.find((m) => m.tour === "bronze");
    const champ = winner(fin);
    el.innerHTML = `
      <div class="br-scroll">
        <div class="br">
          <div class="br-heads"><span>Quarts</span><span>Demies</span><span>Finale</span><span>Demies</span><span>Quarts</span></div>
          <div class="br-path br-path--l">${esc(TABLEAU.cotes.gauche)}</div>
          <div class="br-path br-path--r">${esc(TABLEAU.cotes.droite)}</div>
          <div class="br-body">
            ${side("gauche")}
            <div class="br-center">
              <div class="br-trophy">
                ${champ ? `<div class="br-champ">${photo(champ)}</div>` : `<div class="br-belt">${icon("shield")}</div>`}
                <div class="logo">${logo()}</div>
                <small>${champ ? `Vainqueur : ${esc(fullName(champ))}` : esc(TABLEAU.titre)}</small>
              </div>
              <div class="br-final">${pill(fin)}</div>
              <div class="br-bronze">${pill(bronze)}</div>
            </div>
            ${side("droite")}
          </div>
        </div>
      </div>`;
  }

  /* ---------- CLASSEMENT ---------- */
  pages.classement = () => {
    renderBracket($("#bracket"));
    if ($("#br-title") && typeof TABLEAU !== "undefined") { $("#br-title").textContent = TABLEAU.titre; $("#br-sub").textContent = TABLEAU.sousTitre; }
    const kg = (c) => parseInt(String(c).replace(/\D/g, "")) || 999;
    const cats = [...new Set(COMBATTANTS.map((f) => f.categorie).filter(Boolean))].sort((a, b) => kg(a) - kg(b));
    const divisions = [
      { id: "", nom: "Pound for pound", list: COMBATTANTS },
      ...cats.map((c) => ({ id: "cat", cat: c, nom: c, list: COMBATTANTS.filter((f) => f.categorie === c) })),
      ...DISCIPLINES.map((d) => ({ ...d, list: COMBATTANTS.filter((f) => f.discipline === d.id) })),
    ];
    const sorted = (list) => [...list].sort((a, b) => { const [wa, la] = recParts(a.record), [wb, lb] = recParts(b.record); return wb - wa || la - lb; });
    $("#rk-tabs").innerHTML = divisions.map((d, i) => `<button class="rk-tab ${i ? "" : "is-active"}" data-i="${i}">${esc(d.nom)}</button>`).join("");
    const show = (i) => {
      const dv = divisions[i], s = sorted(dv.list);
      const champ = s.find((f) => recParts(f.record)[0] > 0);
      const rest = champ ? s.filter((f) => f !== champ) : s;
      $("#rk").innerHTML = `
        <div class="rk__champ">
          ${champ ? photo(champ) : SIL}
          <span class="belt">${champ ? "Champion" : "Titre vacant"}</span>
          <div class="t-prefix">${esc(dv.nom)}</div>
          <h3>${champ ? `<a href="${profil(champ)}">${esc(fullName(champ))}</a>` : "À conquérir"}</h3>
          <p>${champ ? esc(champ.record) + " (V-D-N)" : `Le premier champion sera couronné lors de ${esc(EVENEMENT.nom)}.`}</p>
          ${(() => { const tb = FIGHT_CARD.find((b) => b.ceinture && byId(b.rouge) && byId(b.bleu) && (dv.id !== "cat" || [byId(b.rouge).categorie, byId(b.bleu).categorie, b.categorie].includes(dv.cat))); return !champ && tb ? `<a class="rk__next" href="evenement.html#fightcard">${belt("En jeu")} ${esc(boutTitle(tb))}</a>` : ""; })()}
        </div>
        ${rest.length ? `<ol class="rk__list">${rest.map((f, n) => `
          <li class="rk__row" data-anim="fade-left" style="--d:${n * 0.05}s">
            <span class="rk__n">${n + 1}</span>
            <a class="rk__name" href="${profil(f)}">${esc(fullName(f))}</a>
            ${dv.id === "cat" ? `<span class="rk__cat">${esc(f.taille)}</span>` : dv.id ? "" : `<span class="rk__cat">${esc(f.categorie)}</span>`}
            <span class="rk__rec">${esc(f.record)}</span>
          </li>`).join("")}</ol>`
        : `<div class="rk__empty">Aucun combattant inscrit en ${esc(dv.nom)} pour l'instant.<a href="combattants.html" class="link-arrow">Voir le roster</a></div>`}`;
      $$(".rk-tab").forEach((t) => t.classList.toggle("is-active", +t.dataset.i === i));
      observe();
    };
    $$(".rk-tab").forEach((t) => t.addEventListener("click", () => show(+t.dataset.i)));
    show(0);
  };

  /* ---------- DISCIPLINES ---------- */
  pages.disciplines = () => {
    $("#disc-nav").innerHTML = DISCIPLINES.map((d, i) => `<a href="#${d.id}" class="dnav dnav--${d.id}"><span>${pad(i + 1)}</span>${esc(d.nom)}</a>`).join("");
    $("#disc-list").innerHTML = DISCIPLINES.map((d, i) => {
      const fighters = COMBATTANTS.filter((f) => f.discipline === d.id);
      const bouts = FIGHT_CARD.filter((b) => discList(b.discipline).includes(d.id)).length;
      return `
      <section class="dsec ${i % 2 ? "dsec--rev" : ""}" id="${d.id}">
        <div class="wrap dsec__in">
          <div class="dsec__visual dcard--${d.id}" data-anim="${i % 2 ? "fade-right" : "fade-left"}">
            <span class="dsec__n">${pad(i + 1)}</span>
            <span class="dsec__ghost">${esc(d.nom)}</span>
            <div class="dsec__facts">
              <div><b>${esc(d.duree)}</b><small>Format</small></div>
              <div><b data-count="${bouts}">0</b><small>Combat${bouts > 1 ? "s" : ""} à GCS1</small></div>
            </div>
          </div>
          <div class="dsec__txt" data-anim="fade-up" style="--d:.1s">
            ${chip(d.id)}
            <p class="t-prefix">${esc(d.accroche)}</p>
            <h2 class="sec__title">${esc(d.nom)}</h2>
            <p class="dsec__desc">${esc(d.description)}</p>
            <ul class="checks">${d.regles.map((r) => `<li>${esc(r)}</li>`).join("")}</ul>
            <div class="dsec__fighters">
              <div class="t-tag">Combattants</div>
              ${fighters.length
                ? `<div class="avatars">${fighters.map((f) => `<a href="${profil(f)}" class="avatar" title="${esc(fullName(f))}">${photo(f)}<span>${esc(f.prenom)}</span></a>`).join("")}</div>`
                : `<p class="muted">Les combattants seront annoncés bientôt.</p>`}
            </div>
          </div>
        </div>
      </section>`;
    }).join("");
  };

  /* ---------- TRASHTALK ---------- */
  pages.trashtalk = () => {
    const bouts = FIGHT_CARD.filter((b) => byId(b.rouge) && byId(b.bleu));
    $("#tt-count").textContent = `${ttCountTxt(allVideos())} · ${bouts.length} combats`;
    $("#tt-nav").innerHTML = bouts.map((b, i) => `<a href="#tt-${FIGHT_CARD.indexOf(b) + 1}" class="dnav"><span>${pad(i + 1)}</span>${esc(boutTitle(b))}${(b.videos || []).length ? ` <i class="tt-nav__n">${b.videos.length}</i>` : ""}</a>`).join("");
    renderTrashtalk($("#trashtalk"), bouts);
  };

  /* ---------- CLUB ---------- */
  pages.club = () => {
    $("#sched").innerHTML = ENTRAINEMENTS.map((e, i) => `<tr data-anim="fade-up" style="--d:${i * 0.08}s"><td>${esc(e.jour)}</td><td>${chip(e.discipline)}</td><td>${esc(e.horaire)}</td><td>${esc(e.contenu)}</td></tr>`).join("");
    $$(".faq__q").forEach((q) => q.addEventListener("click", () => {
      const it = q.parentElement, open = !it.classList.contains("is-open");
      it.classList.toggle("is-open", open); q.setAttribute("aria-expanded", open);
    }));
  };

  /* lieu / date dynamiques dans le HTML statique */
  $$("[data-lieu]").forEach((el) => (el.textContent = EVENEMENT.lieu));

  pages[PAGE]?.();
  observe();
  if (location.hash) setTimeout(() => $(location.hash)?.scrollIntoView(), 80);
})();
