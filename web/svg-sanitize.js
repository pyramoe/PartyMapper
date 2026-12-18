const SVG_NS = "http://www.w3.org/2000/svg";
const XLINK_NS = "http://www.w3.org/1999/xlink";
const SVG_TAGS = new Set("svg g switch defs symbol title desc path rect circle ellipse line polyline polygon text tspan linearGradient radialGradient stop clipPath mask use pattern".split(" "));
const SVG_ATTRIBUTES = new Set(("id viewBox preserveAspectRatio width height x y x1 y1 x2 y2 cx cy r rx ry fx fy fr dx dy d points transform " +
  "fill fill-opacity fill-rule stroke stroke-width stroke-linecap stroke-linejoin stroke-opacity stroke-dasharray stroke-dashoffset stroke-miterlimit " +
  "opacity color display visibility clip-path clip-rule mask maskUnits maskContentUnits gradientUnits gradientTransform spreadMethod offset stop-color stop-opacity " +
  "patternUnits patternContentUnits patternTransform font-family font-size font-weight font-style text-anchor dominant-baseline alignment-baseline letter-spacing vector-effect").split(" "));
const SVG_CSS = new Set("fill fill-opacity fill-rule stroke stroke-width stroke-linecap stroke-linejoin stroke-opacity stroke-dasharray stroke-dashoffset stroke-miterlimit opacity color display visibility clip-path clip-rule mask stop-color stop-opacity font-family font-size font-weight font-style text-anchor dominant-baseline alignment-baseline letter-spacing vector-effect".split(" "));
const LOCAL_REFERENCE = /^#[a-zA-Z0-9_.:-]+$/;
const LOCAL_URL = /^url\(\s*["']?#[a-zA-Z0-9_.:-]+["']?\s*\)$/i;
function safeSVGValue(value) {
  return !/[\\<>@]|\/\*|javascript\s*:|data\s*:|https?\s*:/i.test(value)
    && (!/url\s*\(/i.test(value) || LOCAL_URL.test(value));
}

/** Copies supported static vector shapes into a fresh XML document. */
export function sanitizeLogoSVG(source, api = { DOMParser, XMLSerializer }) {
  if (typeof source !== "string" || /<!DOCTYPE|<!ENTITY/i.test(source)) throw new Error("This SVG contains unsupported XML declarations.");
  const document = new api.DOMParser().parseFromString(source, "image/svg+xml");
  const original = document.documentElement;
  if (!original || original.localName !== "svg" || (original.namespaceURI && original.namespaceURI !== SVG_NS) || document.getElementsByTagName("parsererror").length) {
    throw new Error("Choose a valid SVG file.");
  }
  const clean = document.implementation.createDocument(SVG_NS, "svg", null);
  const rules = [];
  for (const style of Array.from(document.getElementsByTagName('style'))) {
    let css = style.textContent.replace(/\/\*[\s\S]*?\*\//g,'').trim();
    while (css) {
      const rule = css.match(/^\s*([^{}]+)\{([^{}]*)\}\s*/);
      if (!rule) throw new Error('Unsupported SVG stylesheet.');
      for (const selector of rule[1].split(',').map(value => value.trim())) {
        if (!/^[.#]?[a-zA-Z_][\w-]*$/.test(selector)) throw new Error('Unsupported SVG stylesheet selector.');
        rules.push({ selector, declarations:rule[2], specificity:selector[0]==='#'?2:selector[0]==='.'?1:0 });
      }
      css = css.slice(rule[0].length).trim();
    }
  }
  function declarations(output, source) {
    for (const declaration of source.split(';')) {
      const colon = declaration.indexOf(':');
      if (colon < 0) continue;
      const name = declaration.slice(0,colon).trim().toLowerCase();
      const value = declaration.slice(colon+1).trim();
      if (SVG_CSS.has(name) && safeSVGValue(value)) output.setAttribute(name,value);
    }
  }
  let count = 0;
  function copy(node, output, depth) {
    if (++count > 5000 || depth > 80) throw new Error("This SVG is too complex to import.");
    for (const attr of Array.from(node.attributes)) {
      const value = attr.value.trim();
      if (attr.localName === "href" && (!attr.namespaceURI || attr.namespaceURI === XLINK_NS)) {
        if (node.localName !== "use" && !["linearGradient", "radialGradient", "pattern"].includes(node.localName)) continue;
        if (LOCAL_REFERENCE.test(value)) output.setAttribute("href", value);
      } else if (!attr.namespaceURI && SVG_ATTRIBUTES.has(attr.name) && safeSVGValue(value)) {
        output.setAttribute(attr.name, value);
      }
    }
    for (const rule of rules.filter(rule => rule.selector[0]==='#' ? node.getAttribute('id')===rule.selector.slice(1)
      : rule.selector[0]==='.' ? (node.getAttribute('class')??'').split(/\s+/).includes(rule.selector.slice(1))
        : node.localName===rule.selector).sort((a,b)=>a.specificity-b.specificity)) declarations(output,rule.declarations);
    declarations(output,node.getAttribute('style')??'');
    for (const child of Array.from(node.childNodes)) {
      if (child.nodeType === 3 && ["title", "desc", "text", "tspan"].includes(node.localName)) {
        output.appendChild(clean.createTextNode(child.nodeValue));
      } else if (child.nodeType === 1 && (!child.namespaceURI || child.namespaceURI === SVG_NS) && SVG_TAGS.has(child.localName)) {
        const element = clean.createElementNS(SVG_NS, child.localName);
        copy(child, element, depth + 1);
        output.appendChild(element);
      }
    }
  }
  copy(original, clean.documentElement, 0);
  return new api.XMLSerializer().serializeToString(clean);
}

