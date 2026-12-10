/* Hors du site en ligne (fichier ouvert en double-clic, aperçu) : les adresses « dossier/ » pointent vers « dossier/index.html » */
(() => {
  const h = location.hostname, online = /(^|\.)agence-confluence\.(com|fr)$|\.pages\.dev$|^localhost$|^127\./.test(h);
  if (online && location.protocol !== "file:") return;
  const fix = () => document.querySelectorAll("a[href]").forEach((a) => {
    const v = a.getAttribute("href");
    if (/^[a-z]+:|^\/\//i.test(v) || v.startsWith("#")) return;
    const m = v.match(/^([^#?]*\/|\.\/?|)([?#].*)?$/);
    if (m && (m[1] === "" ? false : true)) a.setAttribute("href", (m[1] === "./" || m[1] === "." ? "" : m[1]) + "index.html" + (m[2] || ""));
  });
  document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", fix) : fix();
})();

/* Agence Confluence — V3 cinématique */
(() => {
  const d = document, root = d.documentElement;
  // Animations réduites = réglage système, sauf choix explicite du visiteur (mémorisé)
  const osReduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  // "cfl-anim" (nouvelle clé : l'ancienne "cfl-motion" est ignorée). "Garder réduit" ne vaut que pour la visite en cours.
  const pref = (() => { try { return sessionStorage.getItem("cfl-anim-session") || localStorage.getItem("cfl-anim"); } catch (e) { return null; } })();
  try { localStorage.removeItem("cfl-motion"); } catch (e) {}
  const reduce = pref === "off" || (osReduce && pref !== "on");
  root.classList.toggle("rm", reduce);
  const setMotion = (v) => { try { localStorage.setItem("cfl-anim", v); sessionStorage.removeItem("cfl-anim-session"); sessionStorage.removeItem("cfl-intro"); localStorage.removeItem("cfl-motion"); } catch (e) {} location.reload(); };
  const fine = matchMedia("(pointer: fine)").matches;
  const G = window.gsap, ST = window.ScrollTrigger;
  const store = { get(k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } }, set(k, v) { try { sessionStorage.setItem(k, v); } catch (e) {} } };
  root.classList.add("js");
  if (G && ST) { G.registerPlugin(ST); ST.config({ ignoreMobileResize: true }); }
  const MM = (q, fn) => (G && G.matchMedia) ? G.matchMedia().add(q, fn) : (matchMedia(q).matches && fn());
  const ready = (fn) => d.addEventListener("cfl:ready", fn, { once: true });
  const fire = () => setTimeout(() => d.dispatchEvent(new Event("cfl:ready")), 0);

  /* ---------- Découpage ---------- */
  const splitChars = (el) => {
    if (el.dataset.done) return el.querySelectorAll(".char");
    el.dataset.done = 1;
    const walk = (node) => [...node.childNodes].forEach((n) => {
      if (n.nodeType === 3) {
        const f = d.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach((p) => {
          if (!p) return;
          if (/^\s+$/.test(p)) { f.append(d.createTextNode(" ")); return; }
          const w = d.createElement("span"); w.className = "wd";
          [...p].forEach((c) => { const s = d.createElement("span"); s.className = "char"; s.textContent = c; s.setAttribute("aria-hidden", "true"); w.append(s); });
          f.append(w);
        });
        n.replaceWith(f);
      } else if (n.nodeType === 1 && !n.classList.contains("sr")) walk(n);
    });
    const label = el.textContent.replace(/\s+/g, " ").trim();
    walk(el);
    const sr = d.createElement("span"); sr.className = "sr"; sr.textContent = label;
    sr.style.cssText = "position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap";
    el.prepend(sr);
    return el.querySelectorAll(".char");
  };
  const splitWords = (el) => {
    const walk = (node) => [...node.childNodes].forEach((n) => {
      if (n.nodeType === 3) {
        const f = d.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach((p) => {
          if (!p) return;
          if (/^\s+$/.test(p)) f.append(d.createTextNode(p));
          else { const s = d.createElement("span"); s.className = "word"; s.textContent = p; f.append(s); }
        });
        n.replaceWith(f);
      } else if (n.nodeType === 1) walk(n);
    });
    walk(el);
    return el.querySelectorAll(".word");
  };

  /* ---------- Smooth scroll ---------- */
  let lenis = null;
  if (!reduce && window.Lenis) {
    try {
      lenis = new window.Lenis({ duration: 1.2, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) }); window.__lenis = lenis;
      if (G && ST) { lenis.on("scroll", ST.update); G.ticker.add((t) => lenis.raf(t * 1000)); G.ticker.lagSmoothing(0); }
      else { const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf); }
    } catch (e) { lenis = null; }
  }
  const scrollTo = (el) => lenis ? lenis.scrollTo(el, { offset: -10, duration: 1.6 }) : el.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });

  /* ---------- Transition entre pages ---------- */
  const pt = d.querySelector(".pt");
  const leaving = store.get("cfl-pt") === "1";
  store.set("cfl-pt", "0");
  const playPageIn = () => {
    if (!pt || !G) { root.classList.remove("pt-in"); fire(); return; }
    G.set(pt, { yPercent: 0 });
    root.classList.remove("pt-in");
    G.to(pt.querySelector("svg"), { scale: .6, opacity: 0, duration: .5, ease: "power3.in" });
    G.to(pt, { yPercent: -101, duration: 1, ease: "expo.inOut", delay: .2, onStart: fire });
  };
  d.addEventListener("click", (e) => {
    const a = e.target.closest("a[href]");
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey || a.target === "_blank") return;
    const href = a.getAttribute("href");
    // ancres de la page courante
    if (/^(mailto:|tel:|https?:|\/\/)/i.test(href)) return;
    let target; try { target = new URL(href, location.href); } catch (err) { return; }
    const samePage = target.pathname.replace(/index\.html$/, "") === location.pathname.replace(/index\.html$/, "");
    const hashOnly = href.startsWith("#") || (samePage && target.hash);
    if (hashOnly) {
      const id = href.slice(href.indexOf("#"));
      const el = id.length > 1 && d.querySelector(id);
      if (el) { e.preventDefault(); closeMenu(); scrollTo(el); }
      return;
    }
    const internal = true;
    if (!internal || reduce || !pt || !G) return;
    e.preventDefault(); closeMenu();
    store.set("cfl-pt", "1");
    if (href.includes("#")) store.set("cfl-hash", href.slice(href.indexOf("#")));
    G.set(pt, { yPercent: 101 });
    G.set(pt.querySelector("svg"), { scale: .6, opacity: 0, rotate: -40 });
    G.timeline({ onComplete: () => { if (window.top !== window.self) { try { d.documentElement.scrollIntoView({ block: "start" }); } catch (err) {} } location.href = href; } })
      .to(pt, { yPercent: 0, duration: .8, ease: "expo.inOut" })
      .to(pt.querySelector("svg"), { scale: 1, opacity: 1, rotate: 0, duration: .5, ease: "back.out(2)" }, "-=.25");
  });
  function isHome() { return !!d.querySelector(".hero"); }
  addEventListener("pageshow", (e) => { if (e.persisted && pt && G) G.set(pt, { yPercent: 101 }); });

  /* ---------- Intro (accueil, une fois par visite) ---------- */
  const intro = d.querySelector(".intro");
  const seen = store.get("cfl-intro") === "1";
  store.set("cfl-intro", "1");
  if (leaving) { intro && intro.remove(); root.classList.remove("intro-lock"); playPageIn(); }
  else if (intro && G && !reduce && !seen && !matchMedia("(max-width: 899px)").matches) {  // intro réservée aux écrans larges : sur mobile, la page s'affiche tout de suite
    root.classList.remove("pt-in");
    // pas de défilement pendant l'intro : on démarre toujours en haut de la page
    try { history.scrollRestoration = "manual"; } catch (e) {}
    const stopKeys = (e) => { if (["ArrowDown","ArrowUp","PageDown","PageUp","Home","End"," "].includes(e.key)) e.preventDefault(); };
    const lock = () => { root.classList.add("intro-lock"); scrollTo0(); lenis && lenis.stop(); addEventListener("keydown", stopKeys); };
    const unlock = () => { root.classList.remove("intro-lock"); scrollTo0(); lenis && lenis.start(); removeEventListener("keydown", stopKeys); };
    function scrollTo0() { window.scrollTo(0, 0); lenis && lenis.scrollTo(0, { immediate: true, force: true }); }
    lock(); setTimeout(unlock, 3500);
    const a = intro.querySelector(".a"), b = intro.querySelector(".b"), word = intro.querySelector(".iword"), count = intro.querySelector(".count"), im = intro.querySelector(".im");
    const n = { v: 0 };
    const tl = G.timeline({ defaults: { ease: "expo.out" } });
    // chaque C arrive de son côté, ils se rejoignent, puis le monogramme tourne
    tl.from(a, { xPercent: -95, yPercent: -55, duration: 1.1, ease: "power3.out" })
      .from(b, { xPercent: 95, yPercent: 55, duration: 1.1, ease: "power3.out" }, "<")
      .set(intro.querySelector(".full"), { opacity: 1 }, 1.1)
      .set([a, b], { opacity: 0 }, 1.1)
      .to(im, { scale: .92, duration: .14, ease: "power2.in" }, 1.05)
      .to(im, { scale: 1, duration: .5, ease: "back.out(3)" }, 1.19)
      .to(im, { rotate: 360, duration: 1, ease: "power3.inOut" }, 1.35)
      .to(n, { v: 100, duration: 2.2, ease: "power2.inOut", onUpdate: () => count.textContent = String(Math.round(n.v)).padStart(3, "0") }, 0)
      .from(word, { y: 30, opacity: 0, duration: .9 }, .6)
      .from(intro.querySelector(".tag"), { opacity: 0, y: 10, duration: .8 }, .9)
      .to([word, intro.querySelector(".tag"), count], { opacity: 0, duration: .3 }, 2.3)
      // le monogramme plonge vers la caméra : on traverse le rouge
      .to(im, { scale: 48, rotate: 385, duration: 1.15, ease: "expo.in", transformOrigin: "45% 50%" }, 2.45)
      .set(intro, { background: "#F04438" })
      .set(intro.querySelector(".im"), { opacity: 0 })
      .call(fire)
      .to(intro, { clipPath: "circle(0% at 50% 50%)", duration: 1.1, ease: "expo.inOut" }, "+=.05")
      .call(() => { intro.remove(); unlock(); });
    G.set(intro, { clipPath: "circle(150% at 50% 50%)" });
    // intro courte (~2,4 s) et interrompue au premier geste du visiteur
    tl.timeScale(2);
    const skipEvents = ["pointerdown", "wheel", "touchstart", "keydown"];
    const skip = () => { skipEvents.forEach((ev) => removeEventListener(ev, skip)); if (tl.progress() < 1) tl.progress(1, false); };
    skipEvents.forEach((ev) => addEventListener(ev, skip, { once: true, passive: true }));
  } else {
    intro && intro.remove(); root.classList.remove("pt-in"); root.classList.remove("intro-lock"); fire();
  }

  /* ---------- Header intelligent + haut de page ---------- */
  const hv = d.querySelector(".hero-film video[data-poster-v]");
  if (hv && matchMedia("(max-aspect-ratio: 1/1)").matches) hv.poster = hv.dataset.posterV;
  const header = d.querySelector(".site-header"), toTop = d.querySelector(".to-top");
  let nearEnd = false;
  const ctc = d.querySelector(".contact");
  if (ctc && toTop && "IntersectionObserver" in window) new IntersectionObserver(([e]) => { nearEnd = e.isIntersecting; onScroll(); }, { rootMargin: "0px 0px -35% 0px" }).observe(ctc);
  let lastY = 0;
  const onScroll = () => {
    const y = scrollY, h = root.scrollHeight - innerHeight;
    if (header) header.classList.toggle("hide", y > 200 && y > lastY && !root.classList.contains("menu-open"));
    if (header) header.classList.toggle("at-top", y < 40);
    lastY = y;
    if (toTop) { toTop.classList.toggle("show", y > innerHeight && !(nearEnd && innerWidth < 1024)); toTop.style.setProperty("--p", h > 0 ? (y / h).toFixed(3) : 0); }
  };
  addEventListener("scroll", onScroll, { passive: true }); onScroll();
  // Nouvelle page ouverte depuis un lien (menu, footer) : on arrive toujours en haut, sur mobile comme sur ordinateur,
  // y compris quand le site est affiché dans un cadre (aperçu) qui garderait sinon la position de défilement
  try {
    const nav = performance.getEntriesByType("navigation")[0];
    if (!location.hash && (!nav || nav.type === "navigate")) {
      scrollTo(0, 0);
      if (window.top !== window.self) { // aperçu dans un cadre : on insiste, le temps que le cadre prenne sa hauteur
        const up = () => { try { d.documentElement.scrollIntoView({ block: "start" }); } catch (e) {} };
        up(); addEventListener("load", up); setTimeout(up, 350);
      }
    }
  } catch (e) {}

  /* ---------- Menu ---------- */
  const mb = d.querySelector(".menu-btn");
  function closeMenu() { root.classList.remove("menu-open"); mb && mb.setAttribute("aria-expanded", "false"); lenis && lenis.start(); }
  mb && mb.addEventListener("click", () => {
    const o = root.classList.toggle("menu-open"); mb.setAttribute("aria-expanded", o);
    if (lenis) o ? lenis.stop() : lenis.start();
    if (o && G && !reduce) G.from(".mobile-menu > a, .mobile-menu .mm-svc, .mobile-menu .mm-foot", { y: 60, opacity: 0, duration: .9, ease: "expo.out", stagger: .05, delay: .2 });
  });
  d.addEventListener("keydown", (e) => { if (e.key === "Escape") closeMenu(); });
  const mms = d.querySelector(".mm-svc"), mmsub = d.getElementById("mm-sub");
  mms && mms.addEventListener("click", () => { const o = mmsub.classList.toggle("open"); mms.setAttribute("aria-expanded", o); });
  // Menu Services : ouverture au survol avec délai, fermeture en quittant la zone
  d.querySelectorAll(".nav .dd").forEach((dd) => {
    const b = dd.querySelector("button"); let t;
    const set = (o) => { clearTimeout(t); dd.classList.toggle("open", o); b.setAttribute("aria-expanded", String(o)); };
    dd.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") { clearTimeout(t); t = setTimeout(() => set(true), 80); } });
    dd.addEventListener("pointerleave", (e) => { if (e.pointerType === "mouse") { clearTimeout(t); t = setTimeout(() => set(false), 280); } });
    b.addEventListener("click", () => set(!dd.classList.contains("open")));
    dd.addEventListener("focusout", (e) => { if (!dd.contains(e.relatedTarget)) set(false); });
    d.addEventListener("keydown", (e) => { if (e.key === "Escape") set(false); });
    d.addEventListener("click", (e) => { if (!dd.contains(e.target)) set(false); });
  });

  /* ---------- Curseur ---------- */
  if (fine && !reduce) {
    const ring = d.createElement("div"), dot = d.createElement("div");
    ring.className = "cursor"; ring.innerHTML = '<span class="lbl"></span>'; dot.className = "cursor-dot";
    d.body.append(ring, dot);
    root.classList.add("cur-on"); // le pointeur natif disparaît, seul celui du site reste
    // au-dessus du jeu (iframe), on rend la main au pointeur du jeu
    d.querySelectorAll("[data-native-cursor]").forEach((el) => el.addEventListener("mouseenter", () => d.body.classList.remove("has-cursor")));
    let mx = -200, my = -200, rx = mx, ry = my;
    addEventListener("mousemove", (e) => { mx = e.clientX; my = e.clientY; d.body.classList.add("has-cursor"); dot.style.transform = `translate3d(${mx}px,${my}px,0)`; }, { passive: true });
    d.addEventListener("mouseleave", () => d.body.classList.remove("has-cursor"));
    (function loop() { rx += (mx - rx) * .16; ry += (my - ry) * .16; ring.style.transform = `translate3d(${rx}px,${ry}px,0)`; requestAnimationFrame(loop); })();
    const lbl = ring.querySelector(".lbl");
    d.addEventListener("mouseover", (e) => {
      const t = e.target.closest("a,button,summary,[data-cursor]");
      ring.classList.toggle("hover", !!(t && t.dataset.cursor));
      ring.style.borderColor = t && !t.dataset.cursor ? "var(--red)" : "";
      lbl.textContent = t && t.dataset.cursor ? t.dataset.cursor : "";
      ring.classList.toggle("on-dark", !!e.target.closest(".kinetic,.site-footer,.statement"));
    });
  }

  /* ---------- Magnétisme ---------- */
  if (fine && !reduce) d.querySelectorAll("[data-magnetic]").forEach((el) => {
    const s = parseFloat(el.dataset.magnetic) || .3;
    el.addEventListener("mousemove", (e) => { const r = el.getBoundingClientRect(); el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * s}px,${(e.clientY - r.top - r.height / 2) * s}px)`; });
    el.addEventListener("mouseleave", () => { el.style.transition = "transform .8s cubic-bezier(.16,1,.3,1)"; el.style.transform = ""; setTimeout(() => el.style.transition = "", 800); });
  });

  /* ---------- Survol logos : cercle qui suit l'entrée ---------- */
  d.querySelectorAll(".logos a").forEach((a) => a.addEventListener("pointerenter", (e) => {
    const r = a.getBoundingClientRect();
    a.style.setProperty("--cx", ((e.clientX - r.left) / r.width * 100) + "%"); a.style.setProperty("--cy", ((e.clientY - r.top) / r.height * 100) + "%");
  }));

  /* ---------- Pages services : image collante ---------- */
  const media = d.querySelector(".svc-media");
  if (media) {
    const imgs = [...media.querySelectorAll("img")], items = [...d.querySelectorAll(".svc-item")];
    const badge = media.querySelector(".badge"), idx = media.querySelector(".idx"), arc = media.querySelector(".arc");
    const set = (i) => {
      imgs.forEach((im, k) => { im.classList.toggle("on", k === i); im.classList.toggle("past", k < i); });
      items.forEach((it, k) => it.classList.toggle("on", k === i));
      badge.textContent = items[i].querySelector("h3").textContent;
      idx.textContent = String(i + 1).padStart(2, "0");
      arc.style.transform = `scale(${1 + (i % 3) * .25}) rotate(${i * 30}deg)`;
    };
    const sea = svcSea(media, items);
    let curI = -1;
    const set2 = (i) => { if (i === curI) return; curI = i; set(i); sea && sea.go(i); };
    const grid = d.querySelector(".svc-grid"), list = d.querySelector(".svc-list");
    if (sea && G && ST && !reduce && grid && list) {
      // V14 : mini-film épinglé. Le scroll est bloqué, le voilier traverse les 7 escales, un service par escale.
      MM("all", () => {
        root.classList.add("svc-film");
        const mob = () => innerWidth <= 860;
        const fit = () => { list.style.height = ""; if (mob()) return; const h = Math.max(...items.map((it) => it.scrollHeight)); list.style.height = h + "px"; };
        fit(); addEventListener("resize", fit);
        const n = items.length;
        const tr = ST.create({ trigger: grid, start: () => mob() ? "top top" : "top " + Math.max(80, (innerHeight - grid.offsetHeight) / 2), end: () => "+=" + innerHeight * (mob() ? .6 : .75) * n, pin: true, scrub: true, invalidateOnRefresh: true, anticipatePin: 1,
          onUpdate: (st) => { const f = st.progress * (n - 1); sea.cam(f); set2(Math.min(n - 1, Math.round(f))); } });
        set2(0); sea.cam(0);
        return () => { tr.kill(); root.classList.remove("svc-film"); list.style.height = ""; removeEventListener("resize", fit); };
      });
    } else {
      const io = new IntersectionObserver((ens) => ens.forEach((en) => { if (en.isIntersecting) set2(items.indexOf(en.target)); }), { rootMargin: "-45% 0px -45% 0px" });
      items.forEach((it) => io.observe(it)); set2(0);
    }
  }

  /* V14 : mini-film dessiné (style du voilier de l'accueil). Le voilier navigue d'escale en escale au scroll :
     phare, bouée, port, cible, île, bouée de sauvetage, plage. La souris gonfle la mer et fait pencher le bateau. */
  function svcSea(box, items) {
    const cv = d.createElement("canvas"), cx = cv.getContext("2d");
    if (!cx) return null;
    cv.className = "svc-water"; cv.setAttribute("aria-hidden", "true"); box.insertBefore(cv, box.firstChild); box.classList.add("has-sea");
    const hud = d.createElement("div"); hud.className = "sea-hud"; hud.setAttribute("aria-hidden", "true");
    hud.innerHTML = `<span class="sh-n">01</span><span class="sh-t"></span><span class="sh-dots">${items.map(() => "<i></i>").join("")}</span>`; box.appendChild(hud);
    const hn = hud.querySelector(".sh-n"), ht = hud.querySelector(".sh-t"), dots = [...hud.querySelectorAll(".sh-dots i")];
    const boat = new Image(); const css = d.querySelector('link[href*="assets/css/"]'); boat.src = css ? css.href.replace(/assets\/css\/.*$/, "assets/img/boat.svg") : "/assets/img/boat.svg";
    const R = "#F04438", B = "#C7DCEB", BD = "#a9c6dc", INK = "#202020", P = "#FAFAF8", SAND = "#EBD9BE";
    let W = 0, H = 0, dpr = 1, run = false, last = 0, t = 0, mx = .5, tmx = .5, my = .5, tmy = .5, hover = 0, tHover = 0, surge = 0, idx = 0;
    let cam = 0, camT = 0, vel = 0, wake = [];
    const size = () => { const r = box.getBoundingClientRect(); if (!r.width) return; dpr = Math.min(devicePixelRatio || 1, 2); W = r.width; H = r.height; cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); };
    size(); addEventListener("resize", size); if (window.ResizeObserver) new ResizeObserver(() => { size(); if (!run) draw(); }).observe(box);
    box.addEventListener("pointermove", (e) => { const r = box.getBoundingClientRect(); tmx = (e.clientX - r.left) / r.width; tmy = (e.clientY - r.top) / r.height; tHover = 1; });
    box.addEventListener("pointerleave", () => { tHover = 0; tmx = tmy = .5; });
    box.addEventListener("pointerdown", () => { surge = Math.min(1.6, surge + .8); });
    const PW = () => W * .9; // largeur d'une escale dans le monde
    const wave = (k, x) => { // x en px écran
      const wx = x / W + cam * PW() / W * [.55, .8, 1.05][k];
      const base = H * [.56, .64, .74][k], A = H * [.016, .022, .028][k] * (1 + surge);
      const ph = t * [.5, .75, 1][k] + k * 1.7;
      let y = base + Math.sin(wx * [5.5, 7, 8.5][k] + ph) * A + Math.sin(wx * [11, 13, 15][k] - ph * 1.3) * A * .35;
      y -= Math.exp(-Math.pow((x / W - mx) / .15, 2)) * hover * H * [.018, .03, .045][k];
      return y;
    };
    const path = (k) => { cx.beginPath(); cx.moveTo(0, H); for (let i = 0; i <= 64; i++) { const x = i / 64 * W; cx.lineTo(x, wave(k, x)); } cx.lineTo(W, H); cx.closePath(); };
    const crest = (k) => { cx.beginPath(); for (let i = 0; i <= 64; i++) { const x = i / 64 * W; i ? cx.lineTo(x, wave(k, x) + 1.5) : cx.moveTo(x, wave(k, x) + 1.5); } cx.strokeStyle = "rgba(250,250,248,.9)"; cx.lineWidth = 2.2; cx.setLineDash([W * .05, W * .07]); cx.lineDashOffset = -t * 16 * (k + 1) + cam * PW() * [.55, .8, 1.05][k]; cx.stroke(); cx.setLineDash([]); };
    const circ = (x, y, r, c) => { cx.beginPath(); cx.arc(x, y, r, 0, Math.PI * 2); cx.fillStyle = c; cx.fill(); };
    const rect = (x, y, w, h, c) => { cx.fillStyle = c; cx.fillRect(x, y, w, h); };
    const gull = (x, y, s, f) => { cx.beginPath(); cx.moveTo(x - s, y); cx.quadraticCurveTo(x - s * .5, y - s * (.4 + f * .5), x, y); cx.quadraticCurveTo(x + s * .5, y - s * (.4 + f * .5), x + s, y); cx.strokeStyle = INK; cx.lineWidth = 2; cx.lineCap = "round"; cx.stroke(); };
    // les escales : chacune posée sur l'horizon (couche 0), dessinée en aplats
    const FD = getComputedStyle(d.documentElement).getPropertyValue("--f-display") || "sans-serif";
    const L = [
      (x, y, s) => { // boussole flottante : trouver le cap (audit et stratégie)
        const bo = Math.sin(t * 1.6) * s * .03, cy = y - s * .32 + bo, r = s * .36;
        cx.beginPath(); cx.ellipse(x, y + s * .02, r * 1.05, r * .22, 0, Math.PI, 0); cx.fillStyle = "#b48a5a"; cx.fill();
        circ(x, cy, r * 1.08, "#b48a5a"); circ(x, cy, r, P); cx.beginPath(); cx.arc(x, cy, r * .86, 0, Math.PI * 2); cx.strokeStyle = BD; cx.lineWidth = 2; cx.stroke();
        cx.fillStyle = INK; cx.font = `700 ${s * .11}px ${FD}`; cx.textAlign = "center"; cx.textBaseline = "middle";
        [["N", 0, -1], ["E", 1, 0], ["S", 0, 1], ["O", -1, 0]].forEach(([l, dx, dy]) => cx.fillText(l, x + dx * r * .7, cy + dy * r * .7));
        const a = Math.sin(t * .8) * .35 + Math.sin(t * 2.3) * .06; cx.save(); cx.translate(x, cy); cx.rotate(a);
        cx.beginPath(); cx.moveTo(0, -r * .58); cx.lineTo(r * .1, 0); cx.lineTo(-r * .1, 0); cx.closePath(); cx.fillStyle = R; cx.fill();
        cx.beginPath(); cx.moveTo(0, r * .58); cx.lineTo(r * .1, 0); cx.lineTo(-r * .1, 0); cx.closePath(); cx.fillStyle = INK; cx.fill(); cx.restore(); circ(x, cy, r * .06, INK); },
      (x, y, s) => { // phare : voir clair (audit)
        cx.beginPath(); cx.moveTo(x - s * .14, y); cx.lineTo(x - s * .09, y - s * .9); cx.lineTo(x + s * .09, y - s * .9); cx.lineTo(x + s * .14, y); cx.closePath(); cx.fillStyle = P; cx.fill();
        for (let k = 0; k < 3; k++) { const a = y - s * (.12 + k * .26), b2 = a - s * .12, wA = s * (.135 - k * .016), wB = s * (.125 - k * .016); cx.beginPath(); cx.moveTo(x - wA, a); cx.lineTo(x - wB, b2); cx.lineTo(x + wB, b2); cx.lineTo(x + wA, a); cx.fill(); cx.fillStyle = R; cx.fill(); cx.fillStyle = P; }
        rect(x - s * .12, y - s * 1.02, s * .24, s * .12, INK); circ(x, y - s * .96, s * .05, "#FFD37A");
        cx.beginPath(); cx.moveTo(x - s * .16, y - s * 1.02); cx.lineTo(x, y - s * 1.16); cx.lineTo(x + s * .16, y - s * 1.02); cx.fillStyle = R; cx.fill();
        const a2 = t * .9; cx.save(); cx.globalAlpha = .22; cx.beginPath(); cx.moveTo(x, y - s * .96); cx.lineTo(x + Math.cos(a2) * s * 2.2, y - s * .96 - s * .25); cx.lineTo(x + Math.cos(a2) * s * 2.2, y - s * .96 + s * .25); cx.fillStyle = "#FFD37A"; cx.fill(); cx.restore();
        cx.beginPath(); cx.ellipse(x, y + s * .02, s * .42, s * .1, 0, Math.PI, 0); cx.fillStyle = "#8d8a80"; cx.fill(); },
      (x, y, s) => { // raie manta : on prend tout en charge, avec aisance (gestion complète)
        const per = 4.2, ph = (t % per) / per, jump = ph < .45 ? Math.sin(ph / .45 * Math.PI) : 0;
        const mx2 = x + Math.sin(t * .5) * s * .15, my2 = y - s * .05 - jump * s * .7 + Math.sin(t * 1.3) * s * .02, w = s * .75, fl = Math.sin(t * 2.6) * s * .16;
        cx.save(); cx.translate(mx2, my2); cx.rotate(ph < .45 ? Math.cos(ph / .45 * Math.PI) * -.25 : 0);
        cx.beginPath(); cx.moveTo(0, -s * .22); cx.bezierCurveTo(w * .35, -s * .2, w * .7, -s * .02 + fl, w, s * .04 + fl); cx.bezierCurveTo(w * .6, s * .08 + fl * .4, w * .3, s * .16, 0, s * .2);
        cx.bezierCurveTo(-w * .3, s * .16, -w * .6, s * .08 + fl * .4, -w, s * .04 + fl); cx.bezierCurveTo(-w * .7, -s * .02 + fl, -w * .35, -s * .2, 0, -s * .22); cx.closePath(); cx.fillStyle = "#2f4a66"; cx.fill();
        cx.beginPath(); cx.moveTo(0, -s * .12); cx.bezierCurveTo(w * .25, -s * .08, w * .4, s * .04 + fl * .5, w * .5, s * .07 + fl * .6); cx.bezierCurveTo(w * .25, s * .1, w * .1, s * .12, 0, s * .12); cx.bezierCurveTo(-w * .1, s * .12, -w * .25, s * .1, -w * .5, s * .07 + fl * .6); cx.bezierCurveTo(-w * .4, s * .04 + fl * .5, -w * .25, -s * .08, 0, -s * .12); cx.fillStyle = "#e9eef2"; cx.globalAlpha = .9; cx.fill(); cx.globalAlpha = 1;
        [-1, 1].forEach((e) => { cx.beginPath(); cx.moveTo(e * s * .07, -s * .2); cx.quadraticCurveTo(e * s * .13, -s * .36, e * s * .05, -s * .34); cx.lineWidth = s * .04; cx.strokeStyle = "#2f4a66"; cx.lineCap = "round"; cx.stroke(); circ(e * s * .1, -s * .15, s * .022, P); });
        cx.beginPath(); cx.moveTo(0, s * .19); cx.quadraticCurveTo(s * .05 * Math.sin(t * 3), s * .45, -s * .03, s * .6); cx.strokeStyle = "#2f4a66"; cx.lineWidth = s * .025; cx.stroke(); cx.restore();
        const ent = ph < .06 ? 1 - ph / .06 : (ph > .4 && ph < .5 ? 1 - Math.abs(ph - .45) / .05 : 0); if (ent > 0) splash(mx2, wave(0, mx2) + s * .03, s * 1.5, ent); },
      (x, y, s) => { // sous-marin et sonar : repérer vos cibles (campagnes)
        const bo = Math.sin(t * 1.2) * s * .02, sy = y + s * .02 + bo;
        for (let k = 0; k < 3; k++) { const ph = (t * .5 + k / 3) % 1; cx.save(); cx.globalAlpha = (1 - ph) * .7; cx.beginPath(); cx.arc(x + s * .15, sy - s * .62, s * (.1 + ph * 1.1), -Math.PI * .95, -Math.PI * .05); cx.strokeStyle = R; cx.lineWidth = 2.5; cx.stroke(); cx.restore(); }
        rect(x + s * .12, sy - s * .62, s * .05, s * .34, INK); rect(x + s * .12, sy - s * .64, s * .14, s * .05, INK);
        cx.beginPath(); cx.moveTo(x - s * .22, sy - s * .14); cx.lineTo(x - s * .16, sy - s * .34); cx.lineTo(x + s * .28, sy - s * .34); cx.lineTo(x + s * .32, sy - s * .14); cx.closePath(); cx.fillStyle = "#f2b81d"; cx.fill();
        cx.beginPath(); cx.ellipse(x, sy, s * .7, s * .2, 0, Math.PI, 0); cx.fillStyle = "#f2b81d"; cx.fill();
        for (let k = 0; k < 3; k++) { circ(x - s * .38 + k * s * .22, sy - s * .08, s * .045, P); cx.beginPath(); cx.arc(x - s * .38 + k * s * .22, sy - s * .08, s * .045, 0, Math.PI * 2); cx.strokeStyle = INK; cx.lineWidth = 2; cx.stroke(); }
        rect(x - s * .78, sy - s * .12, s * .1, s * .12, INK); },
      (x, y, s) => { // petit bateau qui devient grand : progresser (formations)
        const near = Math.max(0, 1 - Math.abs(cam - 4) * 1.1), g = .35 + .75 * (near * near * (3 - 2 * near)) + Math.sin(t * 1.6) * .02;
        const z = s * g * 1.1, rk = Math.sin(t * 1.7) * .06; cx.save(); cx.translate(x, y + z * .05); cx.rotate(rk);
        cx.beginPath(); cx.moveTo(-z * .45, -z * .1); cx.lineTo(z * .45, -z * .1); cx.lineTo(z * .32, z * .08); cx.lineTo(-z * .32, z * .08); cx.closePath(); cx.fillStyle = "#4f7fa6"; cx.fill();
        rect(-z * .45, -z * .14, z * .9, z * .05, P);
        rect(-z * .015, -z * 1.05, z * .03, z * .95, INK);
        cx.beginPath(); cx.moveTo(z * .02, -z * 1.02); cx.quadraticCurveTo(z * .42, -z * .55, z * .38, -z * .16); cx.lineTo(z * .02, -z * .16); cx.closePath(); cx.fillStyle = P; cx.fill();
        cx.beginPath(); cx.moveTo(-z * .02, -z * .9); cx.lineTo(-z * .3, -z * .18); cx.lineTo(-z * .02, -z * .18); cx.closePath(); cx.fillStyle = B; cx.fill();
        cx.beginPath(); cx.moveTo(z * .015, -z * 1.05); cx.lineTo(z * .16, -z * 1.0); cx.lineTo(z * .015, -z * .95); cx.fillStyle = R; cx.fill(); cx.restore(); },
      (x, y, s) => { // bouée de sauvetage : aide à la demande
        const bo = Math.sin(t * 1.9) * s * .04, cy = y - s * .12 + bo; cx.save(); cx.translate(x, cy); cx.rotate(t * .3);
        for (let k = 0; k < 8; k++) { cx.beginPath(); cx.arc(0, 0, s * .34, k * Math.PI / 4, (k + 1) * Math.PI / 4); cx.arc(0, 0, s * .17, (k + 1) * Math.PI / 4, k * Math.PI / 4, true); cx.closePath(); cx.fillStyle = k % 2 ? P : R; cx.fill(); }
        cx.restore(); },
      (x, y, s) => { // radeau : on prend le relais (remplacement d'urgence)
        const bo = Math.sin(t * 1.5) * s * .03, rk = Math.sin(t * 1.1) * .07; cx.save(); cx.translate(x, y + bo); cx.rotate(rk);
        for (let k = -3; k <= 3; k++) { cx.beginPath(); cx.ellipse(k * s * .13, -s * .02, s * .065, s * .07, 0, 0, Math.PI * 2); cx.fillStyle = k % 2 ? "#b48a5a" : "#9a7448"; cx.fill(); }
        rect(-s * .46, -s * .06, s * .92, s * .03, "#6e5232");
        rect(-s * .015, -s * .78, s * .03, s * .74, "#6e5232");
        cx.beginPath(); cx.moveTo(s * .015, -s * .74); cx.lineTo(s * .36, -s * .4); cx.lineTo(s * .015, -s * .16); cx.closePath(); cx.fillStyle = P; cx.fill();
        cx.beginPath(); cx.moveTo(s * .015, -s * .78); cx.lineTo(s * (.2 + Math.sin(t * 6) * .02), -s * .74); cx.lineTo(s * .015, -s * .69); cx.fillStyle = R; cx.fill();
        rect(-s * .34, -s * .2, s * .14, s * .14, R); rect(-s * .31, -s * .26, s * .08, s * .06, INK); cx.restore(); }
    ];
    // escales de la page Sites web
    const dolphin = (dx, dy, ang, ds, flex, col) => { cx.save(); cx.translate(dx, dy); cx.rotate(ang);
      cx.beginPath(); cx.moveTo(-ds * .55, flex * ds * .08); cx.bezierCurveTo(-ds * .3, -ds * .2 + flex * ds * .05, ds * .2, -ds * .24, ds * .46, -ds * .04); cx.quadraticCurveTo(ds * .6, ds * .02, ds * .44, ds * .06);
      cx.bezierCurveTo(ds * .2, ds * .16, -ds * .2, ds * .14, -ds * .55, flex * ds * .08); cx.closePath(); cx.fillStyle = col; cx.fill();
      cx.beginPath(); cx.moveTo(ds * .46, -ds * .02); cx.quadraticCurveTo(ds * .3, ds * .08, ds * .05, ds * .09); cx.quadraticCurveTo(ds * .3, ds * .02, ds * .44, ds * .05); cx.fillStyle = "#e9eef2"; cx.fill();
      cx.beginPath(); cx.moveTo(-ds * .05, -ds * .17); cx.quadraticCurveTo(ds * .02, -ds * .36, ds * .12, -ds * .38); cx.quadraticCurveTo(ds * .08, -ds * .26, ds * .12, -ds * .16); cx.fillStyle = col; cx.fill();
      cx.save(); cx.translate(-ds * .55, flex * ds * .08); cx.rotate(flex * .5); cx.beginPath(); cx.moveTo(0, 0); cx.quadraticCurveTo(-ds * .1, -ds * .14, -ds * .2, -ds * .16); cx.quadraticCurveTo(-ds * .12, 0, -ds * .2, ds * .16); cx.quadraticCurveTo(-ds * .1, ds * .14, 0, 0); cx.fill(); cx.restore();
      circ(ds * .3, -ds * .07, ds * .022, INK); cx.restore(); };
    const splash = (x, y, s, q) => { if (q <= 0) return; cx.save(); cx.globalAlpha = q; for (let k = -2; k <= 2; k++) { const a = -Math.PI / 2 + k * .38, l = s * (.12 + (1 - q) * .1); circ(x + Math.cos(a) * l, y + Math.sin(a) * l * 1.3, s * .025 * (1.2 - Math.abs(k) * .2), P); } cx.restore(); };
    const LW = [
      (x, y, s) => { // pieuvre : du sur-mesure, huit bras pour tout faire
        const cy = y - s * .05 + Math.sin(t * 1.3) * s * .03;
        for (let k = 0; k < 6; k++) { const side = k < 3 ? -1 : 1, kk = k % 3, bx0 = x + side * s * (.08 + kk * .07);
          cx.beginPath(); cx.moveTo(bx0, cy); let px = bx0, py = cy;
          for (let q = 1; q <= 14; q++) { const u = q / 14, w = Math.sin(t * 2.2 + k * 1.3 + u * 5) * s * .09 * u;
            px = bx0 + side * (u * s * (.35 + kk * .12)) + w; py = cy - Math.sin(u * Math.PI * .9) * s * (.25 + kk * .1) + u * s * .05 + w * .4; cx.lineTo(px, py); }
          cx.strokeStyle = R; cx.lineWidth = s * (.07 - kk * .01); cx.lineCap = "round"; cx.lineJoin = "round"; cx.stroke(); circ(px, py, s * .02, R); }
        cx.beginPath(); cx.ellipse(x, cy - s * .32, s * .26, s * .32, 0, Math.PI, 0); cx.lineTo(x + s * .26, cy); cx.lineTo(x - s * .26, cy); cx.closePath(); cx.fillStyle = R; cx.fill();
        for (let k = 0; k < 4; k++) circ(x - s * .12 + k * s * .09, cy - s * .48 + (k % 2) * s * .06, s * .022, "#c9332a");
        const bl = (Math.sin(t * .9) > .96) ? .15 : 1; [-1, 1].forEach((e) => { cx.beginPath(); cx.ellipse(x + e * s * .1, cy - s * .2, s * .055, s * .07 * bl, 0, 0, Math.PI * 2); cx.fillStyle = P; cx.fill(); circ(x + e * s * .1 + s * .012, cy - s * .19, s * .028 * Math.min(1, bl * 1.4), INK); });
        cx.beginPath(); cx.arc(x, cy - s * .1, s * .05, .2, Math.PI - .2); cx.strokeStyle = INK; cx.lineWidth = 2; cx.stroke(); },
      (x, y, s) => { // dauphins gracieux : une expérience fluide
        for (let k = 0; k < 3; k++) {
          const per = 3.2, ph = ((t + k * per / 3) % per) / per; // 0..1 : saut puis plongée sous l'eau
          const air = ph < .55, u = air ? ph / .55 : (ph - .55) / .45, span = s * 1.5, x0 = x - span * .5 + k * s * .18;
          let px, py, ang;
          if (air) { px = x0 + u * span; const h = s * (.75 - k * .12); py = wave(0, px) + s * .05 - Math.sin(u * Math.PI) * h; ang = Math.atan2(-Math.cos(u * Math.PI) * Math.PI * h, span); }
          else { px = x0 + span + (1 - u) * 0; py = wave(0, px) + s * .3; ang = 0; }
          if (air) { const flex = Math.sin(u * Math.PI * 2 + k) * .5; dolphin(px, py, ang, s * (.5 - k * .06), flex, k === 1 ? "#4f7fa6" : "#5f86a8"); }
          splash(x0, wave(0, x0) + s * .03, s, air ? Math.max(0, 1 - u * 6) : Math.max(0, (u - .85) * 6));
          splash(x0 + span, wave(0, x0 + span) + s * .03, s, air ? Math.max(0, (u - .9) * 10) : Math.max(0, 1 - u * 5));
        } },
      (x, y, s) => { // phare : voir clair (audit)
        cx.beginPath(); cx.moveTo(x - s * .14, y); cx.lineTo(x - s * .09, y - s * .9); cx.lineTo(x + s * .09, y - s * .9); cx.lineTo(x + s * .14, y); cx.closePath(); cx.fillStyle = P; cx.fill();
        for (let k = 0; k < 3; k++) { const a = y - s * (.12 + k * .26), b2 = a - s * .12, wA = s * (.135 - k * .016), wB = s * (.125 - k * .016); cx.beginPath(); cx.moveTo(x - wA, a); cx.lineTo(x - wB, b2); cx.lineTo(x + wB, b2); cx.lineTo(x + wA, a); cx.fill(); cx.fillStyle = R; cx.fill(); cx.fillStyle = P; }
        rect(x - s * .12, y - s * 1.02, s * .24, s * .12, INK); circ(x, y - s * .96, s * .05, "#FFD37A");
        cx.beginPath(); cx.moveTo(x - s * .16, y - s * 1.02); cx.lineTo(x, y - s * 1.16); cx.lineTo(x + s * .16, y - s * 1.02); cx.fillStyle = R; cx.fill();
        const a2 = t * .9; cx.save(); cx.globalAlpha = .22; cx.beginPath(); cx.moveTo(x, y - s * .96); cx.lineTo(x + Math.cos(a2) * s * 2.2, y - s * .96 - s * .25); cx.lineTo(x + Math.cos(a2) * s * 2.2, y - s * .96 + s * .25); cx.fillStyle = "#FFD37A"; cx.fill(); cx.restore();
        cx.beginPath(); cx.ellipse(x, y + s * .02, s * .42, s * .1, 0, Math.PI, 0); cx.fillStyle = "#8d8a80"; cx.fill(); },
      (x, y, s) => { // poisson-lanterne : attirer les bons clients (experts Webflow)
        const bo = Math.sin(t * 1.4) * s * .04, fy = y - s * .05 + bo, fx = x - s * .1;
        const lx = fx + s * .62 + Math.sin(t * 1.9) * s * .03, ly = fy - s * .58 + Math.cos(t * 1.6) * s * .03;
        const gl = .6 + Math.sin(t * 3.1) * .25; cx.save(); const gr = cx.createRadialGradient(lx, ly, 0, lx, ly, s * .55); gr.addColorStop(0, `rgba(255,224,120,${.75 * gl})`); gr.addColorStop(1, "rgba(255,224,120,0)"); cx.fillStyle = gr; cx.beginPath(); cx.arc(lx, ly, s * .55, 0, Math.PI * 2); cx.fill(); cx.restore();
        for (let k = 0; k < 4; k++) { const a = t * .9 + k * 1.57, r = s * (.32 + (k % 2) * .1); const mx2 = lx + Math.cos(a) * r, my2 = ly + Math.sin(a) * r * .5; cx.save(); cx.translate(mx2, my2); cx.rotate(a + Math.PI / 2); cx.beginPath(); cx.ellipse(0, 0, s * .05, s * .022, 0, 0, Math.PI * 2); cx.fillStyle = "#4f7fa6"; cx.fill(); cx.beginPath(); cx.moveTo(-s * .045, 0); cx.lineTo(-s * .08, -s * .02); cx.lineTo(-s * .08, s * .02); cx.fill(); cx.restore(); }
        cx.beginPath(); cx.moveTo(fx + s * .1, fy - s * .3); cx.quadraticCurveTo(fx + s * .3, fy - s * .8, lx, ly); cx.strokeStyle = INK; cx.lineWidth = 2.5; cx.stroke(); circ(lx, ly, s * .05, "#FFD37A");
        cx.beginPath(); cx.moveTo(fx - s * .45, fy - s * .05); cx.quadraticCurveTo(fx - s * .1, fy - s * .5, fx + s * .42, fy - s * .18); cx.lineTo(fx + s * .42, fy + s * .02); cx.quadraticCurveTo(fx, fy + s * .12, fx - s * .45, fy - s * .05); cx.closePath(); cx.fillStyle = "#3e4b5c"; cx.fill();
        cx.beginPath(); cx.moveTo(fx - s * .43, fy - s * .06); cx.lineTo(fx - s * .62, fy - s * .22); cx.lineTo(fx - s * .6, fy + s * .08); cx.closePath(); cx.fill();
        cx.beginPath(); cx.moveTo(fx + s * .2, fy - s * .04); for (let k = 0; k < 5; k++) { cx.lineTo(fx + s * (.24 + k * .04), fy + (k % 2 ? -s * .07 : -s * .01)); } cx.strokeStyle = P; cx.lineWidth = 2; cx.stroke();
        circ(fx + s * .22, fy - s * .2, s * .05, P); circ(fx + s * .23, fy - s * .2, s * .025, INK); },
      (x, y, s) => { // plancton : le décor s'illumine (le reste est dessiné autour du voilier)
        cx.save(); cx.globalAlpha = .9; for (let k = 0; k < 14; k++) { const a = k * 2.4 + t * .3, r = s * (.15 + (k % 5) * .14); const px = x + Math.cos(a) * r * 1.6, py = wave(0, x) + s * .12 + Math.abs(Math.sin(a)) * r * .5; const g = .4 + .6 * Math.max(0, Math.sin(t * 2 + k)); circ(px, py, s * .018 * (1 + g), `rgba(120,240,255,${.35 + g * .5})`); } cx.restore(); },
      (x, y, s) => { // nœud de huit qui se serre au scroll (maintenance et suivi)
        const near = Math.max(0, Math.min(1, 1.15 - (5 - cam) * 1.4)), tight = near * near * (3 - 2 * near);
        rect(x - s * .7, y - s * .95, s * .09, s * .95, "#8a6640"); circ(x - s * .655, y - s * .95, s * .07, "#6e5232");
        const L8 = s * (.42 - tight * .24), H8 = s * (.3 - tight * .17), cxk = x - s * .15, cyk = y - s * .5;
        cx.beginPath(); cx.moveTo(x - s * .61, y - s * .85); cx.quadraticCurveTo(cxk - L8 * 1.2, cyk - H8 * 2, cxk, cyk);
        for (let q = 0; q <= 60; q++) { const u = q / 60 * Math.PI * 2; cx.lineTo(cxk - Math.sin(u) * L8, cyk + Math.sin(u * 2) * H8); }
        const tail = s * (.25 + tight * .45); cx.quadraticCurveTo(cxk + L8 * 1.2, cyk + H8 * 1.4, cxk + L8 * .4 + tail, cyk + H8 * 1.6 + Math.sin(t * 1.5) * s * .03);
        cx.strokeStyle = "#d9b98a"; cx.lineWidth = s * .065; cx.lineCap = "round"; cx.lineJoin = "round"; cx.stroke();
        cx.strokeStyle = "rgba(110,82,50,.55)"; cx.lineWidth = 2; cx.setLineDash([s * .04, s * .04]); cx.stroke(); cx.setLineDash([]); }
    ];
    const WEB = !!d.querySelector('.svc-list[aria-label*="web"]');
    const draw = () => {
      cx.setTransform(dpr, 0, 0, dpr, 0, 0); cx.clearRect(0, 0, W, H);
      rect(0, 0, W, H, "#F9F3EB");
      const pmx = (mx - .5) * hover, pmy = (my - .5) * hover;
      // soleil (parallaxe lente) : bleu puis rouge au coucher, au fil des escales
      const sx = W * (.78 - cam * .03) - pmx * 14, sy = H * (.42 + cam * .025) - pmy * 8, sr = W * .19;
      circ(sx, sy, sr, B); cx.save(); cx.globalAlpha = Math.min(1, Math.max(0, (cam - 2) / 4)); circ(sx, sy, sr, R); cx.restore();
      for (let k = 0; k < 3; k++) gull(W * (((k * .33 + t * .02 - cam * .05) % 1.15 + 1.15) % 1.15 - .05), H * (.3 + k * .07) - pmy * 10, 9 - k * 2, Math.sin(t * 4 + k) * .5 + .5);
      path(0); cx.fillStyle = B; cx.fill();
      // escales posées sur l'horizon, défilant avec la caméra
      const pw = PW(), s = Math.min(W, H) * .3;
      for (let k = 0; k < items.length; k++) { const x = W * .7 + (k - cam) * pw * .95 - pmx * 20; if (x < -s * 2 || x > W + s * 2) continue; const y = wave(0, x) + 2; (WEB ? LW : L)[k % (WEB ? LW : L).length](x, y, s); }
      crest(0);
      path(1); cx.fillStyle = BD; cx.fill();
      // sillage
      // voilier : penche dans le sens de la marche et vers la souris
      if (boat.complete && boat.naturalWidth) {
        const bx = W * .24 + pmx * W * .1, bw = W * .2, bh = bw * 260 / 240, y = wave(1, bx), sl = Math.atan2(wave(1, bx + 14) - wave(1, bx - 14), 28) + vel * .9 + pmx * .12;
        cx.save(); cx.translate(bx, y + bh * .1); cx.rotate(sl); cx.drawImage(boat, -bw / 2, -bh * .92, bw, bh); cx.restore();
        // dauphins qui suivent le voilier (escale « gestion complète »)
        const dg = 0;
        if (dg > .02) for (let k = 0; k < 2; k++) { const ph = (t * .55 + k * .5) % 1, dx = bx + bw * (.55 + k * .6) + (ph - .5) * bw * .5, dy = wave(1, dx) - Math.sin(ph * Math.PI) * bh * .45, ds = bw * .5;
          cx.save(); cx.globalAlpha = dg; cx.translate(dx, dy); cx.rotate(Math.cos(ph * Math.PI) * .9 - .1);
          cx.beginPath(); cx.moveTo(-ds * .5, 0); cx.quadraticCurveTo(-ds * .1, -ds * .28, ds * .45, -ds * .02); cx.quadraticCurveTo(ds * .52, ds * .05, ds * .38, ds * .07); cx.quadraticCurveTo(0, ds * .18, -ds * .5, 0); cx.closePath(); cx.fillStyle = "#5f86a8"; cx.fill();
          cx.beginPath(); cx.moveTo(-ds * .02, -ds * .16); cx.lineTo(ds * .08, -ds * .34); cx.lineTo(ds * .14, -ds * .12); cx.fill();
          cx.beginPath(); cx.moveTo(-ds * .48, 0); cx.lineTo(-ds * .62, -ds * .1); cx.lineTo(-ds * .58, ds * .08); cx.closePath(); cx.fill(); circ(ds * .3, -ds * .05, ds * .025, INK); cx.restore(); }
      }
      // plancton qui s'illumine au passage du voilier (page Sites web, escale 5)
      const pg2 = WEB ? Math.max(0, 1 - Math.abs(cam - 4) * 1.1) : 0;
      if (pg2 > .02) { const bxp = W * .24 + pmx * W * .1; cx.save(); for (let k = 0; k < 70; k++) { const px = ((k * 53.7) % 100) / 100 * W, lay = k % 2 ? 1 : 2, py = wave(lay, px) + H * (.02 + ((k * 31.3) % 9) / 100);
        const near = Math.exp(-Math.pow((px - bxp) / (W * .16), 2)), g = Math.min(1, pg2 * (.15 + near * 1.1) * (.7 + .3 * Math.sin(t * 3 + k)));
        const gr = cx.createRadialGradient(px, py, 0, px, py, 9 + near * 10); gr.addColorStop(0, `rgba(140,245,255,${g})`); gr.addColorStop(1, "rgba(140,245,255,0)"); cx.fillStyle = gr; cx.beginPath(); cx.arc(px, py, 9 + near * 10, 0, Math.PI * 2); cx.fill(); circ(px, py, 1.6 + near * 1.6, `rgba(235,255,255,${Math.min(1, g * 1.3)})`); } cx.restore(); }
      crest(1);
      path(2); cx.fillStyle = "#6f9cc0"; cx.fill(); crest(2);
      cx.beginPath(); cx.moveTo(0, H); for (let i = 0; i <= 30; i++) { const x = i / 30; cx.lineTo(x * W, H * (.9 + .014 * Math.sin(x * 6 + 1 + cam * .9))); } cx.lineTo(W, H); cx.closePath(); cx.fillStyle = SAND; cx.fill();
      cx.fillStyle = "rgba(32,32,32,.18)"; for (let i = 0; i < 28; i++) { const x = (((i * 97.3 % 100) / 100 - cam * .09) % 1 + 1) % 1, y = .93 + (i * 37.1 % 6) / 100; circ(x * W, y * H, 1.6, "rgba(32,32,32,.18)"); }
      cx.beginPath(); for (let i = 0; i <= 40; i++) { const x = i / 40, y = H * (.895 + .01 * Math.sin(x * 9 - t * 1.4 + cam) + .008 * Math.sin(t * .9)); i ? cx.lineTo(x * W, y) : cx.moveTo(x * W, y); } cx.strokeStyle = P; cx.lineWidth = 3; cx.stroke();
    };
    const frame = (now) => { if (!run) return; requestAnimationFrame(frame); const dt = Math.min(.05, (now - (last || now)) / 1000); last = now; t += dt;
      hover += (tHover - hover) * .05; mx += (tmx - mx) * .06; my += (tmy - my) * .06; surge *= .975;
      const pc = cam; cam += (camT - cam) * .08; vel = vel * .85 + (cam - pc) * .15;
      draw(); };
    if (reduce) { boat.onload = draw; draw(); }
    else new IntersectionObserver(([e]) => { if (e.isIntersecting && !run) { run = true; last = 0; requestAnimationFrame(frame); } else if (!e.isIntersecting) run = false; }).observe(box);
    const label = (i) => { hn.textContent = String(i + 1).padStart(2, "0") + " / " + String(items.length).padStart(2, "0"); ht.textContent = items[i].querySelector("h3").textContent.trim(); dots.forEach((o, k) => o.classList.toggle("on", k === i)); };
    label(0);
    return { go(i) { if (i === idx) return; idx = i; surge = Math.min(1.6, surge + .5); label(i); if (reduce) { camT = cam = i; draw(); } }, cam(f) { camT = f; if (!run && !reduce) { cam = f; } } };
  }

  /* ---------- Copier / formulaire / notes ---------- */
  d.querySelectorAll("[data-copy]").forEach((b) => b.addEventListener("click", () => {
    const el = d.getElementById(b.dataset.copy), txt = el.textContent.trim();
    const sel = () => { const r = d.createRange(); r.selectNodeContents(el); const s = getSelection(); s.removeAllRanges(); s.addRange(r); };
    try { navigator.clipboard.writeText(txt).then(() => { b.textContent = "Copié"; setTimeout(() => b.textContent = "Copier", 1500); }, sel); } catch (e) { sel(); }
  }));
  d.querySelectorAll("form.form").forEach((f) => {
    const fields = [...f.querySelectorAll("[required]")];
    const check = (el) => { const w = el.closest(".field"), ok = el.checkValidity() && el.value.trim() !== ""; w.classList.toggle("bad", !ok); w.classList.toggle("good", ok); el.setAttribute("aria-invalid", String(!ok)); return ok; };
    fields.forEach((el) => {
      el.addEventListener("blur", () => { if (el.value.trim() !== "" || el.dataset.touched) check(el); el.dataset.touched = "1"; });
      el.addEventListener("input", () => { if (el.closest(".field").classList.contains("bad")) check(el); });
    });
    const t = f.querySelector("[name=t]"); if (t) t.value = String(Date.now());
    const err = f.querySelector(".form-err"), btn = f.querySelector("[type=submit]");
    f.addEventListener("submit", async (e) => {
      e.preventDefault();
      const bad = fields.filter((el) => !check(el));
      if (bad.length) { bad[0].focus(); return; }
      if (err) err.hidden = true;
      btn.disabled = true; btn.setAttribute("aria-busy", "true");
      let sent = false;
      try {
        const r = await fetch(f.getAttribute("action"), { method: "POST", body: new FormData(f), headers: { Accept: "application/json" } });
        sent = r.ok && (await r.json()).ok === true;
      } catch (e2) { sent = false; }
      btn.disabled = false; btn.removeAttribute("aria-busy");
      if (!sent) { if (err) { err.hidden = false; err.focus && err.setAttribute("tabindex", "-1"); err.focus(); } return; }
      try { window.umami && window.umami.track("formulaire-envoye"); } catch (e3) {}
      const nm = (f.querySelector("[name=nom]").value.trim().split(/\s+/)[0] || "");
      const ok = f.querySelector(".ok"); ok.querySelector(".ok-name").textContent = nm ? " " + nm : "";
      f.classList.add("sent"); ok.hidden = false; ok.focus({ preventScroll: true });
      fields.forEach((el) => el.closest(".field").classList.remove("good"));
    });
  });
  const nb = d.querySelector(".notes-btn"), notes = d.querySelector(".notes");
  if (nb && notes) {
    const set = (o) => { if (o) { notes.hidden = false; requestAnimationFrame(() => notes.classList.add("open")); } else { notes.classList.remove("open"); setTimeout(() => notes.hidden = true, 600); } nb.setAttribute("aria-expanded", o); };
    nb.addEventListener("click", () => set(!notes.classList.contains("open")));
    notes.querySelector(".close").addEventListener("click", () => set(false));
  }
  /* ---------- Bandeau « animations réduites » + interrupteur ---------- */
  if (osReduce && !pref) {
    const t = d.createElement("div"); t.className = "motion-toast"; t.setRole = "status"; t.setAttribute("role", "status");
    t.innerHTML = '<span>Les animations sont réduites par un réglage de votre appareil.</span><button class="on" type="button">Activer les animations</button><button class="no" type="button">Garder réduit</button>';
    d.body.append(t);
    t.querySelector(".on").addEventListener("click", () => setMotion("on"));
    t.querySelector(".no").addEventListener("click", () => { try { sessionStorage.setItem("cfl-anim-session", "off"); } catch (e) {} t.remove(); });
  }
  d.querySelectorAll(".motion-switch").forEach((b) => {
    b.setAttribute("aria-pressed", String(!reduce));
    b.addEventListener("click", () => setMotion(reduce ? "on" : "off"));
  });

  d.querySelectorAll("[data-year]").forEach((el) => el.textContent = new Date().getFullYear());

  /* =========================================================
     Chorégraphie GSAP
     ========================================================= */
  ready(() => {
    const hash = store.get("cfl-hash"); store.set("cfl-hash", "");
    if (hash) { const el = d.querySelector(hash); el && setTimeout(() => scrollTo(el), 300); }
    if (reduce) d.querySelectorAll("video").forEach((v) => { v.removeAttribute("autoplay"); v.pause(); });
    if (!G || reduce) return;

    // Titres : lettres qui jaillissent
    d.querySelectorAll("[data-split]").forEach((el) => {
      const chars = splitChars(el);
      G.from(chars, { yPercent: 120, rotate: 12, duration: 1.3, ease: "expo.out", stagger: .018, delay: .05 });
    });
    G.from(".hero .kicker, .page-hero .crumbs, .page-hero .chips, .hero-foot, .hero-socials li", { y: 40, opacity: 0, duration: 1.2, ease: "expo.out", stagger: .07, delay: .35 });
    // l'introduction reste visible dès le premier affichage (meilleur LCP) : elle glisse seulement
    G.from(".page-hero .lead", { y: 28, duration: 1.2, ease: "expo.out", delay: .4 });
    G.from(".hero .s-blue, .page-hero .s-blue", { scale: 0, duration: 1.8, ease: "expo.out", delay: .1 });
    G.from(".hero .s-red, .page-hero .s-red", { scale: 0, duration: 1.6, ease: "expo.out", delay: .3 });

    // Monogramme 3D + formes qui suivent la souris
    const mono = d.querySelector(".hero-mono svg");
    if (fine && d.querySelector(".hero, .page-hero")) {
      const qs = [...d.querySelectorAll(".hero .shape, .page-hero .s-blue, .page-hero .s-red")].map((el, i) => ({ x: G.quickTo(el, "x", { duration: 1.4, ease: "power3" }), y: G.quickTo(el, "y", { duration: 1.4, ease: "power3" }), k: [40, -30, 60, -50][i] || 30 }));
      const rx = mono && G.quickTo(mono, "rotationY", { duration: 1, ease: "power3" }), ry = mono && G.quickTo(mono, "rotationX", { duration: 1, ease: "power3" });
      addEventListener("mousemove", (e) => {
        const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5;
        qs.forEach((q) => { q.x(x * q.k); q.y(y * q.k); });
        if (rx) { rx(x * 50); ry(-y * 40); }
      }, { passive: true });
    }
    if (!ST) return;

    // HERO : le titre s'écarte, le film s'ouvre en plein écran, puis le rouge avale tout
    const hero = d.querySelector(".hero");
    if (hero) {
      const red = hero.querySelector(".s-red");
      const cover = () => { const r = red.getBoundingClientRect(); const R = r.width / 2; return (Math.hypot(innerWidth, innerHeight) + 40) / R; };
      const lines = hero.querySelectorAll("h1 .ln");
      // film mobile : il démarre juste sous le titre (et non collé en bas de l'écran)
      const film = hero.querySelector(".hero-film"), h1 = hero.querySelector("h1");
      const compact = () => innerWidth < 760 || (innerWidth < 1100 && innerHeight > innerWidth);
      const placeFilm = () => { if (compact() && h1) { const top = (h1.getBoundingClientRect().bottom - hero.getBoundingClientRect().top + 26) / hero.offsetHeight * 100; hero.style.setProperty("--ft", Math.min(Math.max(top, 30), 62).toFixed(1) + "%"); } else hero.style.removeProperty("--ft"); };
      placeFilm(); addEventListener("resize", placeFilm);
      // V10 : sur téléphone, pas d'animation épinglée du hero (défilement classique)
      if (!compact()) {
      // la section « L'agence » remonte sur le rouge dès qu'il couvre l'écran : plus d'écran vide
      root.classList.add("hero-pinned");
      const mob = compact(), redAt = 1.95, redDur = .78;
      const htl = G.timeline({ scrollTrigger: { trigger: hero, start: "top top", end: "+=230%", scrub: mob ? .6 : 1, pin: true, invalidateOnRefresh: true } })
        .to(lines, { xPercent: (i) => (i % 2 ? 50 : -50), opacity: 0, ease: "power2.in", stagger: .05, duration: 1 }, 0)
        .fromTo(".hero-foot .scroll-cue, .hero-socials, .film-tag, .hero .kicker, .hero .hero-rating", { opacity: 1, y: 0 }, { opacity: 0, y: -30, duration: .5, immediateRender: false }, 0)
        .add(film && film.classList.contains("hero-sable")
          // vidéo « sable » : le cadre grandit réellement, la vidéo reste centrée et lisible
          ? G.fromTo(film, { top: () => getComputedStyle(film).top, right: () => getComputedStyle(film).right, bottom: () => getComputedStyle(film).bottom, left: () => getComputedStyle(film).left },
              { top: () => innerWidth < 760 ? "2%" : "4%", bottom: () => innerWidth < 760 ? "2%" : "4%", left: "3%", right: "3%", ease: "power2.inOut", duration: 1.5, immediateRender: false })
          : G.timeline()
              .fromTo(".hero-film", { clipPath: () => getComputedStyle(film).clipPath }, { clipPath: () => innerWidth < 760 ? "inset(2% 3% 2% 3% round 16px)" : "inset(4% 3% 4% 3% round 22px)", ease: "power2.inOut", duration: 1.5, immediateRender: false }, 0)
              .to(".hero-film video", { scale: 1, ease: "none", duration: 1.5 }, 0), 0)
        // le rond bleu part de sa taille d'arrivée (jamais plus petit), même en remontant
        .fromTo(".hero .s-blue", { scale: 1, xPercent: 0 }, { scale: 1.35, xPercent: 18, ease: "none", duration: 1.5, immediateRender: false }, 0)
        .to(red, { scale: cover, ease: "power2.in", duration: redDur }, redAt)
        .to({}, { duration: .001 }, 3.3);
      // « Showreel 2026 » : on fait défiler jusqu'au film ouvert en plein écran
      d.querySelectorAll("[data-showreel]").forEach((a) => a.addEventListener("click", (e) => {
        e.preventDefault(); e.stopPropagation();
        const st = htl.scrollTrigger, y = st.start + (st.end - st.start) * (1.5 / htl.duration());
        lenis ? lenis.scrollTo(y, { duration: 1.6 }) : scrollTo(0, y);
        const v = hero.querySelector("video"); v && v.play && v.play().catch(() => {});
      }, true));
      }
    }

    // SCÈNE réseaux sociaux : le téléphone surgit, le feed défile, le reel s'ouvre
    const scRs = d.querySelector(".sc-rs");
    if (scRs) MM("(min-width: 900px)", () => {
      const ph = scRs.querySelector(".phone"), fl = scRs.querySelectorAll(".float"), scroller = scRs.querySelector(".ig-scroll"), reel = scRs.querySelector(".ig-reel");
      const tl = G.timeline({ scrollTrigger: { trigger: scRs, start: "top top", end: "+=200%", scrub: 1, pin: scRs.querySelector(".scene-pin") } });
      tl.from(ph, { yPercent: 70, rotateX: 50, rotateZ: -14, scale: .75, duration: 1, ease: "power3.out" }, 0)
        .from(fl, { x: (i) => [-500, 500, -400, 520, -200][i], y: (i) => [-300, -260, 380, 300, -500][i], rotate: (i) => [-40, 35, 30, -45, 20][i], opacity: 0, duration: 1, stagger: .06, ease: "power3.out" }, .1)
        .from(scRs.querySelectorAll(".scopy > *"), { y: 60, opacity: 0, stagger: .08, duration: .6 }, 0)
        .to(scroller, { y: () => -(scroller.offsetHeight - ph.offsetHeight * .92), duration: 1.3, ease: "power1.inOut" }, 1.1)
        .to(fl, { y: (i) => [-60, -110, -40, -80, -60][i], rotate: (i) => [-14, 12, 10, -12, 8][i], duration: 2.2, ease: "none" }, 1.1)
        .fromTo(reel, { clipPath: "inset(100% 0% 0% 0% round 36px)" }, { clipPath: "inset(0% 0% 0% 0% round 36px)", duration: .8, ease: "power2.inOut" }, 2.3)
        .to(ph, { rotateY: -18, rotateX: 6, scale: 1.06, duration: 1, ease: "power1.inOut" }, 2.3);
    });

    // SCÈNE web : le portable s'ouvre, la page défile, puis bascule sur une autre page
    const scW = d.querySelector(".sc-web");
    if (scW) MM("(min-width: 900px)", () => {
      const film = scW.querySelector(".lapfilm"), v = scW.querySelector("video[data-scrub]");
      if (v) v.dataset.scrubbing = "1";
      const pr = { t: 0 };
      const seek = () => { if (v && v.readyState >= 1 && v.duration) { const t = pr.t * (v.duration - .08); if (Math.abs(v.currentTime - t) > .02) v.currentTime = t; } };
      if (v) { v.pause(); v.preload = "auto"; v.addEventListener("loadedmetadata", seek); v.load(); }
      const tl = G.timeline({ scrollTrigger: { trigger: scW, start: "top top", end: "+=220%", scrub: .6, pin: scW.querySelector(".scene-pin") } });
      tl.from(film, { y: 200, scale: .84, rotateX: 10, duration: .8, ease: "power3.out", force3D: false }, 0)
        .from(scW.querySelectorAll(".scopy > *"), { y: 60, opacity: 0, stagger: .08, duration: .6 }, .2)
        .to(pr, { t: 1, duration: 4.2, ease: "none", onUpdate: seek }, 0)
        .fromTo(scW.querySelectorAll(".wb-win"), { yPercent: 0 }, { yPercent: (i) => -40 - i * 25, duration: 4.2, ease: "none" }, 0);
      return () => { if (v) delete v.dataset.scrubbing; };
    });

    // V12 : sur téléphone, l'ordinateur s'ouvre au scroll grâce à une suite d'images (les téléphones refusent de faire avancer une vidéo au doigt)
    if (scW) MM("(max-width: 899px)", () => {
      const st = scW.querySelector(".stage"), v = scW.querySelector("video[data-scrub]");
      if (!st || !v) return;
      const N = 115, base = (v.querySelector("source") ? v.querySelector("source").src : "").replace(/[^/]+$/, "") + "laptop-seq/";
      const cv = d.createElement("canvas"); cv.className = "lf-vid lf-seq"; cv.width = 600; cv.height = 338; v.style.display = "none"; v.dataset.scrubbing = "1"; v.pause(); v.after(cv);
      const cx = cv.getContext("2d"), fr = new Array(N); let want = 0, shown = -1, started = false;
      const draw = () => { let k = want; while (k > 0 && !(fr[k] && fr[k].complete && fr[k].naturalWidth)) k--; if (k !== shown && fr[k] && fr[k].complete && fr[k].naturalWidth) { cx.drawImage(fr[k], 0, 0, cv.width, cv.height); shown = k; } };
      const loadAll = () => { if (started) return; started = true; const order = []; for (let s2 = 16; s2 >= 1; s2 = s2 >> 1) for (let k = 0; k < N; k += s2) if (!order.includes(k)) order.push(k);
        order.forEach((k) => { const im = new Image(); im.decoding = "async"; im.onload = draw; im.src = base + String(k + 1).padStart(3, "0") + ".jpg"; fr[k] = im; }); };
      const near = new IntersectionObserver(([e]) => { if (e.isIntersecting) { loadAll(); near.disconnect(); } }, { rootMargin: "800px 0px" }); near.observe(st);
      const trig = ST.create({ trigger: st, start: "center center", end: "+=160%", pin: true, anticipatePin: 1, invalidateOnRefresh: true,
        onUpdate: (s3) => { want = Math.round(s3.progress * (N - 1)); draw(); } });
      return () => { near.disconnect(); trig.kill(); cv.remove(); v.style.display = ""; delete v.dataset.scrubbing; };
    });

    // Photos des expertises : on les précharge dès que la page est prête (plus d'attente au défilement)
    const warm = () => d.querySelectorAll(".svc img[loading=lazy], .hero-vis img[loading=lazy]").forEach((im) => { if (getComputedStyle(im.closest(".svc-media, .m-img, .hero-vis") || im).display !== "none") im.loading = "eager"; });
    if (d.readyState === "complete") setTimeout(warm, 600); else addEventListener("load", () => setTimeout(warm, 600));

    // Mobile : le grand mot « Sur mesure » glisse aussi au défilement
    if (scW) MM("(max-width: 899px)", () => {
      const gw = scW.querySelectorAll(".wb-win");
      if (gw.length) G.fromTo(gw, { yPercent: 0 }, { yPercent: -50, ease: "none", scrollTrigger: { trigger: scW, start: "top bottom", end: "bottom top", scrub: .5 } });
    });

    // DECK : les mockups tombent en pile puis se déploient
    const deck = d.querySelector(".deck");
    if (deck) MM("(min-width: 900px)", () => {
      const cards = [...deck.querySelectorAll(".dk")];
      const T = [[-36, -20, -7], [-14, -26, 4], [8, -22, -3], [30, -18, 6], [-30, 22, 5], [-4, 20, -4], [18, 22, 3], [38, 20, -6], [0, -2, 2]];
      const tl = G.timeline({ scrollTrigger: { trigger: deck, start: "top top", end: "+=200%", scrub: 1, pin: deck.querySelector(".deck-pin"), invalidateOnRefresh: true } });
      cards.forEach((c, i) => {
        tl.fromTo(c, { xPercent: -50, yPercent: -50, x: () => (i % 2 ? 1 : -1) * innerWidth * .6, y: () => innerHeight * (.7 + (i % 3) * .1), rotate: (i % 2 ? 40 : -40) }, { x: 0, y: 0, rotate: (i - 4) * 4, duration: 1, ease: "power3.out" }, i * .07);
        tl.to(c, { x: () => T[i][0] / 100 * innerWidth, y: () => T[i][1] / 100 * innerHeight * 1.1, rotate: T[i][2], duration: 1.2, ease: "power2.inOut" }, 1.4 + i * .03);
      });
    });

    // Vidéos : lecture seulement quand elles sont visibles
    const vids = d.querySelectorAll("video");
    // (elles ne se téléchargent qu'à l'approche : preload="none" dans le HTML)
    const vio = new IntersectionObserver((ens) => ens.forEach((en) => { const v = en.target; if (v.dataset.scrubbing) return; if (en.isIntersecting) { const p = v.play(); p && p.catch(() => {}); } else v.pause(); }), { threshold: .05, rootMargin: "200px 0px" });
    vids.forEach((v) => vio.observe(v));

    // Texte qui s'allume mot à mot
    d.querySelectorAll("[data-fill]").forEach((el) => {
      const words = splitWords(el); el.classList.add("js-fill");
      ST.create({ trigger: el, start: "top 80%", end: "bottom 50%", scrub: true, onUpdate: (s) => { const n = Math.round(s.progress * words.length); words.forEach((w, i) => w.style.opacity = i < n ? 1 : .22); } });
    });

    // Titres de section : lignes masquées
    d.querySelectorAll("[data-lines]").forEach((el) => {
      const chars = splitChars(el);
      G.from(chars, { yPercent: 110, duration: 1.2, ease: "expo.out", stagger: .012, scrollTrigger: { trigger: el, start: "top 85%" } });
    });
    d.querySelectorAll("[data-reveal]").forEach((el) => G.from(el, { y: 70, opacity: 0, duration: 1.3, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 88%" } }));
    d.querySelectorAll("[data-stagger]").forEach((el) => G.from(el.children, { y: 60, opacity: 0, duration: 1.1, ease: "expo.out", stagger: .08, scrollTrigger: { trigger: el, start: "top 85%" } }));

    // Bande cinétique : la vitesse du scroll accélère et incline
    const rows = [...d.querySelectorAll(".kin")];
    if (rows.length) {
      const anims = rows.map((r) => r.getAnimations ? r.getAnimations()[0] : null);
      let v = 0;
      const upd = (vel) => { v = Math.max(-40, Math.min(40, vel)); };
      if (lenis) lenis.on("scroll", ({ velocity }) => upd(velocity)); else ST.create({ onUpdate: (s) => upd(s.getVelocity() / 100) });
      G.ticker.add(() => {
        anims.forEach((a, i) => { if (a) a.playbackRate = 1 + Math.abs(v) * .35; });
        rows.forEach((r, i) => r.style.transform = `skewX(${(i ? 1 : -1) * v * .25}deg)`);
        v *= .92;
      });
      // les lignes s'écartent en entrant
      G.fromTo(rows[0], { x: "10%" }, { x: "-6%", ease: "none", scrollTrigger: { trigger: ".kinetic", start: "top bottom", end: "bottom top", scrub: true } });
    }


    // Duo : deux courants (Emilie en bleu, Simon en rouge) se rejoignent entre les portraits
    const drv = d.querySelector(".duo-riv");
    if (drv) {
      const ps = [...drv.querySelectorAll(".dr")];
      ps.forEach((p) => { const L = p.getTotalLength(); p.style.strokeDasharray = L; p.style.strokeDashoffset = L; });
      G.to(ps, { strokeDashoffset: 0, ease: "none", scrollTrigger: { trigger: ".duo", start: "top 85%", end: "bottom 70%", scrub: 1 } });
    }

    // Rivières de la page À propos : les deux courants se rejoignent au scroll
    const riv = d.querySelector(".rivers");
    if (riv) {
      const ps = [...riv.querySelectorAll(".rv")];
      ps.forEach((p) => { const L = p.getTotalLength(); p.style.strokeDasharray = L; p.style.strokeDashoffset = L; });
      const tr = G.timeline({ scrollTrigger: { trigger: riv, start: "top 80%", end: "bottom 55%", scrub: 1 } });
      tr.to(ps.slice(0, 2), { strokeDashoffset: 0, ease: "none", duration: 1 }, 0)
        .from(riv.querySelector(".meet"), { scale: 0, transformOrigin: "50% 50%", duration: .2 }, .9)
        .to(ps[2], { strokeDashoffset: 0, ease: "none", duration: .7 }, 1)
        .from(".ab-riv .lbl", { opacity: 0, y: 14, stagger: .3, duration: .3 }, .2);
    }

    // Logos : apparition en damier
    const logos = d.querySelectorAll(".logos li");
    if (logos.length) G.from(logos, { opacity: 0, scale: .85, duration: .9, ease: "expo.out", stagger: { each: .06, grid: "auto", from: "center" }, scrollTrigger: { trigger: ".logos", start: "top 85%" } });

    // Processus : défilement horizontal épinglé
    const track = d.querySelector(".process-track"), pin = d.querySelector(".process-pin");
    if (track && pin) MM("(min-width: 900px)", () => {
      const cards = [...track.querySelectorAll(".pcard:not(.intro-card)")];
      // on va jusqu'à ce que la dernière carte soit bien installée sur la gauche de l'écran
      const dist = () => { const last = cards[cards.length - 1]; return Math.max(0, last.offsetLeft - Math.max(24, (innerWidth - Math.min(innerWidth, 1280)) / 2 + 24)); };
      const bar = d.querySelector(".process-bar"), cnt = bar && bar.querySelector("b"), boat = pin.querySelector(".p-boat");
      // Le voilier épouse exactement la vague avant (wave2) de la carte qu'il survole
      let boatI = 0, boatF = .2, boatX = null;
      const waves2 = cards.map((c) => c.querySelector(".wave2"));
      // chaque vague est une polyligne (viewBox 400×140) : on relit ses points pour y poser le voilier
      const curves = waves2.map((w) => { const n = w.querySelector("path").getAttribute("d").match(/-?[\d.]+/g).map(Number), pts = []; for (let k = 0; k + 1 < n.length; k += 2) { if (n[k] === 400 && n[k + 1] === 140) break; pts.push([n[k], n[k + 1]]); } return pts; });
      const yOn = (pts, xv) => { for (let k = 1; k < pts.length; k++) if (pts[k][0] >= xv) { const a = pts[k - 1], b = pts[k], f = (xv - a[0]) / (b[0] - a[0] || 1); return a[1] + (b[1] - a[1]) * f; } return pts[pts.length - 1][1]; };
      const surfAt = (x) => {
        const rs = waves2.map((w) => w.getBoundingClientRect());
        const yIn = (k, xx) => rs[k].top + yOn(curves[k], Math.max(0, Math.min(400, (xx - rs[k].left) / rs[k].width * 400))) / 140 * rs[k].height;
        for (let k = 0; k < rs.length; k++) if (x >= rs[k].left && x <= rs[k].right) return yIn(k, x);
        for (let k = 0; k < rs.length - 1; k++) if (x > rs[k].right && x < rs[k + 1].left) { const f = (x - rs[k].right) / (rs[k + 1].left - rs[k].right); return yIn(k, rs[k].right) * (1 - f) + yIn(k + 1, rs[k + 1].left) * f; }
        return x < rs[0].left ? yIn(0, rs[0].left) : yIn(rs.length - 1, rs[rs.length - 1].right);
      };
      const ride = () => {
        if (!boat) return;
        const rc = cards[boatI].getBoundingClientRect(), boatTx = rc.left + rc.width * boatF;
        boatX = boatX === null ? boatTx : boatX + (boatTx - boatX) * .08;
        const pr = pin.getBoundingClientRect(), bw = boat.offsetWidth, bh = boat.offsetHeight;
        const y = surfAt(boatX), ang = Math.atan2(surfAt(boatX + bw * .35) - surfAt(boatX - bw * .35), bw * .7) * 180 / Math.PI;
        G.set(boat, { x: boatX - pr.left - bw / 2, y: y - pr.top - bh * .92, rotation: ang, opacity: 1 });
      };
      let riding = false;
      const io = new IntersectionObserver(([e]) => { if (e.isIntersecting && !riding) { riding = true; G.ticker.add(ride); } else if (!e.isIntersecting && riding) { riding = false; G.ticker.remove(ride); } });
      io.observe(pin);
      const tw = G.to(track, { x: () => -dist(), ease: "none", scrollTrigger: { trigger: pin, start: "top top", end: () => "+=" + dist() * 1.15, pin: true, scrub: 1, invalidateOnRefresh: true,
        onUpdate: (s) => {
          if (bar) { bar.style.setProperty("--p", s.progress); cnt.textContent = String(Math.min(3, Math.floor(s.progress * 2.999) + 1)).padStart(2, "0"); }
          if (boat) { // cible du voilier : il avance sur la carte en cours
            boatI = Math.min(cards.length - 1, Math.floor(s.progress * 2.999)); boatF = .2 + .58 * Math.min(1, ((s.progress * 3) % 1) * 1.3);
          }
        } } });
      track.querySelectorAll(".pcard:not(.intro-card)").forEach((c) => {
        G.from(c, { rotate: 6, yPercent: 12, ease: "none", scrollTrigger: { trigger: c, containerAnimation: tw, start: "left 100%", end: "left 55%", scrub: true } });
        G.from(c.querySelector(".num"), { yPercent: 100, opacity: 0, ease: "none", scrollTrigger: { trigger: c, containerAnimation: tw, start: "left 90%", end: "left 60%", scrub: true } });
        G.from(c.querySelectorAll(".wave,.wave2"), { yPercent: 100, ease: "none", scrollTrigger: { trigger: c, containerAnimation: tw, start: "left 95%", end: "left 50%", scrub: true } });
        G.from(c.querySelector(".ico"), { scale: 0, rotate: -180, ease: "back.out(2)", scrollTrigger: { trigger: c, containerAnimation: tw, start: "left 85%", end: "left 60%", scrub: true } });
      });
      return () => { io.disconnect(); G.ticker.remove(ride); riding = false; };
    });

    // V10 : sur téléphone, un petit voilier navigue sur la vague de chaque carte
    if (track && pin) MM("(max-width: 899px)", () => {
      const src = pin.querySelector(".p-boat"); if (!src) return;
      const made = [];
      track.querySelectorAll(".pcard:not(.intro-card)").forEach((c) => {
        const w2 = c.querySelector(".wave2"); if (!w2) return;
        const n = w2.querySelector("path").getAttribute("d").match(/-?[\d.]+/g).map(Number), pts = [];
        for (let k = 0; k + 1 < n.length; k += 2) { if (n[k] === 400 && n[k + 1] === 140) break; pts.push([n[k], n[k + 1]]); }
        const yOn = (xv) => { for (let k = 1; k < pts.length; k++) if (pts[k][0] >= xv) { const a = pts[k - 1], b = pts[k], f = (xv - a[0]) / (b[0] - a[0] || 1); return a[1] + (b[1] - a[1]) * f; } return pts[pts.length - 1][1]; };
        const b = src.cloneNode(true); b.classList.add("p-boat-m"); c.appendChild(b); made.push(b);
        const place = (p) => {
          const cw = c.offsetWidth, wr = w2.getBoundingClientRect(), cr = c.getBoundingClientRect(), bw = b.offsetWidth, bh = b.offsetHeight;
          const x = cw * (.12 + .7 * p), sx = (x - (wr.left - cr.left)) / wr.width * 400;
          const y = (wr.top - cr.top) + yOn(Math.max(0, Math.min(400, sx))) / 140 * wr.height;
          const y2 = (wr.top - cr.top) + yOn(Math.max(0, Math.min(400, sx + 12))) / 140 * wr.height, y1 = (wr.top - cr.top) + yOn(Math.max(0, Math.min(400, sx - 12))) / 140 * wr.height;
          G.set(b, { x: x - bw / 2, y: y - bh * .92, rotation: Math.atan2(y2 - y1, 24 / 400 * wr.width) * 180 / Math.PI, opacity: 1 });
        };
        ST.create({ trigger: c, start: "top 85%", end: "bottom 30%", scrub: .6, onUpdate: (s) => place(s.progress), onRefresh: (s) => place(s.progress) });
      });
      return () => made.forEach((b) => b.remove());
    });

    // Portraits : l'arche se remplit de bas en haut, le sticker arrive en roulant
    d.querySelectorAll(".portrait").forEach((p) => {
      // d'abord le fond bleu, puis la photo qui le recouvre (même effet pour Emilie et Simon)
      const bk = d.createElement("span"); bk.className = "pt-bk"; bk.setAttribute("aria-hidden", "true"); p.prepend(bk);
      G.fromTo(bk, { clipPath: "inset(100% 0 0 0 round 999px 999px 18px 18px)" }, { clipPath: "inset(0% 0 0 0 round 999px 999px 18px 18px)", ease: "power2.out", scrollTrigger: { trigger: p, start: "top 95%", end: "top 60%", scrub: 1 } });
      G.fromTo(p.querySelector("img"), { clipPath: "inset(100% 0 0 0 round 999px 999px 18px 18px)" }, { clipPath: "inset(0% 0 0 0 round 999px 999px 18px 18px)", ease: "power2.out", scrollTrigger: { trigger: p, start: "top 78%", end: "top 35%", scrub: 1 } });
      const st = p.querySelector(".sticker"); st && G.from(st, { scale: 0, rotate: -180, ease: "back.out(2)", scrollTrigger: { trigger: p, start: "top 70%", end: "top 40%", scrub: 1 } });
      const q = p.querySelector(".qr"); q && G.from(q, { scale: 0, ease: "none", scrollTrigger: { trigger: p, start: "top 85%", end: "top 45%", scrub: 1 } });
    });

    // Contact : le cercle rouge envahit le bleu
    const ct = d.querySelector(".contact");
    if (ct) G.fromTo(ct, { "--cs": .2 }, { "--cs": 1, ease: "none", scrollTrigger: { trigger: ct, start: "top 85%", end: "top 10%", scrub: 1 } });

    // Footer : le nom monte, lettre par lettre
    const fw = d.querySelector(".foot-word img");
    if (fw) G.from(fw, { yPercent: 60, duration: 1.4, ease: "expo.out", scrollTrigger: { trigger: ".site-footer", start: "top 90%" } });

    // Parallaxe
    d.querySelectorAll("[data-speed]").forEach((el) => G.to(el, { yPercent: -parseFloat(el.dataset.speed) * 100, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true } }));
    d.querySelectorAll(".page-hero h1").forEach((h) => G.to(h, { yPercent: -30, opacity: .2, ease: "none", scrollTrigger: { trigger: h.closest("section"), start: "top top", end: "bottom top", scrub: true } }));

    addEventListener("load", () => ST.refresh());
    setTimeout(() => ST.refresh(), 600);
  });
})();

/* Réalisations : filtres */
(() => {
  const btns = document.querySelectorAll(".rl-filters .rf");
  if (!btns.length) return;
  const cards = document.querySelectorAll(".rl-card");
  btns.forEach((b) => b.addEventListener("click", () => {
    const f = b.dataset.filter;
    btns.forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    cards.forEach((c) => {
      const show = f === "all" || c.dataset.cats.split(" ").includes(f);
      c.classList.toggle("is-out", !show);
      if (show) { c.style.opacity = 1; c.style.transform = "none"; }
    });
    if (window.ScrollTrigger) ScrollTrigger.refresh();
  }));
})();

/* Clients : une mer dessinée en canvas, la flotte navigue en convoi (Confluence en tête) */
(() => {
  const sea = document.querySelector("[data-sea]");
  const cv = sea && sea.querySelector(".sea-cv"), ctx = cv && cv.getContext && cv.getContext("2d");
  if (!ctx || !window.Path2D) return;
  const rm = document.documentElement.classList.contains("rm");
  const monoEl = document.querySelector(".brand svg path");
  const P = {
    hull: new Path2D("M6 102H114Q110 116 98 123Q60 127 22 123Q11 116 6 102Z"),
    main: new Path2D("M43 6C84 12 108 48 112 97H43Z"),
    jib: new Path2D("M38 10C30 40 18 72 8 97H38Z"),
    cc: monoEl ? new Path2D(monoEl.getAttribute("d")) : null,
  };
  const draw = () => { if (rm) frame(0); };
  const boats = [...sea.querySelectorAll(".sboat")].map((a, i) => {
    const lead = a.classList.contains("lead");
    let img = null;
    if (!lead && a.dataset.logo) { img = new Image(); img.onload = draw; } // les logos se chargent à l'approche de la section
    const color = lead ? "#F04438" : (a.dataset.sail || "#202020");
    const shade = "#" + color.slice(1).match(/../g).map((h) => Math.round(parseInt(h, 16) * .78).toString(16).padStart(2, "0")).join("");
    return { a, li: a.parentElement, lead, img, i, face: 1, color, shade };
  });
  sea.classList.add("live");

  // Chemin aléatoire, mais toujours une boucle fermée (harmoniques entières)
  const R = () => Math.random() * Math.PI * 2, ph = [R(), R(), R(), R()], dir = Math.random() < .5 ? 1 : -1;
  const loop = (th) => ({
    u: .5 + .37 * Math.cos(th) + .06 * Math.cos(2 * th + ph[0]) + .03 * Math.cos(3 * th + ph[1]),
    z: .6 + .24 * Math.sin(th) + .06 * Math.sin(2 * th + ph[2]) + .03 * Math.sin(3 * th + ph[3]),
  });
  const STOPS = [[0, [218, 232, 243]], [.3, [192, 215, 233]], [.65, [148, 184, 211]], [1, [104, 147, 182]]];
  const col = (z, lift = 0) => {
    let k = 0; while (k < STOPS.length - 2 && z > STOPS[k + 1][0]) k++;
    const [z0, c0] = STOPS[k], [z1, c1] = STOPS[k + 1], f = Math.min(1, Math.max(0, (z - z0) / (z1 - z0)));
    return c0.map((v, n) => Math.round(v + (c1[n] - v) * f + (255 - v) * lift));
  };
  const rgba = (c, a = 1) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;

  let W = 0, H = 0, mx = 0, Wx = 0, hz = 0, sc = 1, baseW = 80, table = [], per = 1, gap = 100, S = 0, speed = 0, target = 1, t = 0;
  // petits écrans : la flotte défile en file indienne, en grand (logos lisibles), et se fait glisser au doigt
  let line = false, cruise = 22, drag = false, dx0 = 0, S0 = 0, moved = false;
  let N = 22; const glints = Array.from({ length: 70 }, () => ({ u: Math.random(), z: Math.random() * .9 + .05, p: R(), l: .5 + Math.random() }));
  const Y = (z) => hz + (H * 1.03 - hz) * (.04 + .96 * Math.pow(z, 1.3));
  const amp = (z) => sc * (1.6 + 13 * z * z);
  const wl = (z) => sc * (60 + 340 * z);
  const mod = (x, z) => .5 + .5 * Math.sin(x / (sc * 540) + z * 6 + t * .12) * Math.sin(x / (sc * 260) - z * 3.4 + 1.7 - t * .08);
  const hgt = (x, z) => { const k = 6.2832 / wl(z); return amp(z) * (.35 + .65 * mod(x, z)) * (.62 * Math.sin(k * x + 1.1 * t + z * 9) + .28 * Math.sin(1.9 * k * x - 1.5 * t + z * 5 + 1) + .1 * Math.sin(3.7 * k * x + 2.2 * t + z * 13)); };
  const surf = (x, z) => Y(z) - hgt(x, z);

  const layout = () => {
    const r = sea.getBoundingClientRect(), dpr = Math.min(r.width < 760 ? 1.5 : 2, window.devicePixelRatio || 1);
    W = r.width; H = r.height; if (!W || !H) return;
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    line = W < 700;
    hz = H * (line ? .1 : .2); sc = Math.max(.55, Math.min(1.3, H / 680)); N = W < 760 ? 16 : 22; // moins de bandes sur mobile : plus léger
    baseW = line ? Math.min(170, W * .37) : Math.max(66, Math.min(182, W * .12));
    if (line) { gap = baseW * 1.12; per = boats.length * gap + gap * .4; cruise = Math.max(30, W * .09); speed = speed || cruise; mx = 0; Wx = W; return; }
    cruise = Math.max(22, W * .03);
    mx = Math.min(W * .1, baseW * .55); Wx = W - 2 * mx; // les bateaux restent entiers à l'écran
    table = []; let acc = 0, prev = null;
    for (let k = 0; k <= 720; k++) {
      const th = dir * k / 720 * Math.PI * 2, p = loop(th), x = p.u * Wx + mx, y = Y(p.z);
      if (prev) acc += Math.hypot(x - prev[0], y - prev[1]);
      table.push({ s: acc, th }); prev = [x, y];
    }
    per = acc; gap = Math.min(baseW * 1.18, per / (boats.length + 1));
    speed = speed || Math.max(22, W * .03);
  };
  const at = (s) => {
    s = ((s % per) + per) % per;
    let lo = 0, hi = table.length - 1;
    while (hi - lo > 1) { const m = (lo + hi) >> 1; if (table[m].s < s) lo = m; else hi = m; }
    const a = table[lo], b = table[hi], f = (s - a.s) / ((b.s - a.s) || 1);
    return loop(a.th + (b.th - a.th) * f);
  };

  // place chaque logo au plus grand possible à l'intérieur de la grand-voile (marge de 4 unités), plutôt en haut
  const probe = document.createElement("canvas").getContext("2d");
  const fitLogo = (r) => {
    const inside = (x, y) => probe.isPointInPath(P.main, x, y);
    let best = { w: 20, h: 20 / r, x: 66, y: 66 };
    for (let cy = 46; cy <= 84; cy += 2) for (let cx = 52; cx <= 84; cx += 2) {
      let lo = 4, hi = 70;
      while (hi - lo > .5) {
        const w = (lo + hi) / 2, h = w / r, m = 3, x0 = cx - w / 2 - m, x1 = cx + w / 2 + m, y0 = cy - h / 2 - m, y1 = cy + h / 2 + m;
        const ok = inside(x0, y0) && inside(x1, y0) && inside(x0, y1) && inside(x1, y1) && inside(cx, y0) && inside(x1, cy) && y1 < 95;
        if (ok) lo = w; else hi = w;
      }
      const area = lo * lo / r - (cy - 46) * .15; // à surface égale, on préfère plus haut
      if (area > best.w * best.h - (best.y - 46) * .15) best = { w: lo, h: lo / r, x: cx, y: cy };
    }
    best.w *= .97; best.h *= .97; // un peu d'air autour du logo
    return best;
  };
  const drawBoat = (b, x, z) => {
    const s = (.5 + .62 * z) * (b.lead ? (line ? 1.22 : 1.62) : 1), w = baseW * s, k = w / 120;
    const sy = surf(x, z), ang = Math.atan2(surf(x + w * .4, z) - surf(x - w * .4, z), w * .8) * .85 + Math.sin(t * 1.3 + b.i) * .025;
    const f = b.face, af = Math.max(.12, Math.abs(f));
    // reflet sombre sous la coque
    ctx.fillStyle = "rgba(40,80,115,.16)"; ctx.beginPath(); ctx.ellipse(x, sy + w * .03, w * .5 * af, w * .05, ang, 0, 6.2832); ctx.fill();
    ctx.save();
    // la coque s'enfonce : on ne dessine que ce qui dépasse de l'eau
    ctx.beginPath(); ctx.moveTo(x - w, sy - w * 2);
    ctx.lineTo(x + w, sy - w * 2);
    for (let xx = x + w; xx >= x - w; xx -= 4) ctx.lineTo(xx, surf(xx, z) + w * .025);
    ctx.closePath(); ctx.clip();
    ctx.translate(x, sy); ctx.rotate(ang); ctx.scale(k * (f < 0 ? -af : af), k); ctx.translate(-60, -112);
    ctx.fillStyle = b.lead ? "#C7DCEB" : "#F9F3EB"; ctx.fill(P.jib);
    // grand-voile aux couleurs du bateau, avec un léger dégradé de toile
    const g = ctx.createLinearGradient(43, 0, 110, 0); g.addColorStop(0, b.color); g.addColorStop(1, b.shade); ctx.fillStyle = g;
    ctx.fill(P.main);
    // logo floqué en blanc sur la voile (jamais en miroir)
    ctx.save(); ctx.clip(P.main);
    ctx.translate(68, 63); if (f < 0) ctx.scale(-1, 1);
    if (b.lead && P.cc) { ctx.scale(.13, .13); ctx.translate(-147.4, -154.6); ctx.fillStyle = "#FAFAF8"; ctx.fill(P.cc); }
    else if (b.img && b.img.complete && b.img.naturalWidth) {
      if (!b.fit) b.fit = fitLogo((b.img.naturalWidth - 20) / (b.img.naturalHeight - 20));
      const F = b.fit, pw = F.w * (b.img.naturalWidth / (b.img.naturalWidth - 20)), ph = F.h * (b.img.naturalHeight / (b.img.naturalHeight - 20)); // le PNG a 10 px de marge transparente
      ctx.imageSmoothingQuality = "high"; ctx.translate((f < 0 ? -1 : 1) * (F.x - 68), F.y - 63); ctx.drawImage(b.img, -pw / 2, -ph / 2, pw, ph);
    }
    ctx.restore();
    ctx.fillStyle = "#202020"; ctx.fillRect(39, 4, 3, 98); ctx.fillRect(40, 95.5, 72, 2.6); ctx.fill(P.hull);
    ctx.fillStyle = b.lead ? "#C7DCEB" : "#F04438"; ctx.fillRect(8, 107, 104, 3);
    ctx.restore();
    // écume le long de la coque
    ctx.strokeStyle = "rgba(255,255,255,.75)"; ctx.lineWidth = Math.max(1, w * .018); ctx.beginPath();
    for (let xx = x - w * .5 * af; xx <= x + w * .5 * af; xx += 3) { const yy = surf(xx, z) + 1; xx === x - w * .5 * af ? ctx.moveTo(xx, yy) : ctx.lineTo(xx, yy); }
    ctx.stroke();
    // zone cliquable qui suit le bateau
    b.li.style.zIndex = Math.round(z * 100);
    b.a.style.width = w + "px"; b.a.style.height = w * .95 + "px";
    b.a.style.transform = `translate(${x - w / 2}px,${sy - w * .9}px)`;
  };
  const drawWake = (b, s0, z, x0) => {
    const w = baseW * (.5 + .62 * z) * (b.lead ? (line ? 1.22 : 1.62) : 1);
    if (line) { // sillage droit derrière le bateau
      ctx.lineWidth = Math.max(1, w * .02); ctx.lineCap = "round"; ctx.strokeStyle = "rgba(255,255,255,.5)";
      for (const side of [-1, 1]) { ctx.beginPath(); for (let j = 0; j <= 14; j++) { const px = x0 - w * .45 - j * w * .07, py = surf(px, z) + 2 + side * j * w * .006; j ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.stroke(); }
      return;
    }
    ctx.lineWidth = Math.max(1, w * .02); ctx.lineCap = "round";
    for (const side of [-1, 1]) {
      ctx.beginPath(); let first = true;
      for (let j = 2; j <= 16; j++) {
        const back = s0 - j * w * .06, p = at(back), q = at(back - 2), x = p.u * Wx + mx, y0 = Y(p.z), dx = x - q.u * Wx + mx, dy = y0 - Y(q.z), n = Math.hypot(dx, dy) || 1;
        const spread = j * w * .012, px = x + (-dy / n) * spread * side, py = surf(px, p.z) + (dx / n) * spread * side * .3;
        first ? ctx.moveTo(px, py) : ctx.lineTo(px, py); first = false;
      }
      ctx.strokeStyle = "rgba(255,255,255,.45)"; ctx.stroke();
    }
  };

  const frame = (dt) => {
    if (!W) return;
    t += dt; speed += ((target && !drag ? cruise : 0) - speed) * Math.min(1, dt * 2.5); S += speed * dt;
    ctx.clearRect(0, 0, W, H);
    const sky = ctx.createLinearGradient(0, 0, 0, hz + 4); sky.addColorStop(0, "rgba(250,250,248,0)"); sky.addColorStop(1, "rgba(218,232,243,1)");
    ctx.fillStyle = sky; ctx.fillRect(0, 0, W, hz + 4);
    // positions de la flotte : le leader devant, chaque client suit son sillage
    const fleet = line ? boats.map((b, n) => {
      const s = S - n * gap, x = (((s % per) + per) % per) - gap * .7;
      b.face = b.want = 1;
      return { b, s, x, z: .8 + (n % 2 ? .05 : -.03) };
    }).sort((p, q) => p.z - q.z) : boats.map((b, n) => {
      const s = S - (n ? n + .55 : 0) * gap, p = at(s), x = p.u * Wx + mx, xa = at(s + 3).u * Wx + mx;
      if (Math.abs(xa - x) > .05) b.want = xa > x ? 1 : -1;
      b.face += ((b.want || 1) - b.face) * Math.min(1, (dt || .016) * 2.6);
      if (!dt) b.face = b.want || 1;
      return { b, s, x, z: p.z };
    }).sort((p, q) => p.z - q.z);
    let fi = 0;
    for (let k = 0; k < N; k++) {
      const z = k / (N - 1), zn = (k + 1) / (N - 1), y = Y(z), A = amp(z), c = col(z);
      const g = ctx.createLinearGradient(0, y - A, 0, y + Math.max(14, (Y(zn) - y) * 1.6));
      g.addColorStop(0, rgba(col(z, .3))); g.addColorStop(.35, rgba(col(z, .06))); g.addColorStop(1, rgba(col(z, -.04)));
      ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(0, H + 2);
      const step = Math.max(4, 10 - z * 6);
      for (let x = 0; x <= W + step; x += step) ctx.lineTo(x, y - hgt(x, z));
      ctx.lineTo(W + step, H + 2); ctx.closePath(); ctx.fill();
      // reflet de crête + moutons d'écume sur les sommets
      // reflet de crête discret, plus marqué là où la houle est forte
      ctx.lineWidth = .6 + z * 1.2;
      for (let x = 0; x <= W; x += step * 3) {
        const m = mod(x, z), a = (.1 + .3 * m * m) * (1 - z * .35); if (a < .08) continue;
        ctx.strokeStyle = `rgba(255,255,255,${a})`; ctx.beginPath(); ctx.moveTo(x, y - hgt(x, z));
        for (let xx = x + step; xx <= x + step * 3 + .1; xx += step) ctx.lineTo(xx, y - hgt(xx, z));
        ctx.stroke();
      }
      if (z > .3) { // moutons d'écume au sommet des plus belles vagues
        ctx.strokeStyle = `rgba(255,255,255,${.3 + z * .4})`; ctx.lineWidth = 1 + z * 1.8; ctx.beginPath();
        let on = false;
        for (let x = 0; x <= W; x += step) { const h = hgt(x, z); if (h > A * .72) { const yy = y - h; on ? ctx.lineTo(x, yy) : ctx.moveTo(x, yy); on = true; } else on = false; }
        ctx.stroke();
      }
      // éclats de lumière
      for (const gl of glints) if (gl.z >= z && gl.z < zn) {
        const a = Math.pow(Math.max(0, Math.sin(t * 1.7 + gl.p)), 8) * .85; if (a < .02) continue;
        const gx = gl.u * Wx + mx, gy = surf(gx, gl.z) + 2, L = (2 + 9 * gl.z) * gl.l * sc;
        ctx.strokeStyle = `rgba(255,255,255,${a})`; ctx.lineWidth = 1 + gl.z; ctx.beginPath(); ctx.moveTo(gx - L, gy); ctx.lineTo(gx + L, gy); ctx.stroke();
      }
      while (fi < fleet.length && fleet[fi].z < zn) { const f = fleet[fi++]; drawWake(f.b, f.s, f.z, f.x); drawBoat(f.b, f.x, f.z); }
    }
    while (fi < fleet.length) { const f = fleet[fi++]; drawWake(f.b, f.s, f.z, f.x); drawBoat(f.b, f.x, f.z); }
  };

  layout(); S = Math.random() * per; frame(0);
  if ("ResizeObserver" in window) new ResizeObserver(() => { layout(); frame(0); }).observe(sea);
  else addEventListener("resize", () => { layout(); frame(0); });
  // survol ou focus d'un client : la flotte ralentit puis s'arrête pour qu'on puisse cliquer
  boats.forEach((b) => { if (b.lead) return;
    b.a.addEventListener("pointerenter", () => target = 0); b.a.addEventListener("pointerleave", () => target = 1);
    b.a.addEventListener("focus", () => target = 0); b.a.addEventListener("blur", () => target = 1); });
  // glisser au doigt (ou à la souris) pour faire défiler la flotte, sans bloquer le défilement vertical
  sea.addEventListener("pointerdown", (e) => { if (!line || e.button > 0) return; drag = true; moved = false; dx0 = e.clientX; S0 = S; });
  addEventListener("pointermove", (e) => { if (!drag) return; const d = e.clientX - dx0; if (Math.abs(d) > 8) moved = true; S = S0 + d; if (rm) frame(0); }, { passive: true });
  const endDrag = () => { drag = false; };
  addEventListener("pointerup", endDrag); addEventListener("pointercancel", endDrag);
  sea.addEventListener("click", (e) => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
  const loadLogos = () => boats.forEach((b) => { if (b.img && !b.img.src) b.img.src = b.a.dataset.logo; });
  if (rm) { loadLogos(); return; }
  let raf = 0, last = 0;
  const tick = (now) => { const dt = Math.min(.05, (now - (last || now)) / 1000); last = now; frame(dt); raf = requestAnimationFrame(tick); };
  const start = () => { loadLogos(); if (!raf) { last = 0; raf = requestAnimationFrame(tick); } };
  const stop = () => { cancelAnimationFrame(raf); raf = 0; };
  let vis = !("IntersectionObserver" in window);
  if (!vis) new IntersectionObserver(([e]) => { vis = e.isIntersecting; vis ? start() : stop(); }, { rootMargin: "100px" }).observe(sea);
  else start();
  document.addEventListener("visibilitychange", () => document.hidden ? stop() : vis && start());
})();

/* Jeu « Pornic, au fil de l'eau » : chargé seulement au clic, démarre directement, plein écran en un clic */
(() => {
  const frame = document.getElementById("game-frame");
  if (!frame) return;
  const launch = document.getElementById("game-launch"), full = document.getElementById("game-full"), src = full.dataset.src;
  const html = document.documentElement;
  let ifr = null, ready = false, inView = true, pseudo = false;
  const send = (m) => { if (ifr && ifr.contentWindow) ifr.contentWindow.postMessage({ cfl: m }, "*"); };
  const play = () => { if (!ifr) return; try { ifr.focus(); ifr.contentWindow.focus(); } catch (e) {} send("start"); };
  const load = () => {
    if (ifr) return ifr;
    ifr = document.createElement("iframe");
    ifr.src = src; ifr.title = "Jeu : Pornic, au fil de l’eau";
    ifr.setAttribute("allow", "fullscreen; autoplay"); ifr.setAttribute("allowfullscreen", "");
    frame.classList.add("playing"); frame.replaceChildren(ifr);
    document.body.classList.remove("has-cursor"); // le jeu a son propre pointeur
    ifr.addEventListener("load", () => { ready = true; play(); if (!inView) send("hidden"); });
    return ifr;
  };
  // Plein écran : celui du navigateur quand il est disponible (ordinateur, Android),
  // sinon (iPhone, aperçu intégré) le jeu occupe tout l'écran de la page
  const nativeEl = () => document.fullscreenElement || document.webkitFullscreenElement;
  const isFs = () => pseudo || nativeEl() === frame;
  const notify = () => { send(isFs() ? "fs-on" : "fs-off"); if (ready) play(); };
  const setPseudo = (on) => {
    pseudo = on; frame.classList.toggle("pseudo-fs", on); html.classList.toggle("game-fs", on);
    const l = window.__lenis; if (l) on ? l.stop() : l.start();
    notify();
  };
  const enter = () => {
    load();
    const req = frame.requestFullscreen || frame.webkitRequestFullscreen;
    const canNative = req && (document.fullscreenEnabled || document.webkitFullscreenEnabled);
    if (!canNative) return setPseudo(true);
    try { const p = req.call(frame); if (p && p.catch) p.catch(() => setPseudo(true)); } catch (e) { setPseudo(true); }
  };
  const exit = () => {
    if (pseudo) return setPseudo(false);
    if (nativeEl()) (document.exitFullscreen || document.webkitExitFullscreen).call(document);
  };
  const toggle = () => (isFs() ? exit() : enter());
  launch.addEventListener("click", load);
  full.addEventListener("click", toggle);
  ["fullscreenchange", "webkitfullscreenchange"].forEach((ev) => document.addEventListener(ev, notify));
  addEventListener("keydown", (e) => { if (e.key === "Escape" && pseudo) setPseudo(false); });
  // le bouton « plein écran » du jeu passe par ici
  addEventListener("message", (e) => { if (ifr && e.source === ifr.contentWindow && e.data && e.data.cfl === "fs-toggle") toggle(); });
  // le son se coupe quand le jeu sort de l'écran (ou que l'onglet est caché) et reprend quand on revient
  const sync = () => send((inView || isFs()) && !document.hidden ? "visible" : "hidden");
  if ("IntersectionObserver" in window) new IntersectionObserver(([e]) => { inView = e.isIntersecting; sync(); }, { threshold: .2 }).observe(frame);
  document.addEventListener("visibilitychange", sync);
  // la molette sert au zoom du jeu : on évite que la page défile pendant qu'on joue
  frame.addEventListener("wheel", (e) => { if (ifr) e.stopPropagation(); }, { passive: true });
})();
