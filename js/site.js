{
  const head = document.getElementById("head");
  const burger = document.getElementById("burger");
  const nav = document.getElementById("nav");
  const setMenu = open => {
    nav.classList.toggle("open", open);
    document.documentElement.classList.toggle("menu-open", open);
    burger.setAttribute("aria-expanded", String(open));
    var nl = document.documentElement.lang === "nl";
    burger.setAttribute("aria-label", open ? (nl ? "Menu sluiten" : "Close menu") : (nl ? "Menu openen" : "Open menu"));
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
