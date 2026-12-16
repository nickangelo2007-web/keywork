{
  const head = document.getElementById("head");
  const burger = document.getElementById("burger");
  const nav = document.getElementById("nav");
  const setMenu = open => {
    nav.classList.toggle("open", open);
    document.documentElement.classList.toggle("menu-open", open);
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    if (open) nav.querySelector("a").focus();
  };
  burger.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
  nav.addEventListener("click", e => {
    if (e.target.closest("a")) setMenu(false);
  });
  document.addEventListener("keydown", e => {
    if (!nav.classList.contains("open")) return;
    if (e.key === "Escape") {
      setMenu(false);
      burger.focus();
      return;
    }
    if (e.key === "Tab") {
      const items = [ burger, ...nav.querySelectorAll("a") ];
      const i = items.indexOf(document.activeElement);
      const next = e.shiftKey ? i <= 0 ? items.length - 1 : i - 1 : i === items.length - 1 || i === -1 ? 0 : i + 1;
      e.preventDefault();
      items[next].focus();
    }
  });
  matchMedia("(min-width: 881px)").addEventListener("change", e => {
    if (e.matches) setMenu(false);
  });
  const onScroll = () => head.classList.toggle("scrolled", scrollY > 4);
  addEventListener("scroll", onScroll, {
    passive: true
  });
  onScroll();
  const sliders = document.querySelectorAll("[data-ba]");
  sliders.forEach(ba => {
    const input = ba.querySelector("input");
    const scrollers = ba.querySelectorAll(".ph.scroll");
    if (scrollers.length) {
      const tb = ba.querySelector(".tag-b");
      if (tb) tb.insertAdjacentHTML("beforeend", ' <span class="hint">· scroll</span>');
      ba.addEventListener("wheel", e => {
        const L = [ ...scrollers ].reduce((m, x) => x.scrollHeight > m.scrollHeight ? x : m), max = L.scrollHeight - L.clientHeight;
        if (e.deltaY < 0 && L.scrollTop > 0 || e.deltaY > 0 && L.scrollTop < max) {
          e.preventDefault();
          scrollers.forEach(x => {
            x.scrollTop += e.deltaY;
          });
        }
      }, {
        passive: false
      });
    }
    const set = v => ba.style.setProperty("--pos", v + "%");
    input.addEventListener("input", () => set(input.value));
    set(input.value);
    const name = input.getAttribute("aria-label").replace(/^Compare before and after of /, "");
    const tog = document.createElement("div");
    tog.className = "ba-toggle";
    tog.setAttribute("role", "group");
    tog.setAttribute("aria-label", "Show " + name);
    tog.innerHTML = '<button type="button" aria-pressed="true">Before</button><button type="button" aria-pressed="false">After</button>';
    const [bBefore, bAfter] = tog.querySelectorAll("button");
    const show = after => {
      ba.classList.toggle("is-after", after);
      bBefore.setAttribute("aria-pressed", String(!after));
      bAfter.setAttribute("aria-pressed", String(after));
    };
    bBefore.addEventListener("click", () => show(false));
    bAfter.addEventListener("click", () => show(true));
    ba.closest(".frame").after(tog);
  });
  const mbar = document.getElementById("mbar");
  if ("IntersectionObserver" in window) {
    const seen = new Map;
    const hero = document.querySelector(".hero");
    const ends = [ document.getElementById("contact"), document.querySelector(".foot") ];
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => seen.set(en.target, en.isIntersecting));
      const show = seen.get(hero) === false && !ends.some(el => seen.get(el));
      mbar.classList.toggle("show", show);
    });
    [ hero, ...ends ].forEach(el => io.observe(el));
  }
  const nudge = document.querySelector("[data-nudge]");
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (nudge && !calm) {
    const input = nudge.querySelector("input");
    let start = null, touched = false;
    input.addEventListener("pointerdown", () => {
      touched = true;
    });
    input.addEventListener("keydown", () => {
      touched = true;
    });
    const step = t => {
      if (touched) return;
      if (start === null) start = t;
      const p = Math.min((t - start) / 1400, 1);
      const v = 50 - 14 * Math.sin(p * Math.PI);
      input.value = v;
      nudge.style.setProperty("--pos", v + "%");
      if (p < 1) requestAnimationFrame(step);
    };
    setTimeout(() => requestAnimationFrame(step), 900);
  }
  const copy = document.getElementById("copy");
  const copied = document.getElementById("copied");
  copy.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText("nickangelo2007@gmail.com");
      copied.textContent = "Address copied.";
    } catch (err) {
      copied.textContent = "Copying did not work here. The address is nickangelo2007@gmail.com";
    }
  });
}

const pv = document.getElementById("privacy");
if (pv && pv.showModal) {
  document.querySelectorAll(".pv-open").forEach(a => a.addEventListener("click", e => {
    e.preventDefault();
    pv.showModal();
  }));
  pv.querySelector(".pv-x").addEventListener("click", () => pv.close());
  pv.addEventListener("click", e => { if (e.target === pv) pv.close(); });
}
