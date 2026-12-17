{
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const PROJECTS = [ {
    cls: "p-beet",
    side: "proj--r",
    title: "Beethoven Summit",
    kind: "Eventbeelden: motion design en grafisch ontwerp",
    desc: "De beelden voor een evenement over chip-talent: presentaties, plattegrond, menukaart en een animatie op de achtergrond.",
    media: "assets/work/beethoven.mp4",
    alt: "Het Beethoven-logo op een groene achtergrond met printplaatlijnen",
    strip: true,
    pos: "0% 50%",
    gallery: [ "assets/work/beethoven-plattegrond.jpg", "assets/work/beethoven-netpresenter-1.jpg", "assets/work/beethoven-netpresenter-2.jpg", "assets/work/beethoven-menukaart.jpg" ]
  }, {
    cls: "p-crys",
    side: "proj--l",
    title: "Crystalloids promo",
    kind: "Promovideo van 45 seconden",
    desc: "Een korte promovideo voor Crystalloids, met geanimeerde tekst en lijnen.",
    media: "assets/work/crystalloids.mp4",
    alt: "Het Crystalloids-logo met de tekst Build your future. Build with Crystalloids."
  }, {
    cls: "p-regen",
    side: "proj--r",
    title: "De Regentessekamer",
    kind: "Websiteontwerp, een make-over",
    desc: "Een nieuw ontwerp voor de website van De Regentessekamer in Delft. Sleep de schuif om de oude en de nieuwe site te vergelijken.",
    before: "assets/work/regentessekamer-oud.jpg",
    after: "assets/work/regentessekamer-nieuw.jpg",
    media: "assets/work/regentessekamer.jpg",
    alt: "Bovenkant van de nieuwe website van De Regentessekamer",
    gallery: [ "assets/work/regentessekamer-nieuw.jpg", "assets/work/regentessekamer-oud.jpg" ]
  }, {
    cls: "p-sdv",
    side: "proj--l",
    title: "SDV Hackathon 2026",
    kind: "Logo-animatie van 20 seconden",
    desc: "Een geanimeerd logo voor de Eclipse SDV Hackathon in Friedrichshafen, waarbij de lijnen zich opbouwen in neon.",
    media: "assets/work/sdv-hackathon.mp4",
    alt: "Het geanimeerde logo van de SDV Hackathon 2026"
  }, {
    cls: "p-light",
    side: "proj--r proj--embed",
    title: "Opbouwhandleiding Pop-Up Lightbox",
    kind: "Interactieve 3D-handleiding",
    desc: "Een handleiding voor lichtbanner.nl die stap voor stap laat zien hoe je de opvouwbare lightbox opbouwt. Klik door de stappen en sleep om het model te draaien.",
    embed: "assets/work/lightbox-opbouw.html",
    embedTitle: "Interactieve 3D-opbouwhandleiding van de Pop-Up Lightbox",
    media: "assets/work/lightbox-opbouw.jpg",
    alt: "Een 3D-model van de opgebouwde lightbox met verlichte lichtbanner.nl-print, bij de laatste stap Stroom aan",
    link: "assets/work/lightbox-opbouw.html",
    linkLabel: "Open de interactieve handleiding",
    idea: [ "Ik maakte deze handleiding tijdens mijn stage bij Studio Convex, voor lichtbanner.nl. Het doel: laten zien hoe je de opvouwbare Pop-Up Lightbox opbouwt, van de trolley tot een verlichte print." ],
    process: [ "Ik bouwde het model en de animaties in three.js. De 15 stappen zijn gebaseerd op foto\u2019s van de echte opbouw. Met Terug en Volgende loop je door de stappen, en door te slepen draai je de camera rond het model." ],
    result: []
  } ];
  const el = (tag, cls, text) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text) e.textContent = text;
    return e;
  };
  const media = (src, alt, opts = {}) => {
    let m;
    if (/\.mp4$/i.test(src)) {
      m = document.createElement("video");
      m.muted = true;
      m.loop = true;
      m.playsInline = true;
      m.preload = "metadata";
      m.setAttribute("muted", "");
      m.setAttribute("playsinline", "");
      m.poster = src.replace(/\.mp4$/i, ".jpg");
      m.setAttribute("aria-label", alt);
      if (opts.controls) {
        m.controls = true;
        if (!reduce) m.autoplay = true;
      }
      m.src = src;
    } else {
      m = document.createElement("img");
      m.src = src;
      m.alt = alt;
      m.loading = "lazy";
      m.decoding = "async";
    }
    return m;
  };
  const knobSvg = '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 5 2 10l5 5M13 5l5 5-5 5"/></svg>';
  const slider = p => {
    const ba = el("div", "ba");
    const b = el("img");
    b.src = p.before;
    b.alt = "De oude website van De Regentessekamer";
    const a = el("img", "ba-a");
    a.src = p.after;
    a.alt = "De nieuwe website van De Regentessekamer";
    const input = el("input");
    input.type = "range";
    input.min = 0;
    input.max = 100;
    input.value = 50;
    input.setAttribute("aria-label", "Vergelijk de oude en de nieuwe website");
    input.setAttribute("aria-valuetext", "Midden");
    const line = el("div", "ba-line");
    const knob = el("span", "knob");
    knob.innerHTML = knobSvg;
    line.appendChild(knob);
    ba.append(b, a, el("span", "ba-tag ba-tag-b", "Voor"), el("span", "ba-tag ba-tag-a", "Na"), input, line);
    input.addEventListener("input", () => {
      ba.style.setProperty("--pos", input.value + "%");
      input.setAttribute("aria-valuetext", input.value < 15 ? "Vooral de nieuwe site" : input.value > 85 ? "Vooral de oude site" : input.value + " procent");
    });
    return ba;
  };
  const box = document.getElementById("projects");
  PROJECTS.forEach((p, i) => {
    const sec = el("article", `proj ${p.cls} ${p.side} ${p.before ? "proj--split" : p.embed ? "" : "proj--bleed"}`);
    sec.setAttribute("aria-labelledby", "proj-" + i);
    const wrap = el("div", "wrap"), grid = el("div", "proj__grid");
    const mbox = el("div", "proj__media frame");
    if (p.embed) {
      const f = el("iframe");
      f.src = p.embed;
      f.title = p.embedTitle || p.title;
      f.loading = "lazy";
      f.setAttribute("sandbox", "allow-scripts allow-same-origin");
      mbox.appendChild(f);
    } else mbox.appendChild(p.before ? slider(p) : media(p.media, p.alt));
    if (p.pos) mbox.firstChild.style.objectPosition = p.pos;
    const text = el("div", "proj__text");
    const h = el("h2", "", p.title);
    h.id = "proj-" + i;
    const btn = el("button", "btn btn-white", "Lees meer");
    btn.type = "button";
    btn.setAttribute("aria-haspopup", "dialog");
    btn.setAttribute("aria-describedby", "proj-" + i);
    btn.addEventListener("click", () => openProject(p, btn));
    text.append(h, el("p", "proj__kind", p.kind), el("p", "", p.desc));
    if (p.embed && p.link) {
      const acts = el("div", "proj__acts");
      const open = el("a", "btn btn-line", p.linkLabel || "Open op volledig scherm");
      open.href = p.link;
      open.target = "_blank";
      open.rel = "noopener";
      open.appendChild(el("span", "sr", " (opent in nieuw tabblad)"));
      acts.append(btn, open);
      text.appendChild(acts);
    } else text.appendChild(btn);
    grid.append(mbox, text);
    wrap.appendChild(grid);
    if (p.strip && p.gallery) {
      const strip = el("ul", "proj__strip");
      p.gallery.forEach((g, n) => {
        const li = el("li");
        li.appendChild(media(g, `${p.title}, beeld ${n + 2}`));
        strip.appendChild(li);
      });
      wrap.appendChild(strip);
    }
    sec.appendChild(wrap);
    box.insertBefore(sec, document.getElementById("meer-werk"));
  });
  const MORE = Array.isArray(window.MEER_WERK) ? window.MEER_WERK.filter(m => m && m.title && m.media) : [];
  const moreDlg = document.getElementById("more-dlg");
  const mosaic = document.getElementById("mosaic");
  const openMore = document.getElementById("open-more");
  if (!MORE.length) document.getElementById("meer-werk").hidden = true;
  MORE.forEach(m => {
    const li = el("li");
    const art = el("article", "piece");
    const fr = el("div", "frame");
    const thumb = /\.mp4$/i.test(m.media) ? m.media.replace(/\.mp4$/i, ".jpg") : m.media;
    const img = el("img", "piece__img" + (m.logo ? " piece__logo" : m.contain ? " piece__contain" : ""));
    img.src = thumb;
    img.alt = "";
    img.loading = "lazy";
    img.decoding = "async";
    fr.appendChild(img);
    const h = el("h3");
    const b = el("button", "piece__btn", m.title);
    b.type = "button";
    b.setAttribute("aria-haspopup", "dialog");
    b.addEventListener("click", () => openProject(m, b, true));
    h.appendChild(b);
    art.append(fr, h);
    if (m.kind) art.appendChild(el("p", "piece__kind", m.kind));
    li.appendChild(art);
    mosaic.appendChild(li);
  });
  let moreTrigger = null;
  openMore.addEventListener("click", () => {
    moreTrigger = openMore;
    moreDlg.showModal();
    moreDlg.querySelector(".dlg__scroll").scrollTop = 0;
    document.documentElement.classList.add("locked");
  });
  moreDlg.querySelector("[data-close]").addEventListener("click", () => moreDlg.close());
  moreDlg.addEventListener("click", e => {
    if (e.target === moreDlg) moreDlg.close();
  });
  moreDlg.addEventListener("close", () => {
    if (!document.getElementById("dlg").open) document.documentElement.classList.remove("locked");
    moreTrigger?.focus({
      preventScroll: true
    });
  });
  const cards = [ ...box.children ];
  const headH = () => document.querySelector(".head").offsetHeight;
  const fitStack = () => {
    const room = window.innerHeight - headH();
    cards.forEach(c => {
      const h = c.offsetHeight;
      c.style.setProperty("--stick", (h > room ? headH() + room - h : headH()) + "px");
    });
  };
  fitStack();
  window.addEventListener("resize", fitStack);
  window.addEventListener("load", fitStack);
  const vids = [ ...document.querySelectorAll(".proj__media video") ];
  if (reduce) vids.forEach(v => {
    v.controls = true;
  }); else {
    const checkVids = () => {
      vids.forEach(v => {
        const card = v.closest(".proj"), next = card.nextElementSibling;
        const r = v.getBoundingClientRect();
        const coverTop = next ? Math.min(next.getBoundingClientRect().top, window.innerHeight) : window.innerHeight;
        const seen = Math.min(r.bottom, coverTop) - Math.max(r.top, headH());
        if (seen > r.height * .45) {
          if (v.paused) v.play()?.catch(() => {});
        } else if (!v.paused) v.pause();
      });
    };
    let vt = false;
    window.addEventListener("scroll", () => {
      if (!vt) {
        vt = true;
        requestAnimationFrame(() => {
          vt = false;
          checkVids();
        });
      }
    }, {
      passive: true
    });
    checkVids();
  }
  const hv = document.getElementById("hero-video");
  if (reduce) hv.controls = true; else hv.play()?.catch(() => {});
  const links = [ ...document.querySelectorAll(".nav a") ];
  const targets = links.map(a => document.querySelector(a.getAttribute("href")));
  const setActive = () => {
    const y = window.innerHeight * .35;
    let cur = -1;
    targets.forEach((t, i) => {
      if (t && t.getBoundingClientRect().top <= y) cur = i;
    });
    links.forEach((a, i) => {
      a.classList.toggle("is-active", i === cur);
      if (i === cur) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
    });
  };
  window.addEventListener("scroll", () => requestAnimationFrame(setActive), {
    passive: true
  });
  setActive();
  const dlg = document.getElementById("dlg");
  const q = s => dlg.querySelector(s);
  let lastTrigger = null;
  const fill = (node, paras, hint) => {
    node.textContent = "";
    if (paras && paras.length) paras.forEach(t => node.appendChild(el("p", "", t))); else node.appendChild(el("p", "todo", `[plek voor tekst: ${hint}]`));
  };
  function showDlg() {
    if (typeof dlg.showModal === "function") dlg.showModal(); else dlg.setAttribute("open", "");
    q(".dlg__scroll").scrollTop = 0;
    document.documentElement.classList.add("locked");
    vids.forEach(v => v.pause());
  }
  function openProject(p, trigger, fromMore) {
    lastTrigger = trigger;
    q("#dlg-title").textContent = p.title;
    const projSec = trigger.closest(".proj");
    dlg.style.setProperty("--dlg-bg", projSec ? getComputedStyle(projSec).getPropertyValue("--bg") : "var(--blue)");
    q("[data-back]").hidden = !fromMore;
    const hero = q("[data-hero]");
    hero.textContent = "";
    const lnk = q("[data-link]");
    lnk.textContent = "";
    lnk.hidden = !p.link;
    if (p.link) {
      const label = p.linkLabel || "Bekijk het project";
      const a = el("a", "btn", label);
      a.href = p.link;
      a.target = "_blank";
      a.rel = "noopener";
      a.appendChild(el("span", "sr", " (opent in nieuw tabblad)"));
      lnk.appendChild(a);
      const ha = el("a");
      ha.href = p.link;
      ha.target = "_blank";
      ha.rel = "noopener";
      ha.setAttribute("aria-label", `${label} (opent in nieuw tabblad)`);
      ha.appendChild(media(p.media, p.alt, {
        controls: true
      }));
      hero.appendChild(ha);
    } else hero.appendChild(media(p.media, p.alt, {
      controls: true
    }));
    q("[data-kind]").textContent = p.kind || "";
    q("[data-desc]").textContent = "";
    if (p.desc) q("[data-desc]").appendChild(el("p", "", p.desc));
    fill(q("[data-idea]"), p.idea, "wat was de opdracht en voor wie maakte je het?");
    fill(q("[data-process]"), p.process, "hoe pakte je het aan en welke software gebruikte je?");
    fill(q("[data-result]"), p.result, "wat is het geworden en wat vond de opdrachtgever ervan?");
    const gal = q("[data-gallery]");
    gal.textContent = "";
    (p.gallery || []).forEach((g, n) => {
      const li = el("li");
      li.appendChild(media(g, `${p.title}, beeld ${n + 2}`));
      gal.appendChild(li);
    });
    gal.hidden = !(p.gallery && p.gallery.length);
    showDlg();
  }
  q("[data-close]").addEventListener("click", () => {
    dlg.close();
    if (!q("[data-back]").hidden) moreDlg.close();
  });
  q("[data-back]").addEventListener("click", () => dlg.close());
  dlg.addEventListener("click", e => {
    if (e.target === dlg) dlg.close();
  });
  dlg.addEventListener("close", () => {
    if (!moreDlg.open) document.documentElement.classList.remove("locked");
    q("[data-hero] video")?.pause();
    q("[data-hero]").textContent = "";
    lastTrigger?.focus({
      preventScroll: true
    });
  });
}
