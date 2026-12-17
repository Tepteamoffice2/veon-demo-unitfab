// Small client behaviours for the home page. Content is fully readable without any of this.
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---- models: tabs, scale, hover link between row / photo / marker ---- */
const models = document.querySelector<HTMLElement>("#models");
if (models) {
  const scale = models.querySelector<HTMLElement>("[data-scale]")!;
  const tabs = Array.from(models.querySelectorAll<HTMLButtonElement>(".tab"));
  const rows = Array.from(models.querySelectorAll<HTMLElement>(".row[data-model]"));
  const marks = Array.from(models.querySelectorAll<HTMLElement>(".mk"));
  const shots = Array.from(models.querySelectorAll<HTMLElement>(".idx__shot"));
  const panel = models.querySelector<HTMLElement>("#models-index")!;
  const capName = models.querySelector<HTMLElement>("[data-cap-name]");
  const capArea = models.querySelector<HTMLElement>("[data-cap-area]");
  let group = "life";
  let current = "";

  const setActive = (id: string) => {
    current = id;
    rows.forEach((r) => r.classList.toggle("is-active", r.dataset.model === id));
    marks.forEach((m) => m.classList.toggle("is-active", m.dataset.model === id));
    shots.forEach((s) => { s.classList.toggle("is-active", s.dataset.model === id); });
    const row = rows.find((r) => r.dataset.model === id);
    if (row && capName && capArea) {
      capName.textContent = row.querySelector(".row__name")?.textContent ?? "";
      capArea.textContent = row.querySelector(".row__meta li")?.textContent?.replace(/^Площа:\s*/, "") ?? "";
    }
  };

  const applyGroup = (g: string, immediate: boolean) => {
    group = g;
    scale.dataset.activeGroup = g;
    marks.forEach((m) => m.classList.toggle("is-out", m.dataset.group !== g));
    shots.forEach((s) => { s.hidden = s.dataset.group !== g; });
    const show = () => {
      rows.forEach((r) => { r.hidden = r.dataset.group !== g; r.classList.remove("is-leaving"); });
      const first = rows.find((r) => r.dataset.group === g)!;
      setActive(first.dataset.model!);
    };
    if (immediate || reduce) show();
    else {
      rows.filter((r) => !r.hidden).forEach((r) => r.classList.add("is-leaving"));
      window.setTimeout(show, 200);
    }
  };

  tabs.forEach((t) => {
    t.addEventListener("click", () => {
      if (t.dataset.group === group) return;
      tabs.forEach((x) => { const on = x === t; x.setAttribute("aria-selected", String(on)); x.tabIndex = on ? 0 : -1; });
      panel.setAttribute("aria-labelledby", t.id);
      applyGroup(t.dataset.group!, false);
    });
    t.addEventListener("keydown", (e) => {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      const other = tabs.find((x) => x !== t)!;
      other.focus(); other.click();
    });
  });
  rows.forEach((r) => {
    const on = () => setActive(r.dataset.model!);
    r.addEventListener("mouseenter", on);
    r.addEventListener("focusin", on);
  });
  applyGroup("life", true);
}

/* ---- timeline segment fills once when it first appears ---- */
document.querySelectorAll<HTMLElement>("[data-fill]").forEach((el) => {
  if (reduce || !("IntersectionObserver" in window)) { el.classList.add("is-filled"); return; }
  const io = new IntersectionObserver((es) => {
    es.forEach((e) => { if (e.isIntersecting) { el.classList.add("is-filled"); io.disconnect(); } });
  }, { threshold: 0.5 });
  io.observe(el);
});

/* ---- mobile sticky bar: after hero, hidden over contact ---- */
const bar = document.querySelector<HTMLElement>("[data-sbar]");
const hero = document.querySelector<HTMLElement>("#hero .hero__cta");
const contact = document.querySelector<HTMLElement>("#contact");
if (bar && hero && contact && "IntersectionObserver" in window) {
  let heroGone = false, contactSeen = false;
  const upd = () => bar.classList.toggle("is-shown", heroGone && !contactSeen);
  new IntersectionObserver((es) => { heroGone = !es[0].isIntersecting && es[0].boundingClientRect.top < 0; upd(); }).observe(hero);
  new IntersectionObserver((es) => { contactSeen = es[0].isIntersecting; upd(); }, { threshold: 0.15 }).observe(contact);
}

/* ---- mobile menu: close after choosing an anchor ---- */
const menu = document.querySelector<HTMLDetailsElement>(".menu");
menu?.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => { menu.open = false; }));
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && menu?.open) { menu.open = false; menu.querySelector("summary")?.focus(); } });

/* ---- disabled application button must not act ---- */
document.querySelectorAll<HTMLElement>(".form__submit").forEach((b) => b.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") e.preventDefault(); }));
