// The register includes earlier registrations of the same name. Keep one
// row per Electoral Commission reference, even when profiles are shared.
export function registrationView(el, sourceLink) {
  const panel = el("details", { className: "pm-local-results pm-uk-register" },
    el("summary", {}, "Browse UK party registrations · 26 December 2026"));
  const body = el("div", {}, "Loading register…");
  panel.append(body);
  panel.addEventListener("toggle", async function load() {
    if (!panel.open) return;
    panel.removeEventListener("toggle", load);
    try {
      const { registrations } = await import("./uk-register.js");
      const filter = (label, choices) => el("select", { "aria-label": label },
        choices.map(value => el("option", {}, value)));
      const status = filter("Registration status", ["Registered", "Deregistered", "All statuses"]);
      const area = filter("Register", ["All registers", "Great Britain", "Northern Ireland", "Minor party"]);
      const query = el("input", { type: "search", placeholder: "Party, ballot description or ID", "aria-label": "Find a UK registration" });
      const count = el("div", { "aria-live": "polite" });
      const rows = el("tbody", {});
      const scroll = el("div", { className: "pm-council-scroll" },
        el("table", { "aria-label": "UK party registrations" },
          el("thead", {}, el("tr", {}, ["Party", "Area", "Registered", "Deregistered"].map(t => el("th", { scope: "col" }, t)))), rows));
      const normalize = s => s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().replace(/[^a-z0-9]/g, "");
      const index = registrations.map(r => normalize([r.id, r.name, ...r.labels].join(" ")));
      function render() {
        const key = normalize(query.value);
        const visible = registrations.filter((r, i) =>
          (status.selectedIndex === 2 || Boolean(r.ended) === (status.selectedIndex === 1)) &&
          (!area.selectedIndex || r.register === area.value) && index[i].includes(key));
        count.textContent = visible.length.toLocaleString("en") + " of " + registrations.length.toLocaleString("en") + " registrations";
        rows.replaceChildren(...visible.map(r => el("tr", {},
          el("th", { scope: "row" }, r.name, " ", sourceLink("https://search.electoralcommission.org.uk/api/pdf/Registrations/" + r.id, r.id),
            r.labels.length ? el("details", {}, el("summary", {}, "Other names and descriptions"), r.labels.join(" · ")) : null,
            r.emblems.length ? el("details", {}, el("summary", {}, "Ballot emblems (online)"),
              r.emblems.map(([id, date], i) => el("div", {},
                sourceLink("https://search.electoralcommission.org.uk/Api/Registrations/Emblems/" + id,
                  "Emblem " + (i + 1) + (date ? " · approved " + date : ""))))) : null),
          el("td", {}, [r.register === "Minor party" ? "Minor party" : "", ...r.areas].filter(Boolean).join(", ") || r.register),
          el("td", {}, r.approved), el("td", {}, r.ended || "—"))));
        scroll.scrollTop = 0;
      }
      status.addEventListener("change", render);
      area.addEventListener("change", render);
      query.addEventListener("input", render);
      body.replaceChildren(el("p", {}, "Electoral Commission records. Registration dates can differ from founding and dissolution dates."),
        status, area, query, count, scroll);
      render();
    } catch {
      body.textContent = "Could not load the register. Close and reopen to retry.";
      panel.addEventListener("toggle", load);
    }
  });
  return panel;
}
