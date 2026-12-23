import { readFileSync } from 'node:fs';
import assert from "node:assert/strict";
import test from "node:test";
import { foldFamilies, isCommunistOrSocialist, nestParties, normalizeSearch, partyIsAvailable, sanitizeLogo, searchParty } from "../web/parties.js";

const nested = (...args) => nestParties(...args).map(({ party, depth }) => "-".repeat(depth) + party.id).join(" ");

test("lists every part right below its party, in the given order", () => {
  const dem = { id: "dem" }, gop = { id: "gop" }, dsa = { id: "dsa", hosts: [] };
  const mug = { id: "mug", hosts: ["dsa"] }, wing = { id: "wing", hosts: ["mug"] }, star = { id: "star", hosts: ["dsa"] };
  const both = { id: "both", hosts: ["gop", "dem"] };
  assert.equal(nested([dem, both, gop, star, dsa, wing, mug], undefined, false), "dem -both gop dsa -star -mug --wing");
});

test("a family stands where its strongest member would, unless sorted by name", () => {
  const list = [{ id: "part", hosts: ["alliance"] }, { id: "rival" }, { id: "alliance" }];
  assert.equal(nested(list), "alliance -part rival");
  assert.equal(nested(list, undefined, false), "rival alliance -part");
});

test("a part goes below the nearest listed host, and loops do not lose parties", () => {
  const hidden = { id: "hidden", hosts: ["top"] };
  assert.equal(nested([{ id: "top" }, { id: "x" }, { id: "part", hosts: ["hidden"] }], (id) => id === "hidden" ? hidden : undefined), "top -part x");
  assert.equal(nested([{ id: "part", hosts: ["gone"] }]), "part");
  assert.equal(nested([{ id: "a", hosts: ["b"] }, { id: "b", hosts: ["a"] }]), "b -a");
});

test("folds long families but keeps the picked part and what was searched for", () => {
  const rows = nestParties([{ id: "big" }, ...[1, 2, 3, 4, 5, 6].map((n) => ({ id: "p" + n, hosts: ["big"] })), { id: "deep", hosts: ["p6"] }, { id: "small" }, { id: "s1", hosts: ["small"] }]);
  const fold = (mode, keep) => foldFamilies(rows, (party) => mode[party.id] ?? mode.all, keep).map((row) => row.more ? "+" + row.more : row.party.id).join(" ");
  assert.equal(fold({ all: "preview" }), "big p1 p2 p3 +4 small s1");
  assert.equal(fold({ all: "preview" }, (party) => party.id === "deep"), "big p1 p2 p3 p6 deep +2 small s1");
  assert.equal(fold({ all: "closed" }), "big small");
  assert.equal(fold({ all: "closed" }, (party) => party.id === "p5"), "big p5 small");
  assert.equal(fold({ all: "full" }), "big p1 p2 p3 p4 p5 p6 deep small s1");
  assert.equal(fold({ all: "matches", small: "full" }, (party, mode) => mode === "matches" && party.id === "p4"), "big p4 +6 small s1");
  assert.deepEqual(foldFamilies(rows, () => "closed").map((row) => [row.inside, row.open]), [[7, false], [1, false]]);
});

test("searches native names, abbreviations, aliases, and former names", () => {
  const party = {
    nativeName: "Türkiye İşçi Partisi",
    englishName: "Workers' Party of Turkey",
    abbreviation: "TİP",
    aliases: ["Tuerkiye Labour"],
    formerNames: ["Previous Name"],
  };
  assert.equal(searchParty(party, "turkiye isci"), true);
  assert.equal(searchParty(party, "TİP"), true);
  assert.equal(searchParty(party, "workers turkey"), true);
  assert.equal(searchParty(party, "labour previous"), true);
  assert.equal(searchParty(party, "Denmark"), false);
  assert.equal(normalizeSearch("Lëvizja Bashkë"), "levizja bashke");
  assert.equal(searchParty({ nativeName: "Κομμουνιστικό Κόμμα Ελλάδας" }, "κομμουνιστικο ελλαδας"), true);
});

test("offers national parties and local parties only in available active territories", () => {
  const spain = { id: "ES", country: "ES" };
  const catalonia = { id: "ES-CT", country: "ES" };
  const faroeIslands = { id: "DK-FO", country: "DK", partyCountries: ["FO"] };
  const pce = { country: "ES", regions: [], status: "active" };
  const cup = { country: "ES", regions: ["ES-CT"], status: "active" };
  assert.equal(partyIsAvailable(pce, spain), true);
  assert.equal(partyIsAvailable(pce, catalonia), true);
  assert.equal(partyIsAvailable(cup, spain), false);
  assert.equal(partyIsAvailable(cup, catalonia), true);
  assert.equal(partyIsAvailable({ ...pce, status: "dissolved" }, spain), false);
  assert.equal(partyIsAvailable({ ...pce, archived: true }, spain), false);
  assert.equal(partyIsAvailable({ country: "FO", status: "active" }, faroeIslands), true);
  assert.equal(partyIsAvailable({ country: "DK", regions: [], status: "active" }, faroeIslands), false);
  assert.equal(partyIsAvailable({ country: "DK", regions: ["DK-FO"], status: "active" }, faroeIslands), true);
  assert.equal(partyIsAvailable({ country: "INT", worldwide: true, status: "active" }, spain), true);
  assert.equal(partyIsAvailable({ country: "INT", worldwide: true, status: "active" }, faroeIslands), true);
  assert.equal(partyIsAvailable({ country: "INT", worldwide: true, status: "dissolved" }, spain), false);
});

test("places Marxist and democratic socialist tags in the dedicated left filter", () => {
  assert.equal(isCommunistOrSocialist({ ideologies: ["Marxism–Leninism"] }), true);
  assert.equal(isCommunistOrSocialist({ ideologies: ["Democratic socialism"] }), true);
  assert.equal(isCommunistOrSocialist({ ideologies: ["Social democracy"] }), false);
  assert.equal(isCommunistOrSocialist({ ideologies: ["National Socialism"] }), false);
  assert.equal(isCommunistOrSocialist({ ideologies: ["Anti-communism", "Anti-socialism", "Anti-Marxism"] }), false);
  assert.equal(isCommunistOrSocialist({ ideologies: ["Anti-communism", "Democratic socialism"] }), true);
});

test("validates imported local logo and inline raster paths", () => {
  const png = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAACklEQVR42mNgAAIAAAUAAen63NgAAAAASUVORK5CYII=";
  assert.equal(sanitizeLogo(null), null);
  assert.equal(sanitizeLogo("/data/logos/example.svg"), "/data/logos/example.svg");
  assert.equal(sanitizeLogo(png), png);
  assert.throws(() => sanitizeLogo("data:image/gif;base64," + png.split(",")[1]));
  assert.throws(() => sanitizeLogo("/data/logos/../example.svg"));
  assert.throws(() => sanitizeLogo("https://example.test/party.svg"));
});


test('Open Vld is listed under its current name and still found by its old one', () => {
  const read = name => JSON.parse(readFileSync(new URL(`../data/${name}.json`, import.meta.url), 'utf8'));
  const party = read('parties').find(p => p.id === 'be-open-vld');
  assert.equal(party.nativeName, 'Anders');
  for (const query of ['Anders', 'Open Vld', 'Open Vlaamse Liberalen']) assert.ok(searchParty(party, query), query);
});
