// Keeps the WhatsApp and email links filled with whatever is in the form.
// Other parts of a page fill the form with: document.dispatchEvent(new CustomEvent("ask", { detail: { class: "5" } }))
const form = document.querySelector<HTMLFormElement>("[data-ask]");
if (form) {
  const field = (n: string) => form.elements.namedItem(n) as HTMLInputElement | HTMLSelectElement;
  const text = (n: string) => { const f = field(n); return f instanceof HTMLSelectElement ? (f.value ? f.selectedOptions[0].text : "") : f.value.trim(); };
  const links = [...form.querySelectorAll<HTMLAnchorElement>("[data-wa], [data-mail]")];
  const write = () => {
    const rows = [["Student", "student"], ["Class", "class"], ["Course", "course"], ["Parent’s contact", "phone"], ["Place", "place"], ["Message", "message"]]
      .map(([k, n]) => [k, text(n)]).filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`);
    const body = encodeURIComponent(["Hello Study Space, I would like to enquire about tuition.", "", ...rows].join("\n"));
    links[0].href = `https://wa.me/${form.dataset.number}?text=${body}`;
    links[1].href = `mailto:${form.dataset.email}?subject=${encodeURIComponent("Tuition enquiry")}&body=${body}`;
  };
  form.addEventListener("input", write);
  form.addEventListener("submit", (e) => { e.preventDefault(); if (form.reportValidity()) links[0].click(); });
  links.forEach((a) => a.addEventListener("click", (e) => { if (!form.reportValidity()) e.preventDefault(); }));
  document.addEventListener("ask", (e) => {
    for (const [k, v] of Object.entries((e as CustomEvent<Record<string, string>>).detail)) field(k).value = v;
    write();
  });
  write();
}
export {};
