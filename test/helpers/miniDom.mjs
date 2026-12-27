import { options as preactOptions } from "preact";

/**
 * Minimal zero-dependency DOM environment for testing Preact components under Node's test runner.
 */

class MiniEvent {
  constructor(type, init = {}) {
    this.type = type;
    this.bubbles = init.bubbles ?? true;
    this.cancelable = init.cancelable ?? true;
    this.defaultPrevented = false;
    this.cancelBubble = false;
    this.target = null;
    this.currentTarget = null;
    Object.assign(this, init);
  }
  preventDefault() {
    if (this.cancelable) this.defaultPrevented = true;
  }
  stopPropagation() {
    this.cancelBubble = true;
  }
}

class MiniFocusEvent extends MiniEvent {}
class MiniKeyboardEvent extends MiniEvent {}
class MiniMouseEvent extends MiniEvent {}

function matchesSimpleSelector(el, selector) {
  if (!el || el.nodeType !== 1) return false;
  const trimmed = selector.trim();
  if (!trimmed) return false;
  if (trimmed.includes(",")) {
    return trimmed.split(",").some((part) => matchesSimpleSelector(el, part));
  }
  // Support basic compound selectors: tag, #id, .class, [attr], [attr="val"]
  let rest = trimmed;
  const tagMatch = rest.match(/^([a-zA-Z0-9_-]+)/);
  if (tagMatch) {
    if (el.tagName.toLowerCase() !== tagMatch[1].toLowerCase()) return false;
    rest = rest.slice(tagMatch[0].length);
  }
  const tokenRegex = /#([^\s.#[\]]+)|\.([^\s.#[\]]+)|\[([^\]=]+)(?:="([^"]*)")?\]/g;
  let matchedLength = 0;
  for (const m of rest.matchAll(tokenRegex)) {
    matchedLength += m[0].length;
    if (m[1]) {
      if (el.id !== m[1]) return false;
    } else if (m[2]) {
      const classes = (el.className || "").split(/\s+/).filter(Boolean);
      if (!classes.includes(m[2])) return false;
    } else if (m[3]) {
      const attrVal = el.getAttribute(m[3]);
      if (m[4] !== undefined) {
        if (attrVal !== m[4]) return false;
      } else if (attrVal === null) {
        return false;
      }
    }
  }
  return matchedLength === rest.length;
}

class MiniNode {
  constructor(nodeType, ownerDocument) {
    this.nodeType = nodeType;
    this.ownerDocument = ownerDocument;
    this.parentNode = null;
    this.childNodes = [];
    this._listeners = new Map();
    this._captureListeners = new Map();
  }
  get firstChild() {
    return this.childNodes[0] || null;
  }
  get lastChild() {
    return this.childNodes[this.childNodes.length - 1] || null;
  }
  get nextSibling() {
    if (!this.parentNode) return null;
    const i = this.parentNode.childNodes.indexOf(this);
    return i >= 0 ? this.parentNode.childNodes[i + 1] || null : null;
  }
  get previousSibling() {
    if (!this.parentNode) return null;
    const i = this.parentNode.childNodes.indexOf(this);
    return i > 0 ? this.parentNode.childNodes[i - 1] || null : null;
  }
  get parentElement() {
    return this.parentNode && this.parentNode.nodeType === 1 ? this.parentNode : null;
  }
  appendChild(child) {
    if (child.parentNode) child.parentNode.removeChild(child);
    child.parentNode = this;
    this.childNodes.push(child);
    return child;
  }
  insertBefore(child, refNode) {
    if (!refNode) return this.appendChild(child);
    if (child.parentNode) child.parentNode.removeChild(child);
    const idx = this.childNodes.indexOf(refNode);
    if (idx === -1) return this.appendChild(child);
    child.parentNode = this;
    this.childNodes.splice(idx, 0, child);
    return child;
  }
  removeChild(child) {
    const idx = this.childNodes.indexOf(child);
    if (idx >= 0) {
      this.childNodes.splice(idx, 1);
      child.parentNode = null;
    }
    return child;
  }
  replaceChild(newChild, oldChild) {
    const idx = this.childNodes.indexOf(oldChild);
    if (idx >= 0) {
      if (newChild.parentNode) newChild.parentNode.removeChild(newChild);
      this.childNodes[idx] = newChild;
      newChild.parentNode = this;
      oldChild.parentNode = null;
    }
    return oldChild;
  }
  contains(node) {
    let cur = node;
    while (cur) {
      if (cur === this) return true;
      cur = cur.parentNode;
    }
    return false;
  }
  addEventListener(type, fn, options) {
    const capture = typeof options === "boolean" ? options : Boolean(options?.capture);
    const map = capture ? this._captureListeners : this._listeners;
    if (!map.has(type)) map.set(type, new Set());
    map.get(type).add(fn);
  }
  removeEventListener(type, fn, options) {
    const capture = typeof options === "boolean" ? options : Boolean(options?.capture);
    const map = capture ? this._captureListeners : this._listeners;
    map.get(type)?.delete(fn);
  }
  dispatchEvent(event) {
    if (!event.target) event.target = this;
    const path = [];
    let cur = this;
    while (cur) {
      path.push(cur);
      cur = cur.parentNode;
    }
    // Capture phase (top-down)
    for (let i = path.length - 1; i >= 0; i -= 1) {
      const node = path[i];
      const listeners = node._captureListeners.get(event.type);
      if (listeners) {
        event.currentTarget = node;
        for (const fn of [...listeners]) fn.call(node, event);
      }
      if (event.cancelBubble) break;
    }
    // Target + bubble phase (bottom-up)
    if (!event.cancelBubble) {
      for (let i = 0; i < path.length; i += 1) {
        if (i > 0 && !event.bubbles) break;
        const node = path[i];
        const listeners = node._listeners.get(event.type);
        if (listeners) {
          event.currentTarget = node;
          for (const fn of [...listeners]) fn.call(node, event);
        }
        if (event.cancelBubble) break;
      }
    }
    return !event.defaultPrevented;
  }
}

class MiniText extends MiniNode {
  constructor(data, ownerDocument) {
    super(3, ownerDocument);
    this.data = String(data);
  }
  get nodeValue() {
    return this.data;
  }
  set nodeValue(val) {
    this.data = String(val);
  }
  get textContent() {
    return this.data;
  }
  set textContent(val) {
    this.data = String(val);
  }
}

class MiniElement extends MiniNode {
  constructor(tagName, ownerDocument) {
    super(1, ownerDocument);
    this.tagName = tagName.toUpperCase();
    this.nodeName = this.tagName;
    this.localName = tagName.toLowerCase();
    this._attrs = new Map();
    this.style = {
      setProperty(k, v) {
        this[k] = v;
      },
      removeProperty(k) {
        delete this[k];
      },
    };
    this._value = "";
    this.disabled = false;
    this.readOnly = false;
    this.required = false;
    this.tabIndex = 0;
    this.scrollTop = 0;
    this.scrollLeft = 0;
    this.clientWidth = 240;
    this.clientHeight = 200;
    this.offsetWidth = 240;
    this.offsetHeight = 38;
    this.offsetTop = 0;
    this.offsetLeft = 0;
    this.selectionStart = 0;
    this.selectionEnd = 0;
    this.validationMessage = "";
  }
  get children() {
    return this.childNodes.filter((c) => c.nodeType === 1);
  }
  get id() {
    return this._attrs.get("id") || "";
  }
  set id(v) {
    this.setAttribute("id", v);
  }
  get className() {
    return this._attrs.get("class") || "";
  }
  set className(v) {
    this.setAttribute("class", v);
  }
  get value() {
    return this._value;
  }
  set value(v) {
    this._value = v == null ? "" : String(v);
    this.selectionStart = this._value.length;
    this.selectionEnd = this._value.length;
  }
  get textContent() {
    return this.childNodes.map((c) => c.textContent).join("");
  }
  set textContent(v) {
    this.childNodes = [];
    if (v != null && String(v) !== "") {
      this.appendChild(new MiniText(String(v), this.ownerDocument));
    }
  }
  get offsetParent() {
    return this.parentElement;
  }
  setAttribute(name, value) {
    const key = String(name).toLowerCase();
    const str = String(value);
    this._attrs.set(key, str);
    if (key === "value") this._value = str;
    if (key === "disabled") this.disabled = true;
    if (key === "readonly") this.readOnly = true;
    if (key === "tabindex") this.tabIndex = Number(str);
  }
  getAttribute(name) {
    const key = String(name).toLowerCase();
    return this._attrs.has(key) ? this._attrs.get(key) : null;
  }
  removeAttribute(name) {
    const key = String(name).toLowerCase();
    this._attrs.delete(key);
    if (key === "disabled") this.disabled = false;
    if (key === "readonly") this.readOnly = false;
  }
  hasAttribute(name) {
    return this._attrs.has(String(name).toLowerCase());
  }
  setCustomValidity(msg) {
    this.validationMessage = String(msg || "");
  }
  setSelectionRange(start, end) {
    this.selectionStart = start;
    this.selectionEnd = end;
  }
  select() {
    this.selectionStart = 0;
    this.selectionEnd = this._value.length;
  }
  focus() {
    const prev = this.ownerDocument.activeElement;
    if (prev === this) return;
    if (prev && prev !== this.ownerDocument.body) {
      prev.dispatchEvent(new MiniFocusEvent("blur", { bubbles: false }));
      prev.dispatchEvent(new MiniFocusEvent("focusout", { bubbles: true }));
    }
    this.ownerDocument.activeElement = this;
    this.dispatchEvent(new MiniFocusEvent("focus", { bubbles: false }));
    this.dispatchEvent(new MiniFocusEvent("focusin", { bubbles: true }));
  }
  blur() {
    if (this.ownerDocument.activeElement === this) {
      this.ownerDocument.activeElement = this.ownerDocument.body;
    }
    this.dispatchEvent(new MiniFocusEvent("blur", { bubbles: false }));
    this.dispatchEvent(new MiniFocusEvent("focusout", { bubbles: true }));
  }
  getBoundingClientRect() {
    return {
      top: 0,
      left: 0,
      bottom: this.offsetHeight,
      right: this.offsetWidth,
      width: this.offsetWidth,
      height: this.offsetHeight,
      x: 0,
      y: 0,
    };
  }
  querySelectorAll(selector) {
    const results = [];
    const walk = (node) => {
      for (const child of node.childNodes) {
        if (child.nodeType === 1) {
          if (matchesSimpleSelector(child, selector)) results.push(child);
          walk(child);
        }
      }
    };
    walk(this);
    return results;
  }
  querySelector(selector) {
    return this.querySelectorAll(selector)[0] || null;
  }
  closest(selector) {
    let cur = this;
    while (cur && cur.nodeType === 1) {
      if (matchesSimpleSelector(cur, selector)) return cur;
      cur = cur.parentNode;
    }
    return null;
  }
}

// Preact checks `nameLower in dom` to decide whether to lowercase DOM event names.
for (const evt of [
  "onclick",
  "ondblclick",
  "onmousedown",
  "onmouseup",
  "onmouseenter",
  "onmouseleave",
  "onmousemove",
  "onkeydown",
  "onkeyup",
  "onkeypress",
  "oninput",
  "onchange",
  "onfocus",
  "onblur",
  "onfocusin",
  "onfocusout",
  "ontouchstart",
  "ontouchend",
  "onsubmit",
]) {
  MiniElement.prototype[evt] = null;
}

class MiniDocument extends MiniNode {
  constructor() {
    super(9, null);
    this.ownerDocument = this;
    this.documentElement = new MiniElement("html", this);
    this.head = new MiniElement("head", this);
    this.body = new MiniElement("body", this);
    this.documentElement.appendChild(this.head);
    this.documentElement.appendChild(this.body);
    this.appendChild(this.documentElement);
    this.scrollingElement = this.documentElement;
    this.activeElement = this.body;
    this.defaultView = null;
  }
  createElement(tag) {
    return new MiniElement(tag, this);
  }
  createElementNS(_ns, tag) {
    return new MiniElement(tag, this);
  }
  createTextNode(text) {
    return new MiniText(text, this);
  }
  getElementById(id) {
    return this.documentElement.querySelector(`#${id}`);
  }
  querySelector(selector) {
    return this.documentElement.querySelector(selector);
  }
  querySelectorAll(selector) {
    return this.documentElement.querySelectorAll(selector);
  }
}

/**
 * Install a fresh MiniDOM into globalThis and return a cleanup function + helpers.
 * @param {{ matchMedia?: (query: string) => boolean }} [options]
 */
export function setupMiniDom(options = {}) {
  const prev = {
    window: globalThis.window,
    document: globalThis.document,
    Node: globalThis.Node,
    Element: globalThis.Element,
    HTMLElement: globalThis.HTMLElement,
    SVGElement: globalThis.SVGElement,
    Event: globalThis.Event,
    FocusEvent: globalThis.FocusEvent,
    KeyboardEvent: globalThis.KeyboardEvent,
    MouseEvent: globalThis.MouseEvent,
    CSS: globalThis.CSS,
    getComputedStyle: globalThis.getComputedStyle,
    requestAnimationFrame: globalThis.requestAnimationFrame,
    cancelAnimationFrame: globalThis.cancelAnimationFrame,
  };

  const document = new MiniDocument();
  const matchMediaFn = options.matchMedia || (() => false);
  const mediaListeners = new Map();

  const windowObj = {
    document,
    innerWidth: 1024,
    innerHeight: 768,
    scrollX: 0,
    scrollY: 0,
    pageXOffset: 0,
    pageYOffset: 0,
    Node: MiniNode,
    Element: MiniElement,
    HTMLElement: MiniElement,
    SVGElement: MiniElement,
    Event: MiniEvent,
    FocusEvent: MiniFocusEvent,
    KeyboardEvent: MiniKeyboardEvent,
    MouseEvent: MiniMouseEvent,
    getComputedStyle() {
      return {
        direction: "ltr",
        position: "static",
        overflow: "visible",
        overflowX: "visible",
        overflowY: "visible",
        display: "block",
        transform: "none",
        perspective: "none",
        contain: "none",
        willChange: "auto",
        filter: "none",
        backdropFilter: "none",
      };
    },
    matchMedia(query) {
      if (!mediaListeners.has(query)) mediaListeners.set(query, new Set());
      return {
        media: query,
        get matches() {
          return Boolean(matchMediaFn(query));
        },
        addEventListener(_type, fn) {
          mediaListeners.get(query).add(fn);
        },
        removeEventListener(_type, fn) {
          mediaListeners.get(query).delete(fn);
        },
      };
    },
    addEventListener() {},
    removeEventListener() {},
    requestAnimationFrame(cb) {
      return setTimeout(() => cb(Date.now()), 0);
    },
    cancelAnimationFrame(id) {
      clearTimeout(id);
    },
  };
  document.defaultView = windowObj;

  globalThis.window = windowObj;
  globalThis.document = document;
  globalThis.Node = MiniNode;
  globalThis.Element = MiniElement;
  globalThis.HTMLElement = MiniElement;
  globalThis.SVGElement = MiniElement;
  globalThis.Event = MiniEvent;
  globalThis.FocusEvent = MiniFocusEvent;
  globalThis.KeyboardEvent = MiniKeyboardEvent;
  globalThis.MouseEvent = MiniMouseEvent;
  globalThis.CSS = { escape: (s) => String(s).replace(/([^\w-])/g, "\\$1") };
  globalThis.getComputedStyle = windowObj.getComputedStyle;
  globalThis.requestAnimationFrame = windowObj.requestAnimationFrame;
  globalThis.cancelAnimationFrame = windowObj.cancelAnimationFrame;

  const prevPreactRaf = preactOptions.requestAnimationFrame;
  preactOptions.requestAnimationFrame = (cb) => setTimeout(cb, 0);

  const flush = async () => {
    for (let i = 0; i < 4; i += 1) {
      await new Promise((resolve) => setTimeout(resolve, 0));
    }
  };

  const teardown = () => {
    preactOptions.requestAnimationFrame = prevPreactRaf;
    for (const [key, val] of Object.entries(prev)) {
      if (val === undefined) delete globalThis[key];
      else globalThis[key] = val;
    }
  };

  return {
    document,
    window: windowObj,
    Event: MiniEvent,
    FocusEvent: MiniFocusEvent,
    KeyboardEvent: MiniKeyboardEvent,
    MouseEvent: MiniMouseEvent,
    flush,
    teardown,
  };
}
