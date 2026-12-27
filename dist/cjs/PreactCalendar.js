"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// lib/PreactCalendar.jsx
var PreactCalendar_exports = {};
__export(PreactCalendar_exports, {
  default: () => PreactCalendar,
  getCalendarMonthGrid: () => getCalendarMonthGrid
});
module.exports = __toCommonJS(PreactCalendar_exports);

// node_modules/preact/dist/preact.module.js
var n;
var l;
var u;
var t;
var i;
var r;
var o;
var e;
var f;
var c;
var s;
var a;
var h;
var p = {};
var v = [];
var y = /acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i;
var d = Array.isArray;
function w(n2, l3) {
  for (var u4 in l3) n2[u4] = l3[u4];
  return n2;
}
function _(n2) {
  n2 && n2.parentNode && n2.parentNode.removeChild(n2);
}
function m(n2, t3, i4, r3, o3) {
  var e3 = { type: n2, props: t3, key: i4, ref: r3, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: void 0, __v: null == o3 ? ++u : o3, __i: -1, __u: 0 };
  return null == o3 && null != l.vnode && l.vnode(e3), e3;
}
function k(n2) {
  return n2.children;
}
function x(n2, l3) {
  this.props = n2, this.context = l3;
}
function C(n2, l3) {
  if (null == l3) return n2.__ ? C(n2.__, n2.__i + 1) : null;
  for (var u4; l3 < n2.__k.length; l3++) if (null != (u4 = n2.__k[l3]) && null != u4.__e) return u4.__e;
  return "function" == typeof n2.type ? C(n2) : null;
}
function S(n2) {
  var l3, u4;
  if (null != (n2 = n2.__) && null != n2.__c) {
    for (n2.__e = n2.__c.base = null, l3 = 0; l3 < n2.__k.length; l3++) if (null != (u4 = n2.__k[l3]) && null != u4.__e) {
      n2.__e = n2.__c.base = u4.__e;
      break;
    }
    return S(n2);
  }
}
function M(n2) {
  (!n2.__d && (n2.__d = true) && i.push(n2) && !P.__r++ || r !== l.debounceRendering) && ((r = l.debounceRendering) || o)(P);
}
function P() {
  var n2, u4, t3, r3, o3, f4, c3, s3;
  for (i.sort(e); n2 = i.shift(); ) n2.__d && (u4 = i.length, r3 = void 0, f4 = (o3 = (t3 = n2).__v).__e, c3 = [], s3 = [], t3.__P && ((r3 = w({}, o3)).__v = o3.__v + 1, l.vnode && l.vnode(r3), j(t3.__P, r3, o3, t3.__n, t3.__P.namespaceURI, 32 & o3.__u ? [f4] : null, c3, null == f4 ? C(o3) : f4, !!(32 & o3.__u), s3), r3.__v = o3.__v, r3.__.__k[r3.__i] = r3, z(c3, r3, s3), r3.__e != f4 && S(r3)), i.length > u4 && i.sort(e));
  P.__r = 0;
}
function $(n2, l3, u4, t3, i4, r3, o3, e3, f4, c3, s3) {
  var a3, h3, y3, d3, w3, _2, g2 = t3 && t3.__k || v, m3 = l3.length;
  for (f4 = I(u4, l3, g2, f4, m3), a3 = 0; a3 < m3; a3++) null != (y3 = u4.__k[a3]) && (h3 = -1 === y3.__i ? p : g2[y3.__i] || p, y3.__i = a3, _2 = j(n2, y3, h3, i4, r3, o3, e3, f4, c3, s3), d3 = y3.__e, y3.ref && h3.ref != y3.ref && (h3.ref && V(h3.ref, null, y3), s3.push(y3.ref, y3.__c || d3, y3)), null == w3 && null != d3 && (w3 = d3), 4 & y3.__u || h3.__k === y3.__k ? f4 = A(y3, f4, n2) : "function" == typeof y3.type && void 0 !== _2 ? f4 = _2 : d3 && (f4 = d3.nextSibling), y3.__u &= -7);
  return u4.__e = w3, f4;
}
function I(n2, l3, u4, t3, i4) {
  var r3, o3, e3, f4, c3, s3 = u4.length, a3 = s3, h3 = 0;
  for (n2.__k = new Array(i4), r3 = 0; r3 < i4; r3++) null != (o3 = l3[r3]) && "boolean" != typeof o3 && "function" != typeof o3 ? (f4 = r3 + h3, (o3 = n2.__k[r3] = "string" == typeof o3 || "number" == typeof o3 || "bigint" == typeof o3 || o3.constructor == String ? m(null, o3, null, null, null) : d(o3) ? m(k, { children: o3 }, null, null, null) : void 0 === o3.constructor && o3.__b > 0 ? m(o3.type, o3.props, o3.key, o3.ref ? o3.ref : null, o3.__v) : o3).__ = n2, o3.__b = n2.__b + 1, e3 = null, -1 !== (c3 = o3.__i = L(o3, u4, f4, a3)) && (a3--, (e3 = u4[c3]) && (e3.__u |= 2)), null == e3 || null === e3.__v ? (-1 == c3 && h3--, "function" != typeof o3.type && (o3.__u |= 4)) : c3 != f4 && (c3 == f4 - 1 ? h3-- : c3 == f4 + 1 ? h3++ : (c3 > f4 ? h3-- : h3++, o3.__u |= 4))) : n2.__k[r3] = null;
  if (a3) for (r3 = 0; r3 < s3; r3++) null != (e3 = u4[r3]) && 0 == (2 & e3.__u) && (e3.__e == t3 && (t3 = C(e3)), q(e3, e3));
  return t3;
}
function A(n2, l3, u4) {
  var t3, i4;
  if ("function" == typeof n2.type) {
    for (t3 = n2.__k, i4 = 0; t3 && i4 < t3.length; i4++) t3[i4] && (t3[i4].__ = n2, l3 = A(t3[i4], l3, u4));
    return l3;
  }
  n2.__e != l3 && (l3 && n2.type && !u4.contains(l3) && (l3 = C(n2)), u4.insertBefore(n2.__e, l3 || null), l3 = n2.__e);
  do {
    l3 = l3 && l3.nextSibling;
  } while (null != l3 && 8 == l3.nodeType);
  return l3;
}
function L(n2, l3, u4, t3) {
  var i4, r3, o3 = n2.key, e3 = n2.type, f4 = l3[u4];
  if (null === f4 || f4 && o3 == f4.key && e3 === f4.type && 0 == (2 & f4.__u)) return u4;
  if (t3 > (null != f4 && 0 == (2 & f4.__u) ? 1 : 0)) for (i4 = u4 - 1, r3 = u4 + 1; i4 >= 0 || r3 < l3.length; ) {
    if (i4 >= 0) {
      if ((f4 = l3[i4]) && 0 == (2 & f4.__u) && o3 == f4.key && e3 === f4.type) return i4;
      i4--;
    }
    if (r3 < l3.length) {
      if ((f4 = l3[r3]) && 0 == (2 & f4.__u) && o3 == f4.key && e3 === f4.type) return r3;
      r3++;
    }
  }
  return -1;
}
function T(n2, l3, u4) {
  "-" == l3[0] ? n2.setProperty(l3, null == u4 ? "" : u4) : n2[l3] = null == u4 ? "" : "number" != typeof u4 || y.test(l3) ? u4 : u4 + "px";
}
function F(n2, l3, u4, t3, i4) {
  var r3;
  n: if ("style" == l3) if ("string" == typeof u4) n2.style.cssText = u4;
  else {
    if ("string" == typeof t3 && (n2.style.cssText = t3 = ""), t3) for (l3 in t3) u4 && l3 in u4 || T(n2.style, l3, "");
    if (u4) for (l3 in u4) t3 && u4[l3] === t3[l3] || T(n2.style, l3, u4[l3]);
  }
  else if ("o" == l3[0] && "n" == l3[1]) r3 = l3 != (l3 = l3.replace(f, "$1")), l3 = l3.toLowerCase() in n2 || "onFocusOut" == l3 || "onFocusIn" == l3 ? l3.toLowerCase().slice(2) : l3.slice(2), n2.l || (n2.l = {}), n2.l[l3 + r3] = u4, u4 ? t3 ? u4.u = t3.u : (u4.u = c, n2.addEventListener(l3, r3 ? a : s, r3)) : n2.removeEventListener(l3, r3 ? a : s, r3);
  else {
    if ("http://www.w3.org/2000/svg" == i4) l3 = l3.replace(/xlink(H|:h)/, "h").replace(/sName$/, "s");
    else if ("width" != l3 && "height" != l3 && "href" != l3 && "list" != l3 && "form" != l3 && "tabIndex" != l3 && "download" != l3 && "rowSpan" != l3 && "colSpan" != l3 && "role" != l3 && "popover" != l3 && l3 in n2) try {
      n2[l3] = null == u4 ? "" : u4;
      break n;
    } catch (n3) {
    }
    "function" == typeof u4 || (null == u4 || false === u4 && "-" != l3[4] ? n2.removeAttribute(l3) : n2.setAttribute(l3, "popover" == l3 && 1 == u4 ? "" : u4));
  }
}
function O(n2) {
  return function(u4) {
    if (this.l) {
      var t3 = this.l[u4.type + n2];
      if (null == u4.t) u4.t = c++;
      else if (u4.t < t3.u) return;
      return t3(l.event ? l.event(u4) : u4);
    }
  };
}
function j(n2, u4, t3, i4, r3, o3, e3, f4, c3, s3) {
  var a3, h3, p3, v3, y3, g2, m3, b, C3, S2, M2, P2, I2, A3, H, L2, T3, F2 = u4.type;
  if (void 0 !== u4.constructor) return null;
  128 & t3.__u && (c3 = !!(32 & t3.__u), o3 = [f4 = u4.__e = t3.__e]), (a3 = l.__b) && a3(u4);
  n: if ("function" == typeof F2) try {
    if (b = u4.props, C3 = "prototype" in F2 && F2.prototype.render, S2 = (a3 = F2.contextType) && i4[a3.__c], M2 = a3 ? S2 ? S2.props.value : a3.__ : i4, t3.__c ? m3 = (h3 = u4.__c = t3.__c).__ = h3.__E : (C3 ? u4.__c = h3 = new F2(b, M2) : (u4.__c = h3 = new x(b, M2), h3.constructor = F2, h3.render = B), S2 && S2.sub(h3), h3.props = b, h3.state || (h3.state = {}), h3.context = M2, h3.__n = i4, p3 = h3.__d = true, h3.__h = [], h3._sb = []), C3 && null == h3.__s && (h3.__s = h3.state), C3 && null != F2.getDerivedStateFromProps && (h3.__s == h3.state && (h3.__s = w({}, h3.__s)), w(h3.__s, F2.getDerivedStateFromProps(b, h3.__s))), v3 = h3.props, y3 = h3.state, h3.__v = u4, p3) C3 && null == F2.getDerivedStateFromProps && null != h3.componentWillMount && h3.componentWillMount(), C3 && null != h3.componentDidMount && h3.__h.push(h3.componentDidMount);
    else {
      if (C3 && null == F2.getDerivedStateFromProps && b !== v3 && null != h3.componentWillReceiveProps && h3.componentWillReceiveProps(b, M2), !h3.__e && (null != h3.shouldComponentUpdate && false === h3.shouldComponentUpdate(b, h3.__s, M2) || u4.__v == t3.__v)) {
        for (u4.__v != t3.__v && (h3.props = b, h3.state = h3.__s, h3.__d = false), u4.__e = t3.__e, u4.__k = t3.__k, u4.__k.some(function(n3) {
          n3 && (n3.__ = u4);
        }), P2 = 0; P2 < h3._sb.length; P2++) h3.__h.push(h3._sb[P2]);
        h3._sb = [], h3.__h.length && e3.push(h3);
        break n;
      }
      null != h3.componentWillUpdate && h3.componentWillUpdate(b, h3.__s, M2), C3 && null != h3.componentDidUpdate && h3.__h.push(function() {
        h3.componentDidUpdate(v3, y3, g2);
      });
    }
    if (h3.context = M2, h3.props = b, h3.__P = n2, h3.__e = false, I2 = l.__r, A3 = 0, C3) {
      for (h3.state = h3.__s, h3.__d = false, I2 && I2(u4), a3 = h3.render(h3.props, h3.state, h3.context), H = 0; H < h3._sb.length; H++) h3.__h.push(h3._sb[H]);
      h3._sb = [];
    } else do {
      h3.__d = false, I2 && I2(u4), a3 = h3.render(h3.props, h3.state, h3.context), h3.state = h3.__s;
    } while (h3.__d && ++A3 < 25);
    h3.state = h3.__s, null != h3.getChildContext && (i4 = w(w({}, i4), h3.getChildContext())), C3 && !p3 && null != h3.getSnapshotBeforeUpdate && (g2 = h3.getSnapshotBeforeUpdate(v3, y3)), f4 = $(n2, d(L2 = null != a3 && a3.type === k && null == a3.key ? a3.props.children : a3) ? L2 : [L2], u4, t3, i4, r3, o3, e3, f4, c3, s3), h3.base = u4.__e, u4.__u &= -161, h3.__h.length && e3.push(h3), m3 && (h3.__E = h3.__ = null);
  } catch (n3) {
    if (u4.__v = null, c3 || null != o3) if (n3.then) {
      for (u4.__u |= c3 ? 160 : 128; f4 && 8 == f4.nodeType && f4.nextSibling; ) f4 = f4.nextSibling;
      o3[o3.indexOf(f4)] = null, u4.__e = f4;
    } else for (T3 = o3.length; T3--; ) _(o3[T3]);
    else u4.__e = t3.__e, u4.__k = t3.__k;
    l.__e(n3, u4, t3);
  }
  else null == o3 && u4.__v == t3.__v ? (u4.__k = t3.__k, u4.__e = t3.__e) : f4 = u4.__e = N(t3.__e, u4, t3, i4, r3, o3, e3, c3, s3);
  return (a3 = l.diffed) && a3(u4), 128 & u4.__u ? void 0 : f4;
}
function z(n2, u4, t3) {
  for (var i4 = 0; i4 < t3.length; i4++) V(t3[i4], t3[++i4], t3[++i4]);
  l.__c && l.__c(u4, n2), n2.some(function(u5) {
    try {
      n2 = u5.__h, u5.__h = [], n2.some(function(n3) {
        n3.call(u5);
      });
    } catch (n3) {
      l.__e(n3, u5.__v);
    }
  });
}
function N(u4, t3, i4, r3, o3, e3, f4, c3, s3) {
  var a3, h3, v3, y3, w3, g2, m3, b = i4.props, k3 = t3.props, x2 = t3.type;
  if ("svg" == x2 ? o3 = "http://www.w3.org/2000/svg" : "math" == x2 ? o3 = "http://www.w3.org/1998/Math/MathML" : o3 || (o3 = "http://www.w3.org/1999/xhtml"), null != e3) {
    for (a3 = 0; a3 < e3.length; a3++) if ((w3 = e3[a3]) && "setAttribute" in w3 == !!x2 && (x2 ? w3.localName == x2 : 3 == w3.nodeType)) {
      u4 = w3, e3[a3] = null;
      break;
    }
  }
  if (null == u4) {
    if (null == x2) return document.createTextNode(k3);
    u4 = document.createElementNS(o3, x2, k3.is && k3), c3 && (l.__m && l.__m(t3, e3), c3 = false), e3 = null;
  }
  if (null === x2) b === k3 || c3 && u4.data === k3 || (u4.data = k3);
  else {
    if (e3 = e3 && n.call(u4.childNodes), b = i4.props || p, !c3 && null != e3) for (b = {}, a3 = 0; a3 < u4.attributes.length; a3++) b[(w3 = u4.attributes[a3]).name] = w3.value;
    for (a3 in b) if (w3 = b[a3], "children" == a3) ;
    else if ("dangerouslySetInnerHTML" == a3) v3 = w3;
    else if (!(a3 in k3)) {
      if ("value" == a3 && "defaultValue" in k3 || "checked" == a3 && "defaultChecked" in k3) continue;
      F(u4, a3, null, w3, o3);
    }
    for (a3 in k3) w3 = k3[a3], "children" == a3 ? y3 = w3 : "dangerouslySetInnerHTML" == a3 ? h3 = w3 : "value" == a3 ? g2 = w3 : "checked" == a3 ? m3 = w3 : c3 && "function" != typeof w3 || b[a3] === w3 || F(u4, a3, w3, b[a3], o3);
    if (h3) c3 || v3 && (h3.__html === v3.__html || h3.__html === u4.innerHTML) || (u4.innerHTML = h3.__html), t3.__k = [];
    else if (v3 && (u4.innerHTML = ""), $(u4, d(y3) ? y3 : [y3], t3, i4, r3, "foreignObject" == x2 ? "http://www.w3.org/1999/xhtml" : o3, e3, f4, e3 ? e3[0] : i4.__k && C(i4, 0), c3, s3), null != e3) for (a3 = e3.length; a3--; ) _(e3[a3]);
    c3 || (a3 = "value", "progress" == x2 && null == g2 ? u4.removeAttribute("value") : void 0 !== g2 && (g2 !== u4[a3] || "progress" == x2 && !g2 || "option" == x2 && g2 !== b[a3]) && F(u4, a3, g2, b[a3], o3), a3 = "checked", void 0 !== m3 && m3 !== u4[a3] && F(u4, a3, m3, b[a3], o3));
  }
  return u4;
}
function V(n2, u4, t3) {
  try {
    if ("function" == typeof n2) {
      var i4 = "function" == typeof n2.__u;
      i4 && n2.__u(), i4 && null == u4 || (n2.__u = n2(u4));
    } else n2.current = u4;
  } catch (n3) {
    l.__e(n3, t3);
  }
}
function q(n2, u4, t3) {
  var i4, r3;
  if (l.unmount && l.unmount(n2), (i4 = n2.ref) && (i4.current && i4.current !== n2.__e || V(i4, null, u4)), null != (i4 = n2.__c)) {
    if (i4.componentWillUnmount) try {
      i4.componentWillUnmount();
    } catch (n3) {
      l.__e(n3, u4);
    }
    i4.base = i4.__P = null;
  }
  if (i4 = n2.__k) for (r3 = 0; r3 < i4.length; r3++) i4[r3] && q(i4[r3], u4, t3 || "function" != typeof n2.type);
  t3 || _(n2.__e), n2.__c = n2.__ = n2.__e = void 0;
}
function B(n2, l3, u4) {
  return this.constructor(n2, u4);
}
n = v.slice, l = { __e: function(n2, l3, u4, t3) {
  for (var i4, r3, o3; l3 = l3.__; ) if ((i4 = l3.__c) && !i4.__) try {
    if ((r3 = i4.constructor) && null != r3.getDerivedStateFromError && (i4.setState(r3.getDerivedStateFromError(n2)), o3 = i4.__d), null != i4.componentDidCatch && (i4.componentDidCatch(n2, t3 || {}), o3 = i4.__d), o3) return i4.__E = i4;
  } catch (l4) {
    n2 = l4;
  }
  throw n2;
} }, u = 0, t = function(n2) {
  return null != n2 && null == n2.constructor;
}, x.prototype.setState = function(n2, l3) {
  var u4;
  u4 = null != this.__s && this.__s !== this.state ? this.__s : this.__s = w({}, this.state), "function" == typeof n2 && (n2 = n2(w({}, u4), this.props)), n2 && w(u4, n2), null != n2 && this.__v && (l3 && this._sb.push(l3), M(this));
}, x.prototype.forceUpdate = function(n2) {
  this.__v && (this.__e = true, n2 && this.__h.push(n2), M(this));
}, x.prototype.render = k, i = [], o = "function" == typeof Promise ? Promise.prototype.then.bind(Promise.resolve()) : setTimeout, e = function(n2, l3) {
  return n2.__v.__b - l3.__v.__b;
}, P.__r = 0, f = /(PointerCapture)$|Capture$/i, c = 0, s = O(false), a = O(true), h = 0;

// node_modules/preact/hooks/dist/hooks.module.js
var t2;
var r2;
var u2;
var i2;
var o2 = 0;
var f2 = [];
var c2 = l;
var e2 = c2.__b;
var a2 = c2.__r;
var v2 = c2.diffed;
var l2 = c2.__c;
var m2 = c2.unmount;
var s2 = c2.__;
function d2(n2, t3) {
  c2.__h && c2.__h(r2, n2, o2 || t3), o2 = 0;
  var u4 = r2.__H || (r2.__H = { __: [], __h: [] });
  return n2 >= u4.__.length && u4.__.push({}), u4.__[n2];
}
function h2(n2) {
  return o2 = 1, p2(D, n2);
}
function p2(n2, u4, i4) {
  var o3 = d2(t2++, 2);
  if (o3.t = n2, !o3.__c && (o3.__ = [i4 ? i4(u4) : D(void 0, u4), function(n3) {
    var t3 = o3.__N ? o3.__N[0] : o3.__[0], r3 = o3.t(t3, n3);
    t3 !== r3 && (o3.__N = [r3, o3.__[1]], o3.__c.setState({}));
  }], o3.__c = r2, !r2.u)) {
    var f4 = function(n3, t3, r3) {
      if (!o3.__c.__H) return true;
      var u5 = o3.__c.__H.__.filter(function(n4) {
        return !!n4.__c;
      });
      if (u5.every(function(n4) {
        return !n4.__N;
      })) return !c3 || c3.call(this, n3, t3, r3);
      var i5 = o3.__c.props !== n3;
      return u5.forEach(function(n4) {
        if (n4.__N) {
          var t4 = n4.__[0];
          n4.__ = n4.__N, n4.__N = void 0, t4 !== n4.__[0] && (i5 = true);
        }
      }), c3 && c3.call(this, n3, t3, r3) || i5;
    };
    r2.u = true;
    var c3 = r2.shouldComponentUpdate, e3 = r2.componentWillUpdate;
    r2.componentWillUpdate = function(n3, t3, r3) {
      if (this.__e) {
        var u5 = c3;
        c3 = void 0, f4(n3, t3, r3), c3 = u5;
      }
      e3 && e3.call(this, n3, t3, r3);
    }, r2.shouldComponentUpdate = f4;
  }
  return o3.__N || o3.__;
}
function y2(n2, u4) {
  var i4 = d2(t2++, 3);
  !c2.__s && C2(i4.__H, u4) && (i4.__ = n2, i4.i = u4, r2.__H.__h.push(i4));
}
function A2(n2) {
  return o2 = 5, T2(function() {
    return { current: n2 };
  }, []);
}
function T2(n2, r3) {
  var u4 = d2(t2++, 7);
  return C2(u4.__H, r3) && (u4.__ = n2(), u4.__H = r3, u4.__h = n2), u4.__;
}
function q2(n2, t3) {
  return o2 = 8, T2(function() {
    return n2;
  }, t3);
}
function g() {
  var n2 = d2(t2++, 11);
  if (!n2.__) {
    for (var u4 = r2.__v; null !== u4 && !u4.__m && null !== u4.__; ) u4 = u4.__;
    var i4 = u4.__m || (u4.__m = [0, 0]);
    n2.__ = "P" + i4[0] + "-" + i4[1]++;
  }
  return n2.__;
}
function j2() {
  for (var n2; n2 = f2.shift(); ) if (n2.__P && n2.__H) try {
    n2.__H.__h.forEach(z2), n2.__H.__h.forEach(B2), n2.__H.__h = [];
  } catch (t3) {
    n2.__H.__h = [], c2.__e(t3, n2.__v);
  }
}
c2.__b = function(n2) {
  r2 = null, e2 && e2(n2);
}, c2.__ = function(n2, t3) {
  n2 && t3.__k && t3.__k.__m && (n2.__m = t3.__k.__m), s2 && s2(n2, t3);
}, c2.__r = function(n2) {
  a2 && a2(n2), t2 = 0;
  var i4 = (r2 = n2.__c).__H;
  i4 && (u2 === r2 ? (i4.__h = [], r2.__h = [], i4.__.forEach(function(n3) {
    n3.__N && (n3.__ = n3.__N), n3.i = n3.__N = void 0;
  })) : (i4.__h.forEach(z2), i4.__h.forEach(B2), i4.__h = [], t2 = 0)), u2 = r2;
}, c2.diffed = function(n2) {
  v2 && v2(n2);
  var t3 = n2.__c;
  t3 && t3.__H && (t3.__H.__h.length && (1 !== f2.push(t3) && i2 === c2.requestAnimationFrame || ((i2 = c2.requestAnimationFrame) || w2)(j2)), t3.__H.__.forEach(function(n3) {
    n3.i && (n3.__H = n3.i), n3.i = void 0;
  })), u2 = r2 = null;
}, c2.__c = function(n2, t3) {
  t3.some(function(n3) {
    try {
      n3.__h.forEach(z2), n3.__h = n3.__h.filter(function(n4) {
        return !n4.__ || B2(n4);
      });
    } catch (r3) {
      t3.some(function(n4) {
        n4.__h && (n4.__h = []);
      }), t3 = [], c2.__e(r3, n3.__v);
    }
  }), l2 && l2(n2, t3);
}, c2.unmount = function(n2) {
  m2 && m2(n2);
  var t3, r3 = n2.__c;
  r3 && r3.__H && (r3.__H.__.forEach(function(n3) {
    try {
      z2(n3);
    } catch (n4) {
      t3 = n4;
    }
  }), r3.__H = void 0, t3 && c2.__e(t3, r3.__v));
};
var k2 = "function" == typeof requestAnimationFrame;
function w2(n2) {
  var t3, r3 = function() {
    clearTimeout(u4), k2 && cancelAnimationFrame(t3), setTimeout(n2);
  }, u4 = setTimeout(r3, 100);
  k2 && (t3 = requestAnimationFrame(r3));
}
function z2(n2) {
  var t3 = r2, u4 = n2.__c;
  "function" == typeof u4 && (n2.__c = void 0, u4()), r2 = t3;
}
function B2(n2) {
  var t3 = r2;
  n2.__c = n2.__(), r2 = t3;
}
function C2(n2, t3) {
  return !n2 || n2.length !== t3.length || t3.some(function(t4, r3) {
    return t4 !== n2[r3];
  });
}
function D(n2, t3) {
  return "function" == typeof t3 ? t3(n2) : t3;
}

// lib/calendarUtils.js
var tzFormatterCache = /* @__PURE__ */ new Map();
function pad(n2, size = 2) {
  return String(n2).padStart(size, "0");
}
function daysInMonth(year, month) {
  return new Date(Date.UTC(year, month, 0)).getUTCDate();
}
function formatISODate(date) {
  return `${date.year}-${pad(date.month)}-${pad(date.day)}`;
}
function parseISODate(str) {
  if (!str) return null;
  const match = str.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (month < 1 || month > 12 || day < 1 || day > daysInMonth(year, month)) return null;
  return { year, month, day };
}
function compareDates(a3, b) {
  if (a3.year !== b.year) return a3.year < b.year ? -1 : 1;
  if (a3.month !== b.month) return a3.month < b.month ? -1 : 1;
  if (a3.day !== b.day) return a3.day < b.day ? -1 : 1;
  return 0;
}
function addDays(date, deltaDays) {
  const d3 = new Date(Date.UTC(date.year, date.month - 1, date.day + deltaDays));
  return { year: d3.getUTCFullYear(), month: d3.getUTCMonth() + 1, day: d3.getUTCDate() };
}
function addMonths(date, deltaMonths) {
  const probe = new Date(Date.UTC(date.year, date.month - 1 + deltaMonths, 1));
  const year = probe.getUTCFullYear();
  const month = probe.getUTCMonth() + 1;
  return { year, month, day: Math.min(date.day, daysInMonth(year, month)) };
}
function addYears(date, deltaYears) {
  const year = date.year + deltaYears;
  return { year, month: date.month, day: Math.min(date.day, daysInMonth(year, date.month)) };
}
function startOfWeek(date, firstDayOfWeek) {
  const dow = new Date(Date.UTC(date.year, date.month - 1, date.day)).getUTCDay();
  const offset = (dow - firstDayOfWeek + 7) % 7;
  return addDays(date, -offset);
}
function endOfWeek(date, firstDayOfWeek) {
  return addDays(startOfWeek(date, firstDayOfWeek), 6);
}
function getCalendarMonthGrid(year, month, firstDayOfWeek = 0) {
  const normalizedStart = (firstDayOfWeek % 7 + 7) % 7;
  const firstDow = new Date(Date.UTC(year, month - 1, 1)).getUTCDay();
  const leading = (firstDow - normalizedStart + 7) % 7;
  const totalDays = daysInMonth(year, month);
  const weekCount = Math.ceil((leading + totalDays) / 7);
  const weeks = [];
  let offset = 1 - leading;
  for (let w3 = 0; w3 < weekCount; w3 += 1) {
    const week = [];
    for (let d3 = 0; d3 < 7; d3 += 1) {
      const utc = new Date(Date.UTC(year, month - 1, offset));
      const cy = utc.getUTCFullYear();
      const cm = utc.getUTCMonth() + 1;
      const cd = utc.getUTCDate();
      week.push({
        year: cy,
        month: cm,
        day: cd,
        iso: formatISODate({ year: cy, month: cm, day: cd }),
        inMonth: cy === year && cm === month
      });
      offset += 1;
    }
    weeks.push(week);
  }
  return weeks;
}
function getFirstDayOfWeek(locale) {
  if (!locale || typeof Intl === "undefined" || typeof Intl.Locale !== "function") return 0;
  try {
    const loc = new Intl.Locale(locale);
    const info = typeof loc.getWeekInfo === "function" ? loc.getWeekInfo() : loc.weekInfo;
    if (info && typeof info.firstDay === "number") {
      return info.firstDay % 7;
    }
  } catch (_error) {
  }
  return 0;
}
function getLocalizedWeekdays(locale, firstDayOfWeek) {
  const shortFmt = new Intl.DateTimeFormat(locale, { weekday: "short", timeZone: "UTC" });
  const longFmt = new Intl.DateTimeFormat(locale, { weekday: "long", timeZone: "UTC" });
  const out = [];
  for (let i4 = 0; i4 < 7; i4 += 1) {
    const dayIndex = (firstDayOfWeek + i4) % 7;
    const sample = new Date(Date.UTC(2024, 0, 7 + dayIndex));
    out.push({ short: shortFmt.format(sample), long: longFmt.format(sample) });
  }
  return out;
}
function getLocalizedMonths(locale) {
  const fmt = new Intl.DateTimeFormat(locale, { month: "long", timeZone: "UTC" });
  const out = [];
  for (let m3 = 0; m3 < 12; m3 += 1) {
    out.push(fmt.format(new Date(Date.UTC(2024, m3, 15))));
  }
  return out;
}
function getLocalizedMonthLabel(year, month, locale) {
  return new Intl.DateTimeFormat(locale, {
    month: "long",
    year: "numeric",
    timeZone: "UTC"
  }).format(new Date(Date.UTC(year, month - 1, 15)));
}
function getLocalizedDayAriaLabel(date, locale) {
  return new Intl.DateTimeFormat(locale, {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC"
  }).format(new Date(Date.UTC(date.year, date.month - 1, date.day)));
}
function getTzFormatter(timezone) {
  let fmt = tzFormatterCache.get(timezone);
  if (!fmt) {
    fmt = new Intl.DateTimeFormat("en-CA", {
      timeZone: timezone,
      calendar: "iso8601",
      numberingSystem: "latn",
      hourCycle: "h23",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit"
    });
    tzFormatterCache.set(timezone, fmt);
  }
  return fmt;
}
function getZonedParts(epochMs, timezone) {
  const parts = {};
  for (const part of getTzFormatter(timezone).formatToParts(new Date(epochMs))) {
    if (part.type === "year" || part.type === "month" || part.type === "day" || part.type === "hour" || part.type === "minute" || part.type === "second") {
      parts[part.type] = Number(part.value);
    }
  }
  return {
    year: parts.year || 0,
    month: parts.month || 1,
    day: parts.day || 1,
    hour: parts.hour || 0,
    minute: parts.minute || 0,
    second: parts.second || 0
  };
}
function getTodayInTimezone(timezone, now = /* @__PURE__ */ new Date()) {
  try {
    const p3 = getZonedParts(now.getTime(), timezone);
    return { year: p3.year, month: p3.month, day: p3.day };
  } catch (_error) {
    return { year: now.getUTCFullYear(), month: now.getUTCMonth() + 1, day: now.getUTCDate() };
  }
}
function isoToCalendarParts(value, mode, timezone) {
  if (!value) return null;
  if (mode === "date") {
    const parsed = parseISODate(value);
    if (!parsed) return null;
    return { ...parsed, hour: 0, minute: 0, second: 0 };
  }
  const ms = Date.parse(value);
  if (Number.isNaN(ms)) {
    const parsed = parseISODate(value);
    if (!parsed) return null;
    return { ...parsed, hour: 0, minute: 0, second: 0 };
  }
  try {
    return getZonedParts(ms, timezone);
  } catch (_error) {
    const d3 = new Date(ms);
    return {
      year: d3.getUTCFullYear(),
      month: d3.getUTCMonth() + 1,
      day: d3.getUTCDate(),
      hour: d3.getUTCHours(),
      minute: d3.getUTCMinutes(),
      second: d3.getUTCSeconds()
    };
  }
}
function calendarPartsToUTCISO(parts, timezone, millisecond = 0) {
  try {
    const desiredAsUTC = Date.UTC(
      parts.year,
      parts.month - 1,
      parts.day,
      parts.hour,
      parts.minute,
      parts.second,
      0
    );
    let guess = desiredAsUTC;
    for (let i4 = 0; i4 < 3; i4 += 1) {
      const baseMs = Math.trunc(guess / 1e3) * 1e3;
      const z3 = getZonedParts(baseMs, timezone);
      const offsetMs = Date.UTC(z3.year, z3.month - 1, z3.day, z3.hour, z3.minute, z3.second) - baseMs;
      const next = desiredAsUTC - offsetMs;
      if (next === guess) break;
      guess = next;
    }
    const finalEpoch = guess + millisecond;
    const check = getZonedParts(finalEpoch, timezone);
    if (check.year !== parts.year || check.month !== parts.month || check.day !== parts.day || check.hour !== parts.hour || check.minute !== parts.minute || check.second !== parts.second) {
      return { iso: null, dstGap: true };
    }
    return { iso: new Date(finalEpoch).toISOString(), dstGap: false };
  } catch (_error) {
    return {
      iso: new Date(
        Date.UTC(
          parts.year,
          parts.month - 1,
          parts.day,
          parts.hour,
          parts.minute,
          parts.second,
          millisecond
        )
      ).toISOString(),
      dstGap: false
    };
  }
}
function isCalendarDateAllowed(date, opts) {
  const { minDate, maxDate, bounds, mode, minValue, maxValue, timezone } = opts;
  if (mode === "date") {
    if (minDate) {
      const cmp = compareDates(date, minDate);
      if (bounds === "exclusive" ? cmp <= 0 : cmp < 0) return false;
    }
    if (maxDate) {
      const cmp = compareDates(date, maxDate);
      if (bounds === "exclusive" ? cmp >= 0 : cmp > 0) return false;
    }
    return true;
  }
  const minMs = minValue ? Date.parse(minValue) : Number.NaN;
  const maxMs = maxValue ? Date.parse(maxValue) : Number.NaN;
  if (Number.isNaN(minMs) && Number.isNaN(maxMs)) return true;
  const dayStart = calendarPartsToUTCISO({ ...date, hour: 0, minute: 0, second: 0 }, timezone, 0).iso || calendarPartsToUTCISO({ ...date, hour: 1, minute: 0, second: 0 }, timezone, 0).iso;
  const dayEnd = calendarPartsToUTCISO(
    { ...date, hour: 23, minute: 59, second: 59 },
    timezone,
    999
  ).iso;
  const startMs = dayStart ? Date.parse(dayStart) : Number.NaN;
  const endMs = dayEnd ? Date.parse(dayEnd) : Number.NaN;
  if (!Number.isNaN(minMs) && !Number.isNaN(endMs)) {
    if (bounds === "exclusive" ? endMs <= minMs : endMs < minMs) return false;
  }
  if (!Number.isNaN(maxMs) && !Number.isNaN(startMs)) {
    if (bounds === "exclusive" ? startMs >= maxMs : startMs > maxMs) return false;
  }
  return true;
}

// node_modules/preact/jsx-runtime/dist/jsxRuntime.module.js
var f3 = 0;
var i3 = Array.isArray;
function u3(e3, t3, n2, o3, i4, u4) {
  t3 || (t3 = {});
  var a3, c3, p3 = t3;
  if ("ref" in p3) for (c3 in p3 = {}, t3) "ref" == c3 ? a3 = t3[c3] : p3[c3] = t3[c3];
  var l3 = { type: e3, props: p3, key: n2, ref: a3, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: void 0, __v: --f3, __i: -1, __u: 0, __source: i4, __self: u4 };
  if ("function" == typeof e3 && (a3 = e3.defaultProps)) for (c3 in a3) void 0 === p3[c3] && (p3[c3] = a3[c3]);
  return l.vnode && l.vnode(l3), l3;
}

// lib/PreactCalendar.jsx
var HOURS_12 = [12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
var SIXTY_UNITS = Array.from({ length: 60 }, (_2, i4) => i4);
function parseRangeValue(value) {
  if (!value) return { start: null, end: null };
  const [rawStart, rawEnd] = value.split("/");
  return {
    start: parseISODate(rawStart || ""),
    end: parseISODate(rawEnd || "")
  };
}
function PreactCalendar({
  id: idProp,
  className = "",
  mode = "date",
  selectionMode = "single",
  value = "",
  onChange,
  onClose,
  timeFavor = "start",
  timezone: timezoneProp,
  locale: localeProp,
  firstDayOfWeek: firstDayProp,
  allowSeconds = false,
  minValue,
  maxValue,
  bounds = "inclusive",
  months: monthsProp = 1,
  theme = "system",
  autoFocus = false,
  now
}) {
  const autoId = g();
  const id = idProp || autoId;
  const timezone = timezoneProp || Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
  const locale = localeProp || (typeof navigator !== "undefined" ? navigator.language : void 0) || void 0;
  const firstDayOfWeek = firstDayProp ?? getFirstDayOfWeek(locale);
  const monthCount = monthsProp >= 2 ? 2 : 1;
  const today = T2(() => getTodayInTimezone(timezone, now), [timezone, now]);
  const parsedSingle = T2(
    () => selectionMode === "single" ? isoToCalendarParts(value, mode, timezone) : null,
    [selectionMode, value, mode, timezone]
  );
  const parsedRange = T2(
    () => selectionMode === "range" ? parseRangeValue(value) : { start: null, end: null },
    [selectionMode, value]
  );
  const initialAnchor = parsedSingle ? { year: parsedSingle.year, month: parsedSingle.month, day: parsedSingle.day } : parsedRange.start || today;
  const [viewMonth, setViewMonth] = h2(() => ({
    year: initialAnchor.year,
    month: initialAnchor.month
  }));
  const [focusedDate, setFocusedDate] = h2(
    /** @type {PlainDate} */
    initialAnchor
  );
  const [pendingRangeStart, setPendingRangeStart] = h2(
    /** @type {PlainDate | null} */
    null
  );
  const [hoveredDate, setHoveredDate] = h2(
    /** @type {PlainDate | null} */
    null
  );
  const [announcement, setAnnouncement] = h2("");
  const [timeError, setTimeError] = h2("");
  const defaultHour = timeFavor === "end" ? 23 : 0;
  const defaultMinute = timeFavor === "end" ? 59 : 0;
  const defaultSecond = timeFavor === "end" ? 59 : 0;
  const [timeParts, setTimeParts] = h2(() => ({
    hour: parsedSingle ? parsedSingle.hour : defaultHour,
    minute: parsedSingle ? parsedSingle.minute : defaultMinute,
    second: parsedSingle ? parsedSingle.second : defaultSecond
  }));
  y2(() => {
    if (selectionMode === "single" && parsedSingle) {
      setTimeParts({
        hour: parsedSingle.hour,
        minute: parsedSingle.minute,
        second: parsedSingle.second
      });
      setFocusedDate({ year: parsedSingle.year, month: parsedSingle.month, day: parsedSingle.day });
      setViewMonth({ year: parsedSingle.year, month: parsedSingle.month });
      setTimeError("");
    }
  }, [selectionMode, parsedSingle]);
  const dayButtonRefs = A2(
    /** @type {Map<string, HTMLButtonElement>} */
    /* @__PURE__ */ new Map()
  );
  const shouldFocusGridRef = A2(autoFocus);
  y2(() => {
    if (!shouldFocusGridRef.current) return;
    shouldFocusGridRef.current = false;
    const btn = dayButtonRefs.current.get(formatISODate(focusedDate));
    btn?.focus({ preventScroll: true });
  }, [focusedDate]);
  const minDate = T2(
    () => minValue ? isoToCalendarParts(minValue, mode, timezone) : null,
    [minValue, mode, timezone]
  );
  const maxDate = T2(
    () => maxValue ? isoToCalendarParts(maxValue, mode, timezone) : null,
    [maxValue, mode, timezone]
  );
  const isDateDisabled = q2(
    /** @param {PlainDate} date */
    (date) => !isCalendarDateAllowed(date, {
      minDate,
      maxDate,
      bounds,
      mode,
      minValue,
      maxValue,
      timezone
    }),
    [minDate, maxDate, bounds, mode, minValue, maxValue, timezone]
  );
  const weekdays = T2(
    () => getLocalizedWeekdays(locale, firstDayOfWeek),
    [locale, firstDayOfWeek]
  );
  const monthNames = T2(() => getLocalizedMonths(locale), [locale]);
  const yearOptions = T2(() => {
    const minY = minDate ? minDate.year : Math.min(today.year, viewMonth.year) - 100;
    const maxY = maxDate ? maxDate.year : Math.max(today.year, viewMonth.year) + 20;
    const start = Math.min(minY, viewMonth.year);
    const end = Math.max(maxY, viewMonth.year);
    const list = [];
    for (let y3 = start; y3 <= end; y3 += 1) list.push(y3);
    return list;
  }, [minDate, maxDate, today.year, viewMonth.year]);
  const displayedMonths = T2(() => {
    const out = [];
    for (let offset = 0; offset < monthCount; offset += 1) {
      const m3 = addMonths({ year: viewMonth.year, month: viewMonth.month, day: 1 }, offset);
      out.push({
        offset,
        year: m3.year,
        month: m3.month,
        label: getLocalizedMonthLabel(m3.year, m3.month, locale),
        weeks: getCalendarMonthGrid(m3.year, m3.month, firstDayOfWeek)
      });
    }
    return out;
  }, [viewMonth, monthCount, locale, firstDayOfWeek]);
  const moveFocusTo = q2(
    /** @param {PlainDate} target */
    (target) => {
      shouldFocusGridRef.current = true;
      setFocusedDate(target);
      const firstVisible = viewMonth.year * 12 + (viewMonth.month - 1);
      const lastVisible = firstVisible + monthCount - 1;
      const targetIndex = target.year * 12 + (target.month - 1);
      if (targetIndex < firstVisible || targetIndex > lastVisible) {
        setViewMonth({ year: target.year, month: target.month });
        setAnnouncement(getLocalizedMonthLabel(target.year, target.month, locale));
      }
    },
    [viewMonth, monthCount, locale]
  );
  const shiftViewMonth = q2(
    /** @param {number} deltaMonths */
    (deltaMonths) => {
      const next = addMonths({ year: viewMonth.year, month: viewMonth.month, day: 1 }, deltaMonths);
      setViewMonth({ year: next.year, month: next.month });
      setFocusedDate((prev) => addMonths(prev, deltaMonths));
      setAnnouncement(getLocalizedMonthLabel(next.year, next.month, locale));
    },
    [viewMonth, locale]
  );
  const commitDateTime = q2(
    /**
     * @param {PlainDate} date
     * @param {{ hour: number, minute: number, second: number }} time
     */
    (date, time) => {
      const millisecond = timeFavor === "end" && time.hour === 23 && time.minute === 59 && time.second === 59 ? 999 : 0;
      const resolved = calendarPartsToUTCISO({ ...date, ...time }, timezone, millisecond);
      if (!resolved.iso) {
        setTimeError(
          resolved.dstGap ? `Invalid time (skipped for daylight saving in ${timezone})` : "Invalid time"
        );
        return false;
      }
      const ms = Date.parse(resolved.iso);
      const minMs = minValue ? Date.parse(minValue) : Number.NaN;
      const maxMs = maxValue ? Date.parse(maxValue) : Number.NaN;
      if (!Number.isNaN(minMs) && (bounds === "exclusive" ? ms <= minMs : ms < minMs) || !Number.isNaN(maxMs) && (bounds === "exclusive" ? ms >= maxMs : ms > maxMs)) {
        setTimeError("Outside allowed date range");
        return false;
      }
      setTimeError("");
      onChange(resolved.iso);
      return true;
    },
    [timeFavor, timezone, minValue, maxValue, bounds, onChange]
  );
  const handleSelectDay = q2(
    /** @param {PlainDate} date */
    (date) => {
      if (isDateDisabled(date)) return;
      setFocusedDate(date);
      if (selectionMode === "range") {
        if (!pendingRangeStart) {
          setPendingRangeStart(date);
          setAnnouncement(
            `Start date ${getLocalizedDayAriaLabel(date, locale)} selected. Choose an end date.`
          );
          return;
        }
        const [start, end] = compareDates(pendingRangeStart, date) <= 0 ? [pendingRangeStart, date] : [date, pendingRangeStart];
        setPendingRangeStart(null);
        setHoveredDate(null);
        const rangeIso = `${formatISODate(start)}/${formatISODate(end)}`;
        setAnnouncement(
          `Range selected: ${getLocalizedDayAriaLabel(start, locale)} to ${getLocalizedDayAriaLabel(end, locale)}`
        );
        onChange(rangeIso);
        onClose?.();
        return;
      }
      if (mode === "date") {
        onChange(formatISODate(date));
        onClose?.();
        return;
      }
      commitDateTime(date, timeParts);
    },
    [
      isDateDisabled,
      selectionMode,
      pendingRangeStart,
      locale,
      mode,
      onChange,
      onClose,
      commitDateTime,
      timeParts
    ]
  );
  const handleGridKeyDown = q2(
    /** @param {import("preact/compat").KeyboardEvent<HTMLElement>} e */
    (e3) => {
      let next = null;
      if (e3.key === "ArrowLeft") next = addDays(focusedDate, -1);
      else if (e3.key === "ArrowRight") next = addDays(focusedDate, 1);
      else if (e3.key === "ArrowUp") next = addDays(focusedDate, -7);
      else if (e3.key === "ArrowDown") next = addDays(focusedDate, 7);
      else if (e3.key === "Home") next = startOfWeek(focusedDate, firstDayOfWeek);
      else if (e3.key === "End") next = endOfWeek(focusedDate, firstDayOfWeek);
      else if (e3.key === "PageUp") {
        next = e3.shiftKey ? addYears(focusedDate, -1) : addMonths(focusedDate, -1);
      } else if (e3.key === "PageDown") {
        next = e3.shiftKey ? addYears(focusedDate, 1) : addMonths(focusedDate, 1);
      }
      if (next) {
        e3.preventDefault();
        moveFocusTo(next);
      }
    },
    [focusedDate, firstDayOfWeek, moveFocusTo]
  );
  const updateTime = q2(
    /** @param {{ hour: number, minute: number, second: number }} nextTime */
    (nextTime) => {
      setTimeParts(nextTime);
      const targetDate = parsedSingle ? { year: parsedSingle.year, month: parsedSingle.month, day: parsedSingle.day } : focusedDate;
      if (!isDateDisabled(targetDate)) {
        commitDateTime(targetDate, nextTime);
      }
    },
    [parsedSingle, focusedDate, isDateDisabled, commitDateTime]
  );
  const activeRange = T2(() => {
    if (selectionMode !== "range") return { start: null, end: null };
    if (pendingRangeStart) {
      const previewEnd = hoveredDate || focusedDate;
      if (previewEnd) {
        return compareDates(pendingRangeStart, previewEnd) <= 0 ? { start: pendingRangeStart, end: previewEnd } : { start: previewEnd, end: pendingRangeStart };
      }
      return { start: pendingRangeStart, end: pendingRangeStart };
    }
    return parsedRange;
  }, [selectionMode, pendingRangeStart, hoveredDate, focusedDate, parsedRange]);
  const focusedIso = formatISODate(focusedDate);
  const todayIso = formatISODate(today);
  const selectedSingleIso = parsedSingle ? formatISODate({ year: parsedSingle.year, month: parsedSingle.month, day: parsedSingle.day }) : "";
  const isTodayDisabled = isDateDisabled(today);
  const hour12 = timeParts.hour % 12 || 12;
  const isPM = timeParts.hour >= 12;
  return /* @__PURE__ */ u3(
    "div",
    {
      id: `${id}-calendar`,
      className: ["PreactCalendar", `PreactDatefield--${theme}`, className].filter(Boolean).join(" "),
      role: "dialog",
      "aria-label": "Calendar",
      onKeyDown: (e3) => {
        if (e3.key === "Escape") {
          e3.preventDefault();
          onClose?.();
        }
      },
      children: [
        /* @__PURE__ */ u3("div", { className: "PreactDatefield-srOnly", "aria-live": "polite", "aria-atomic": "true", children: announcement }),
        /* @__PURE__ */ u3("div", { className: "PreactCalendar-header", children: [
          /* @__PURE__ */ u3(
            "button",
            {
              type: "button",
              className: "PreactCalendar-navButton",
              "aria-label": "Previous month",
              onClick: () => shiftViewMonth(-1),
              children: "\u2039"
            }
          ),
          /* @__PURE__ */ u3("div", { className: "PreactCalendar-selectors", children: [
            /* @__PURE__ */ u3(
              "select",
              {
                className: "PreactCalendar-select",
                "aria-label": "Month",
                value: viewMonth.month,
                onChange: (e3) => {
                  const nextMonth = Number(e3.currentTarget.value);
                  setViewMonth((v3) => ({ ...v3, month: nextMonth }));
                  setFocusedDate((d3) => ({
                    year: viewMonth.year,
                    month: nextMonth,
                    day: Math.min(d3.day, new Date(Date.UTC(viewMonth.year, nextMonth, 0)).getUTCDate())
                  }));
                },
                children: monthNames.map((name, idx) => /* @__PURE__ */ u3("option", { value: idx + 1, children: name }, name))
              }
            ),
            /* @__PURE__ */ u3(
              "select",
              {
                className: "PreactCalendar-select",
                "aria-label": "Year",
                value: viewMonth.year,
                onChange: (e3) => {
                  const nextYear = Number(e3.currentTarget.value);
                  setViewMonth((v3) => ({ ...v3, year: nextYear }));
                  setFocusedDate((d3) => ({
                    year: nextYear,
                    month: viewMonth.month,
                    day: Math.min(d3.day, new Date(Date.UTC(nextYear, viewMonth.month, 0)).getUTCDate())
                  }));
                },
                children: yearOptions.map((y3) => /* @__PURE__ */ u3("option", { value: y3, children: y3 }, y3))
              }
            )
          ] }),
          /* @__PURE__ */ u3(
            "button",
            {
              type: "button",
              className: "PreactCalendar-navButton",
              "aria-label": "Next month",
              onClick: () => shiftViewMonth(1),
              children: "\u203A"
            }
          )
        ] }),
        /* @__PURE__ */ u3(
          "div",
          {
            className: `PreactCalendar-months ${monthCount > 1 ? "PreactCalendar-months--multi" : ""}`,
            children: displayedMonths.map((monthObj) => {
              const headingId = `${id}-calendar-heading-${monthObj.offset}`;
              return /* @__PURE__ */ u3("div", { className: "PreactCalendar-month", children: [
                monthCount > 1 ? /* @__PURE__ */ u3("div", { id: headingId, className: "PreactCalendar-monthHeading", children: monthObj.label }) : /* @__PURE__ */ u3("div", { id: headingId, className: "PreactDatefield-srOnly", children: monthObj.label }),
                /* @__PURE__ */ u3(
                  "table",
                  {
                    className: "PreactCalendar-grid",
                    role: "grid",
                    "aria-labelledby": headingId,
                    onKeyDown: handleGridKeyDown,
                    children: [
                      /* @__PURE__ */ u3("thead", { children: /* @__PURE__ */ u3("tr", { children: weekdays.map((wd) => /* @__PURE__ */ u3(
                        "th",
                        {
                          scope: "col",
                          abbr: wd.long,
                          className: "PreactCalendar-weekday",
                          children: wd.short
                        },
                        wd.long
                      )) }) }),
                      /* @__PURE__ */ u3("tbody", { children: monthObj.weeks.map((week, wIdx) => /* @__PURE__ */ u3("tr", { children: week.map((cell) => {
                        const disabled = isDateDisabled(cell);
                        const isToday = cell.iso === todayIso;
                        const isFocused = cell.inMonth && cell.iso === focusedIso;
                        const isSingleSelected = selectionMode === "single" && cell.iso === selectedSingleIso;
                        const isRangeStart = selectionMode === "range" && activeRange.start !== null && cell.iso === formatISODate(activeRange.start);
                        const isRangeEnd = selectionMode === "range" && activeRange.end !== null && cell.iso === formatISODate(activeRange.end);
                        const isInRange = selectionMode === "range" && activeRange.start !== null && activeRange.end !== null && compareDates(cell, activeRange.start) > 0 && compareDates(cell, activeRange.end) < 0;
                        const isSelected = isSingleSelected || isRangeStart || isRangeEnd;
                        const classes = [
                          "PreactCalendar-day",
                          !cell.inMonth ? "PreactCalendar-day--outside" : "",
                          isToday ? "PreactCalendar-day--today" : "",
                          isSelected ? "PreactCalendar-day--selected" : "",
                          isRangeStart ? "PreactCalendar-day--rangeStart" : "",
                          isRangeEnd ? "PreactCalendar-day--rangeEnd" : "",
                          isInRange ? "PreactCalendar-day--inRange" : "",
                          disabled ? "PreactCalendar-day--disabled" : ""
                        ].filter(Boolean).join(" ");
                        return /* @__PURE__ */ u3("td", { className: "PreactCalendar-cell", children: /* @__PURE__ */ u3(
                          "button",
                          {
                            type: "button",
                            ref: (el) => {
                              if (cell.inMonth) {
                                if (el) dayButtonRefs.current.set(cell.iso, el);
                                else dayButtonRefs.current.delete(cell.iso);
                              }
                            },
                            className: classes,
                            tabIndex: isFocused ? 0 : -1,
                            disabled,
                            "aria-label": getLocalizedDayAriaLabel(cell, locale),
                            "aria-current": isToday ? "date" : void 0,
                            "aria-pressed": isSelected ? "true" : "false",
                            "data-date": cell.iso,
                            onClick: () => handleSelectDay(cell),
                            onMouseEnter: () => {
                              if (selectionMode === "range" && pendingRangeStart && !disabled) {
                                setHoveredDate(cell);
                              }
                            },
                            children: cell.day
                          }
                        ) }, cell.iso);
                      }) }, `${monthObj.year}-${monthObj.month}-w${wIdx}`)) })
                    ]
                  }
                )
              ] }, monthObj.offset);
            })
          }
        ),
        mode === "datetime" && selectionMode === "single" ? /* @__PURE__ */ u3("div", { className: "PreactCalendar-timeSection", children: [
          /* @__PURE__ */ u3("div", { className: "PreactCalendar-timeRow", children: [
            /* @__PURE__ */ u3("span", { className: "PreactCalendar-timeLabel", children: "Time" }),
            /* @__PURE__ */ u3("div", { className: "PreactCalendar-timeControls", children: [
              /* @__PURE__ */ u3(
                "select",
                {
                  className: "PreactCalendar-timeSelect",
                  "aria-label": "Hour",
                  value: hour12,
                  onChange: (e3) => {
                    const h12 = Number(e3.currentTarget.value);
                    const h24 = isPM ? h12 % 12 + 12 : h12 % 12;
                    updateTime({ ...timeParts, hour: h24 });
                  },
                  children: HOURS_12.map((h3) => /* @__PURE__ */ u3("option", { value: h3, children: String(h3).padStart(2, "0") }, h3))
                }
              ),
              /* @__PURE__ */ u3("span", { className: "PreactCalendar-timeColon", "aria-hidden": "true", children: ":" }),
              /* @__PURE__ */ u3(
                "select",
                {
                  className: "PreactCalendar-timeSelect",
                  "aria-label": "Minute",
                  value: timeParts.minute,
                  onChange: (e3) => {
                    updateTime({ ...timeParts, minute: Number(e3.currentTarget.value) });
                  },
                  children: SIXTY_UNITS.map((m3) => /* @__PURE__ */ u3("option", { value: m3, children: String(m3).padStart(2, "0") }, m3))
                }
              ),
              allowSeconds ? /* @__PURE__ */ u3(k, { children: [
                /* @__PURE__ */ u3("span", { className: "PreactCalendar-timeColon", "aria-hidden": "true", children: ":" }),
                /* @__PURE__ */ u3(
                  "select",
                  {
                    className: "PreactCalendar-timeSelect",
                    "aria-label": "Second",
                    value: timeParts.second,
                    onChange: (e3) => {
                      updateTime({ ...timeParts, second: Number(e3.currentTarget.value) });
                    },
                    children: SIXTY_UNITS.map((s3) => /* @__PURE__ */ u3("option", { value: s3, children: String(s3).padStart(2, "0") }, s3))
                  }
                )
              ] }) : null,
              /* @__PURE__ */ u3(
                "button",
                {
                  type: "button",
                  className: "PreactCalendar-meridiemButton",
                  "aria-label": `Switch to ${isPM ? "AM" : "PM"}`,
                  onClick: () => {
                    const nextHour = isPM ? timeParts.hour - 12 : timeParts.hour + 12;
                    updateTime({ ...timeParts, hour: nextHour });
                  },
                  children: isPM ? "PM" : "AM"
                }
              )
            ] })
          ] }),
          timeError ? /* @__PURE__ */ u3("div", { className: "PreactCalendar-timeError", role: "alert", children: timeError }) : null
        ] }) : null,
        /* @__PURE__ */ u3("div", { className: "PreactCalendar-footer", children: [
          /* @__PURE__ */ u3(
            "button",
            {
              type: "button",
              className: "PreactCalendar-footerButton",
              disabled: isTodayDisabled,
              onClick: () => {
                setViewMonth({ year: today.year, month: today.month });
                handleSelectDay(today);
              },
              children: "Today"
            }
          ),
          mode === "datetime" && onClose ? /* @__PURE__ */ u3(
            "button",
            {
              type: "button",
              className: "PreactCalendar-footerButton PreactCalendar-footerButton--primary",
              onClick: () => onClose(),
              children: "Done"
            }
          ) : null
        ] })
      ]
    }
  );
}
//# sourceMappingURL=PreactCalendar.js.map
