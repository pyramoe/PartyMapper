import { flagIcon } from './flags.js';

export function legendLabel(row, style) {
  if (style === 'flag') return row.label;
  const country = style === 'name' || style === 'flag-name' ? row.country : row.code;
  return country + ' · ' + row.label;
}

export function createLegend(container, onSelect, redraw) {
  const panel = document.createElement('section');
  panel.className = 'map-key';
  panel.setAttribute('aria-label', 'Map legend');
  panel.hidden = true;
  const toggle = document.createElement('button');
  const search = document.createElement('input');
  search.type = 'search';
  search.placeholder = 'Find country or party';
  search.setAttribute('aria-label', 'Filter legend');
  const list = document.createElement('div');
  list.className = 'map-key-list';
  const empty = document.createElement('p');
  empty.textContent = 'No matches';
  panel.append(toggle, search, list);
  container.append(panel);
  let collapsed = false;
  toggle.onclick = () => {
    collapsed = !collapsed;
    redraw();
  };

  return function layout(rows, settings, width, height, top) {
    panel.hidden = !rows.length;
    if (panel.hidden) {
      search.value = '';
      collapsed = false;
      list.replaceChildren();
      return { size: 0 };
    }
    const placement = width < 560 ? 'bottom' : settings.legendPlacement || 'right';
    const bottom = placement === 'bottom';
    const style = settings.legendCountryStyle || 'flag-code';
    const showFlag = style.startsWith('flag');
    const entries = [];
    let heading;
    const scroll = list.scrollTop;
    list.replaceChildren();
    for (const row of rows) {
      if (row.heading) {
        heading = document.createElement('strong');
        heading.textContent = row.heading;
        list.append(heading);
        continue;
      }
      const button = document.createElement('button');
      button.title = row.country + ' · ' + row.fullName;
      button.setAttribute('aria-label', button.title);
      button.onclick = () => onSelect?.(row.territoryId);
      const swatch = document.createElement('i');
      swatch.style.backgroundColor = row.colors;
      button.append(swatch);
      const flag = showFlag && flagIcon(row.code, 0, 0, 18, 12);
      if (flag) button.append(flag);
      button.append(legendLabel(row, style));
      list.append(button);
      entries.push({ button, heading, terms: [row.country,row.code,row.label,row.fullName,row.group].join(' ').toLowerCase() });
    }
    list.append(empty);
    search.hidden = collapsed || entries.length < 10;
    if (entries.length < 10) search.value = '';
    list.hidden = collapsed;
    toggle.setAttribute('aria-expanded', String(!collapsed));
    toggle.title = collapsed ? 'Expand legend' : 'Collapse legend';
    function filter() {
      const query = search.value.trim().toLowerCase();
      let count = 0;
      for (const h of list.querySelectorAll('strong')) h.hidden = true;
      for (const {button, heading, terms} of entries) {
        button.hidden = !terms.includes(query);
        if (!button.hidden) {
          if (heading) heading.hidden = false;
          count++;
        }
      }
      empty.hidden = count > 0;
      toggle.textContent = 'Legend · ' + (query ? count + '/' : '') + entries.length;
    }
    search.oninput = () => { filter(); list.scrollTop = 0; };
    filter();
    panel.dataset.placement = placement;
    panel.classList.toggle('collapsed', collapsed);
    const size = collapsed ? 0 : bottom
      ? Math.min(height * 0.4, 44 + (search.hidden ? 0 : 40) + 34 * Math.ceil(rows.length / Math.max(1, Math.floor(width / 210))))
      : Math.min(256, width * 0.33);
    panel.style.width = collapsed ? 'auto' : bottom ? '100%' : size + 'px';
    panel.style.height = collapsed ? 'auto' : bottom ? size + 'px' : (height - top) + 'px';
    container.parentElement?.style.setProperty('--legend-bottom', (bottom ? size : 0) + 'px');
    list.scrollTop = scroll;
    return { placement, size };
  };
}
