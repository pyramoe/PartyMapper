import { assemblyOf, isAssembly, roleIn } from './assemblies.js';
import { registrationView } from './uk-registration-view.js';
import { coalitionLabel } from './coalitions.js';
import { regionalFocus } from './regional.js';
import { sanitizeLogoSVG } from './svg-sanitize.js';
import { preferredLogo, logoBackground, logoBackgroundMode, contrastingInk, logoLabel, presentCatalogLogo } from './logo-style.js';
import { displayColor } from "./state.js";
import { internationalForLabel } from './internationals.js';
import { ideologiesOf, ideologyOrigin, namedIdeology, splitIdeologies } from './ideologies.js';
import { partySeats } from './autofill.js';
import { partyIndex } from './party-search.js';
import { currentRoster } from './ruling-list.js';

const OWN_LOGO = /^data:image\/(?:png|jpeg|webp|gif|svg\+xml)[;,]/i;

const array = (value) => Array.isArray(value) ? value : value ? [value] : [];
const distinct = (items) => [...new Set(items.filter(Boolean))];
const textValues = (value) => array(value).map((item) => typeof item === "string" ? item : item?.label ?? item?.name ?? item?.title ?? item?.id).filter(Boolean);

export function normalizeSearch(value) {
  return String(value ?? "").normalize("NFKD").toLowerCase().replace(/\p{M}/gu, "")
    .replace(/[øłđıß]/g, (letter) => ({ ø: "o", ł: "l", đ: "d", ı: "i", ß: "ss" })[letter])
    .replace(/[’']/g, "").replace(/[^\p{L}\p{N}]+/gu, " ").trim();
}

async function readPartyLogo(file) {
  if (!file || file.size > 768 * 1024) throw new Error("Choose a logo smaller than 768 KB.");
  if (file.type === "image/svg+xml" || /\.svg$/i.test(file.name)) {
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(sanitizeLogoSVG(await file.text()));
  }
  const signatures = {
    "image/png": (bytes) => [137, 80, 78, 71, 13, 10, 26, 10].every((value, i) => bytes[i] === value),
    "image/jpeg": (bytes) => bytes[0] === 255 && bytes[1] === 216 && bytes[2] === 255,
    "image/webp": (bytes) => String.fromCharCode(...bytes.slice(0, 4)) === "RIFF" && String.fromCharCode(...bytes.slice(8, 12)) === "WEBP",
    "image/gif": (bytes) => ["GIF87a", "GIF89a"].includes(String.fromCharCode(...bytes.slice(0, 6))),
  };
  const bytes = new Uint8Array(await file.slice(0, 12).arrayBuffer());
  const mime = Object.keys(signatures).find((type) => signatures[type](bytes));
  if (!mime) throw new Error("Choose an SVG, PNG, JPEG, WebP or GIF logo.");
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.addEventListener("load", () => {
      const image = new Image();
      image.addEventListener("load", () => {
        if (image.width * image.height > 16_000_000) {
          reject(new Error("This logo has too many pixels."));
        } else {
          resolve(reader.result);
        }
      });
      image.addEventListener("error", () => reject(new Error("This image could not be decoded.")));
      image.src = reader.result;
    });
    reader.addEventListener("error", () => reject(new Error("This image could not be read.")));
    reader.readAsDataURL(new Blob([file], { type: mime }));
  });
}


const collator = new Intl.Collator(undefined, { sensitivity: "base", numeric: true });
const digitOrNull = (value) => value === "" || value == null ? null : Number(value);
const byNewest = (first, second) => String(second.date ?? "").localeCompare(String(first.date ?? ""));
const partyName = (party) => party.nativeName || party.englishName || party.abbreviation || party.id;
const englishSubtitle = (party) => {
  const english = party?.englishName?.trim();
  const primary = partyName(party);
  return english && english.toLowerCase() !== primary.toLowerCase() ? english : null;
};

// The abbreviation is left out when the title or the English name already shows it.
const nameKey = (value) => String(value ?? "").normalize("NFKD").toLowerCase().replace(/[^\p{L}\p{N}+]/gu, "");
const shortNames = (party) => {
  const english = englishSubtitle(party);
  const short = nameKey(party.abbreviation);
  const shown = [partyName(party), english, english?.split(/ [(–]/)[0]].some((name) => nameKey(name) === short);
  return [shown ? null : party.abbreviation, english];
};
const validColor = (value, fallback = "#627396") => /^#[0-9a-f]{6}$/i.test(value ?? "") ? value : fallback;
const usableLogo = (value) => typeof value === "string" && (OWN_LOGO.test(value) || /^(?:(?:\.\/|\/)?(?:(?:data|assets|public)\/)?logos\/)[a-z0-9._/-]+\.(?:png|jpe?g|webp|gif|svg)$/i.test(value)) && !value.includes("..");
const logoFor = preferredLogo;
const defunctStatuses = ["defunct", "dissolved", "merged", "inactive", "historical"];
const uncertainStatuses = ["uncertain", "pending", "unverified"];
const isArchived = (party) => ["archived", "deleted"].includes(party.status) || party.archived === true || party.deleted === true;
const titleCase = (label) => String(label ?? "").replace(/^./u, (character) => character.toUpperCase()).replace(/[-_]/g, " ");
const positionLabel = (position) => String(position ?? "").replace(/^./u, (character) => character.toUpperCase());
const isEpElection = (entry) => /european parliament/i.test(String(entry?.election ?? ""));
const isPresidentialElection = (entry) => /\bpresidential\b/i.test(String(entry?.election ?? ""));
const REGIONAL_PARLIAMENT_RULES = {
  "GB-SCT": { election: /Scottish Parliament/i, chamber: /Scottish Parliament/i },
  "GB-WLS": { election: /Senedd|Welsh Assembly/i, chamber: /Senedd|Welsh Assembly/i },
  "GB-NIR": { election: /Northern Ireland Assembly/i, chamber: /Northern Ireland Assembly/i },
  "IQ-KR": { election: /kurdistan region/i, chamber: /kurdistan region parliament/i },
};
// A territory whose list shows the seats and results of its own parliament.
const parliamentRule = (territory) => {
  const id = String(territory?.id ?? "").toUpperCase();
  if (/^DE-[A-Z]{2}$/.test(id)) return {
    election: (entry) => entry.scope === "regional" && entry.region === id,
    chamber: (entry) => entry.region === id,
  };
  if (isAssembly(id)) return { election: (entry) => entry.assembly === id, chamber: (entry) => assemblyOf(entry) === id };
  const rule = REGIONAL_PARLIAMENT_RULES[id] ?? REGIONAL_PARLIAMENT_RULES[territory?.previousRegion];
  return rule ? { election: (entry) => rule.election.test(String(entry.election ?? "")), chamber: (entry) => rule.chamber.test(String(entry.chamber ?? "")) } : null;
};
// These legislatures are regional within a sovereign state but cover the
// whole catalog territory. Match the ballot as well as the country code.
const territoryBallots = {
  HK: /Hong Kong legislative election/i, PF: /French Polynesian legislative election/i,
  NCL: /New Caledonian legislative election/i, PMR: /Transnistrian Supreme Council election/i,
};
const regionalBallot = entry => entry.scope === "regional" || /^(?:\d{4} )?territorial parliamentary election$/i.test(entry.election);
function isCountryResult(entry, country) {
  if (!entry || assemblyOf(entry)) return false;
  const name = entry.election ?? "";
  if (Object.values(REGIONAL_PARLIAMENT_RULES).some(rule => rule.election.test(name))) return false;
  if (regionalBallot(entry)) return territoryBallots[country]?.test(name) ?? false;
  // Older imports may have no scope at all.
  return !/\b(?:local councils?|local elections?|municipal elections?|provincial elections?|Donetsk de facto legislature)\b/i.test(name);
}
const parliamentary = entry => !isEpElection(entry) && !isPresidentialElection(entry) && !/\bSenate\b/i.test(entry.election);
const inScope = (entry, party, territory) => isCountryResult(entry, party.country)
  || (regionalBallot(entry) && !assemblyOf(entry) && party.regions?.length === 1 && party.regions[0] === territory?.id);
const parseDateMs = (dateStr) => {
  const s = String(dateStr ?? "").trim();
  if (!s) return NaN;
  const iso = /^\d{4}$/.test(s) ? `${s}-06-15` : /^\d{4}-\d{2}$/.test(s) ? `${s}-15` : s;
  return Date.parse(iso);
};

const withinLatestCycle = (entry, latestCycleMs) => {
  if (!Number.isFinite(latestCycleMs)) return true;
  const ms = parseDateMs(entry?.date);
  return Number.isFinite(ms) && (latestCycleMs - ms) <= 366 * 86400000;
};
const latestTerritoryCycleMs = (parties, territory = null) => {
  if (!territory) return NaN;
  const rule = parliamentRule(territory);
  let maxMs = NaN;
  for (const party of parties) {
    for (const entry of array(party.results)) {
      if (!entry) continue;
      if (rule ? !rule.election(entry) : !inScope(entry, party, territory) || !parliamentary(entry)) continue;
      const ms = parseDateMs(entry.date);
      if (Number.isFinite(ms) && (!Number.isFinite(maxMs) || ms > maxMs)) maxMs = ms;
    }
  }
  return maxMs;
};
export const latestResult = (party, territory = null, latestCycleMs = NaN) => {
  const all = [...array(party.results)].filter(Boolean).sort(byNewest);
  const rule = parliamentRule(territory);
  if (rule) {
    const hit = all.find((entry) => rule.election(entry));
    return hit && withinLatestCycle(hit, latestCycleMs) ? hit : null;
  }
  const scoped = all.filter(entry => inScope(entry, party, territory));
  const result = scoped.find(parliamentary);
  if (Number.isFinite(latestCycleMs)) return result && withinLatestCycle(result, latestCycleMs) ? result : null;
  return result ?? scoped.find(entry => isPresidentialElection(entry)) ?? scoped.find(isEpElection);
};
const valueAsJSON = (value) => value == null || (Array.isArray(value) && !value.length) ? "" : JSON.stringify(value, null, 2);

function webAddress(value) {
  try {
    const url = new URL(value);
    return ["https:", "http:"].includes(url.protocol) ? url.href : null;
  } catch {
    return null;
  }
}

const BASIS = {
  "self-declared": "stated by the organization", programme: "programme or publications", independent: "independent source",
  informal: "informal tie", alignment: "shared doctrine without membership", lineage: "organizational history",
};
const TIES = {
  member: "member", associate: "associate", former: "former member", sympathizer: "sympathizer", informal: "informal tie",
  cooperation: "cooperation", alignment: "same doctrine, no membership", tradition: "same tradition, no membership", lineage: "historical lineage",
};

// The specific ideologies first, then what they imply, with the source of every tag that was
// not in the party's own record.
function addIdeologies(party, add) {
  const { specific, broader } = splitIdeologies(party.ideologies);
  const basis = new Map(array(party.ideologyBasis).map((entry) => [entry.ideology, entry.sources]));
  const via = (tag) => {
    const inherited = party.ownIdeologies?.includes(tag) ? [] : distinct(array(basis.get(tag)).filter((entry) => entry.basis === "inherited").map((entry) => entry.international.abbreviation || entry.international.name));
    return inherited.length && inherited.length === basis.get(tag).length ? tag + " (via " + inherited.join(", ") + ")" : tag;
  };
  add("Ideology", specific.length ? specific.map(via).join("; ") : null);
  add("Broader ideologies", broader.join("; "));
  add("Grew out of", specific.map((tag) => ideologyOrigin(tag) && tag + " from " + ideologyOrigin(tag)).filter(Boolean).join("; "));
  add("Former ideologies", array(party.historicalIdeologies).map((entry) => entry.ideology).join("; "));
  const evidence = [...array(party.ideologyBasis), ...array(party.historicalIdeologies)].flatMap(({ ideology, sources }) => sources.map((source) => {
    const parts = [ideology, source.basis === "inherited"
      ? [TIES[source.relationship] ?? source.relationship, "of", source.international.abbreviation || source.international.name].join(" ")
      : BASIS[source.basis] ?? source.basis, source.confidence && source.confidence + " confidence", source.note];
    return el("span", {}, parts.filter(Boolean).join(" · "), " ", sourceLink(source.url, "Source"));
  }));
  add("Ideology evidence", evidence.length ? evidence : null);
}

export function searchParty(party, query, regionNames = {}) {
  const tokens = normalizeSearch(query).split(" ").filter(Boolean);
  if (!tokens.length) return true;
  // The full name of an ideology, or a synonym such as "Grantite", finds the parties that hold it.
  const ideology = namedIdeology(query);
  if (ideology && ideologiesOf(party).includes(ideology)) return true;
  const values = [coalitionLabel(party), party.nativeName, party.englishName, party.transliteration, party.abbreviation, party.englishAbbreviation, ...array(party.aliases), ...array(party.formerNames),
    party.coalition && "Coalition",
    party.coalition?.jointList && "Joint election lists",
    ...array(party.jointLists).flatMap(list => [list.nativeName, list.englishName, list.abbreviation]),
    ...array(party.founders), party.leader, party.listLeader, party.submittedBy, ...array(party.historicalEvents),
    ...array(party.internationalAffiliations), ...array(party.europeanAffiliations),
    ...array(party.rosterLinks).map(link => link.international + " " + link.role),
    ...array(party.internationalTies).flatMap(({ international }) => [international.name, international.abbreviation, ...array(internationalForLabel(international.id)?.aliases)]),
    ...array(party.internationalProfiles).flatMap(entry => [entry.category, entry.tendency]),
    ...[...array(party.internationalAffiliations), ...array(party.europeanAffiliations)]
      .flatMap(label => array(internationalForLabel(label)?.aliases)),
    party.organizationType, ...array(party.headquarters), ...array(party.formationPlaces),
    ...array(party.searchTranslations),
    ...array(party.predecessors), ...array(party.successors), ...array(party.splitFrom),
    party.ppdb?.id, party.ppdb?.name, party.ppdb?.native, party.ppdb?.literal, party.ppdb?.acronym,
    party.ppdb?.formerNames, ...array(party.ppdb?.redirects).map(entry => entry.id),
    ...array(party.ppdb?.territories), ...array(party.regions).flatMap(code => [code, regionNames[code]])]
    .filter((value) => typeof value === "string").map(normalizeSearch);
  const initials = values.map((value) => value.split(" ").map((word) => word[0]).join(""));
  return tokens.every((token) => values.some((name) => name.includes(token)) || initials.includes(token));
}

const selectableStatuses = new Set(['active', 'banned', 'exiled', 'banned/exiled', 'underground']);

// The historical list includes lifted bans and electoral exclusions, as well
// as a proposal in Japan that did not result in a ban on the party.
export function hasBanHistory(party) {
  const history = party.restrictionHistory;
  return Boolean(party.restriction || (history && history.type !== "Proposed ban"));
}

export function partyCanBeSelected(party) {
  return !party.catalogOnly && !isArchived(party) && (selectableStatuses.has(party.status) || party.mapSelectable === true || party.manualSelectable === true);
}

export function partyIsWorldwide(party) {
  return party.worldwide === true || String(party.country || "").toUpperCase() === "INT";
}

/** Whether the party stopped operating. A banned, exiled or unverified party has not. */
export function partyIsDefunct(party) {
  return defunctStatuses.includes(party.status);
}

export function partyIsBanned(party) {
  return party.status === "banned" || party.status === "banned/exiled";
}

/** Lists show active parties first, then banned ones that still operate, defunct ones and worldwide organizations.
 * A banned group that holds territory stays with the active ones. */
export function partyTier(party) {
  return partyIsWorldwide(party) ? 3 : partyIsDefunct(party) ? 2 : partyIsBanned(party) && !party.territorialControl ? 1 : 0;
}

/** In a country with divided control, the government comes first and the groups that hold territory come right after it. */
export function controlRank(party, role = party.governmentRole) {
  if (role === "main-government") return 0;
  if (party.territorialControl) return role === "main-opposition" ? 1 : 2;
  return role === "government" ? 0 : 3;
}

/** Autofill places operating local parties only, banned ones included. The rest can still be picked by hand. */
export function partyIsOperatingLocally(party) {
  return !partyIsWorldwide(party) && !partyIsDefunct(party);
}

export function partyCanBeAutofilled(party) {
  return partyCanBeSelected(party) && !party.mergedInto && partyIsOperatingLocally(party);
}

export function partyIsAvailable(party, territory) {
  if (!partyCanBeSelected(party)) return false;
  const region = String(territory?.id || "").toUpperCase();
  if (isAssembly(region)) return Boolean(party.regions?.includes(region) || party.assemblies?.includes(region));
  const separate = Array.isArray(territory?.partyCountries) && territory.partyCountries.length > 0;
  const partyCountry = String(party.country || "").toUpperCase();
  const regions = array(party.regions).map((code) => String(code).toUpperCase());
  if (partyIsWorldwide(party)) {
    const countries = separate ? territory.partyCountries : [territory?.country || region];
    return Boolean(territory) && !countries.some(country => party.excludedCountries?.includes(country));
  }
  if (separate) {
    const allowedCountries = territory.partyCountries.map((code) => String(code).toUpperCase());
    if (allowedCountries.includes(partyCountry)) return !regions.length || regions.includes(region);
    return partyCountry === String(territory.country || "").toUpperCase() && regions.includes(region);
  }
  const expectedCountries = [territory?.country || region].map((code) => String(code).toUpperCase());
  if (!expectedCountries.includes(partyCountry)) return false;
  return !regions.length || regions.includes(region) || regions.includes(territory?.previousRegion) || Boolean(region === territory.country
    && territory.regions?.some(unit => !unit.partyCountries?.length && regions.includes(unit.id) && (!unit.selectionId || unit.selectionId === unit.id)));
}

export function isCommunistOrSocialist(party) {
  const text = array(party.ideologies).map(normalizeSearch).join(" ");
  return /communis|socialis|marxis|leninis|trotsky|maois|leftist|radical left|far left|anti capitalis|anarchis|eurocommunis/i.test(text
    .replace(/anti\s*(?:communis|socialis|marxis)\w*|social democracy|social democratic|national socialism/g, ""));
}

function hasRecordedRepresentation(party) {
  return array(party.representation).some((entry) => {
    if (typeof entry === "boolean") return entry;
    if (typeof entry === "number") return entry > 0;
    if (typeof entry === "string") return !/^(?:extra[- ]?parliamentary|no|none|unknown|0)$/i.test(entry);
    return Number(entry?.seats) > 0;
  });
}

function latestContact(party, parties, subject) {
  if (!subject || party.id === subject) return null;
  return [...array(party.relationships), ...array(parties.find((item) => item.id === subject)?.relationships)]
    .filter((event) => {
      const participants = array(event?.parties);
      return event?.date && webAddress(event.url) && event.status === "verified"
        && participants.includes(party.id) && participants.includes(subject)
        && !/membership|affiliation/i.test(event.type ?? "");
    }).sort(byNewest)[0] ?? null;
}

export function el(tag, props = {}, ...children) {
  const element = document.createElement(tag);
  for (const [key, value] of Object.entries(props)) {
    if (value == null || value === false) continue;
    if (key === "className") element.className = value;
    else if (key === "onClick") element.addEventListener("click", value);
    else if (key === "data") Object.assign(element.dataset, value);
    else if (key === "value") element.value = value;
    else element.setAttribute(key, value === true ? "" : value);
  }
  element.append(...children.flat().filter((item) => item != null && item !== false));
  return element;
}

function button(label, onClick, attrs = {}) {
  return el("button", { type: "button", className: "pm-party-button", onClick, ...attrs }, label);
}

export function sourceLink(url, label) {
  const safe = webAddress(url);
  return safe ? el("a", { href: safe, target: "_blank", rel: "noreferrer" }, label || safe) : null;
}

// Affiliation names link to the international's own site, or its article.
function affiliationLinks(labels, party) {
  return labels.flatMap((label, index) => {
    const entry = internationalForLabel(label);
    let qualification = null;
    if (entry && !array(party.rosterLinks).some(link => internationalForLabel(link.international) === entry)) {
      const ties = array(party.internationalTies).filter(tie => tie.international.id === entry.id);
      if (!ties.length) qualification = " (unverified)";
      else if (ties.every(tie => tie.relationship === "non-member")) qualification = " (reported unaffiliated during the period studied)";
      else if (ties.every(tie => tie.relationship === "identity")) qualification = " (same organization)";
      else if (ties.every(tie => tie.relationship === "uncertain")) qualification = " (uncertain)";
      else if (ties.every(tie => ["indirect", "individual"].includes(tie.relationship))) qualification = " (indirect)";
      else if (ties.every(tie => tie.period === "historical")) qualification = " (historical)";
    }
    return [index ? "; " : null, sourceLink(entry?.website ?? entry?.wikipedia, label) ?? label,
      qualification];
  });
}

function primaryWikipedia(party) {
  if (typeof party.wikipedia === "string") return webAddress(party.wikipedia);
  if (Array.isArray(party.wikipedia)) {
    for (const item of party.wikipedia) {
      const safe = webAddress(typeof item === "string" ? item : item?.url);
      if (safe) return safe;
    }
  } else if (party.wikipedia && typeof party.wikipedia === "object") {
    const preferred = party.wikipedia.en ? [party.wikipedia.en, ...Object.values(party.wikipedia)] : Object.values(party.wikipedia);
    for (const url of preferred) {
      const safe = webAddress(url);
      if (safe) return safe;
    }
  }
  for (const item of array(party.sources)) {
    const url = typeof item === "string" ? item : item?.url;
    if (typeof url === "string" && /^https?:\/\/[a-z-]+\.wikipedia\.org\/wiki\//i.test(url)) {
      const safe = webAddress(url);
      if (safe) return safe;
    }
  }
  return null;
}

function globeIcon() {
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("viewBox", "0 0 16 16");
  svg.setAttribute("width", "13");
  svg.setAttribute("height", "13");
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-width", "1.4");
  svg.setAttribute("aria-hidden", "true");
  const c = document.createElementNS(ns, "circle");
  c.setAttribute("cx", "8"); c.setAttribute("cy", "8"); c.setAttribute("r", "6");
  const e = document.createElementNS(ns, "ellipse");
  e.setAttribute("cx", "8"); e.setAttribute("cy", "8"); e.setAttribute("rx", "2.8"); e.setAttribute("ry", "6");
  const l = document.createElementNS(ns, "line");
  l.setAttribute("x1", "2"); l.setAttribute("y1", "8"); l.setAttribute("x2", "14"); l.setAttribute("y2", "8");
  svg.append(c, e, l);
  return svg;
}

export function partyMark(party) {
  const source = logoFor(party);
  const abbreviation = logoLabel(party);
  const settings = party.logoSettings ?? {};
  const fallback = el("span", { className: "pm-party-monogram" }, abbreviation);
  fallback.style.fontSize = Math.max(0.52, Math.min(1, 3.2 / [...abbreviation].length)) + "rem";
  const mark = el("span", { className: "pm-party-mark", "aria-hidden": "true" }, fallback);
  const background = logoBackground(party);
  mark.style.setProperty("--party-color", background ?? displayColor(party));
  mark.style.setProperty("--party-ink", contrastingInk(background ?? displayColor(party)));
  if (usableLogo(source)) {
    fallback.hidden = true;
    if (!background) mark.classList.add("is-transparent");
    const image = el("img", { alt: "", loading: "lazy" });
    image.style.objectFit = settings.crop ? "cover" : "contain";
    image.style.transform = "translate(" + (Number(settings.x) || 0) + "px, " + (Number(settings.y) || 0) + "px) scale(" + (Number(settings.scale) || 1) + ")";
    image.style.padding = Math.max(0, Number(settings.padding ?? 3) || 0) + "px";
    image.addEventListener("load", () => {
      presentCatalogLogo(image, party).catch(() => { /* Keep the loaded original. */ });
    }, { once: true });
    image.addEventListener("error", () => {
      image.remove();
      fallback.hidden = false;
      mark.classList.remove("is-transparent");
    });
    image.src = source;
    mark.append(image);
  }
  return mark;
}

function selectControl(name, label, options, value) {
  const select = el("select", { name, "aria-label": label });
  for (const option of options) {
    const [optionValue, optionLabel] = Array.isArray(option) ? option : [option, titleCase(option)];
    select.append(el("option", { value: optionValue }, optionLabel));
  }
  select.value = value ?? "";
  return select;
}

function editorInput(label, name, value, options = {}) {
  const { type = "text", hint, wide, ...attrs } = options;
  const input = type === "textarea"
    ? el("textarea", { name, rows: 4, ...attrs }, value ?? "")
    : el("input", { name, type, value: value ?? "", ...attrs });
  return el("label", { className: wide ? "pm-editor-wide" : null }, el("span", {}, label), input, hint && el("small", {}, hint));
}

function editorSelect(label, name, value, options) {
  return el("label", {}, el("span", {}, label), selectControl(name, label, options, value));
}

function editorGroup(label, ...fields) {
  return el("fieldset", { className: "pm-editor-group" }, el("legend", {}, label), ...fields);
}

function dataArray(value) {
  return distinct(String(value ?? "").split(/\s*(?:,|\r?\n)\s*/).map((part) => part.trim()));
}

function newlineValues(value) {
  return distinct(String(value ?? "").split(/\r?\n/).map((part) => part.trim()));
}

function numberedJSON(name, source) {
  if (!source?.trim()) return null;
  try {
    return JSON.parse(source);
  } catch {
    throw new Error(name + " must contain valid JSON.");
  }
}

function objectArray(name, source) {
  const result = numberedJSON(name, source);
  if (result === null) return [];
  if (!Array.isArray(result) || !result.every((item) => item && typeof item === "object" && !Array.isArray(item))) {
    throw new Error(name + " must be a JSON array of records.");
  }
  return result;
}

function withRelationshipSources(rows, partyId) {
  for (const row of rows) {
    if (!Array.isArray(row.parties) || !row.parties.includes(partyId) || row.parties.length < 2) {
      throw new Error("Every relationship must list this party ID and at least one other party ID.");
    }
    if (!row.type?.trim() || !webAddress(row.url) || (row.date != null && !/^\d{4}(?:-\d{2}){0,2}$/.test(row.date))) {
      throw new Error("Every relationship needs a type and an HTTP or HTTPS source. Use YYYY-MM-DD or a partial date.");
    }
    row.status ??= "unverified";
  }
  return rows;
}

const EP_GROUP_FULL = {
  EPP: "EPP / European People's Party",
  "S&D": "S&D / Progressive Alliance of Socialists and Democrats",
  PfE: "PfE / Patriots for Europe",
  ECR: "ECR / European Conservatives and Reformists",
  Renew: "Renew / Renew Europe",
  "Greens/EFA": "Greens/EFA / Greens–European Free Alliance",
  "The Left": "The Left / The Left in the European Parliament",
  ESN: "ESN / Europe of Sovereign Nations",
  NI: "NI / Non-Inscrits",
};

const GOVERNMENT_ROLE_TAG = {
  "main-government": "Main gov",
  government: "Government",
  "main-opposition": "Main opp",
  opposition: "Opposition",
};

const GOVERNMENT_ROLE_DETAIL = {
  extraparliamentary: "Outside parliament",
  "extra-parliamentary": "Outside parliament",
  support: "Supports the government",
  "junior-government": "Junior government partner",
  "main-government": "Main governing group",
  government: "In government",
  "main-opposition": "Main opposition group",
  opposition: "In opposition",
};

function partyEpGroups(party) {
  if (Array.isArray(party?.epGroups) && party.epGroups.length) return distinct(party.epGroups);
  return distinct(textValues(party.epGroup || party.europeanParliamentGroup));
}

export function formatAffiliation(party) {
  const ep = partyEpGroups(party).map((value) => EP_GROUP_FULL[value] ?? value);
  return distinct([...textValues(party.internationalAffiliations), ...textValues(party.europeanAffiliations), ...ep]);
}

function formatRegions(party, regionNames = {}) {
  const codes = array(party.regions).filter(Boolean);
  if (!codes.length) return null;
  const names = codes.map((code) => regionNames[code] ?? code);
  const short = names.length <= 2 ? names.join(", ") : `${names[0]} +${names.length - 1}`;
  return { codes, names, short, full: names.join(", ") };
}

function ppdbText(value) {
  if (!value) return null;
  const node = el("span", { className: "pm-ppdb-text" });
  let offset = 0;
  for (const match of value.matchAll(/\[\[([^|\]]+)(?:\|([^\]]+))?\]\]/g)) {
    const [, id, label] = match;
    node.append(value.slice(offset, match.index),
      sourceLink("https://platelru.github.io/ppdb/party/" + encodeURIComponent(id) + "/", label || id));
    offset = match.index + match[0].length;
  }
  node.append(value.slice(offset));
  return node;
}

function ppdbArtwork({ logo, url, until, comment }, title) {
  const caption = [comment || title, until && "until " + until].filter(Boolean).join(" · ");
  const image = /^\/data\/logos\/[a-f0-9]{64}\.webp$/.test(logo)
    ? el("img", { loading: "lazy", src: logo, alt: caption }) : null;
  return el("div", { className: "pm-ppdb-art" }, image, sourceLink(url, caption));
}

function ppdbDetails(party) {
  const p = party.ppdb;
  const fields = el("dl", { className: "pm-party-details" });
  function add(label, value) {
    if (value == null || value === "" || (Array.isArray(value) && !value.some(Boolean))) return;
    fields.append(el("dt", {}, label), el("dd", {}, value));
  }
  const dated = p.lastEdited ? "Last edited " + p.lastEdited : "Undated";
  add("Directory", [p.id, ...p.territories].join(" · "));
  add("Name", [p.name, p.acronym].filter(Boolean).join(" · "));
  add("Earlier IDs", p.redirects?.map(x => [x.id, x.color].filter(Boolean).join(" ")).join(" · "));
  add("Local names", ppdbText(p.native));
  add("Literal name", p.literal);
  add("Former names", ppdbText(p.formerNames));
  add("Organization", p.types?.map((name, i) => distinct([name, p.typeNames?.[i]]).join(" / ")).join(" · "));
  add("Reported status", p.status);
  if (!p.defaultColor) add("Reported color", p.color);
  add("Established", p.established);
  add("Periods", p.periods?.map(period => [period.established, period.dissolved].filter(Boolean).join(" – ")).join(" · "));
  add("Registered", p.registered);
  add("Delegalised", p.delegalised);
  add("Dissolved", p.dissolved);
  add("Leadership", ppdbText(p.leadership));
  add("Seats", p.chambers?.map(c => [c.name, c.seats, c.total != null && "of " + c.total]
    .filter(v => v !== false).join(" ")).join(" · "));
  add("Alliances", p.alliances?.map((name, i) => p.allianceIds?.[i]
    ? sourceLink("https://platelru.github.io/ppdb/party/" + encodeURIComponent(p.allianceIds[i]) + "/", name) : name));
  add("Labels", p.labels?.map((label, i) => distinct([label, p.categories?.[i]]).join(" / ")).join(" · "));
  add("Ideology", ppdbText(p.ideology));
  add("Relationships", ppdbText(p.relations));
  add("Description", ppdbText(p.description));
  add("Listed website", sourceLink(p.website, p.website));
  add("Archived sites", [p.archive, p.otherArchive].map(url => sourceLink(url, url)));
  add("Social accounts", Object.entries(p.socials ?? {}).map(([name, url]) => sourceLink(url, name)));
  if (p.artUrl) add("Artwork", ppdbArtwork({ logo: p.referenceArtwork?.logo || p.logo, url: p.artUrl }, "PPDB image"));
  add("Past artwork", p.pastArtwork?.map((art, i) => ppdbArtwork(art, "Logo " + (i + 1))));
  add("References", p.references?.map(url => webAddress(url) && sourceLink(url, new URL(url).hostname)));
  add("Source notes", p.sourceNotes?.join(" · "));
  return el("details", { className: "pm-ppdb-profile" },
    el("summary", {}, "PPDB record · " + dated),
    el("p", {}, "These are PPDB’s claims at the time of editing. PartyMapper’s current record appears above."),
    fields);
}

const ballotCountries = {
  US: "United States",
  SE: "Sweden", FI: "Finland", NO: "Norway", DK: "Denmark",
  FO: "Faroe Islands", GL: "Greenland", IS: "Iceland", AX: "Åland", IT: "Italy"
};

function ballotResults(country) {
  const swedish = country === "SE";
  const us = country === "US";
  const italian = country === "IT";
  const label = swedish ? "Swedish election" : ballotCountries[country] + " election";
  const panel = el("details", { className: "pm-local-results " + (swedish ? "pm-sweden-results" : us ? "pm-us-results" : italian ? "pm-italy-results" : "pm-nordic-results") },
    el("summary", {}, italian ? "Browse regional list results · 1947–2025" :
      swedish ? "Browse all Swedish ballots · 2022–2026" : us ? "Browse Senate, governor and presidential ballots by state" : "Browse election results by ballot"));
  const body = el("div", {}, "Loading results…");
  panel.append(body);
  panel.addEventListener("toggle", async function load() {
    if (!panel.open) return;
    panel.removeEventListener("toggle", load);
    try {
      const usa = us && await import("./us-ballots.js");
      const elections = italian ? (await import("./italy-results.js")).default
        : us ? usa.default : swedish ? (await import("./sweden-results.js")).default
        : (await import("./nordic-results.js")).default[country];
      const election = el("select", { "aria-label": italian ? "Italian region or province" : label },
        elections.map(item => el("option", {}, item.name)));
      const area = el("select", { "aria-label": us ? "State and round" : italian ? "Election year" : "Council" });
      const search = el("input", { type: "search", placeholder: "Find a ballot name", "aria-label": "Find a ballot name" });
      const summary = el("div", { "aria-live": "polite" });
      const rows = el("tbody", {});
      const columns = us ? ["Candidate or ballot line", "Votes", "Share"] : ["Ballot", "Votes", "Share", "Seats"];
      const table = el("table", { "aria-label": label + " results" },
        el("thead", {}, el("tr", {}, columns.map(label => el("th", { scope: "col" }, label)))), rows);
      const scroll = el("div", { className: "pm-council-scroll" }, table);
      const normalize = value => value.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "");
      function render() {
        const contest = elections[election.selectedIndex];
        const selected = contest.areas[area.selectedIndex];
        const { results } = selected;
        const valid = us ? results.reduce((sum, [, votes]) => sum + (votes ?? 0), 0) : selected.valid;
        const query = normalize(search.value.trim());
        const visible = results.filter(([name]) => normalize(name).includes(query));
        if (us) {
          summary.replaceChildren(selected.date + " · " + (valid ? valid.toLocaleString("en") + " votes" : "Unopposed · count unavailable"),
            " · ", sourceLink(selected.source, "Source"));
          if (selected.date < "2025") summary.append(" · ", sourceLink(usa.archive, "FiveThirtyEight"));
          if (query) summary.append(" · " + visible.length + " of " + results.length + " lines");
        } else summary.replaceChildren(visible.length + " of " + results.length + " lists · " +
          valid.toLocaleString("en") + (italian ? " valid list votes · " : " valid votes · "),
          sourceLink(selected.votesSource ?? selected.source ?? contest.source, "Votes"), " · ",
          sourceLink(selected.source ?? contest.seatsSource, "Seats"));
        if (italian && selected.note) summary.append(" · " + selected.note);
        rows.replaceChildren(...visible.map(([name, votes, seats]) => el("tr", {},
          el("th", { scope: "row" }, name),
          el("td", {}, votes?.toLocaleString("en") ?? "—"),
          el("td", {}, valid ? voteLabel({ voteShare: 100 * votes / valid }) : "—"),
          !us && el("td", {}, seats))));
        scroll.scrollTop = 0;
      }
      function changeElection() {
        const { areas } = elections[election.selectedIndex];
        const previous = us && area.selectedOptions[0]?.dataset.region;
        area.replaceChildren(...areas.map(item => el("option", us ? { data: { region: item.region } } : {}, item.name)));
        if (previous) area.selectedIndex = Math.max(0, areas.findIndex(item => item.region === previous));
        area.hidden = areas.length === 1;
        render();
      }
      election.addEventListener("change", changeElection);
      area.addEventListener("change", render);
      search.addEventListener("input", render);
      body.replaceChildren(election, area, search, summary, scroll);
      if (us) body.append(el("small", {}, "Shares use all counted lines in this round. A candidate may appear on multiple party lines. W indicates a write-in."));
      changeElection();
    } catch {
      body.textContent = "Could not load the local results. Close and reopen to retry.";
      panel.addEventListener("toggle", load);
    }
  });
  return panel;
}

function localElectionDetails(group) {
  const rows = array(group.rows);
  const panel = el("details", { className: "pm-local-results" },
    el("summary", {}, group.chamber + " · " + group.date + " (" + rows.length + ")"),
    el("div", {}, group.ballot, " · ", sourceLink(group.source, "Votes"), " · ", sourceLink(group.seatsSource, "Seats")));
  panel.addEventListener("toggle", () => {
    if (!panel.open || panel.querySelector("table")) return;
    const table = el("table", { "aria-label": group.chamber },
      el("thead", {}, el("tr", {}, ["Council", "Votes", "Share", "Seats"].map(label => el("th", { scope: "col" }, label)))),
      el("tbody", {}, rows.map(row => el("tr", {},
        el("th", { scope: "row" }, row.area),
        el("td", {}, row.votes.toLocaleString("en")),
        el("td", {}, voteLabel({ voteShare: 100 * row.votes / row.validVotes })),
        el("td", {}, row.seats)))));
    panel.append(el("div", { className: "pm-council-scroll" }, table));
  });
  return panel;
}

function showPartyDetails(party, parties, relatedTo, regionNames) {
  const contact = latestContact(party, parties, relatedTo);
  const details = el("dl", { className: "pm-party-details" });
  function add(label, content) {
    if (content == null || content === "") return;
    if (Array.isArray(content) && !content.filter(Boolean).length) return;
    details.append(el("dt", {}, label), el("dd", {}, content));
  }
  const sources = array(party.sources).map((item) => sourceLink(item?.url ?? item, item?.label)).filter(Boolean);
  const wiki = typeof party.wikipedia === "object" && !Array.isArray(party.wikipedia)
    ? Object.entries(party.wikipedia ?? {}).map(([language, url]) => sourceLink(url, language))
    : array(party.wikipedia).map((item) => {
      const url = item?.url ?? item;
      const language = String(url).match(/^https?:\/\/([a-z\d-]+)\.wikipedia\.org\//i)?.[1];
      if (url === party.wikipediaContext) return sourceLink(url, "Related article (" + language + ")");
      return sourceLink(url, item?.label ?? (language ? "Wikipedia (" + language + ")" : "Wikipedia"));
    });
  if (!wiki.length) {
    const fallbackWiki = primaryWikipedia(party);
    if (fallbackWiki) wiki.push(sourceLink(fallbackWiki, "Wikipedia"));
  }
  const regionInfo = formatRegions(party, regionNames);
  const epList = partyEpGroups(party);
  const euAff = textValues(party.europeanAffiliations);
  const intlAff = textValues(party.internationalAffiliations);
  const secColors = array(party.secondaryColors).filter(Boolean);
  if (party.coalition) {
    const { members, year, url } = party.coalition;
    const names = members.map(id => parties.find(item => item.id === id || item.aliasIds?.includes(id)))
      .filter(Boolean).map(member => party.coalition.jointList
        ? distinct([partyName(member), englishSubtitle(member)]).join(" / ")
        : partyName(member));
    add("Organization", sourceLink(url, [coalitionLabel(party), year].filter(Boolean).join(" · ")));
    add(party.coalition.jointList ? "Constituent parties" : "Known members", names.join(" · "));
  }
  add("Joint election lists", array(party.jointLists).map(list =>
    sourceLink(list.url, [list.englishName || partyName(list), list.year].filter(Boolean).join(" · "))));
  add("English name", englishSubtitle(party));
  add("Transliteration", party.transliteration);
  add("Abbreviation", [party.abbreviation, party.englishAbbreviation && party.englishAbbreviation !== party.abbreviation ? `EN: ${party.englishAbbreviation}` : null].filter(Boolean).join(" · "));
  add("Aliases", array(party.aliases).join("; "));
  add("Search translations", array(party.searchTranslations).join("; "));
  add("Former names", array(party.formerNames).join("; "));
  add("Availability", regionInfo ? `Regional · ${regionInfo.full}` : null);
  add("Transnational organization", party.transnationalName);
  add("Map coverage", party.transnationalScope);
  add("Coverage evidence", party.coverageNote);
  add("Founded", party.founded);
  if (party.registrations?.length) {
    add("Electoral Commission", party.registrations.map(r => el("div", {},
      sourceLink("https://search.electoralcommission.org.uk/api/pdf/Registrations/" + r.id, r.id),
      " · " + r.register + " · Registered " + r.approved + (r.ended ? " · Deregistered " + r.ended : ""),
      !r.ended && r.areas?.length ? " · May field candidates in " + r.areas.join(", ") : "")));
  }
  add("Catalog category", party.organizationType);
  if (party.relatedTerritories?.length) {
    const names = new Intl.DisplayNames(["en"], { type: "region" });
    add("Also catalogued in", party.relatedTerritories.map(code => names.of(code)).join(" · "));
  }
  add("Founded in", array(party.formationPlaces).join(" · "));
  add("Founders", array(party.founders).join(", "));
  add("Leader", party.leader && [party.leader, party.leaderAsOf && "as of " + party.leaderAsOf].filter(Boolean).join(" · "));
  add("List leader", party.listLeader);
  add("List submitted by", party.submittedBy);
  add("Split from", array(party.splitFrom).join(" · "));
  add("Replaced", array(party.predecessors).join(" · "));
  add("Replaced by", array(party.successors).join(" · "));
  add("Reported headquarters", array(party.headquarters).join(" · "));
  if (party.membership) {
    const { count, date, qualifier } = party.membership;
    add("Reported membership", [count.toLocaleString("en"), qualifier, date].filter(Boolean).join(" · "));
  }
  if (party.listedMembership) {
    const { measure, figure } = party.listedMembership;
    add(measure + " (Wikipedia list)", figure);
  }
  add(party.status === "defunct" ? "Ended" : "Dissolved", party.dissolved);
  add("Legal status", party.legalStatus);
  if (party.restriction) {
    const { date, detail } = party.restriction;
    add("Restriction history", [date, detail].join(" · "));
  }
  const inheritedNote = (from) => from ? " (inherited from " + (from.abbreviation || from.name) + ")" : "";
  add("Position", party.position ? positionLabel(party.position) + inheritedNote(party.positionInheritedFrom) : null);
  addIdeologies(party, add);
  const ties = array(party.internationalTies).map((tie) => {
    const role = tie.role || TIES[tie.relationship] || tie.relationship;
    const details = [tie.international.name, role, tie.period, tie.note !== role && tie.note];
    const prior = tie.previousObservation;
    return el("span", {}, details.filter(Boolean).join(" · "), " ", sourceLink(tie.url, "Source"),
      tie.identitySource ? sourceLink(tie.identitySource, " · Party identification") : null,
      tie.additionalSource ? sourceLink(tie.additionalSource, " · Additional source") : null,
      prior ? sourceLink(prior.url, " · Earlier report (" + prior.role + ")") : null);
  });
  add("Ties to internationals", ties.length ? ties : null);
  add("EP group", epList.length ? epList.join(", ") : null);
  add("Parliamentary role", GOVERNMENT_ROLE_DETAIL[party.governmentRole] ?? null);
  if (party.territorialControl) {
    const { area, url, checkedAt } = party.territorialControl;
    add("Territory held", el("span", {}, area + " · " + checkedAt + " ", sourceLink(url, "Source")));
  }
  add("European", affiliationLinks(euAff, party));
  add("International", affiliationLinks(intlAff, party));
  const rosters = new Map();
  for (const { international, role } of array(party.rosterLinks)) {
    if (!rosters.has(international)) rosters.set(international, new Set());
    rosters.get(international).add(role);
  }
  for (const [international, roles] of rosters) {
    add("Roster evidence", international + " · " + [...roles].join(", "));
  }
  add("International categories", array(party.internationalProfiles)
    .map((entry) => (entry.abbreviation || entry.name) + ": " + entry.category + (entry.tendency ? " · " + entry.tendency : "")).join("; "));
  add("Historical events", array(party.historicalEvents).join("; "));
  if (secColors.length) {
    add("Secondary colors", secColors.map((c) => /^#[0-9a-f]{6}$/i.test(c)
      ? el("span", { className: "pm-color-chip" }, el("span", { className: "pm-color-dot", style: `background:${c}` }), c)
      : el("span", { className: "pm-color-chip" }, c)));
  }
  const chamberSeats = array(party.parliamentaryRepresentation).map((entry) => el("span", {},
    [entry.chamber, entry.seats + (entry.seats === 1 ? " seat" : " seats"), entry.checkedAt || entry.year].filter(Boolean).join(" · "),
    " ", sourceLink(entry.url, "Source")));
  add("Parliament", chamberSeats.length ? chamberSeats : hasRecordedRepresentation(party) ? "Representation recorded" : null);
  const seenResults = new Set();
  const allResults = [...array(party.results)].filter(Boolean).sort(byNewest).filter((entry) => {
    const key = ["US", "IT"].includes(party.country) ? JSON.stringify([entry.date, entry.election, entry.region, entry.votes, entry.voteShare, entry.seats])
      : `${entry.date ?? ""}|${isEpElection(entry) ? "ep" : "nat"}|${entry.voteShare ?? ""}|${entry.seats ?? ""}`;
    if (seenResults.has(key)) return false;
    seenResults.add(key);
    return true;
  });
  const resultRow = (entry) => el("div", { className: "pm-result-row" },
    [entry.election, entry.date, voteLabel(entry),
      Number.isSafeInteger(entry.votes) ? `${entry.votes.toLocaleString("en")} ${entry.votes === 1 ? "vote" : "votes"}` : null,
      entry.seats != null ? `${entry.seats} ${entry.seats === 1 ? "seat" : "seats"}` : null].filter(Boolean).join(" · "),
    sourceLink(entry.source, "Source"), entry.seatSource && sourceLink(entry.seatSource, "Seats"),
  );
  const withHistory = ["US", "IT"].includes(party.country);
  const recent = withHistory && allResults.some(r => !regionalBallot(r))
    ? allResults.filter(r => !regionalBallot(r)) : allResults;
  add(recent.length > 1 ? "Election results" : "Latest result", recent.length ? el("div", { className: "pm-result-list" }, recent.slice(0, 6).map(resultRow)) : null);
  if (withHistory && allResults.length > Math.min(6, recent.length)) {
    const groups = new Map();
    for (const entry of allResults) {
      const group = entry.region ? regionNames?.[entry.region] ?? entry.region : regionalBallot(entry) ? "Regional results"
        : party.country === "IT" ? (isEpElection(entry) ? "European Parliament" : "National elections")
        : isPresidentialElection(entry) ? "President" : /\bSenate\b/i.test(entry.election) ? "U.S. Senate"
        : /House of Representatives/i.test(entry.election) ? "U.S. House" : "Other elections";
      if (!groups.has(group)) groups.set(group, []);
      groups.get(group).push(entry);
    }
    const select = el("select", { "aria-label": "Party election history" },
      [...groups.keys()].sort().map(name => el("option", {}, name)));
    const list = el("div", { className: "pm-result-list pm-council-scroll" });
    const history = el("details", { className: party.country === "IT" ? "pm-local-results pm-italy-history" : "pm-local-results pm-us-results" },
      el("summary", {}, (party.country === "IT" ? "Party results by election or region · " : "Party results by office or state · ") + allResults.length), el("div", {}, select, list));
    const render = () => {
      list.replaceChildren(...groups.get(select.value).map(resultRow));
      list.scrollTop = 0;
    };
    history.addEventListener("toggle", () => { if (history.open) render(); });
    select.addEventListener("change", render);
    add("History", history);
  }
  add("Local results", array(party.localResults).map(localElectionDetails));
  if (ballotCountries[party.country]) add(ballotCountries[party.country], ballotResults(party.country));
  if (party.country === "GB") add("Party register", registrationView(el, sourceLink));
  add("Status", party.status && titleCase(party.status));
  add("Reported status", party.reportedStatus && titleCase(party.reportedStatus));
  add("Wikipedia roster", currentRoster(party).join(" • "));
  add("Last checked", party.verifiedAt?.slice(0, 10));
  add("Registration checked", party.registrationCheckedAt);
  add("Quality", party.quality ? titleCase(party.quality) : null);
  add("Last documented contact", contact ? [contact.date + " · " + contact.type, sourceLink(contact.url, "Source")] : null);
  add("Relationships", array(party.relationships).map((event) => sourceLink(event?.url, [event.date, event.type, ...array(event.parties).filter((id) => id !== party.id).map((id) => partyName(parties.find((item) => item.id === id) ?? { id }))].filter(Boolean).join(" · "))));
  const reportedWebsite = array(party.sources).some(s => s?.label?.startsWith("Wikidata (CC0) ·") && s.label.includes("website"));
  const siteLabel = party.website?.includes("web.archive.org/") ? "Archived website"
    : party.ppdb?.website === party.website ? "Website listed by PPDB"
    : reportedWebsite ? "Website listed on Wikidata" : "Official website";
  add("Website", sourceLink(party.website, party.websiteEvidence || siteLabel));
  add("Party color", party.color);
  add("Color reference", party.colorSource);
  const artwork = preferredLogo(party);
  const uploaded = artwork?.startsWith("data:");
  add("Artwork", !artwork ? "Initials" : uploaded ? "Local artwork" : sourceLink(party.logoSource || party.source, party.evidence || "Artwork source"));
  if (artwork && !uploaded) add("Artwork license", sourceLink(party.licenseUrl, party.license) || party.license);
  add("Wikipedia", wiki);
  const entity = party.qid || party.wikidataId;
  if (/^Q[1-9]\d*$/.test(entity)) add("Wikidata", sourceLink("https://www.wikidata.org/wiki/" + entity, entity));
  add("Sources", sources);
  add("Source notes", array(party.sourceNotes).join(" · "));
  add("Notes", party.notes);
  if (party.ppdb) add("PPDB", ppdbDetails(party));
  return details;
}

function voteLabel(result) {
  if (result?.voteShare > 0 && result.voteShare < 0.01) return "<0.01%";
  return result?.voteShare != null && Number.isFinite(Number(result.voteShare)) ? Number(result.voteShare).toLocaleString("en", { maximumFractionDigits: 2 }) + "%" : null;
}


function buildEditor(party, state, actions, close) {
  const territory = state.territory;
  const draft = party ?? {
    id: "custom-" + crypto.randomUUID(),
    country: territory?.country ?? territory?.id ?? "",
    regions: territory && territory.id !== territory.country ? [territory.id] : [],
    status: "active",
    quality: "manual",
  };
  const draftSettings = draft.logoSettings ?? {};
  const variants = [...array(draftSettings.variants)];
  for (const entry of array(draft.logoVariants)) {
    const src = typeof entry === "string" ? entry : entry?.src;
    if (usableLogo(src) && !variants.some(v => v.src === src)) {
      variants.push({ src, name: entry.name || "Bundled " + (variants.length + 1) });
    }
  }
  let currentLogo = draft.logo ?? null;
  let logoReading = false;
  const notice = el("p", { className: "pm-party-issue", role: "alert", hidden: true });
  const form = el("form", { className: "pm-party-editor" });
  const officialColor = validColor(draft.color, null);
  const colorField = editorInput("Primary color", "color", officialColor ?? "#627396", { type: "color" });
  const explicitColor = el("input", { type: "checkbox", name: "hasColor", checked: officialColor !== null });
  colorField.querySelector("input").addEventListener("input", () => { explicitColor.checked = true; });
  let preview = el("div", {});
  const previewWrap = el("div", { className: "pm-logo-preview", "aria-label": "Logo preview" }, preview);
  const variantsSelect = selectControl("variant", "Logo variant", [], "");
  const hasVariants = () => variants.length > 0;
  function refreshVariants(current = draftSettings.variant) {
    variantsSelect.replaceChildren(el("option", { value: "" }, "Default logo"));
    variants.forEach((variant, index) => variantsSelect.append(el("option", { value: String(index) }, variant.name || "Variant " + (index + 1))));
    const index = variants.findIndex((variant) => variant.src === current);
    variantsSelect.value = index < 0 ? "" : String(index);
    variantsSelect.disabled = !hasVariants();
  }
  refreshVariants();

  function settingsFrom(data) {
    return {
      ...draftSettings,
      scale: digitOrNull(data.get("scale")) ?? 1,
      x: digitOrNull(data.get("x")) ?? 0,
      y: digitOrNull(data.get("y")) ?? 0,
      padding: digitOrNull(data.get("padding")) ?? 0,
      crop: data.has("crop"),
      transparent: data.get("backgroundMode") === "transparent",
      backgroundMode: data.get("backgroundMode"),
      contrast: data.get("contrast"),
      background: data.get("logoBackground"),
      variants: variants.filter((variant) => usableLogo(variant.src)),
      variant: variants[data.get("variant")]?.src ?? null,
    };
  }
  function showIssue(message) {
    notice.hidden = !message;
    notice.textContent = message || "";
  }
  function updatePreview() {
    const data = new FormData(form);
    const next = partyMark({ ...draft, color: data.has("hasColor") ? data.get("color") : null, abbreviation: data.get("abbreviation"), logo: currentLogo, logoSettings: settingsFrom(data) });
    preview.replaceWith(next);
    preview = next;
  }
  const upload = el("input", { type: "file", accept: ".svg,.png,.jpg,.jpeg,.webp,.gif", "aria-label": "Upload a logo" });
  const saveVariant = el("input", { type: "text", "aria-label": "New variant name", placeholder: "Variant name (optional)", maxlength: 60 });
  upload.addEventListener("change", async () => {
    const file = upload.files[0];
    if (!file) return;
    showIssue("");
    logoReading = true;
    upload.disabled = true;
    try {
      const logo = await readPartyLogo(file);
      const name = saveVariant.value.trim();
      if (name) {
        const previousIndex = variants.findIndex((variant) => variant.name.toLowerCase() === name.toLowerCase());
        const variant = { name, src: logo };
        if (previousIndex >= 0) variants[previousIndex] = variant;
        else variants.push(variant);
        refreshVariants(logo);
        saveVariant.value = "";
      } else {
        currentLogo = logo;
        variantsSelect.value = "";
      }
      updatePreview();
    } catch (error) {
      showIssue(error.message);
    } finally {
      upload.value = "";
      upload.disabled = false;
      logoReading = false;
    }
  });

  const removeLogo = button("Remove logo", () => {
    const index = variantsSelect.value;
    if (index !== "") {
      variants.splice(Number(index), 1);
      refreshVariants(null);
    } else {
      currentLogo = null;
    }
    updatePreview();
  });
  const collapsible = (title, ...children) => el("details", { className: "pm-editor-section" }, el("summary", {}, title), ...children);
  const countryCodes = distinct([...array(state.countries).map((country) => country.country || country.id || country), ...state.parties.map((item) => item.country), territory?.country]).sort(collator.compare);
  const verificationDay = draft.verifiedAt?.slice(0, 10) ?? "";
  const core = editorGroup("Identity",
    editorInput("Native name", "nativeName", draft.nativeName, { required: true, maxlength: 250, wide: true }),
    editorInput("English name", "englishName", draft.englishName, { maxlength: 250, wide: true }),
    editorInput("Native abbreviation", "abbreviation", draft.abbreviation, { maxlength: 30 }),
    editorInput("English abbreviation", "englishAbbreviation", draft.englishAbbreviation, { maxlength: 30 }),
    editorInput("Country code", "country", draft.country, { required: true, list: "pm-country-codes", pattern: "[A-Za-z]{2,3}", maxlength: 3 }),
    editorInput("Region codes", "regions", array(draft.regions).join(", "), { hint: "Separate codes with commas. Leave blank for nationwide availability." }),
    editorInput("Ideologies", "ideologies", array(draft.ideologies).join(", "), { hint: "Separate tags with commas." }),
    colorField,
    el("div", { className: "pm-party-checks" }, el("label", {}, explicitColor, "Save this primary color")),
    el("datalist", { id: "pm-country-codes" }, countryCodes.map((code) => el("option", { value: code }))),
  );
  const provenance = collapsible("Names, verification and sources", editorGroup("Provenance",
    editorInput("Aliases", "aliases", array(draft.aliases).join(", ")),
    editorInput("Former names", "formerNames", array(draft.formerNames).join(", ")),
    editorInput("Wikidata ID", "qid", draft.qid, { placeholder: "Q123456", pattern: "Q[1-9][0-9]*" }),
    editorInput("Founding date", "founded", draft.founded, { placeholder: "YYYY or YYYY-MM-DD" }),
    editorInput("Last verification", "verifiedAt", verificationDay, { type: "date" }),
    editorInput("Data quality", "quality", draft.quality ?? "manual"),
    editorInput("Official website", "website", draft.website, { type: "url", wide: true }),
    editorInput("Wikipedia links", "wikipedia", (typeof draft.wikipedia === "string" ? [draft.wikipedia] : Object.values(draft.wikipedia ?? {})).map((item) => item?.url ?? item).join("\n"), { type: "textarea", hint: "One URL per line.", wide: true }),
    editorInput("Sources", "sources", array(draft.sources).map((item) => typeof item === "string" ? item : item?.label ? item.label + " | " + item.url : item?.url).filter(Boolean).join("\n"), { type: "textarea", placeholder: "Label | https://example.org", hint: "Use one URL per line. A label is optional.", wide: true }),
  ));
  const profile = collapsible("Affiliations, elections and relationships", editorGroup("Political profile",
    editorInput("Political positioning", "position", typeof draft.position === "string" ? draft.position : textValues(draft.position).join(", ")),
    editorInput("European Parliament group", "epGroup", textValues(draft.epGroup).join(", ")),
    editorInput("European affiliations", "europeanAffiliations", textValues(draft.europeanAffiliations).join(", ")),
    editorInput("International affiliations", "internationalAffiliations", textValues(draft.internationalAffiliations).join(", ")),
    editorInput("Parliamentary representation", "representation", valueAsJSON(draft.representation), { type: "textarea", hint: "Enter a JSON number, boolean, or record with seats.", wide: true }),
    editorInput("Election results", "results", valueAsJSON(draft.results), { type: "textarea", placeholder: '[{"date":"2024-06-09","election":"European Parliament","voteShare":2.5,"seats":0,"source":"https://example.org"}]', wide: true }),
    editorInput("Relationships", "relationships", valueAsJSON(draft.relationships), { type: "textarea", placeholder: '[{"parties":["' + draft.id + '","other-party-id"],"type":"bilateral meeting","date":"2025-01-02","url":"https://example.org","status":"verified"}]', hint: "Use a JSON array with party IDs, date, type, source URL and verification status.", wide: true }),
  ));
  const logoControls = collapsible("Logo and secondary colors", editorGroup("Logo",
    previewWrap, el("div", { className: "pm-editor-upload" }, saveVariant, upload, removeLogo),
    el("label", {}, el("span", {}, "Logo variant"), variantsSelect),
    editorInput("Logo source URL", "logoSource", typeof draft.logoSource === "string" ? draft.logoSource : draft.logoSource?.url, { type: "url" }),
    editorInput("Scale", "scale", draftSettings.scale ?? 1, { type: "number", min: 0.25, max: 3, step: 0.05 }),
    editorInput("Horizontal offset", "x", draftSettings.x ?? 0, { type: "number", min: -50, max: 50, step: 1 }),
    editorInput("Vertical offset", "y", draftSettings.y ?? 0, { type: "number", min: -50, max: 50, step: 1 }),
    editorInput("Padding", "padding", draftSettings.padding ?? 3, { type: "number", min: 0, max: 30, step: 1 }),
    editorInput("Custom background color", "logoBackground", validColor(draftSettings.background ?? draft.color), { type: "color" }),
    el("div", { className: "pm-party-checks" },
      el("label", {}, el("input", { name: "crop", type: "checkbox", checked: draftSettings.crop }), "Crop to fit"),
      editorSelect("Logo background", "backgroundMode", logoBackgroundMode(draftSettings), [["party", "Party color"], ["transparent", "Transparent"], ["custom", "Custom color"]]),
      editorSelect("Logo contrast", "contrast", draftSettings.contrast ?? "auto", [["auto", "Automatic"], ["original", "Original colors"], ["white", "White"], ["black", "Black"]]),
    ),
    editorInput("Secondary colors", "secondaryColors", array(draft.secondaryColors).join(", "), { placeholder: "#abcdef, #123456", wide: true }),
  ));
  const archiveNotice = el("div", { className: "pm-party-archive", hidden: true });
  if (party && actions.archive && !isArchived(party)) {
    archiveNotice.append("Archive this record from the selector? ", button("Archive party", async () => {
      try {
        await actions.archive(party.id);
        close();
      } catch (error) {
        showIssue(error.message);
      }
    }), button("Cancel", () => { archiveNotice.hidden = true; }));
  }

  const footer = el("div", { className: "pm-party-editor-footer" },
    el("button", { type: "submit", className: "pm-party-button pm-party-primary" }, "Save party"),
    button("Cancel", close),
    party && actions.archive && !isArchived(party) && button("Archive…", () => { archiveNotice.hidden = false; }),
    party && actions.restore && isArchived(party) && button("Restore party", async () => {
      try {
        await actions.restore(party.id);
        close();
      } catch (error) {
        showIssue(error.message);
      }
    }),
  );
  const mergeTo = selectControl("mergeTo", "Keep party record", [["", "Choose another record"], ...state.parties.filter((item) => item.id !== draft.id && item.country === draft.country && !isArchived(item)).sort((a, b) => collator.compare(partyName(a), partyName(b))).map((item) => [item.id, partyName(item)])], "");
  const mergeSection = party && actions.merge && !isArchived(party) && collapsible("Resolve duplicate record",
    el("p", {}, "Archive this record and use the selected entry for saved maps."),
    el("div", { className: "pm-party-toolbar" }, mergeTo, button("Merge into selected record", async () => {
      if (!mergeTo.value) {
        showIssue("Choose the record to keep before merging.");
        return;
      }
      try {
        await actions.merge(party.id, mergeTo.value);
        close();
      } catch (error) {
        showIssue(error.message);
      }
    })),
  );
  form.append(
    el("header", { className: "pm-party-editor-title" }, el("h3", {}, party ? "Edit party" : "Add party"), el("code", {}, draft.id)),
    notice, core, provenance, profile, logoControls, mergeSection || document.createDocumentFragment(), archiveNotice, footer,
  );
  form.addEventListener("input", (event) => {
    if (["abbreviation", "color", "hasColor", "variant", "scale", "x", "y", "padding", "logoBackground", "crop", "backgroundMode", "contrast"].includes(event.target.name)) updatePreview();
  });
  form.addEventListener("invalid", (event) => {
    const section = event.target.closest("details");
    if (section) section.open = true;
  }, true);
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    try {
      if (logoReading) throw new Error("Wait for the logo to finish loading.");
      const data = new FormData(form);
      const string = (key) => String(data.get(key) ?? "").trim();
      const nativeName = string("nativeName");
      if (!nativeName) throw new Error("Enter the party’s native name.");
      const country = string("country").toUpperCase();
      const validURL = (key) => {
        const value = string(key);
        if (!value) return null;
        const url = webAddress(value);
        if (!url) throw new Error(titleCase(key) + " must start with http:// or https://.");
        return url;
      };
      const checkedURL = (value) => {
        const url = webAddress(value);
        if (!url) throw new Error("Enter a full HTTP or HTTPS address for every source.");
        return url;
      };
      const sources = newlineValues(string("sources")).map((line) => {
        const [labelOrUrl, ...rest] = line.split(" | ");
        const url = checkedURL(rest.length ? rest.join(" | ") : labelOrUrl);
        const previous = array(draft.sources).find((item) => item?.url === url) ?? {};
        return { ...previous, url, label: rest.length ? labelOrUrl : previous.label ?? "Source" };
      });
      const results = objectArray("Election results", string("results"));
      for (const result of results) {
        if (result.voteShare != null && (!Number.isFinite(Number(result.voteShare)) || Number(result.voteShare) < 0 || Number(result.voteShare) > 100)) throw new Error("Election vote shares must be between 0 and 100.");
        if (result.source && !webAddress(result.source)) throw new Error("Election result sources must use an HTTP or HTTPS URL.");
      }
      const relationships = withRelationshipSources(objectArray("Relationships", string("relationships")), draft.id);
      if (relationships.some((row) => row.parties.some((id) => typeof id !== "string" || (id !== draft.id && !state.parties.some((item) => item.id === id))))) throw new Error("Every relationship participant must use an existing party ID.");
      const secondaryColors = dataArray(string("secondaryColors"));
      if (secondaryColors.some((color) => !validColor(color, null))) throw new Error("Use six-digit hex values for secondary colors.");
      const regions = dataArray(string("regions")).map((region) => region.toUpperCase());
      if (regions.some((region) => !/^[A-Z0-9]+(?:-[A-Z0-9]+)*$/.test(region))) throw new Error("Enter valid region codes separated by commas.");
      const wikipedia = newlineValues(string("wikipedia")).map(checkedURL);
      const priorWiki = draft.wikipedia && !Array.isArray(draft.wikipedia) && typeof draft.wikipedia === "object" ? Object.values(draft.wikipedia) : null;
      const color = data.has("hasColor") ? validColor(string("color")) : null;
      await actions.upsert({
        ...draft,
        nativeName, country, regions, relationships, sources, results, secondaryColors,
        englishName: string("englishName") || null,
        abbreviation: string("abbreviation") || null,
        englishAbbreviation: string("englishAbbreviation") || null,
        aliases: string("aliases") === array(draft.aliases).join(", ") ? array(draft.aliases) : dataArray(string("aliases")),
        formerNames: dataArray(string("formerNames")),
        qid: string("qid") || null,
        website: validURL("website"),
        wikipedia: priorWiki && priorWiki.every((url, index) => webAddress(url) === wikipedia[index]) && priorWiki.length === wikipedia.length ? draft.wikipedia : wikipedia,
        logo: currentLogo,
        logoSource: validURL("logoSource"),
        logoSettings: settingsFrom(data),
        color,
        colorSource: color?.toLowerCase() === draft.color?.toLowerCase() ? draft.colorSource : color ? "Local edit" : null,
        founded: string("founded") || null,
        status: draft.status ?? "active",
        verifiedAt: string("verifiedAt") === verificationDay ? draft.verifiedAt ?? null : string("verifiedAt") || null,
        // Inherited international values stay derived unless the user changes them.
        ideologies: string("ideologies") !== array(draft.ideologies).join(", ") ? dataArray(string("ideologies")) : draft.custom ? draft.ownIdeologies ?? array(draft.ideologies) : draft.ideologies,
        position: draft.positionInheritedFrom && string("position") === (draft.position ?? "") ? null : string("position") || null,
        ownIdeologies: undefined, ideologyBasis: undefined, historicalIdeologies: undefined, internationalTies: undefined, positionInheritedFrom: undefined, internationalProfiles: undefined,
        epGroup: string("epGroup") || null,
        europeanAffiliations: dataArray(string("europeanAffiliations")),
        internationalAffiliations: dataArray(string("internationalAffiliations")),
        representation: numberedJSON("Parliamentary representation", string("representation")),
        quality: string("quality") || "manual",
      });
      close();
    } catch (error) {
      showIssue(error.message);
      notice.scrollIntoView({ block: "nearest" });
    }
  });
  updatePreview();
  return form;
}


// The parties an organization works in and the alliances it is a member of.
const hostsOf = (party) => distinct([...array(party?.hosts), ...array(party?.alliances)]);
const partyOrder = (a, b) => collator.compare(partyName(a), partyName(b));

export function breakPartyListTie(a, b, rank = profileRank) {
  return (b.membership?.count ?? -1) - (a.membership?.count ?? -1)
    || rank(b).score - rank(a).score || partyOrder(a, b);
}

export function profileRank(party) {
  const ideologies = new Set(array(party.ideologies).map(value => value?.trim()).filter(Boolean)).size;
  const linksAndLogo = Number(Boolean(party.website && webAddress(party.website)))
    + Number(Boolean(primaryWikipedia(party)))
    + Number(usableLogo(logoFor(party)));
  // Completeness affects sort order. Only the status tier limits nesting.
  const group = linksAndLogo || ideologies >= 3 ? 0 : ideologies ? 1 : 2;
  return { tier: group * 4 + partyTier(party), score: linksAndLogo + Number(ideologies > 0) };
}

/**
 * Put every part right below the party it belongs to, keeping the given order among
 * siblings. A part of several parties goes below the best placed one, and a part whose
 * host is not listed goes below the next host up. With `lift`, a family stands where its
 * best placed member would, so a strong party is not buried under a weak alliance.
 * A defunct wing of an active party stays among the defunct. A missing logo,
 * website or ideology must never sever a documented organizational link.
 */
export function nestParties(ranked, lookup = () => undefined, lift = true) {
  const place = new Map();
  ranked.forEach((party, index) => { if (!place.has(party.id)) place.set(party.id, index); });
  const nearestHost = (party) => {
    const seen = new Set([party.id]);
    for (let level = [party]; level.length;) {
      const ids = distinct(level.flatMap(hostsOf)).filter((id) => !seen.has(id));
      // The party that an organization works in comes before an alliance it also joined.
      for (const near of [level.flatMap((item) => array(item.hosts)), ids]) {
        const listed = near.filter((id) => ids.includes(id) && place.has(id) && partyTier(ranked[place.get(id)]) === partyTier(party)
          // A group that holds territory is only listed inside a party or front that holds it too.
          && (!party.territorialControl || ranked[place.get(id)].territorialControl)).map((id) => place.get(id));
        if (listed.length) {
          // A regional party can belong to both a party and a broad alliance.
          // Prefer the party or joint list even when the alliance ranks higher.
          const direct = listed.filter(index => {
            const coalition = ranked[index].coalition;
            return !coalition || coalition.jointList;
          });
          return Math.min(...(direct.length ? direct : listed));
        }
      }
      for (const id of ids) seen.add(id);
      level = ids.map(lookup).filter(Boolean);
    }
    return undefined;
  };
  const parents = [], children = ranked.map(() => []), roots = [];
  ranked.forEach((party, index) => {
    const host = nearestHost(party);
    let above = host;
    while (above !== undefined && above !== index) above = parents[above];
    // Two records that name each other as host cannot both be nested.
    if (host === undefined || above === index) roots.push(index);
    else {
      parents[index] = host;
      children[host].push(index);
    }
  });
  const best = (index) => lift ? Math.min(index, ...children[index].map(best)) : index;
  const walk = (indexes, depth) => indexes.map((index) => [best(index), index]).sort((a, b) => a[0] - b[0])
    .flatMap(([, index]) => [{ party: ranked[index], depth }, ...walk(children[index], depth + 1)]);
  return walk(roots, 0);
}

/**
 * Leave the parts of closed families out of a nested list. `keep(party)` names parts that
 * stay visible in a closed family. Returns one row for every party that is listed.
 */
export function foldFamilies(nested, isClosed, keep = () => false) {
  const roots = [], path = [];
  for (const { party, depth } of nested) {
    const node = { party, depth, parts: [] };
    (depth ? path[depth - 1].parts : roots).push(node);
    path[depth] = node;
    path.length = depth + 1;
  }
  const size = (nodes) => nodes.reduce((sum, node) => sum + 1 + size(node.parts), 0);
  const kept = (node) => keep(node.party) || node.parts.some(kept);
  const draw = ({ party, depth, parts }) => {
    const open = parts.length > 0 && !isClosed(party);
    return [{ party, depth, inside: size(parts), open }, ...(open ? parts : parts.filter(kept)).flatMap(draw)];
  };
  return roots.flatMap(draw);
}

// Every party has its place in the list from the start, but rows are only drawn, this many
// at a time, once they come within this many pixels of the screen. Until then one empty
// item holds the place of the group, with a usual height for each row not drawn before.
const ROWS_AT_ONCE = 20, DRAW_AHEAD = 1200, USUAL_HEIGHT = 88;

/** Attach the selector and database editor to one persistent DOM mount point. */
export function createPartyPanel(root, actions) {
  const { hierarchy } = actions;
  const hierarchyInput = el("input", { type: "checkbox", name: "showHierarchy", checked: hierarchy.enabled });
  hierarchyInput.addEventListener("change", () => hierarchy.set(hierarchyInput.checked));
  const hierarchyLabel = el("label", { className: "check compact", title: "Group member parties under alliances and caucuses under parties" }, hierarchyInput, "Show hierarchy");
  const worldwideInput = el("input", { type: "checkbox", name: "showWorldwide" });
  const worldwideLabel = el("label", { className: "check compact" }, worldwideInput, "Show worldwide organizations");
  worldwideInput.addEventListener("change", () => {
    list.scrollTop = 0;
    refreshList();
  });
  let state = null;
  let databaseOpen = false;
  let editor = null;
  let expanded = null;
  let filters = {};
  let list;
  let search;
  let tools;
  let count;
  let clearFilters;
  let filterToggle;
  let filtersOpen = false;
  let filtersOpenOnMap = false;
  let status;
  // The listed parties, the empty items of the groups not drawn yet, and how tall each row
  // was when last drawn.
  let rows = [], waiting = [], drawRow;
  const rowHeights = new Map();
  // Which families are closed: by hand while browsing, by hand in this search, and all others.
  const families = new Map(), foundFamilies = new Map();
  let allClosed = false, foldAll;
  let fullOrder = null;
  const recentUsage = new Map();

  root.classList.add("pm-party-panel");
  // Which element scrolls depends on the screen size, so listen for all of them.
  document.addEventListener("scroll", drawNearby, { capture: true, passive: true });
  const resized = new ResizeObserver(drawNearby);

  function emptyFilters() {
    return { query: "", ideology: "", legal: "", affiliation: "", left: false, restrictions: false, defunct: false, jointLists: false, factions: false, ppdb: false, favorites: false, scope: "", role: "", sort: "strength", active: "", databaseCountry: state?.territory?.country ?? "" };
  }

  function displayEditor(id) {
    editor = id ?? "new";
    render();
    root.querySelector("[name=nativeName]")?.focus();
  }

  function closeEditor() {
    editor = null;
    render();
  }

  function partyActionError(error) {
    status.hidden = false;
    status.textContent = error?.message || "The change could not be saved.";
  }

  function run(action, ...args) {
    try {
      return Promise.resolve(action(...args)).catch(partyActionError);
    } catch (error) {
      partyActionError(error);
      return Promise.resolve();
    }
  }

  function allEligible() {
    if (databaseOpen) return filters.databaseCountry ? state.parties.filter((party) => party.country === filters.databaseCountry) : state.parties;
    return state.territory ? state.parties.filter((party) => partyIsAvailable(party, state.territory)) : [];
  }

  const role = (party) => roleIn(party, databaseOpen ? null : state.territory);
  const searchMatches = (party) => searchParty(party, filters.query, state.regionNames) && passesFilters(party);
  function passesFilters(party) {
    if (!databaseOpen && !worldwideInput.checked && partyIsWorldwide(party)) return false;
    if (filters.jointLists && !party.coalition?.jointList) return false;
    if (filters.factions && !(party.partOf ?? party.factionOf)) return false;
    if (filters.left && !isCommunistOrSocialist(party)) return false;
    if (filters.restrictions && !hasBanHistory(party)) return false;
    if (filters.defunct && (!partyIsDefunct(party) || isArchived(party))) return false;
    if (filters.ppdb && !party.ppdb) return false;
    if (filters.favorites && !state.favorites.includes(party.id)) return false;
    if (filters.scope === "focus" && !regionalFocus(party)) return false;
    if (filters.scope === "national" && array(party.regions).length > 0) return false;
    if (filters.scope === "regional" && array(party.regions).length === 0) return false;
    if (filters.role === "gov" && role(party) !== "main-government" && role(party) !== "government") return false;
    if (filters.role === "territory" && !party.territorialControl) return false;
    if (filters.role === "opp" && role(party) !== "main-opposition" && role(party) !== "opposition") return false;
    if (filters.ideology && !ideologiesOf(party).includes(filters.ideology)) return false;
    if (filters.legal && party.legalStatus !== filters.legal) return false;
    if (filters.affiliation && !formatAffiliation(party).includes(filters.affiliation)) return false;
    if (!databaseOpen || !filters.active) return true;
    if (filters.active === "archived") return isArchived(party);
    if (filters.active === "defunct") return partyIsDefunct(party) && !isArchived(party);
    if (filters.active === "uncertain") return uncertainStatuses.includes(party.status) && !isArchived(party);
    return party.status === filters.active && !isArchived(party);
  }

  function refreshTools() {
    const eligible = allEligible();
    const options = (getValues) => distinct(eligible.flatMap(getValues)).sort(collator.compare).map((value) => [value, value]);
    const make = (name, label, values) => {
      const field = selectControl(name, label, values, filters[name]);
      if (field.value !== filters[name]) filters[name] = field.value;
      field.addEventListener("change", () => {
        filters[name] = field.value;
        if (name === "databaseCountry") refreshTools();
        refreshList();
      });
      return field;
    };
    const territories = distinct([...array(state.countries).map((country) => country.country || country.id || country), ...state.parties.map((party) => party.country)]).sort(collator.compare);
    tools.replaceChildren(
      el("div", { className: "pm-party-options" },
        make("sort", "Sort parties", [["strength", "Election result"], ["membership", "Membership"], ["name", "Name"], ["frequent", "Frequently used"], ...(state.relatedTo ? [["contact", "Latest contact"]] : [])]),
        databaseOpen && make("databaseCountry", "Filter by country", [["", "All countries"], ...territories.map((country) => [country, country])]),
        make("ideology", "Filter by ideology", [["", "Any ideology"], ...options(ideologiesOf)]),
        make("affiliation", "Filter by affiliation", [["", "Any affiliation"], ...options(formatAffiliation)]),
      ),
      hierarchyLabel,
      ...(!databaseOpen && eligible.some(partyIsWorldwide) ? [worldwideLabel] : []),
    );
  }

  function refreshHierarchy() {
    hierarchyInput.checked = hierarchy.enabled;
    if (list?.isConnected && filters.sort === "strength") {
      list.scrollTop = 0;
      refreshList();
    }
  }

  // Says at a glance what kind of organization this is and which party it sits in.
  function factionLabel(party) {
    const hosts = party.partOf ?? party.factionOf;
    if (!hosts) return [];
    const names = hosts.map((id) => state.parties.find((host) => host.id === id)).filter(Boolean).map((host) => host.abbreviation || host.englishName || host.nativeName);
    // An independent ally works with a party without being part of it.
    const ally = Array.isArray(party.hosts) && !party.hosts.length;
    return [[party.organizationType, names.join("/")].filter(Boolean).join(ally ? " allied with " : " in ")];
  }

  function refreshList() {
    const byElection = filters.sort === "strength";
    hierarchyLabel.hidden = !byElection;
    const grouped = byElection && hierarchy.enabled;
    const byMembership = filters.sort === "membership";
    const eligible = allEligible();
    const everyone = new Map(state.parties.map((party) => [party.id, party]));
    const ranked = eligible.filter(searchMatches);
    const matches = new Set(ranked);
    if (filters.query && grouped) {
      // Only a tree search offers parts that do not match the query themselves.
      const found = new Set(ranked.map((party) => party.id));
      const insideFound = (party, seen = new Set()) => hostsOf(party).some((id) => {
        if (seen.has(id)) return false;
        seen.add(id);
        return found.has(id) || insideFound(everyone.get(id), seen);
      });
      ranked.push(...eligible.filter((party) => !matches.has(party) && insideFound(party) && passesFilters(party)));
    }
    const activeTerritory = databaseOpen ? null : state.territory;
    const regionRule = parliamentRule(activeTerritory);
    const latestCycleMs = activeTerritory ? latestTerritoryCycleMs(eligible, activeTerritory) : NaN;
    const seatStrength = (party) => {
      if (!regionRule) return partySeats(party);
      const matched = array(party.parliamentaryRepresentation).filter((entry) => Number(entry?.seats) > 0 && regionRule.chamber(entry));
      return Math.max(0, ...matched.map((entry) => Number(entry.seats)));
    };
    const recordedShare = (party) => {
      const share = latestResult(party, activeTerritory, latestCycleMs)?.voteShare;
      return share == null || !Number.isFinite(Number(share)) ? -1 : Number(share);
    };
    const latestSeats = (party) => {
      const current = seatStrength(party);
      if (current > 0) return current;
      const resSeats = latestResult(party, activeTerritory, latestCycleMs)?.seats;
      return resSeats != null && Number.isFinite(Number(resSeats)) && Number(resSeats) > 0 ? Number(resSeats) : 0;
    };
    // Parties known only by seats are placed among those with a vote share by the
    // share that many seats stood for in this country.
    const byId = new Map(eligible.map((party) => [party.id, party]));
    const known = eligible.filter((party) => recordedShare(party) >= 0 && latestSeats(party) > 0);
    const perSeat = known.reduce((sum, party) => sum + recordedShare(party), 0) / known.reduce((sum, party) => sum + latestSeats(party), 0);
    const shares = new Map(), nationwide = databaseOpen || state.territory?.id === state.territory?.country;
    const upperSeats = (party) => nationwide && !regionRule && !latestSeats(party) ? party.upperHouse?.seats ?? 0 : 0;
    const latestShare = (party) => {
      if (!shares.has(party.id)) {
        const recorded = recordedShare(party), estimate = latestSeats(party) * perSeat, own = recorded >= 0 ? recorded : estimate > 0 ? estimate : -1;
        shares.set(party.id, own);
        // Countrywide, a part is never stronger than the party or list it stands in; in
        // its own region its result there counts as it is.
        const above = nationwide ? array(party.hosts).map((id) => byId.get(id)).filter(Boolean).map(latestShare).filter((share) => share >= 0) : [];
        if (above.length) shares.set(party.id, Math.min(own, Math.max(...above)));
      }
      return shares.get(party.id);
    };
    const inLatestCycle = (party) => (latestShare(party) >= 0 || latestSeats(party) > 0 || Boolean(latestResult(party, activeTerritory, latestCycleMs))) ? 1 : 0;
    const rulingWithoutBallot = (party) => (!databaseOpen && role(party) === "main-government" && !inLatestCycle(party)) ? 1 : 0;
    const govPriority = (party) => role(party) === "main-government" ? 2 : role(party) === "government" ? 1 : 0;
    const quality = (party) => (state.usage?.[party.id] ?? 0) + (recentUsage.get(party.id) ?? 0);
    const contacts = filters.sort === "contact" ? new Map(eligible.map((party) => [party.id, latestContact(party, state.parties, state.relatedTo)?.date ?? ""])) : null;
    const divided = !databaseOpen && eligible.some((party) => party.territorialControl);
    const ranks = new Map();
    const rank = (party) => {
      if (!ranks.has(party)) ranks.set(party, profileRank(party));
      return ranks.get(party);
    };
    const listTier = (party) => rank(party).tier;
    const fallback = (a, b) => breakPartyListTie(a, b, rank);
    const compare = (a, b) => {
      const tierDiff = listTier(a) - listTier(b);
      if (tierDiff) return tierDiff;
      if (byElection) {
        const controlDiff = divided ? controlRank(a, role(a)) - controlRank(b, role(b)) : 0;
        if (controlDiff) return controlDiff;
        // In autocracies, absolute monarchies, or non-parliamentary regimes where the ruling movement/family
        // holds power without parliamentary election results (e.g. Taliban in AF, HTS in SY, Polisario in EH),
        // always pin the ruling group at the top when sorted by election results.
        const rulingDiff = rulingWithoutBallot(b) - rulingWithoutBallot(a);
        if (rulingDiff) return rulingDiff;
        if (filters.scope === "regional") {
          const priority = Number(Boolean(regionalFocus(b))) - Number(Boolean(regionalFocus(a)));
          if (priority) return priority;
        }
        const cycleDiff = inLatestCycle(b) - inLatestCycle(a);
        if (cycleDiff) return cycleDiff;
        if (!inLatestCycle(a)) {
          const upperDiff = upperSeats(b) - upperSeats(a);
          if (upperDiff) return upperDiff;
        }
        const sa = latestShare(a), sb = latestShare(b);
        if (sa >= 0 && sb >= 0 && sb !== sa) return sb - sa;
        const seatDiff = latestSeats(b) - latestSeats(a);
        if (seatDiff) return seatDiff;
        if (sb !== sa) return sb - sa;
        const partDiff = Number(Boolean(a.hosts?.length)) - Number(Boolean(b.hosts?.length));
        if (partDiff) return partDiff;
        if (!inLatestCycle(a) && !inLatestCycle(b)) {
          const govDiff = govPriority(b) - govPriority(a);
          if (govDiff) return govDiff;
        }
        return fallback(a, b);
      }
      if (filters.sort === "frequent") return quality(b) - quality(a) || fallback(a, b);
      if (contacts) return contacts.get(b.id).localeCompare(contacts.get(a.id)) || fallback(a, b);
      return partyOrder(a, b);
    };
    if (!grouped) {
      ranked.sort(byMembership ? fallback : compare);
    } else {
      // Keep each party's election position even when its host is filtered out.
      const orderKey = [databaseOpen, filters.databaseCountry, filters.sort, filters.scope].join();
      if (fullOrder?.state !== state || fullOrder.key !== orderKey) {
        const whole = nestParties([...eligible].sort(compare), (id) => everyone.get(id), true);
        fullOrder = { state, key: orderKey, spots: new Map(whole.map(({ party }, index) => [party, index])) };
      }
      ranked.sort((a, b) => fullOrder.spots.get(a) - fullOrder.spots.get(b));
    }
    count.textContent = matches.size === 1 ? "1 party" : matches.size.toLocaleString("en") + " parties";
    const filterCount = Object.entries(filters).filter(([key, value]) =>
      !["sort", "query"].includes(key) && !(key === "databaseCountry" && !databaseOpen) && value).length;
    const filtered = Boolean(filterCount || filters.query);
    filterToggle.textContent = filterCount ? `Filters (${filterCount})` : "Sort & filter";
    clearFilters.hidden = !filtered;
    foldAll.hidden = true;
    if (!ranked.length) {
      rows = [];
      list.replaceChildren(el("p", { className: "pm-party-empty" }, filtered
        ? "No matches. Try a shorter name or clear the filters."
        : databaseOpen ? "There are no party records for this country." : "No verified active parties are available for this territory."));
      return;
    }
    const selected = !databaseOpen && (state.selectedId || state.inheritedId);
    let nested = !grouped ? ranked.map(party => ({ party, depth: 0 }))
      : nestParties(ranked, (id) => everyone.get(id), false);
    if (filters.query && byElection) {
      // The party that was typed in full comes first, not below long families that also match.
      const query = normalizeSearch(filters.query), families = [];
      for (const row of nested) {
        if (row.depth) families.at(-1).push(row);
        else families.push([row]);
      }
      const named = ({ party }) => matches.has(party) && partyIndex([party])[0].names.includes(query);
      const first = new Set(families.filter((family) => family.some(named)));
      nested = [...first, ...families.filter((family) => !first.has(family))].flat();
    }
    const isClosed = (party) => filters.query ? foundFamilies.get(party.id) ?? false : families.get(party.id) ?? allClosed;
    const folded = foldFamilies(nested, isClosed, (party) => party.id === selected || party.id === expanded || Boolean(filters.query) && matches.has(party));
    const hosts = folded.filter((row) => row.inside);
    foldAll.hidden = Boolean(filters.query) || !hosts.length;
    const anyOpen = hosts.some((row) => row.open);
    foldAll.textContent = anyOpen ? "Collapse all" : "Expand all";
    foldAll.title = anyOpen ? "Show only the parties themselves" : "Show every caucus, wing and member party";
    foldAll.dataset.fold = anyOpen ? "closed" : "open";
    const inset = (depth) => depth ? { className: "is-part", data: { depth }, style: "--depth:" + Math.min(depth, 3) } : {};
    drawRow = ({ party, depth, inside, open }) => {
      const favorite = state.favorites.includes(party.id);
      const result = latestResult(party, activeTerritory, latestCycleMs);
      const selectedHere = party.id === selected;
      const description = distinct([
        coalitionLabel(party),
        ...factionLabel(party),
        ...shortNames(party),
        databaseOpen ? party.country : null,
      ]).join(" · ");
      const tags = [];
      for (const list of array(party.jointLists)) {
        tags.push(el("span", { className: "pm-party-tag" },
          ["On " + (list.englishName || partyName(list)), list.year].filter(Boolean).join(" · ")));
      }
      if (partyCanBeSelected(party) && party.status !== "active") {
        const status = titleCase(party.status);
        tags.push(el("span", { className: "pm-party-tag" }, status));
      }
      const regionInfo = formatRegions(party, state.regionNames);
      if (regionInfo) {
        const focus = regionalFocus(party);
        if (focus) tags.push(el("span", { className: "pm-party-tag is-regional",
          title: "Recorded national legislative campaign, representation or support for autonomy, independence or self-determination" }, focus));
        tags.push(el("span", {
          className: "pm-party-tag is-regional",
          data: { regionalScope: regionInfo.codes.join(",") },
          title: `Applies only to ${regionInfo.full}`,
        }, `Regional · ${regionInfo.short}`));
      } else if (partyCanBeSelected(party) && partyIsWorldwide(party)) {
        tags.push(el("span", {
          className: "pm-party-tag is-regional",
          title: "International organization selectable in any country or territory worldwide",
        }, "Worldwide"));
      }
      if (party.position) tags.push(el("span", { className: "pm-party-tag is-position" }, positionLabel(party.position)));
      for (const epTag of partyEpGroups(party)) {
        tags.push(el("span", { className: "pm-party-tag is-ep" }, epTag));
      }
      if (GOVERNMENT_ROLE_TAG[role(party)]) {
        const isGov = role(party) === "main-government" || role(party) === "government";
        tags.push(el("span", {
          className: `pm-party-tag ${isGov ? "is-gov" : "is-opp"}`,
          title: GOVERNMENT_ROLE_DETAIL[role(party)],
        }, GOVERNMENT_ROLE_TAG[role(party)]));
      }
      if (party.territorialControl) {
        tags.push(el("span", {
          className: "pm-party-tag is-territory",
          title: "Territory held: " + party.territorialControl.area,
        }, "Holds territory"));
      }
      tags.push(...array(party.ideologies).slice(0, 3).map((value) => el("span", { className: "pm-party-tag" }, value)));
      const hasParl = seatStrength(party) > 0;
      if (hasParl) tags.push(el("span", { className: "pm-party-tag" }, "Parliament"));
      else if (!regionRule && hasRecordedRepresentation(party)) tags.push(el("span", { className: "pm-party-tag" }, "Seats recorded"));
      const vote = voteLabel(result);
      const curSeats = latestSeats(party);
      if (vote) tags.unshift(el("span", { className: "pm-party-tag is-result", title: [result.election, result.date].filter(Boolean).join(" · ") }, vote));
      else if (curSeats > 0) tags.unshift(el("span", { className: "pm-party-tag is-result", title: [result?.election, result?.date].filter(Boolean).join(" · ") || "Current parliament" }, `${curSeats}${!regionRule && !hasParl && result?.scope === "regional" ? " regional" : ""} ${curSeats === 1 ? "seat" : "seats"}`));
      else if (upperSeats(party) > 0) tags.unshift(el("span", { className: "pm-party-tag is-result", title: party.upperHouse.chamber }, `${party.upperHouse.seats} upper-house ${party.upperHouse.seats === 1 ? "seat" : "seats"}`));
      const { count: members, qualifier, date } = party.membership ?? {};
      if (members != null || byMembership) {
        tags.unshift(el("span", {
          className: "pm-party-tag is-membership",
          title: [members == null ? "Membership not reported" : "Reported membership", qualifier, date].filter(Boolean).join(" · "),
        }, members == null ? "Members unknown" : `${members.toLocaleString("en")} ${members === 1 ? "member" : "members"}`));
      }
      if (contacts?.get(party.id)) tags.push(el("span", { className: "pm-party-tag" }, contacts.get(party.id)));
      const nationalView = !databaseOpen && state.territory && state.territory.id === state.territory.country;
      const choose = el("button", {
        type: "button", className: "pm-party-choice", data: { partyChoice: party.id },
        "aria-pressed": databaseOpen ? null : String(Boolean(selectedHere)),
        title: nationalView && regionInfo ? `Applies only to ${regionInfo.full} (keeps the rest of ${state.territory.name} selectable as a whole)` : undefined,
        onClick: () => {
          if (databaseOpen) {
            displayEditor(party.id);
            return;
          }
          recentUsage.set(party.id, (recentUsage.get(party.id) ?? 0) + 1);
          run(actions.select, party.id);
        },
      }, partyMark(party), el("span", { className: "pm-party-choice-copy" },
        el("span", { className: "pm-party-name", dir: "auto" }, partyName(party)),
        description && el("span", { className: "pm-party-description", dir: "auto" }, description),
        tags.length > 0 && el("span", { className: "pm-party-tags" }, tags),
      ));
      const show = expanded === party.id;
      const showDetails = button(show ? "−" : "⋯", () => {
        expanded = show ? null : party.id;
        refreshList();
        rowOf(party.id)?.querySelector("[data-party-detail]").focus();
      }, { className: "pm-party-icon", title: "Party details", "aria-label": "Details for " + partyName(party), "aria-expanded": String(show), data: { partyDetail: party.id } });
      const siteHref = webAddress(party.website);
      const wikiHref = primaryWikipedia(party);
      const siteLink = siteHref && el("a", {
        href: siteHref, target: "_blank", rel: "noreferrer",
        className: "pm-party-icon pm-party-link",
        title: party.websiteEvidence || "Official website",
        "aria-label": (party.websiteEvidence || "Official website") + " for " + partyName(party),
        data: { partyWebsite: party.id },
      }, globeIcon());
      const wikiLink = wikiHref && el("a", {
        href: wikiHref, target: "_blank", rel: "noreferrer",
        className: "pm-party-icon pm-party-link pm-party-wiki-link",
        title: "Wikipedia article",
        "aria-label": "Wikipedia article for " + partyName(party),
        data: { partyWikipedia: party.id },
      }, "W");
      const row = el("div", { className: "pm-party-row" + (selectedHere ? " is-selected" : "") },
        choose, el("div", { className: "pm-party-row-actions" },
          siteLink,
          wikiLink,
          button(favorite ? "★" : "☆", () => run(actions.favorite, party.id), { className: "pm-party-icon pm-favorite", title: favorite ? "Remove favorite" : "Add favorite", "aria-label": (favorite ? "Remove " : "Favorite ") + partyName(party), "aria-pressed": String(favorite) }),
          showDetails,
        ),
        show && el("div", { className: "pm-party-row-details" },
          actions.affiliations?.(party),
          showPartyDetails(party, state.parties, state.relatedTo, state.regionNames),
          button(isArchived(party) ? "View archived record" : "Edit party", () => displayEditor(party.id)),
          isArchived(party) && actions.restore && button("Restore party", () => run(actions.restore, party.id)),
        ),
      );
      const toggle = inside > 0 && button(`${open ? "▾" : "▸"} ${inside} ${inside === 1 ? "group" : "groups"} inside`, () => {
        setFamily(party.id, open);
        rowOf(party.id)?.querySelector("[data-family]")?.focus({ preventScroll: true });
      }, { className: "pm-family-toggle", "aria-expanded": String(open), "aria-label": `${inside} ${inside === 1 ? "group" : "groups"} inside ${partyName(party)}`, data: { family: party.id } });
      return el("li", { ...inset(depth), data: { ...inset(depth).data, partyRow: party.id } }, row, toggle);
    };
    rememberHeights();
    rows = folded;
    waiting = [];
    for (let start = 0; start < rows.length; start += ROWS_AT_ONCE) {
      const group = rows.slice(start, start + ROWS_AT_ONCE);
      const height = group.reduce((sum, { party }) => sum + (rowHeights.get(party.id) ?? USUAL_HEIGHT), 0);
      waiting.push(el("li", { "aria-hidden": "true", className: "is-waiting", style: `--rows:${height}px;--gaps:${group.length - 1}` }));
    }
    list.replaceChildren(el("ol", { className: "pm-party-results" }, waiting));
    drawNearby();
  }

  /** Keep the height of every drawn row, so that redrawing the list does not move it. */
  function rememberHeights() {
    if (!rows.length || !list.clientWidth) return;
    for (const { item, party } of rows) {
      if (!item) continue;
      if (item.querySelector(".pm-party-row-details")) rowHeights.delete(party.id);
      else rowHeights.set(party.id, item.getBoundingClientRect().height);
    }
  }

  /** Draw a group of rows. Returns whether it was still waiting. */
  function drawGroup(group) {
    if (!waiting[group]) return false;
    const drawn = rows.slice(group * ROWS_AT_ONCE, (group + 1) * ROWS_AT_ONCE);
    for (const row of drawn) row.item = drawRow(row);
    waiting[group].replaceWith(...drawn.map((row) => row.item));
    waiting[group] = null;
    return true;
  }

  /** Draw the rows on the screen and just outside it. */
  function drawNearby() {
    if (!rows.length || !list?.isConnected || !waiting.some(Boolean)) return;
    // A hidden list has no positions to go by. The resize that shows it comes back here.
    if (!list.clientWidth) {
      drawGroup(0);
      return;
    }
    const topOf = (group) => (waiting[group] ?? rows[group * ROWS_AT_ONCE].item).getBoundingClientRect().top;
    // Drawn rows can be shorter than the place held for them, which brings more of them near.
    for (let drawn = true; drawn;) {
      drawn = false;
      // Find the last group that starts above the area to draw.
      let low = 0, high = waiting.length - 1;
      while (low < high) {
        const middle = low + high + 1 >> 1;
        if (topOf(middle) < -DRAW_AHEAD) low = middle;
        else high = middle - 1;
      }
      const near = [low];
      while (near.at(-1) + 1 < waiting.length && topOf(near.at(-1) + 1) < innerHeight + DRAW_AHEAD) near.push(near.at(-1) + 1);
      for (const group of near) drawn = drawGroup(group) || drawn;
    }
  }

  function setFamily(id, closed) {
    (filters.query ? foundFamilies : families).set(id, closed);
    refreshList();
  }

  /** The list item of a party, drawn even when it is far from the screen. */
  function rowOf(id) {
    const index = rows.findIndex((row) => row.party.id === id);
    if (index < 0) return null;
    drawGroup(Math.floor(index / ROWS_AT_ONCE));
    return rows[index].item;
  }

  function focusChoice(index) {
    if (rows[index]) rowOf(rows[index].party.id).querySelector(".pm-party-choice").focus();
  }

  function chips() {
    function chip(key, label) {
      const toggle = button(label, () => {
        filters[key] = !filters[key];
        toggle.setAttribute("aria-pressed", String(filters[key]));
        refreshList();
      }, { className: "pm-party-chip", "aria-pressed": String(filters[key]) });
      return toggle;
    }
    const eligible = allEligible();
    const hasRegional = eligible.some((party) => array(party.regions).length > 0);
    const hasNational = eligible.some((party) => array(party.regions).length === 0);
    const scopeButtons = [];
    if (hasRegional) {
      const makeScope = (value, label) => {
        const toggle = button(label, () => {
          filters.scope = filters.scope === value ? "" : value;
          for (const btn of scopeButtons) btn.setAttribute("aria-pressed", String(btn.dataset.scopeFilter === filters.scope));
          refreshList();
        }, { className: "pm-party-chip", "aria-pressed": String(filters.scope === value), data: { scopeFilter: value } });
        scopeButtons.push(toggle);
        return toggle;
      };
      if (hasNational) makeScope("national", "Nationwide parties");
      if (eligible.some(regionalFocus)) {
        const focus = makeScope("focus", "National contests & self-rule");
        focus.title = "Regional parties with national election records or autonomy and independence goals";
      }
      if (hasNational) makeScope("regional", "Regional parties");
    }
    const hasGov = eligible.some((party) => role(party) === "main-government" || role(party) === "government");
    const hasOpp = eligible.some((party) => role(party) === "main-opposition" || role(party) === "opposition");
    const roleButtons = [];
    const hasTerritory = eligible.some((party) => party.territorialControl);
    if (hasGov || hasOpp || hasTerritory) {
      const makeRole = (value, label) => {
        const toggle = button(label, () => {
          filters.role = filters.role === value ? "" : value;
          for (const btn of roleButtons) btn.setAttribute("aria-pressed", String(btn.dataset.roleFilter === filters.role));
          refreshList();
        }, { className: "pm-party-chip", "aria-pressed": String(filters.role === value), data: { roleFilter: value } });
        roleButtons.push(toggle);
        return toggle;
      };
      if (hasGov) makeRole("gov", "Gov");
      if (hasTerritory) makeRole("territory", "Holds territory");
      if (hasOpp) makeRole("opp", "Opp");
    }
    return el("div", { className: "pm-party-chips" }, ...scopeButtons, ...roleButtons,
      (filters.restrictions || eligible.some(hasBanHistory)) && chip("restrictions", "Ban history"),
      (databaseOpen || eligible.some(partyIsDefunct)) && chip("defunct", "Defunct"),
      (filters.jointLists || eligible.some(party => party.coalition?.jointList)) && chip("jointLists", "Joint election lists"),
      (filters.factions || eligible.some(party => party.partOf ?? party.factionOf)) && chip("factions", "Caucuses & factions"),
      databaseOpen && chip("ppdb", "PPDB"),
      chip("favorites", "Favorites"));
  }

  function render(next) {
    let scrollTop = 0;
    if (next) {
      const changed = (next.territory?.id ?? null) !== (state?.territory?.id ?? null);
      const databaseChanged = typeof next.database === "boolean" && next.database !== databaseOpen;
      if (typeof next.database === "boolean") databaseOpen = next.database;
      state = { parties: [], favorites: [], ...next };
      if (changed || databaseChanged || filters.query == null) {
        if (databaseChanged) {
          if (databaseOpen) filtersOpenOnMap = filtersOpen;
          filtersOpen = databaseOpen || filtersOpenOnMap;
        }
        filters = emptyFilters();
        expanded = null;
        if (!databaseOpen || databaseChanged) editor = null;
      } else if (list?.isConnected) {
        scrollTop = list.scrollTop;
      }
    }
    if (!state) return;
    if (editor) {
      const party = state.parties.find((item) => item.id === editor);
      root.replaceChildren(buildEditor(party, state, actions, closeEditor));
      return;
    }

    const territory = state.territory;
    const label = databaseOpen ? "Party database" : territory?.name || "Select a territory";
    const viewSwitch = button(databaseOpen ? "Back to map" : "Party database", () => {
      const control = databaseOpen ? actions.closeDatabase : actions.openDatabase;
      if (control) {
        run(control);
        return;
      }
      databaseOpen = !databaseOpen;
      filters = emptyFilters();
      expanded = null;
      render();
      if (databaseOpen) search?.focus();
    });
    const add = actions.upsert && (territory || databaseOpen) ? button("Add party", () => displayEditor(), { className: "pm-party-button pm-party-add" }) : null;
    const sharedHeading = typeof actions.closeDatabase === "function" || typeof actions.openDatabase === "function";
    const navigation = !sharedHeading || databaseOpen ? viewSwitch : null;
    const heading = !sharedHeading || navigation ? el("div", { className: "pm-party-heading" },
      sharedHeading ? null : el("h2", {}, label),
      el("div", { className: "pm-party-heading-actions" }, navigation, !sharedHeading && add),
    ) : document.createDocumentFragment();
    status = el("p", { className: "pm-party-issue", role: "alert", hidden: true });
    if (!territory && !databaseOpen) {
      root.replaceChildren(heading, el("p", { className: "pm-party-empty" }, "Choose a country or region on the map to assign a party."));
      return;
    }

    const oldSearchFocused = document.activeElement === search;
    const oldSearchRange = oldSearchFocused ? [search.selectionStart, search.selectionEnd] : null;
    search = el("input", { type: "search", placeholder: "Search parties", "aria-label": "Search parties", value: filters.query, autocomplete: "off" });
    search.addEventListener("input", () => {
      filters.query = search.value;
      foundFamilies.clear();
      list.scrollTop = 0;
      refreshList();
    });
    search.addEventListener("keydown", (event) => {
      if (event.key === "ArrowDown" || event.key === "Enter") {
        event.preventDefault();
        focusChoice(0);
      }
    });
    rememberHeights();
    rows = [];
    list = el("div", { className: "pm-party-list" });
    resized.disconnect();
    resized.observe(list);
    list.addEventListener("keydown", (event) => {
      // Right opens the family of the focused party. Left closes it, or goes up to its party.
      if (["ArrowLeft", "ArrowRight"].includes(event.key) && event.target.matches(".pm-party-choice")) {
        const row = event.target.closest("li"), id = event.target.dataset.partyChoice;
        const toggle = row.querySelector("[data-family]"), open = toggle?.getAttribute("aria-expanded") === "true";
        if (event.key === "ArrowRight" ? toggle : open) {
          event.preventDefault();
          setFamily(id, event.key === "ArrowLeft");
          rowOf(id)?.querySelector(".pm-party-choice").focus();
        } else if (event.key === "ArrowLeft" && row.dataset.depth) {
          event.preventDefault();
          let host = rows.findIndex((entry) => entry.party.id === id);
          const { depth } = rows[host];
          do host--; while (rows[host]?.depth >= depth);
          focusChoice(host);
        }
        return;
      }
      if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) return;
      const index = rows.findIndex((row) => row.party.id === event.target.dataset.partyChoice);
      if (index < 0) return;
      event.preventDefault();
      if (event.key === "Home") focusChoice(0);
      else if (event.key === "End") focusChoice(rows.length - 1);
      else if (event.key === "ArrowUp" && index === 0) search.focus();
      else focusChoice(index + (event.key === "ArrowDown" ? 1 : -1));
    });
    count = el("p", { className: "pm-party-count", "aria-live": "polite" });
    clearFilters = button("Clear filters", () => {
      filters = { ...emptyFilters(), sort: filters.sort, databaseCountry: "" };
      expanded = null;
      render();
      search.focus();
    }, { className: "link-button pm-clear-filters" });
    foldAll = button("Collapse all", () => {
      allClosed = foldAll.dataset.fold === "closed";
      families.clear();
      refreshList();
    }, { className: "link-button pm-fold-all", hidden: true });
    filterToggle = button("Sort & filter", () => {
      filtersOpen = !filtersOpen;
      filterToggle.setAttribute("aria-expanded", String(filtersOpen));
      filterGroup.hidden = !filtersOpen;
    }, { className: "pm-party-button pm-filter-toggle", "aria-expanded": String(filtersOpen), "aria-controls": "pm-party-filters" });
    const resultsHeader = el("div", { className: "pm-results-header" }, count, foldAll, clearFilters, sharedHeading && add);
    tools = el("div", {});
    refreshTools();
    const selected = state.parties.find((party) => party.id === (state.selectedId || state.inheritedId));
    const clearLabel = state.regional ? "Remove override" : "Clear selection";
    const selectionCaption = state.selectedId
      ? state.savedOverride ? "Saved override · hidden on map"
        : state.regional ? "Regional override"
          : state.separateBallot ? "Selected party" : "National default"
      : "Inherited selection from the national pick";
    const bannerSub = selected ? distinct([coalitionLabel(selected), ...shortNames(selected)]).join(" · ") : "";
    const banner = !databaseOpen && selected && el("div", { className: "pm-party-selection" },
      partyMark(selected),
      el("div", {},
        el("span", { className: "pm-party-caption" }, selectionCaption),
        el("strong", { dir: "auto" }, partyName(selected)),
        bannerSub && el("span", { className: "pm-party-caption", dir: "auto" }, bannerSub),
      ),
      state.selectedId && actions.clear && button(clearLabel, () => run(actions.clear)),
    );
    const regionalSummary = !databaseOpen && state.regionalPicks?.length && (() => {
      const picks = state.regionalPicks;
      const compact = picks.length > 3;
      return el("details", { className: "pm-regional-picks", open: !compact, data: { regionalPicks: territory?.id } },
        el("summary", { className: "pm-regional-picks-head" },
          el("span", { className: "pm-party-caption" },
            `${picks.length} regional ${picks.length === 1 ? "override" : "overrides"}`,
          ),
        ),
        el("div", { className: "pm-regional-picks-list" }, picks.map(({ regionId, regionName, party }) => el("div", { className: "pm-regional-pick" },
          el("button", {
            type: "button", className: "pm-regional-pick-open", data: { openRegionPick: regionId },
            onClick: () => actions.openRegion && run(actions.openRegion, regionId),
          },
            el("span", { className: "pm-regional-pick-dot", style: "background:" + displayColor(party) }),
            el("span", { className: "pm-regional-pick-name" }, `${regionName}: ${partyName(party)}`),
          ),
          actions.clearRegion && button("×", () => run(actions.clearRegion, regionId), {
            className: "pm-party-icon", title: "Remove " + regionName + " selection",
            "aria-label": "Remove " + regionName + " selection", data: { clearRegionPick: regionId },
          }),
        ))),
      );
    })();
    const filterGroup = el("div", { className: "pm-filter-group", id: "pm-party-filters", hidden: !filtersOpen }, chips(), tools);
    root.replaceChildren(heading, banner || document.createDocumentFragment(), regionalSummary || document.createDocumentFragment(), status,
      el("div", { className: "pm-search-row" }, search, filterToggle), filterGroup, resultsHeader, list);
    refreshList();
    if (scrollTop) {
      list.scrollTop = scrollTop;
      drawNearby();
    }
    if (oldSearchRange) {
      search.focus();
      search.setSelectionRange(...oldSearchRange);
    }
  }

  /** Show one record and its details, such as a search result from outside the panel. */
  function reveal(party) {
    if (!state || (!databaseOpen && !state.territory)) return;
    if (!databaseOpen && partyIsWorldwide(party)) worldwideInput.checked = true;
    editor = null;
    filters = { ...emptyFilters(), query: partyName(party), databaseCountry: databaseOpen ? party.country : "" };
    foundFamilies.clear();
    expanded = party.id;
    render();
    const row = rowOf(party.id)?.querySelector(".pm-party-choice");
    row?.focus({ preventScroll: true });
    row?.scrollIntoView({ block: "nearest" });
  }

  return { render, reveal, refreshHierarchy };
}



/** Validates the local or inline logo of a record being imported. */
export function sanitizeLogo(logo) {
  if (logo == null || logo === "") return null;
  if (!usableLogo(logo)) throw new Error("A logo must be an inline image or a local logo asset.");
  if (!OWN_LOGO.test(logo)) return logo;
  if (logo.length > 3 * 1024 * 1024) throw new Error("An inline logo is too large.");
  const match = /^data:image\/(png|jpeg|webp|gif|svg\+xml)((?:;[a-z0-9=-]+)*),([\s\S]*)$/i.exec(logo);
  if (!match) throw new Error("An inline logo has an invalid data URI.");
  const [, type, parameters, body] = match;
  const isBase64 = /(?:^|;)base64(?:;|$)/i.test(parameters);
  if (type.toLowerCase() === "svg+xml") {
    const source = isBase64
      ? new TextDecoder("utf-8", { fatal: true }).decode(Uint8Array.from(atob(body), (byte) => byte.charCodeAt(0)))
      : decodeURIComponent(body);
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(sanitizeLogoSVG(source));
  }
  if (!isBase64 || !/^[a-z0-9+/]+={0,2}$/i.test(body)) throw new Error("An inline raster logo must be valid Base64.");
  const format = type.toLowerCase();
  const header = atob(body.slice(0, 16));
  const signature = {
    png: header.startsWith("\x89PNG\r\n\x1a\n"),
    jpeg: header.startsWith("\xff\xd8\xff"),
    webp: header.startsWith("RIFF") && header.slice(8, 12) === "WEBP",
    gif: header.startsWith("GIF87a") || header.startsWith("GIF89a"),
  };
  if (!signature[format]) throw new Error("An inline logo does not match its stated image format.");
  return "data:image/" + format + ";base64," + body;
}
