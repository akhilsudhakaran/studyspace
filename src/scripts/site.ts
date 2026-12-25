// All of the site's own JavaScript. Every page reads and works without it.
const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector<T>(s);
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const root = document.documentElement;

/* Theme */
const themes = $<HTMLFormElement>("#themes");
if (themes) {
  const now = $<HTMLInputElement>(`[value="${root.dataset.theme}"]`, themes);
  if (now) now.checked = true;
  themes.addEventListener("change", (e) => {
    const id = (e.target as HTMLInputElement).value;
    const apply = () => { root.dataset.theme = id; };
    if (document.startViewTransition && !calm) document.startViewTransition(apply); else apply();
    try { localStorage.setItem("theme", id); } catch { /* private mode: the choice lasts for this page */ }
  });
}

/* Staircase: the mark climbs to the class you pick */
const stairs = $<HTMLFormElement>("#stairs");
if (stairs) {
  const steps = [...stairs.querySelectorAll<HTMLElement>(".step")];
  const box = $(".steps", stairs)!;
  const climber = $(".climber", stairs)!;
  const picked = () => steps.findIndex((s) => $<HTMLInputElement>("input", s)!.checked);
  let at = calm ? picked() : 0;
  let run = 0;
  // How far below the top of its box each shape is at the middle, in step widths.
  const dip: Record<string, number> = { "s-fold": 0.25, "s-quarter": 0.13, "s-quarter-r": 0.13, "s-step": 0.33, "s-notch": 0.3 };
  const spot = (i: number) => {
    const s = steps[i], w = s.offsetWidth;
    const shape = [...$(".block", s)!.classList].find((c) => c.startsWith("s-"))!;
    return { x: s.offsetLeft + w / 2 - climber.offsetWidth / 2, y: s.offsetHeight - w * (dip[shape] ?? 0) + 2 };
  };
  const css = (p: { x: number; y: number }) => `translate(${p.x}px, ${-p.y}px)`;
  const place = () => { climber.style.transform = css(spot(at)); };
  const climb = async () => {
    const mine = ++run;
    const goal = picked();
    while (at !== goal && mine === run) {
      const from = spot(at);
      at += Math.sign(goal - at);
      const to = spot(at);
      const top = { x: (from.x + to.x) / 2, y: Math.max(from.y, to.y) + 34 };
      place();
      if (!calm) await climber.animate([{ transform: css(from) }, { transform: css(top), easing: "ease-in" }, { transform: css(to) }], { duration: 170, easing: "ease-out" }).finished;
    }
  };
  const answer = () => {
    const input = $<HTMLInputElement>("input:checked", stairs)!;
    $("[data-who]", stairs)!.textContent = input.dataset.label!;
    const link = $<HTMLAnchorElement>("[data-enquire]", stairs)!;
    link.href = `${link.pathname}?class=${encodeURIComponent(input.value)}#enquire`;
  };
  stairs.addEventListener("change", () => { answer(); void climb(); });
  stairs.addEventListener("submit", (e) => e.preventDefault());
  new ResizeObserver(place).observe(box);
  answer();
  setTimeout(() => { place(); climber.classList.add("on"); void climb(); }, calm ? 0 : 1300);
}

/* Enquiry form: writes the message, then opens WhatsApp or email, or posts it if a form service is set */
const form = $<HTMLFormElement>("[data-enquiry]");
if (form) {
  const prefill = (q: URLSearchParams) => {
    for (const key of ["class", "course"]) {
      const field = form.elements.namedItem(key) as HTMLSelectElement;
      if (q.has(key) && [...field.options].some((o) => o.value === q.get(key))) field.value = q.get(key)!;
    }
  };
  prefill(new URLSearchParams(location.search));
  document.addEventListener("click", (e) => {
    const a = (e.target as Element).closest<HTMLAnchorElement>('a[href^="?course="]');
    if (!a) return;
    e.preventDefault();
    prefill(new URL(a.href).searchParams);
    form.scrollIntoView({ block: "center" });
    (form.elements.namedItem("student") as HTMLInputElement).focus({ preventScroll: true });
  });
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const data = new FormData(form);
    if (data.get("website")) return; // filled only by bots
    const label = (n: string) => { const s = form.elements.namedItem(n) as HTMLSelectElement; return s.value ? s.selectedOptions[0].text : ""; };
    const lines = [
      ["Student", data.get("student")], ["Class", label("class")], ["Course", label("course")], ["Parent’s contact", data.get("phone")],
      ["Email", data.get("email")], ["Place", data.get("place")], ["Message", data.get("message")],
    ].filter(([, v]) => String(v ?? "").trim()).map(([k, v]) => `${k}: ${v}`);
    const text = ["Hello Study Space, I would like to enquire about tuition.", "", ...lines].join("\n");
    const say = $(".form-status", form)!;
    const { whatsapp, email, endpoint } = form.dataset;
    const how = (e.submitter as HTMLButtonElement | null)?.value || (endpoint ? "send" : "whatsapp");
    if (how === "send") {
      say.textContent = "Sending…";
      data.delete("website");
      try {
        const r = await fetch(endpoint!, { method: "POST", body: data, headers: { Accept: "application/json" } });
        if (!r.ok) throw new Error(String(r.status));
        form.reset();
        say.textContent = "Thank you. We have your enquiry and will call you back.";
      } catch {
        say.textContent = "That did not go through. Please use WhatsApp or email instead; your details are still here.";
      }
    } else if (how === "email") {
      location.href = `mailto:${email}?subject=${encodeURIComponent("Tuition enquiry")}&body=${encodeURIComponent(text)}`;
      say.textContent = "Your email app should open with the enquiry written. Press send there to finish.";
    } else {
      window.open(`https://wa.me/${whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
      say.textContent = "WhatsApp should open with the enquiry written. Press send there to finish.";
    }
  });
}

/* The map loads only when asked for: it weighs more than the rest of the page */
$("[data-map]")?.addEventListener("click", (e) => {
  const b = e.currentTarget as HTMLElement;
  const f = Object.assign(document.createElement("iframe"), { src: b.dataset.map!, title: "Map showing Study Space", allowFullscreen: true });
  b.replaceWith(f);
});

/* Blog search: the index is split into small pieces and fetched as you type, so it stays quick with thousands of posts */
const box = $<HTMLInputElement>("[data-search]");
if (box) {
  const list = $("[data-results]")!, count = $("[data-count]")!;
  let engine: any, ticket = 0;
  const load = async () => (engine ??= await import(/* @vite-ignore */ new URL("/pagefind/pagefind.js", location.href).href));
  box.addEventListener("focus", () => void load().catch(() => {}), { once: true });
  const search = async () => {
    const q = box.value.trim(), mine = ++ticket;
    if (q.length < 2) { list.replaceChildren(); count.textContent = ""; return; }
    await new Promise((r) => setTimeout(r, 160));
    if (mine !== ticket) return;
    try {
      const found = (await (await load()).search(q)).results;
      const top = await Promise.all(found.slice(0, 8).map((r: any) => r.data()));
      if (mine !== ticket) return;
      count.textContent = found.length ? `${found.length} ${found.length === 1 ? "article" : "articles"} for “${q}”` : `Nothing found for “${q}”. Try a class, subject or board.`;
      list.replaceChildren(...top.map((d: any) => {
        const li = document.createElement("li"), a = document.createElement("a"), p = document.createElement("p");
        a.href = d.url; a.textContent = d.meta.title; p.innerHTML = d.excerpt; // Pagefind escapes excerpts; it adds only <mark>
        li.append(a, p); return li;
      }));
    } catch { count.textContent = "Search could not load. Please check your connection."; }
  };
  box.addEventListener("input", () => void search());
  const q = new URLSearchParams(location.search).get("q");
  if (q) { box.value = q; void search(); }
}

/* Google Analytics, on the live domain only and after the page has settled */
if (/(^|\.)mystudyspace\.org$/.test(location.hostname)) {
  const start = () => {
    const id = document.body.dataset.ga!, w = window as any;
    w.dataLayer = w.dataLayer || [];
    w.gtag = function () { w.dataLayer.push(arguments); };
    w.gtag("js", new Date()); w.gtag("config", id);
    document.head.append(Object.assign(document.createElement("script"), { async: true, src: `https://www.googletagmanager.com/gtag/js?id=${id}` }));
  };
  if ("requestIdleCallback" in window) requestIdleCallback(start, { timeout: 4000 }); else setTimeout(start, 2000);
}
