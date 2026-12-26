import { displayColor } from './state.js';
import { el, partyMark, sourceLink, normalizeSearch } from './parties.js';
import { SIDES, majorityOf, orderGroups, seatPositions } from './affiliations.js';
import { coalitionLabel } from './coalitions.js';

const SVG = 'http://www.w3.org/2000/svg';
const NEUTRAL = '#8b98ab';
const plural = (count, word) => `${count.toLocaleString('en')} ${word}${count === 1 ? '' : 's'}`;
const hex = value => /^#[0-9a-f]{6}$/i.test(value ?? '') ? value : null;
const svg = (tag, attributes, ...children) => {
  const element = document.createElementNS(SVG, tag);
  for (const [name, value] of Object.entries(attributes)) if (value != null) element.setAttribute(name, value);
  element.append(...children);
  return element;
};
const press = (label, onClick, props = {}) => el('button', { type: 'button', className: 'button', onClick, ...props }, label);

const groupColor = (group, describe) => {
  const party = group.party && describe(group.party);
  return party ? displayColor(party) : hex(group.color) ?? NEUTRAL;
};

// One <circle> per seat. `strong` says which seats keep full colour.
function seatChart(chamber, { data, arrange = 'position', strong = null, label = true } = {}) {
  const ordered = orderGroups(chamber.groups, data.describe, arrange);
  const { seats, radius } = seatPositions(chamber.seats);
  const width = 2 + radius * 2, height = 1 + radius * 2;
  const chart = svg('svg', { viewBox: `${(-radius).toFixed(4)} ${(-radius).toFixed(4)} ${width.toFixed(4)} ${height.toFixed(4)}`, class: 'seat-chart', role: 'img',
    'aria-label': `${chamber.name}: ${ordered.map(group => `${group.name} ${group.seats}`).join(', ')}` });
  let index = 0;
  for (const group of ordered) {
    const vacant = group.side === 'vacant' || group.name === 'Not listed in the source', color = groupColor(group, data.describe);
    const layer = svg('g', { 'data-group': group.name }, svg('title', {}, `${group.name}: ${plural(group.seats, 'seat')}`));
    const lit = strong ? strong(group) : group.seats;
    for (let i = 0; i < group.seats && index < seats.length; i++, index++) {
      const seat = seats[index];
      layer.append(svg('circle', { cx: seat.x.toFixed(4), cy: seat.y.toFixed(4), r: radius.toFixed(4), fill: vacant ? 'none' : color,
        stroke: vacant ? NEUTRAL : null, 'stroke-width': vacant ? (radius * 0.25).toFixed(4) : null, opacity: i < lit ? null : 0.16 }));
    }
    chart.append(layer);
  }
  if (label) chart.append(svg('text', { x: 1, y: 0.97, 'text-anchor': 'middle', 'font-size': 0.17, 'font-weight': 700, fill: 'currentColor' }, String(chamber.seats)));
  return chart;
}

// Seats of each group whose holder belongs to an organization.
function litSeats(data, chamber, id) {
  const counts = new Map();
  let unplaced = 0;
  for (const person of data.members(id, chamber.id)) {
    const group = person.nonVoting ? null : data.groupOf(person, chamber);
    if (group) counts.set(group, (counts.get(group) ?? 0) + 1); else unplaced++;
  }
  return { counts, unplaced };
}

export function createParliament(dialog, { data, countryName, showParty, download, hierarchy }) {
  const body = dialog.querySelector('.parliament-body'), title = dialog.querySelector('h2');
  const view = { country: null, chamber: null, tab: 'seats', arrange: 'position', chosen: new Set(), lens: '', organization: null, query: '', only: '', shown: 60 };
  const name = id => { const row = data.describe(id); return row?.abbreviation || row?.nativeName || id; };
  const fullName = id => { const row = data.describe(id); return row?.nativeName ?? row?.name ?? id; };
  const english = row => row.englishName && row.englishName !== row.nativeName ? row.englishName : null;
  const wikiUrl = value => { const [lang, ...rest] = value.split(':'); return `https://${lang}.wikipedia.org/wiki/${encodeURIComponent(rest.join(':').replaceAll(' ', '_'))}`; };
  const color = id => { const row = data.describe(id); return row ? displayColor({ id, ...row }) : NEUTRAL; };
  const go = (change, focus) => { Object.assign(view, change); render(); if (focus) body.querySelector(focus)?.focus(); };

  const chip = (id, note) => el('button', { type: 'button', className: 'affiliation-chip', title: fullName(id), onClick: () => openOrganization(id) },
    Object.assign(el('i', {}), { style: `background:${color(id)}` }), note ? `${name(id)} · ${note}` : name(id));
  const mark = row => partyMark({ status: 'active', ...row, id: row.id });

  const countries = [...new Set([...data.chambers.map(chamber => chamber.country), ...data.organizations.map(row => row.country)])]
    .map(id => ({ id, name: countryName(id) })).filter(row => row.name).sort((a, b) => a.name.localeCompare(b.name));

  function openOrganization(id) {
    const row = data.describe(id);
    if (!row) return;
    go({ country: row.country === 'EU' ? view.country : row.country, tab: 'organizations', organization: id }, '.organization-back');
    body.scrollTop = 0;
  }

  function seatsTab(chamber) {
    const majority = majorityOf(chamber.seats);
    const choices = data.organizationsIn(chamber.id);
    if (!choices.some(choice => choice.id === view.lens)) view.lens = '';
    const lens = view.lens && litSeats(data, chamber, view.lens);
    const strong = lens ? group => lens.counts.get(chamber.groups.find(own => own === group)) ?? 0
      : view.chosen.size ? group => view.chosen.has(group.name) ? group.seats : 0 : null;
    const figure = el('figure', { className: 'seat-figure' }, seatChart(chamber, { data, arrange: view.arrange, strong }));
    const hover = el('p', { className: 'seat-hover', 'aria-hidden': 'true' });
    figure.append(hover);
    figure.addEventListener('pointerover', event => {
      const group = chamber.groups.find(item => item.name === event.target.closest?.('[data-group]')?.dataset.group);
      hover.textContent = group ? `${group.party ? fullName(group.party) : group.name} · ${plural(group.seats, 'seat')} · ${(group.seats / chamber.seats * 100).toFixed(1)}%` : '';
    });
    figure.addEventListener('pointerleave', () => { hover.textContent = ''; });
    figure.addEventListener('click', event => {
      const picked = event.target.closest?.('[data-group]')?.dataset.group;
      if (picked) toggle(picked);
    });

    const total = chamber.groups.filter(group => view.chosen.has(group.name)).reduce((sum, group) => sum + group.seats, 0);
    const short = majority - total;
    const tally = el('div', { className: 'majority', role: 'status' });
    if (lens) {
      const count = data.members(view.lens, chamber.id).filter(person => !person.nonVoting).length;
      tally.append(el('strong', {}, `${fullName(view.lens)}: ${plural(count, 'member')} of ${chamber.seats}`),
        el('span', {}, `${(count / chamber.seats * 100).toFixed(1)}% of the chamber${lens.unplaced ? ` · ${lens.unplaced} not shown in the chart` : ''}`));
    } else if (view.chosen.size) {
      const track = el('span', { className: 'majority-track', 'aria-hidden': 'true' }, el('span', { style: `width:${total / chamber.seats * 100}%` }), el('i', { style: `left:${majority / chamber.seats * 100}%` }));
      tally.append(el('strong', {}, `${total} of ${chamber.seats} seats`), track, el('span', {}, short > 0 ? `${short} short of a majority (${majority})` : `Majority of ${majority} reached, with ${total - majority} to spare`),
        press('Clear', () => go({ chosen: new Set() })));
    } else tally.append(el('strong', {}, `${majority} seats make a majority`), el('span', {}, 'Tick groups to add up a coalition.'));
    const inOffice = chamber.groups.filter(group => group.side === 'government' || group.side === 'support');
    if (!lens && !view.chosen.size && inOffice.length) tally.append(press('Add up the government', () => go({ chosen: new Set(inOffice.map(group => group.name)) })));

    const toggle = groupName => {
      const chosen = new Set(view.chosen);
      if (!chosen.delete(groupName)) chosen.add(groupName);
      go({ chosen, lens: '' }, `[data-seat-group="${CSS.escape(groupName)}"] input`);
    };
    const rows = [];
    const ordered = [...chamber.groups].sort((a, b) => (view.arrange === 'side' ? SIDES.findIndex(([key]) => key === (a.side ?? 'other')) - SIDES.findIndex(([key]) => key === (b.side ?? 'other')) : 0) || b.seats - a.seats);
    let heading = null;
    for (const group of ordered) {
      const side = SIDES.find(([key]) => key === (group.side ?? 'other'))[1];
      if (view.arrange === 'side' && side !== heading) {
        heading = side;
        rows.push(el('tr', { className: 'side-row' }, el('th', { colspan: 5, scope: 'colgroup' }, `${side} · ${ordered.filter(item => (item.side ?? 'other') === (group.side ?? 'other')).reduce((sum, item) => sum + item.seats, 0)}`)));
      }
      const party = group.party && data.describe(group.party);
      const input = el('input', { type: 'checkbox', 'aria-label': `Add ${group.name} to the majority count` });
      input.checked = view.chosen.has(group.name);
      input.onchange = () => toggle(group.name);
      rows.push(el('tr', { data: { seatGroup: group.name } }, el('td', {}, input),
        el('td', {}, el('i', { className: 'seat-dot', style: `background:${groupColor(group, data.describe)}` })),
        el('th', { scope: 'row' }, party ? el('button', { type: 'button', className: 'link-button', onClick: () => openOrganization(group.party) }, party.nativeName) : group.name,
          el('small', {}, [party && group.name !== party.nativeName ? group.name : null, party && english(party), group.alliance && `in ${group.alliance}`, view.arrange === 'side' ? null : side === 'Neither side recorded' ? null : side].filter(Boolean).join(' · '))),
        el('td', {}, lens ? `${lens.counts.get(group) ?? 0} / ${group.seats}` : group.seats), el('td', {}, (group.seats / chamber.seats * 100).toFixed(1) + '%')));
    }
    const arrange = select('Arrange seats by', [['position', 'Political position'], ['side', 'Government and opposition']], view.arrange, value => go({ arrange: value }));
    const lensSelect = choices.length > 0 && select('Highlight members of', [['', 'Everyone'], ...choices.map(({ id, count }) => [id, `${fullName(id)} (${count})`])], view.lens, value => go({ lens: value, chosen: new Set() }));
    return [
      el('div', { className: 'parliament-controls' }, arrange, lensSelect),
      figure, tally,
      el('table', { className: 'seat-table' }, el('caption', { className: 'visually-hidden' }, `Seats in ${chamber.name}`),
        el('thead', {}, el('tr', {}, el('th', { colspan: 3, scope: 'col' }, 'Group'), el('th', { scope: 'col' }, 'Seats'), el('th', { scope: 'col' }, 'Share'))), el('tbody', {}, rows)),
      el('div', { className: 'parliament-foot' },
        el('p', {}, chamber.incoming && (chamber.sits ? `Newly elected. First sitting due by ${chamber.sits}. ` : 'Newly elected, not yet sitting. '), chamber.lapsed && `${chamber.lapsed} `, `Checked ${chamber.checkedAt} · `, sourceLink(chamber.source, `Source: ${chamber.sourceName ?? 'Wikipedia'}`), chamber.article && [' · ', sourceLink(chamber.article, 'Article')], chamber.note && ` · ${chamber.note}`),
        press('Download chart (SVG)', () => {
          const copy = seatChart(chamber, { data, arrange: view.arrange, strong });
          copy.setAttribute('xmlns', SVG); copy.setAttribute('width', '1200'); copy.setAttribute('font-family', 'system-ui, sans-serif'); copy.setAttribute('color', '#17253e');
          download(new XMLSerializer().serializeToString(copy), `${chamber.country}-${chamber.name}`.toLowerCase().replace(/[^a-z\d]+/g, '-') + '.svg', 'image/svg+xml');
        })),
    ];
  }

  function select(label, options, value, change) {
    const control = el('select', {}, options.map(([key, text]) => el('option', { value: key }, text)));
    control.value = value;
    control.onchange = () => { const { id } = control; change(control.value); if (id) body.querySelector('#' + id)?.focus(); };
    control.id = 'parliament-' + label.toLowerCase().replace(/[^a-z]+/g, '-');
    return el('label', {}, label, control);
  }

  function personRow(person, hide) {
    const labels = person.labels.filter(id => id !== hide);
    return el('li', { className: 'person-row' },
      el('div', {}, person.wikipedia ? sourceLink(wikiUrl(person.wikipedia), person.name) : person.name,
        el('small', {}, [person.seat, person.takesOffice && `takes office ${person.takesOffice}`, person.nonVoting && 'non-voting', person.partyLabel, person.group && `${person.group} group`].filter(Boolean).join(' · '))),
      el('div', { className: 'affiliation-chips' }, labels.map(id => chip(id))));
  }

  function peopleList(people, hide) {
    const list = el('ul', { className: 'person-list' }, people.slice(0, view.shown).map(person => personRow(person, hide)));
    return [list, people.length > view.shown && press(`Show ${Math.min(120, people.length - view.shown)} more`, () => go({ shown: view.shown + 120 }), { className: 'button person-more' })];
  }

  // Says how a list differs from the seats in the chart, when it does.
  function rosterNote(roster, everyone, chamber) {
    const seated = everyone.filter(person => !person.nonVoting && !person.takesOffice).length, notes = [];
    if (roster.partiesIncomplete) notes.push('The source names every holder but records only some parties. ');
    if (seated > chamber.seats * 1.02) notes.push(`It names ${seated} people for ${chamber.seats} seats, because some who left are still listed. `);
    else if (seated < chamber.seats * 0.98) notes.push(`It names ${seated} people for ${chamber.seats} seats. `);
    return notes.join('');
  }

  function membersTab(chamber) {
    const everyone = data.people.filter(person => person.chamber === chamber.id);
    if (!everyone.length) {
      const outgoing = chamber.incoming && data.chamber(chamber.id.replace(/:elected$/, ''));
      if (outgoing && outgoing !== chamber && data.people.some(person => person.chamber === outgoing.id)) {
        return [el('p', { className: 'parliament-note' }, 'The newly elected members are not listed yet. This is the outgoing chamber.'), ...membersTab(outgoing)];
      }
      const nearby = data.chambersFor(chamber.country).filter(item => data.rosters[item.id]);
      return [el('p', { className: 'empty-note' }, `PartyMapper has no member list for this chamber yet. ${Object.keys(data.rosters).length} other chambers have one.`),
        nearby.length > 0 && el('div', { className: 'affiliation-chips' }, nearby.map(item => press(item.name, () => go({ chamber: item.id, shown: 60, query: '', only: '' }))))];
    }
    const roster = data.rosters[chamber.id];
    const labels = new Map();
    for (const person of everyone) for (const id of person.labels) labels.set(id, (labels.get(id) ?? 0) + 1);
    if (view.only !== 'several' && !labels.has(view.only)) view.only = '';
    const search = el('input', { type: 'search', placeholder: 'Name, district or organization', 'aria-label': 'Search members', value: view.query });
    const results = el('div', {}), status = el('p', { className: 'parliament-count', role: 'status' });
    const update = () => {
      const words = normalizeSearch(view.query).split(' ').filter(Boolean);
      const found = everyone.filter(person => (!view.only || (view.only === 'several' ? person.labels.length > 1 : person.labels.includes(view.only)))
        && words.every(word => normalizeSearch([person.name, person.seat, person.partyLabel, ...person.labels.flatMap(id => [name(id), fullName(id), data.describe(id)?.englishName])].join(' ')).includes(word)));
      status.textContent = `${plural(found.length, 'member')} · ${found.filter(person => person.labels.length > 1).length} with several affiliations`;
      results.replaceChildren(...peopleList(found).filter(Boolean));
    };
    search.oninput = () => { view.query = search.value; view.shown = 60; update(); };
    const filter = select('Show', [['', 'All members'], ['several', 'Several affiliations'], ...[...labels].sort((a, b) => b[1] - a[1]).map(([id, count]) => [id, `${fullName(id)} (${count})`])], view.only, value => go({ only: value, shown: 60 }));
    update();
    return [el('div', { className: 'parliament-controls' }, el('label', {}, 'Search members', search), filter), status, results,
      el('p', { className: 'parliament-note' }, roster ? ['Members and parties: ', sourceLink(roster.source, /wikidata/.test(roster.source) ? 'Wikidata' : 'Wikipedia'), ` (${roster.checkedAt}). `, rosterNote(roster, everyone, chamber)] : 'Only members named by a listed organization appear here. ',
        'Organizations are shown only when a published list names the member, so a missing label does not mean a member belongs to none.')];
  }

  // The same type the party list and profile show.
  const typeOf = id => coalitionLabel(data.describe(id)) ?? (data.organization(id) && data.describe(id).organizationType) ?? 'Party';

  // An organization in several alliances is listed in each, but its own parts only the
  // first time, so one party's tree is not repeated down the page.
  function organizationCard(id, depth, seen, host, opened) {
    const row = data.describe(id), link = data.organization(id), seats = data.seatsIn(id);
    const own = !hierarchy.enabled || seen.has(id) || depth > 6 ? [] : data.parts(id).filter(part => data.describe(part) && data.hosts(part).includes(data.describe(id).id ?? id));
    const repeated = own.length > 0 && opened.has(id), nested = repeated ? [] : own;
    opened.add(id);
    const detail = [typeOf(id), host && data.isAlly(id, host) && 'independent ally', seats.length && seats.map(entry => plural(entry.seats, 'seat')).join(' + '), link?.status === 'inactive' && 'inactive', repeated && 'parts listed above'].filter(Boolean).join(' · ');
    const next = new Set([...seen, id]);
    return el('li', {}, el('button', { type: 'button', className: 'organization-card', onClick: () => openOrganization(id) }, mark({ ...row, id }),
      el('span', {}, el('strong', { dir: 'auto' }, row.nativeName ?? row.name), el('small', {}, [english(row), detail].filter(Boolean).join(' · ')))),
    nested.length > 0 && el('ul', {}, sortBySeats(nested).map(part => organizationCard(part, depth + 1, next, id, opened))));
  }
  // Independent organizations that work with a party are not part of it.
  const divide = (ids, host) => [ids.filter(id => !data.isAlly(id, host)), ids.filter(id => data.isAlly(id, host))].map(sortBySeats);
  // The hosts of an organization, from the topmost alliance down, once for being part of
  // them and once for working alongside them.
  function hostRows(id, link) {
    const paths = data.paths(id).filter(path => path.every(host => data.describe(host)));
    return [['Part of', false], ['Works alongside', true]].map(([label, ally]) => [label, paths.filter(path => data.isAlly(id, path.at(-1)) === ally)
      .map(path => el('span', { className: 'host-path' }, path.flatMap((host, i) => i ? [el('span', { 'aria-label': 'which includes' }, ' › '), link(host)] : [link(host)])))]).filter(([, list]) => list.length);
  }
  const seatTotal = id => data.seatsIn(id).reduce((sum, entry) => sum + entry.seats, 0);
  const sortBySeats = ids => [...ids].sort((a, b) => seatTotal(b) - seatTotal(a) || name(a).localeCompare(name(b)));

  function organizationsTab() {
    if (view.organization) return organizationProfile(view.organization);
    const ids = hierarchy.enabled ? data.roots(view.country) : data.linked(view.country), opened = new Set();
    if (!ids.length) return [el('p', { className: 'empty-note' }, 'No alliances, caucuses, factions or member organizations are recorded for this country yet.')];
    const toggle = el('input', { type: 'checkbox', name: 'showHierarchy', checked: hierarchy.enabled });
    toggle.onchange = () => {
      hierarchy.set(toggle.checked);
      go({}, '[name=showHierarchy]');
    };
    return [el('label', { className: 'check' }, toggle, 'Show hierarchy'),
      el('p', { className: 'parliament-note' }, hierarchy.enabled
        ? 'Alliances with their member parties, and parties with their caucuses, factions, wings and allied organizations. A party in several alliances appears under each, with its own parts listed the first time. “Independent ally” marks groups that are separate from the party.'
        : 'Each organization appears once. Open a profile to see its alliances, members and independent allies.'),
      el('ul', { className: 'organization-tree' }, sortBySeats(ids).map(id => organizationCard(id, 0, new Set(), null, opened)))];
  }

  function organizationProfile(id) {
    const row = data.describe(id), link = data.organization(id);
    const facts = el('dl', { className: 'organization-facts' });
    const add = (label, value) => { if (value && (!Array.isArray(value) || value.filter(Boolean).length)) facts.append(el('dt', {}, label), el('dd', {}, value)); };
    const hosts = data.hosts(id).filter(host => data.describe(host)), parts = data.parts(id).filter(part => data.describe(part)), seats = data.seatsIn(id);
    add('Type', typeOf(id));
    for (const [label, list] of hostRows(id, host => chip(host))) add(label, list);
    const [inside, allies] = divide(parts, id);
    add('Includes', inside.map(part => chip(part, seatTotal(part) || null)));
    add('Works with', allies.map(part => chip(part, seatTotal(part) || null)));
    add('In parliament', seats.map(({ chamber, seats: count }) => el('button', { type: 'button', className: 'affiliation-chip', onClick: () => go({ country: chamber.country, chamber: chamber.id, tab: 'seats', lens: data.organizationsIn(chamber.id).some(item => item.id === id) ? id : '', chosen: new Set() }) }, `${chamber.name}: ${count} of ${chamber.seats}`)));
    if (link?.bodySeats) add('Internal body', `${link.bodySeats.body}: ${link.bodySeats.seats} of ${link.bodySeats.of} seats`);
    add('Founded', row.founded);
    add('Position', row.position);
    add('Ideology', (row.ideologies ?? []).join('; '));
    add('Affiliations', [...(row.europeanAffiliations ?? []), ...(row.internationalAffiliations ?? [])].join('; '));
    add('Former names', (row.formerNames ?? []).join('; '));
    add('Links', [sourceLink(row.website, 'Website'), ...[row.wikipedia ?? []].flat().map(url => sourceLink(url, `Wikipedia (${/\/\/([a-z-]+)\./.exec(url)?.[1] ?? 'en'})`)), row.qid && sourceLink(`https://www.wikidata.org/wiki/${row.qid}`, 'Wikidata')].filter(Boolean).flatMap((item, i) => i ? [' · ', item] : [item]));
    if (link?.note) add('Note', link.note);
    if (row.logo && row.license) add('Logo', [sourceLink(row.logoSource, row.license) ?? row.license, row.author && ` · ${row.author}`]);
    const people = data.members(id).toSorted((a, b) => Boolean(a.takesOffice) - Boolean(b.takesOffice) || a.name.localeCompare(b.name));
    const overlap = data.overlaps(id).filter(item => !hosts.includes(item.id));
    const sources = link?.sources ?? [];
    return [
      press('← All organizations', () => go({ organization: null, country: row.country in Object.fromEntries(countries.map(item => [item.id, 1])) ? row.country : view.country, shown: 60 }), { className: 'link-button organization-back' }),
      el('header', { className: 'organization-head' }, mark({ ...row, id }), el('div', {}, el('h3', { dir: 'auto' }, row.nativeName ?? row.name), el('p', {}, [english(row), row.abbreviation, countryName(row.country)].filter(Boolean).join(' · '))),
        row.country !== 'EU' && press('Party profile', () => { dialog.close(); showParty(row); })),
      facts,
      overlap.length > 0 && el('section', {}, el('h4', {}, 'Its members also belong to'), el('ul', { className: 'overlap-list' }, overlap.map(item => el('li', {}, chip(item.id),
        el('span', { className: 'overlap-bar', 'aria-hidden': 'true' }, el('span', { style: `width:${item.share * 100}%` })), el('small', {}, `${item.count} (${Math.round(item.share * 100)}%)`))))),
      people.length > 0 && el('section', {}, el('h4', {}, `Members in parliament (${people.length})`),
        link?.roster && el('p', { className: 'parliament-note' }, link.roster.partial ? 'Named members only. The source has no full list. ' : `From a list ${/^\d{4}(-\d\d)?$/.test(link.roster.asOf) ? `dated ${link.roster.asOf}, limited to people who still hold a seat. ` : `checked ${link.roster.asOf}. `}`, sourceLink(link.roster.source, 'Member list')),
        peopleList(people, id)),
      link && !people.length && !seats.length && el('p', { className: 'parliament-note' }, 'No published list of its members in parliament was found, so none are shown.'),
      sources.length > 0 && el('p', { className: 'parliament-note' }, 'Sources: ', sources.flatMap((source, i) => [i ? ' · ' : '', sourceLink(source.url, source.label)])),
    ];
  }

  function render() {
    const chambers = data.chambersFor(view.country);
    if (!chambers.some(chamber => chamber.id === view.chamber)) view.chamber = chambers[0]?.id ?? null;
    const chamber = data.chamber(view.chamber);
    title.textContent = `Parliament · ${countryName(view.country) ?? ''}`;
    const top = el('div', { className: 'parliament-controls parliament-place' },
      select('Country', countries.map(item => [item.id, item.name]), view.country, value => go({ country: value, chamber: null, organization: null, lens: '', chosen: new Set(), query: '', only: '', shown: 60 })),
      view.tab !== 'organizations' && chambers.length > 0 && select('Chamber', chambers.map(item => [item.id, `${item.name}${item.incoming && !/elect/i.test(item.name) ? ' (newly elected)' : ''}`]), view.chamber, value => go({ chamber: value, lens: '', chosen: new Set(), query: '', only: '', shown: 60 })));
    const tabs = el('div', { className: 'segmented', role: 'tablist', 'aria-label': 'Parliament views' }, [['seats', 'Seats'], ['members', 'Members'], ['organizations', 'Organizations']].map(([key, text]) =>
      el('button', { type: 'button', role: 'tab', id: 'parliament-tab-' + key, 'aria-selected': String(view.tab === key), 'aria-pressed': String(view.tab === key), 'aria-controls': 'parliament-view', tabindex: view.tab === key ? 0 : -1, onClick: () => go({ tab: key, organization: null, shown: 60 }, '#parliament-tab-' + key) }, text)));
    tabs.addEventListener('keydown', event => {
      const all = [...tabs.children], at = all.indexOf(event.target), step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
      if (at >= 0 && step) all[(at + step + all.length) % all.length].click();
    });
    const content = view.tab === 'organizations' ? organizationsTab() : !chamber ? [el('p', { className: 'empty-note' }, 'No seat breakdown is available for this country’s legislature.')] : view.tab === 'members' ? membersTab(chamber) : seatsTab(chamber);
    const scroll = body.scrollTop;
    body.replaceChildren(top, tabs, el('div', { id: 'parliament-view', role: 'tabpanel', 'aria-labelledby': 'parliament-tab-' + view.tab }, content.filter(Boolean)));
    body.scrollTop = scroll;
  }

  function open(target = {}) {
    Object.assign(view, { chamber: null, tab: 'seats', organization: null, lens: '', chosen: new Set(), query: '', only: '', shown: 60, ...target });
    view.country ??= 'US';
    render();
    body.scrollTop = 0;
    if (!dialog.open) dialog.showModal();
  }

  // Compact entry shown above the party list for the selected territory.
  function card(country, region) {
    const chamber = data.chambersFor(country, region)[0], count = data.linked(country).length;
    if (!chamber || region && chamber.region !== region) return null;
    const button = el('button', { type: 'button', className: 'parliament-card', onClick: () => open({ country, chamber: chamber.id }) }, seatChart(chamber, { data, label: false }),
      el('span', {}, el('strong', {}, chamber.name), el('small', {}, `${plural(chamber.seats, 'seat')} · ${plural(chamber.groups.filter(group => group.party).length, 'party').replace('partys', 'parties')}${count ? ` · ${plural(count, 'organization')}` : ''}`)));
    button.querySelector('svg').setAttribute('aria-hidden', 'true');
    return button;
  }

  // Links shown inside a party's own profile.
  function profile(party) {
    const hosts = data.hosts(party.id).filter(id => data.describe(id)), parts = sortBySeats(data.parts(party.id).filter(id => data.describe(id)));
    const people = data.members(party.id).filter(person => person.labels.length > 1);
    if (!hosts.length && !parts.length && !people.length) return null;
    const outward = id => el('button', { type: 'button', className: 'affiliation-chip', title: fullName(id), onClick: () => open({ country: party.country, tab: 'organizations', organization: id }) }, el('i', { style: `background:${color(id)}` }), name(id));
    return el('section', { className: 'party-affiliations' }, el('h4', {}, 'Linked organizations'),
      ...hostRows(party.id, outward).map(([label, list]) => el('p', {}, el('span', {}, label), list)),
      ...divide(parts, party.id).map((list, i) => list.length > 0 && el('p', {}, el('span', {}, i ? 'Works with' : 'Includes'), list.map(outward))),
      press(people.length ? `See ${plural(people.length, 'legislator')} with several affiliations` : 'Open organization view', () => open({ country: party.country, tab: 'organizations', organization: party.id })));
  }

  return { open, card, profile };
}
