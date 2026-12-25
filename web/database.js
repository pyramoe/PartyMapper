import { display, fold, operators, queryRows } from './database-model.js';
import { partyMark } from './parties.js';

function node(tag, text, className) {
  const item = document.createElement(tag);
  if (text != null) item.textContent = text;
  if (className) item.className = className;
  return item;
}

function button(label, action, title = label) {
  const item = node('button', label, 'button');
  item.onclick = action;
  item.title = title;
  item.setAttribute('aria-label', title);
  return item;
}

function select(label, entries, value, change) {
  const input = node('select');
  input.setAttribute('aria-label', label);
  for (const [key, name] of entries) input.add(new Option(name, key));
  input.value = value;
  input.onchange = () => change(input.value);
  return input;
}

const layouts = new Map();
const count = n => n.toLocaleString('en');
const fresh = defaults => ({ visible: [...defaults], filters: [], any: false, sorts: [], query: '', size: 50 });

export function openDatabase(sources, manage) {
  const dialog = node('dialog');
  dialog.id = 'database';
  dialog.setAttribute('aria-label', 'Party database');
  dialog.innerHTML = `
    <header><img src="/web/mark.svg" width="30" alt=""><h2>Party database</h2>
      <span class="db-count" role="status"></span>
      <button class="button db-manage">Manage parties</button>
      <button class="button primary db-close">Back to map</button></header>
    <div class="db-tools">
      <input type="search" aria-label="Search database">
      <button class="button db-filters"></button>
      <button class="button db-columns"></button>
      <button class="button db-reset">Reset</button>
    </div>
    <aside hidden></aside>
    <div class="db-grid"><table aria-label="Database results"><thead></thead><tbody></tbody></table>
      <p hidden>No matching records. Try another search or reset the filters.</p></div>
    <footer><span class="db-hint"></span><span class="db-range"></span></footer>`;
  const find = selector => dialog.querySelector(selector);
  const search = find('input'), grid = find('.db-grid'), panel = find('aside');
  const footer = find('footer');
  let dataset, rows, columns, defaults, state, page, result, timer, section;
  const source = select('Collection', Object.keys(sources).map(k => [k, k]), 'Parties', load);
  find('.db-tools').prepend(source);
  const size = select('Rows per page', [25, 50, 100, 250].map(n => [n, n + ' rows']), 50, n => {
    state.size = Number(n);
    page = 0;
    render();
  });
  const prev = button('‹', () => { if (page) { page--; render(); } }, 'Previous page');
  const next = button('›', () => { if (!next.disabled) { page++; render(); } }, 'Next page');
  footer.append(size, prev, next);
  find('.db-manage').onclick = () => { dialog.close(); manage(); };
  find('.db-close').onclick = () => dialog.close();
  dialog.onclose = () => { clearTimeout(timer); dialog.remove(); };
  dialog.oncancel = event => {
    if (section) { event.preventDefault(); toggle(null); }
  };
  find('.db-reset').onclick = () => { layouts.delete(dataset); load(dataset); };
  find('.db-filters').onclick = () => toggle('Filters');
  find('.db-columns').onclick = () => toggle('Columns');
  search.oninput = () => { state.query = search.value; schedule(); };

  function load(name) {
    dataset = name;
    ({ rows, columns, defaults } = sources[name]());
    state = layouts.get(name) ?? fresh(defaults);
    layouts.set(name, state);
    state.visible = state.visible.filter(k => columns.has(k));
    if (!state.visible.length) state.visible = [...defaults];
    state.filters = state.filters.filter(f => columns.has(f.key));
    state.sorts = state.sorts.filter(f => columns.has(f.key));
    search.value = state.query;
    search.placeholder = name === 'Parties' ? 'Search names, IDs, countries, ideologies…' : 'Search all fields…';
    size.value = state.size;
    find('.db-hint').textContent = name === 'Parties'
      ? 'Seats in the lower or single house · Vote % from the profile election · Shift-click to sort by multiple columns'
      : 'Shift-click headings to sort by multiple columns';
    toggle(null);
    grid.scrollLeft = 0;
    refresh();
  }

  function schedule() {
    clearTimeout(timer);
    timer = setTimeout(refresh, 150);
  }

  function refresh() {
    clearTimeout(timer);
    result = queryRows(rows, columns, state);
    page = 0;
    render();
  }

  function sort(key, multi) {
    const old = state.sorts.find(s => s.key === key);
    if (!multi) state.sorts = [];
    if (!old || !old.desc) {
      if (old && multi) old.desc = true;
      else state.sorts.push({ key, desc: Boolean(old) });
    } else state.sorts = state.sorts.filter(s => s.key !== key);
    refresh();
  }

  function render() {
    const start = page * state.size, end = Math.min(start + state.size, result.length);
    const total = count(result.length);
    const unit = dataset === 'Parties'
      ? (result.length === 1 ? 'party' : 'parties')
      : (result.length === 1 ? 'record' : 'records');
    find('.db-count').textContent = state.query.trim() || state.filters.length
      ? `${total} matching ${unit} · ${count(rows.length)} total`
      : `${total} ${unit}`;
    find('.db-range').textContent = result.length ? `${count(start + 1)}–${count(end)} of ${total}` : '0';
    prev.disabled = !page;
    next.disabled = end >= result.length;
    find('.db-filters').textContent = 'Filters' + (state.filters.length ? ' (' + state.filters.length + ')' : '');
    find('.db-columns').textContent = 'Columns (' + state.visible.length + ')';
    const head = node('tr');
    head.append(node('th', 'View'));
    for (const key of state.visible) {
      const col = columns.get(key), th = node('th');
      th.style.width = col.width + 'px';
      const index = state.sorts.findIndex(s => s.key === key);
      const desc = state.sorts[index]?.desc;
      const arrow = index < 0 ? '↕' : (desc ? '↓' : '↑') + (state.sorts.length > 1 ? index + 1 : '');
      const control = button(col.label, e => sort(key, e.shiftKey), 'Sort by ' + col.label);
      control.dataset.column = key;
      control.append(node('span', arrow));
      if (index >= 0) th.setAttribute('aria-sort', desc ? 'descending' : 'ascending');
      th.append(control);
      head.append(th);
    }
    find('thead').replaceChildren(head);
    const body = document.createDocumentFragment();
    for (const row of result.slice(start, end)) {
      const tr = node('tr'), view = node('td');
      view.append(button('↗', () => inspect(row), 'View complete record'));
      tr.append(view);
      for (const key of state.visible) {
        const td = node('td'), value = columns.get(key).get(row);
        const text = display(value);
        td.dataset.column = key;
        if (key === '$logo') td.append(partyMark(row.raw));
        else if (key === '$name') {
          td.append(node('strong', text), node('small', [row.raw.abbreviation, row.raw.englishName]
            .filter(v => v && v !== text).join(' · ')));
        } else if (key === '$status' && text) {
          td.append(node('span', text, text === 'active' ? 'db-status active' : 'db-status'));
        } else {
          const label = text && key === '$vote' ? text + '%' : text;
          td.append(node('div', label?.slice(0, 500) || '—', text ? '' : 'db-missing'));
        }
        td.title = text.slice(0, 1500);
        tr.append(td);
      }
      tr.onclick = event => { if (!event.target.closest('button') && !window.getSelection().toString()) inspect(row); };
      body.append(tr);
    }
    find('tbody').replaceChildren(body);
    find('.db-grid p').hidden = Boolean(result.length);
    grid.scrollTop = 0;
  }

  function inspect(row) {
    const detail = node('dialog', null, 'db-detail');
    const header = node('header');
    header.append(node('h2', row.raw.nativeName || row.raw.name || row.raw.id || 'Complete record'));
    if (dataset === 'Parties') header.append(button('Open profile', () => {
      detail.close(); dialog.close(); manage(row.raw);
    }));
    header.append(button('Close', () => detail.close()));
    detail.append(header, node('pre', JSON.stringify(row.raw, null, 2)));
    detail.onclose = () => detail.remove();
    dialog.append(detail);
    detail.showModal();
  }

  function toggle(name) {
    section = section === name ? null : name;
    panel.hidden = !section;
    panel.replaceChildren();
    for (const key of ['Columns', 'Filters']) {
      find('.db-' + key.toLowerCase()).setAttribute('aria-expanded', String(key === section));
    }
    if (!section) return;
    const top = node('header');
    top.append(node('h3', name), button('Done', () => toggle(null)));
    panel.append(top);
    if (section === 'Columns') configureColumns();
    else configureFilters();
  }

  function configureColumns() {
    const input = node('input'), list = node('div', null, 'db-list');
    input.type = 'search';
    input.placeholder = 'Find a field…';
    input.setAttribute('aria-label', 'Find a field');
    function draw() {
      list.replaceChildren();
      const keys = new Set([...state.visible, ...columns.keys()]);
      for (const key of keys) {
        const label = columns.get(key).label;
        if (!fold(label + ' ' + key).includes(fold(input.value))) continue;
        const line = node('div'), item = node('label'), check = node('input');
        const index = state.visible.indexOf(key);
        check.type = 'checkbox';
        check.checked = index >= 0;
        check.disabled = check.checked && state.visible.length === 1;
        check.onchange = () => {
          if (check.checked) state.visible.push(key);
          else {
            state.visible.splice(index, 1);
            state.sorts = state.sorts.filter(sort => sort.key !== key);
          }
          draw(); refresh();
        };
        item.append(check, document.createTextNode(label));
        line.append(item);
        function move(step) {
          state.visible.splice(index, 1);
          state.visible.splice(index + step, 0, key);
          draw(); render();
        }
        if (index > 0) line.append(button('↑', () => move(-1), 'Move ' + label + ' left'));
        if (index >= 0 && index < state.visible.length - 1) line.append(button('↓', () => move(1), 'Move ' + label + ' right'));
        list.append(line);
      }
    }
    input.oninput = draw;
    panel.append(input, button('Default columns', () => {
      state.visible = [...defaults];
      state.sorts = state.sorts.filter(sort => defaults.includes(sort.key));
      draw(); refresh();
    }), list);
    draw();
    input.focus();
  }

  function configureFilters() {
    const list = node('div', null, 'db-rules');
    const fields = [...columns].map(([key, col]) => [key, col.label]);
    function draw() {
      list.replaceChildren();
      state.filters.forEach((rule, i) => {
        const line = node('div'), value = node('input');
        value.placeholder = 'Value';
        value.setAttribute('aria-label', 'Filter value');
        value.value = rule.value;
        value.hidden = ['blank','filled'].includes(rule.op);
        value.oninput = () => { rule.value = value.value; schedule(); };
        const options = node('datalist');
        options.id = 'db-values-' + i;
        value.setAttribute('list', options.id);
        value.onfocus = () => {
          if (options.children.length) return;
          const values = new Set();
          for (const row of rows) {
            for (const v of [columns.get(rule.key).get(row)].flat()) {
              if (v != null && typeof v !== 'object' && String(v).length < 100) values.add(String(v));
            }
            if (values.size > 500) return;
          }
          for (const v of [...values].sort()) options.append(new Option(v, v));
        };
        line.append(select('Filter field', fields, rule.key, key => { rule.key = key; draw(); refresh(); }),
          select('Comparison', Object.entries(operators), rule.op, op => { rule.op = op; draw(); refresh(); }),
          value, options, button('×', () => { state.filters.splice(i, 1); draw(); refresh(); }, 'Remove filter'));
        list.append(line);
      });
    }
    const add = button('+ Add filter', () => {
      state.filters.push({ key: columns.has('$country') ? '$country' : state.visible[0], op: 'contains', value: '' });
      draw(); render();
    });
    add.disabled = !columns.size;
    panel.append(select('Match filters', [['all','Match all'],['any','Match any']], state.any ? 'any' : 'all',
      mode => { state.any = mode === 'any'; refresh(); }), add,
      button('Clear filters', () => { state.filters = []; draw(); refresh(); }), list);
    draw();
  }

  document.body.append(dialog);
  load('Parties');
  dialog.showModal();
  search.focus();
}
