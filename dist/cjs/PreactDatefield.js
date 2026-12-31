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

// lib/PreactDatefield.jsx
var PreactDatefield_exports = {};
__export(PreactDatefield_exports, {
  default: () => PreactDatefield_default
});
module.exports = __toCommonJS(PreactDatefield_exports);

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
function g(l3, u4, t3) {
  var i4, r3, o3, e3 = {};
  for (o3 in u4) "key" == o3 ? i4 = u4[o3] : "ref" == o3 ? r3 = u4[o3] : e3[o3] = u4[o3];
  if (arguments.length > 2 && (e3.children = arguments.length > 3 ? n.call(arguments, 2) : t3), "function" == typeof l3 && null != l3.defaultProps) for (o3 in l3.defaultProps) void 0 === e3[o3] && (e3[o3] = l3.defaultProps[o3]);
  return m(l3, e3, i4, r3, null);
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
  var a3, h3, y3, d3, w3, _3, g4 = t3 && t3.__k || v, m3 = l3.length;
  for (f4 = I(u4, l3, g4, f4, m3), a3 = 0; a3 < m3; a3++) null != (y3 = u4.__k[a3]) && (h3 = -1 === y3.__i ? p : g4[y3.__i] || p, y3.__i = a3, _3 = j(n2, y3, h3, i4, r3, o3, e3, f4, c3, s3), d3 = y3.__e, y3.ref && h3.ref != y3.ref && (h3.ref && V(h3.ref, null, y3), s3.push(y3.ref, y3.__c || d3, y3)), null == w3 && null != d3 && (w3 = d3), 4 & y3.__u || h3.__k === y3.__k ? f4 = A(y3, f4, n2) : "function" == typeof y3.type && void 0 !== _3 ? f4 = _3 : d3 && (f4 = d3.nextSibling), y3.__u &= -7);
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
function H(n2, l3) {
  return l3 = l3 || [], null == n2 || "boolean" == typeof n2 || (d(n2) ? n2.some(function(n3) {
    H(n3, l3);
  }) : l3.push(n2)), l3;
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
  var a3, h3, p3, v3, y3, g4, m3, b2, C3, S2, M2, P4, I2, A4, H3, L2, T4, F4 = u4.type;
  if (void 0 !== u4.constructor) return null;
  128 & t3.__u && (c3 = !!(32 & t3.__u), o3 = [f4 = u4.__e = t3.__e]), (a3 = l.__b) && a3(u4);
  n: if ("function" == typeof F4) try {
    if (b2 = u4.props, C3 = "prototype" in F4 && F4.prototype.render, S2 = (a3 = F4.contextType) && i4[a3.__c], M2 = a3 ? S2 ? S2.props.value : a3.__ : i4, t3.__c ? m3 = (h3 = u4.__c = t3.__c).__ = h3.__E : (C3 ? u4.__c = h3 = new F4(b2, M2) : (u4.__c = h3 = new x(b2, M2), h3.constructor = F4, h3.render = B), S2 && S2.sub(h3), h3.props = b2, h3.state || (h3.state = {}), h3.context = M2, h3.__n = i4, p3 = h3.__d = true, h3.__h = [], h3._sb = []), C3 && null == h3.__s && (h3.__s = h3.state), C3 && null != F4.getDerivedStateFromProps && (h3.__s == h3.state && (h3.__s = w({}, h3.__s)), w(h3.__s, F4.getDerivedStateFromProps(b2, h3.__s))), v3 = h3.props, y3 = h3.state, h3.__v = u4, p3) C3 && null == F4.getDerivedStateFromProps && null != h3.componentWillMount && h3.componentWillMount(), C3 && null != h3.componentDidMount && h3.__h.push(h3.componentDidMount);
    else {
      if (C3 && null == F4.getDerivedStateFromProps && b2 !== v3 && null != h3.componentWillReceiveProps && h3.componentWillReceiveProps(b2, M2), !h3.__e && (null != h3.shouldComponentUpdate && false === h3.shouldComponentUpdate(b2, h3.__s, M2) || u4.__v == t3.__v)) {
        for (u4.__v != t3.__v && (h3.props = b2, h3.state = h3.__s, h3.__d = false), u4.__e = t3.__e, u4.__k = t3.__k, u4.__k.some(function(n3) {
          n3 && (n3.__ = u4);
        }), P4 = 0; P4 < h3._sb.length; P4++) h3.__h.push(h3._sb[P4]);
        h3._sb = [], h3.__h.length && e3.push(h3);
        break n;
      }
      null != h3.componentWillUpdate && h3.componentWillUpdate(b2, h3.__s, M2), C3 && null != h3.componentDidUpdate && h3.__h.push(function() {
        h3.componentDidUpdate(v3, y3, g4);
      });
    }
    if (h3.context = M2, h3.props = b2, h3.__P = n2, h3.__e = false, I2 = l.__r, A4 = 0, C3) {
      for (h3.state = h3.__s, h3.__d = false, I2 && I2(u4), a3 = h3.render(h3.props, h3.state, h3.context), H3 = 0; H3 < h3._sb.length; H3++) h3.__h.push(h3._sb[H3]);
      h3._sb = [];
    } else do {
      h3.__d = false, I2 && I2(u4), a3 = h3.render(h3.props, h3.state, h3.context), h3.state = h3.__s;
    } while (h3.__d && ++A4 < 25);
    h3.state = h3.__s, null != h3.getChildContext && (i4 = w(w({}, i4), h3.getChildContext())), C3 && !p3 && null != h3.getSnapshotBeforeUpdate && (g4 = h3.getSnapshotBeforeUpdate(v3, y3)), f4 = $(n2, d(L2 = null != a3 && a3.type === k && null == a3.key ? a3.props.children : a3) ? L2 : [L2], u4, t3, i4, r3, o3, e3, f4, c3, s3), h3.base = u4.__e, u4.__u &= -161, h3.__h.length && e3.push(h3), m3 && (h3.__E = h3.__ = null);
  } catch (n3) {
    if (u4.__v = null, c3 || null != o3) if (n3.then) {
      for (u4.__u |= c3 ? 160 : 128; f4 && 8 == f4.nodeType && f4.nextSibling; ) f4 = f4.nextSibling;
      o3[o3.indexOf(f4)] = null, u4.__e = f4;
    } else for (T4 = o3.length; T4--; ) _(o3[T4]);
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
  var a3, h3, v3, y3, w3, g4, m3, b2 = i4.props, k3 = t3.props, x3 = t3.type;
  if ("svg" == x3 ? o3 = "http://www.w3.org/2000/svg" : "math" == x3 ? o3 = "http://www.w3.org/1998/Math/MathML" : o3 || (o3 = "http://www.w3.org/1999/xhtml"), null != e3) {
    for (a3 = 0; a3 < e3.length; a3++) if ((w3 = e3[a3]) && "setAttribute" in w3 == !!x3 && (x3 ? w3.localName == x3 : 3 == w3.nodeType)) {
      u4 = w3, e3[a3] = null;
      break;
    }
  }
  if (null == u4) {
    if (null == x3) return document.createTextNode(k3);
    u4 = document.createElementNS(o3, x3, k3.is && k3), c3 && (l.__m && l.__m(t3, e3), c3 = false), e3 = null;
  }
  if (null === x3) b2 === k3 || c3 && u4.data === k3 || (u4.data = k3);
  else {
    if (e3 = e3 && n.call(u4.childNodes), b2 = i4.props || p, !c3 && null != e3) for (b2 = {}, a3 = 0; a3 < u4.attributes.length; a3++) b2[(w3 = u4.attributes[a3]).name] = w3.value;
    for (a3 in b2) if (w3 = b2[a3], "children" == a3) ;
    else if ("dangerouslySetInnerHTML" == a3) v3 = w3;
    else if (!(a3 in k3)) {
      if ("value" == a3 && "defaultValue" in k3 || "checked" == a3 && "defaultChecked" in k3) continue;
      F(u4, a3, null, w3, o3);
    }
    for (a3 in k3) w3 = k3[a3], "children" == a3 ? y3 = w3 : "dangerouslySetInnerHTML" == a3 ? h3 = w3 : "value" == a3 ? g4 = w3 : "checked" == a3 ? m3 = w3 : c3 && "function" != typeof w3 || b2[a3] === w3 || F(u4, a3, w3, b2[a3], o3);
    if (h3) c3 || v3 && (h3.__html === v3.__html || h3.__html === u4.innerHTML) || (u4.innerHTML = h3.__html), t3.__k = [];
    else if (v3 && (u4.innerHTML = ""), $(u4, d(y3) ? y3 : [y3], t3, i4, r3, "foreignObject" == x3 ? "http://www.w3.org/1999/xhtml" : o3, e3, f4, e3 ? e3[0] : i4.__k && C(i4, 0), c3, s3), null != e3) for (a3 = e3.length; a3--; ) _(e3[a3]);
    c3 || (a3 = "value", "progress" == x3 && null == g4 ? u4.removeAttribute("value") : void 0 !== g4 && (g4 !== u4[a3] || "progress" == x3 && !g4 || "option" == x3 && g4 !== b2[a3]) && F(u4, a3, g4, b2[a3], o3), a3 = "checked", void 0 !== m3 && m3 !== u4[a3] && F(u4, a3, m3, b2[a3], o3));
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
function D(u4, t3, i4) {
  var r3, o3, e3, f4;
  t3 == document && (t3 = document.documentElement), l.__ && l.__(u4, t3), o3 = (r3 = "function" == typeof i4) ? null : i4 && i4.__k || t3.__k, e3 = [], f4 = [], j(t3, u4 = (!r3 && i4 || t3).__k = g(k, null, [u4]), o3 || p, p, t3.namespaceURI, !r3 && i4 ? [i4] : o3 ? null : t3.firstChild ? n.call(t3.childNodes) : null, e3, !r3 && i4 ? i4 : o3 ? o3.__e : t3.firstChild, r3, f4), z(e3, u4, f4);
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
  return o2 = 1, p2(D2, n2);
}
function p2(n2, u4, i4) {
  var o3 = d2(t2++, 2);
  if (o3.t = n2, !o3.__c && (o3.__ = [i4 ? i4(u4) : D2(void 0, u4), function(n3) {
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
function _2(n2, u4) {
  var i4 = d2(t2++, 4);
  !c2.__s && C2(i4.__H, u4) && (i4.__ = n2, i4.i = u4, r2.__h.push(i4));
}
function A2(n2) {
  return o2 = 5, T2(function() {
    return { current: n2 };
  }, []);
}
function F2(n2, t3, r3) {
  o2 = 6, _2(function() {
    return "function" == typeof n2 ? (n2(t3()), function() {
      return n2(null);
    }) : n2 ? (n2.current = t3(), function() {
      return n2.current = null;
    }) : void 0;
  }, null == r3 ? r3 : r3.concat(n2));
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
function g2() {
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
function D2(n2, t3) {
  return "function" == typeof t3 ? t3(n2) : t3;
}

// node_modules/preact/compat/dist/compat.module.js
function g3(n2, t3) {
  for (var e3 in t3) n2[e3] = t3[e3];
  return n2;
}
function E2(n2, t3) {
  for (var e3 in n2) if ("__source" !== e3 && !(e3 in t3)) return true;
  for (var r3 in t3) if ("__source" !== r3 && n2[r3] !== t3[r3]) return true;
  return false;
}
function N2(n2, t3) {
  this.props = n2, this.context = t3;
}
(N2.prototype = new x()).isPureReactComponent = true, N2.prototype.shouldComponentUpdate = function(n2, t3) {
  return E2(this.props, n2) || E2(this.state, t3);
};
var T3 = l.__b;
l.__b = function(n2) {
  n2.type && n2.type.__f && n2.ref && (n2.props.ref = n2.ref, n2.ref = null), T3 && T3(n2);
};
var A3 = "undefined" != typeof Symbol && Symbol.for && Symbol.for("react.forward_ref") || 3911;
function D3(n2) {
  function t3(t4) {
    var e3 = g3({}, t4);
    return delete e3.ref, n2(e3, t4.ref || null);
  }
  return t3.$$typeof = A3, t3.render = t3, t3.prototype.isReactComponent = t3.__f = true, t3.displayName = "ForwardRef(" + (n2.displayName || n2.name) + ")", t3;
}
var F3 = l.__e;
l.__e = function(n2, t3, e3, r3) {
  if (n2.then) {
    for (var u4, o3 = t3; o3 = o3.__; ) if ((u4 = o3.__c) && u4.__c) return null == t3.__e && (t3.__e = e3.__e, t3.__k = e3.__k), u4.__c(n2, t3);
  }
  F3(n2, t3, e3, r3);
};
var U = l.unmount;
function V2(n2, t3, e3) {
  return n2 && (n2.__c && n2.__c.__H && (n2.__c.__H.__.forEach(function(n3) {
    "function" == typeof n3.__c && n3.__c();
  }), n2.__c.__H = null), null != (n2 = g3({}, n2)).__c && (n2.__c.__P === e3 && (n2.__c.__P = t3), n2.__c = null), n2.__k = n2.__k && n2.__k.map(function(n3) {
    return V2(n3, t3, e3);
  })), n2;
}
function W(n2, t3, e3) {
  return n2 && e3 && (n2.__v = null, n2.__k = n2.__k && n2.__k.map(function(n3) {
    return W(n3, t3, e3);
  }), n2.__c && n2.__c.__P === t3 && (n2.__e && e3.appendChild(n2.__e), n2.__c.__e = true, n2.__c.__P = e3)), n2;
}
function P3() {
  this.__u = 0, this.o = null, this.__b = null;
}
function j3(n2) {
  var t3 = n2.__.__c;
  return t3 && t3.__a && t3.__a(n2);
}
function B3() {
  this.i = null, this.l = null;
}
l.unmount = function(n2) {
  var t3 = n2.__c;
  t3 && t3.__R && t3.__R(), t3 && 32 & n2.__u && (n2.type = null), U && U(n2);
}, (P3.prototype = new x()).__c = function(n2, t3) {
  var e3 = t3.__c, r3 = this;
  null == r3.o && (r3.o = []), r3.o.push(e3);
  var u4 = j3(r3.__v), o3 = false, i4 = function() {
    o3 || (o3 = true, e3.__R = null, u4 ? u4(c3) : c3());
  };
  e3.__R = i4;
  var c3 = function() {
    if (!--r3.__u) {
      if (r3.state.__a) {
        var n3 = r3.state.__a;
        r3.__v.__k[0] = W(n3, n3.__c.__P, n3.__c.__O);
      }
      var t4;
      for (r3.setState({ __a: r3.__b = null }); t4 = r3.o.pop(); ) t4.forceUpdate();
    }
  };
  r3.__u++ || 32 & t3.__u || r3.setState({ __a: r3.__b = r3.__v.__k[0] }), n2.then(i4, i4);
}, P3.prototype.componentWillUnmount = function() {
  this.o = [];
}, P3.prototype.render = function(n2, e3) {
  if (this.__b) {
    if (this.__v.__k) {
      var r3 = document.createElement("div"), o3 = this.__v.__k[0].__c;
      this.__v.__k[0] = V2(this.__b, r3, o3.__O = o3.__P);
    }
    this.__b = null;
  }
  var i4 = e3.__a && g(k, null, n2.fallback);
  return i4 && (i4.__u &= -33), [g(k, null, e3.__a ? null : n2.children), i4];
};
var H2 = function(n2, t3, e3) {
  if (++e3[1] === e3[0] && n2.l.delete(t3), n2.props.revealOrder && ("t" !== n2.props.revealOrder[0] || !n2.l.size)) for (e3 = n2.i; e3; ) {
    for (; e3.length > 3; ) e3.pop()();
    if (e3[1] < e3[0]) break;
    n2.i = e3 = e3[2];
  }
};
function Z(n2) {
  return this.getChildContext = function() {
    return n2.context;
  }, n2.children;
}
function Y(n2) {
  var e3 = this, r3 = n2.h;
  e3.componentWillUnmount = function() {
    D(null, e3.v), e3.v = null, e3.h = null;
  }, e3.h && e3.h !== r3 && e3.componentWillUnmount(), e3.v || (e3.h = r3, e3.v = { nodeType: 1, parentNode: r3, childNodes: [], contains: function() {
    return true;
  }, appendChild: function(n3) {
    this.childNodes.push(n3), e3.h.appendChild(n3);
  }, insertBefore: function(n3, t3) {
    this.childNodes.push(n3), e3.h.insertBefore(n3, t3);
  }, removeChild: function(n3) {
    this.childNodes.splice(this.childNodes.indexOf(n3) >>> 1, 1), e3.h.removeChild(n3);
  } }), D(g(Z, { context: e3.context }, n2.__v), e3.v);
}
function $2(n2, e3) {
  var r3 = g(Y, { __v: n2, h: e3 });
  return r3.containerInfo = e3, r3;
}
(B3.prototype = new x()).__a = function(n2) {
  var t3 = this, e3 = j3(t3.__v), r3 = t3.l.get(n2);
  return r3[0]++, function(u4) {
    var o3 = function() {
      t3.props.revealOrder ? (r3.push(u4), H2(t3, n2, r3)) : u4();
    };
    e3 ? e3(o3) : o3();
  };
}, B3.prototype.render = function(n2) {
  this.i = null, this.l = /* @__PURE__ */ new Map();
  var t3 = H(n2.children);
  n2.revealOrder && "b" === n2.revealOrder[0] && t3.reverse();
  for (var e3 = t3.length; e3--; ) this.l.set(t3[e3], this.i = [1, 0, this.i]);
  return n2.children;
}, B3.prototype.componentDidUpdate = B3.prototype.componentDidMount = function() {
  var n2 = this;
  this.l.forEach(function(t3, e3) {
    H2(n2, e3, t3);
  });
};
var q3 = "undefined" != typeof Symbol && Symbol.for && Symbol.for("react.element") || 60103;
var G2 = /^(?:accent|alignment|arabic|baseline|cap|clip(?!PathU)|color|dominant|fill|flood|font|glyph(?!R)|horiz|image(!S)|letter|lighting|marker(?!H|W|U)|overline|paint|pointer|shape|stop|strikethrough|stroke|text(?!L)|transform|underline|unicode|units|v|vector|vert|word|writing|x(?!C))[A-Z]/;
var J2 = /^on(Ani|Tra|Tou|BeforeInp|Compo)/;
var K = /[A-Z0-9]/g;
var Q = "undefined" != typeof document;
var X = function(n2) {
  return ("undefined" != typeof Symbol && "symbol" == typeof Symbol() ? /fil|che|rad/ : /fil|che|ra/).test(n2);
};
x.prototype.isReactComponent = {}, ["componentWillMount", "componentWillReceiveProps", "componentWillUpdate"].forEach(function(t3) {
  Object.defineProperty(x.prototype, t3, { configurable: true, get: function() {
    return this["UNSAFE_" + t3];
  }, set: function(n2) {
    Object.defineProperty(this, t3, { configurable: true, writable: true, value: n2 });
  } });
});
var en = l.event;
function rn() {
}
function un() {
  return this.cancelBubble;
}
function on() {
  return this.defaultPrevented;
}
l.event = function(n2) {
  return en && (n2 = en(n2)), n2.persist = rn, n2.isPropagationStopped = un, n2.isDefaultPrevented = on, n2.nativeEvent = n2;
};
var cn;
var ln = { enumerable: false, configurable: true, get: function() {
  return this.class;
} };
var fn = l.vnode;
l.vnode = function(n2) {
  "string" == typeof n2.type && function(n3) {
    var t3 = n3.props, e3 = n3.type, u4 = {}, o3 = -1 === e3.indexOf("-");
    for (var i4 in t3) {
      var c3 = t3[i4];
      if (!("value" === i4 && "defaultValue" in t3 && null == c3 || Q && "children" === i4 && "noscript" === e3 || "class" === i4 || "className" === i4)) {
        var l3 = i4.toLowerCase();
        "defaultValue" === i4 && "value" in t3 && null == t3.value ? i4 = "value" : "download" === i4 && true === c3 ? c3 = "" : "translate" === l3 && "no" === c3 ? c3 = false : "o" === l3[0] && "n" === l3[1] ? "ondoubleclick" === l3 ? i4 = "ondblclick" : "onchange" !== l3 || "input" !== e3 && "textarea" !== e3 || X(t3.type) ? "onfocus" === l3 ? i4 = "onfocusin" : "onblur" === l3 ? i4 = "onfocusout" : J2.test(i4) && (i4 = l3) : l3 = i4 = "oninput" : o3 && G2.test(i4) ? i4 = i4.replace(K, "-$&").toLowerCase() : null === c3 && (c3 = void 0), "oninput" === l3 && u4[i4 = l3] && (i4 = "oninputCapture"), u4[i4] = c3;
      }
    }
    "select" == e3 && u4.multiple && Array.isArray(u4.value) && (u4.value = H(t3.children).forEach(function(n4) {
      n4.props.selected = -1 != u4.value.indexOf(n4.props.value);
    })), "select" == e3 && null != u4.defaultValue && (u4.value = H(t3.children).forEach(function(n4) {
      n4.props.selected = u4.multiple ? -1 != u4.defaultValue.indexOf(n4.props.value) : u4.defaultValue == n4.props.value;
    })), t3.class && !t3.className ? (u4.class = t3.class, Object.defineProperty(u4, "className", ln)) : (t3.className && !t3.class || t3.class && t3.className) && (u4.class = u4.className = t3.className), n3.props = u4;
  }(n2), n2.$$typeof = q3, fn && fn(n2);
};
var an = l.__r;
l.__r = function(n2) {
  an && an(n2), cn = n2.__c;
};
var sn = l.diffed;
l.diffed = function(n2) {
  sn && sn(n2);
  var t3 = n2.props, e3 = n2.__e;
  null != e3 && "textarea" === n2.type && "value" in t3 && t3.value !== e3.value && (e3.value = null == t3.value ? "" : t3.value), cn = null;
};

// lib/utils.js
var toHTMLId = (text) => text.replace(/[^a-zA-Z0-9\-_:.]/g, "");
var cx = (...classes) => classes.filter(Boolean).join(" ");
function trapFocusTab(container, e3) {
  if (e3.key !== "Tab" || !container) return;
  const focusables = (
    /** @type {HTMLElement[]} */
    Array.from(container.querySelectorAll("button, select, input, [tabindex]")).filter((el) => {
      const h3 = (
        /** @type {HTMLButtonElement} */
        el
      );
      return !h3.disabled && h3.tabIndex >= 0;
    })
  );
  if (!focusables.length) return;
  const first = focusables[0];
  const last = focusables[focusables.length - 1];
  const active = document.activeElement;
  if (e3.shiftKey) {
    if (active === first || !container.contains(active)) {
      e3.preventDefault();
      last?.focus();
    }
  } else if (active === last || !container.contains(active)) {
    e3.preventDefault();
    first?.focus();
  }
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

// lib/OptionsListbox.jsx
var OptionsListbox = D3(
  ({
    id,
    filteredOptions,
    selectedValue = "",
    onOptionSelect,
    onActiveDescendantChange,
    onClose,
    noOptionsFound,
    isError = false,
    theme,
    isOpen,
    shouldUseTray,
    ariaLabelledBy,
    ariaLabel,
    setDropdownRef
  }, ref) => {
    const [activeDescendant, setActiveDescendant] = h2("");
    const listRef = A2(
      /** @type {HTMLDivElement | null} */
      null
    );
    const resolvedActive = isOpen ? filteredOptions.some((o3) => o3.value === activeDescendant) ? activeDescendant : filteredOptions[0]?.value || "" : "";
    const scrollOptionIntoView = q2(
      /** @param {string} val */
      (val) => {
        const list = listRef.current;
        if (!list || !val) return;
        const elId = `${id}-option-${toHTMLId(val)}`;
        const selector = typeof CSS !== "undefined" && typeof CSS.escape === "function" ? `#${CSS.escape(elId)}` : `[id="${elId.replace(/"/g, '\\"')}"]`;
        const el = list.querySelector(selector);
        if (!el) return;
        const lr = list.getBoundingClientRect();
        const ir = el.getBoundingClientRect();
        if (ir.bottom > lr.bottom) list.scrollTop += ir.bottom - lr.bottom;
        else if (ir.top < lr.top) list.scrollTop += ir.top - lr.top;
      },
      [id]
    );
    F2(
      ref,
      () => {
        const len = filteredOptions.length;
        const cur = () => resolvedActive ? filteredOptions.findIndex((o3) => o3.value === resolvedActive) : -1;
        const moveTo = (idx) => {
          const val = filteredOptions[idx]?.value;
          if (val !== void 0) {
            setActiveDescendant(val);
            scrollOptionIntoView(val);
          }
        };
        const pageSize = () => {
          const list = listRef.current;
          const h3 = list?.querySelector(".PreactDatefield-option")?.getBoundingClientRect().height || 0;
          return list && h3 > 0 ? Math.max(1, Math.floor(list.clientHeight / h3)) : 10;
        };
        return {
          navigateDown: () => len && moveTo((cur() + 1) % len),
          navigateUp: () => {
            if (!len) return;
            const c3 = cur();
            moveTo(c3 <= 0 ? len - 1 : c3 - 1);
          },
          navigateToFirst: () => moveTo(0),
          navigateToLast: () => moveTo(len - 1),
          navigatePageDown: () => len && moveTo(Math.min(cur() + pageSize(), len - 1)),
          navigatePageUp: () => {
            if (!len) return;
            const c3 = cur();
            moveTo(Math.max((c3 < 0 ? len : c3) - pageSize(), 0));
          },
          selectActive: () => {
            if (!resolvedActive) return false;
            onOptionSelect(resolvedActive);
            onClose?.();
            return true;
          },
          clearActiveDescendant: () => setActiveDescendant("")
        };
      },
      [resolvedActive, filteredOptions, scrollOptionIntoView, onOptionSelect, onClose]
    );
    _2(() => {
      setActiveDescendant(isOpen ? filteredOptions[0]?.value || "" : "");
    }, [isOpen, filteredOptions]);
    y2(() => {
      onActiveDescendantChange?.(resolvedActive);
    }, [resolvedActive, onActiveDescendantChange]);
    if (!isOpen) return null;
    const hasOptions = filteredOptions.length > 0;
    return /* @__PURE__ */ u3(
      "div",
      {
        className: cx(
          "PreactDatefield-options",
          theme !== "inherit" && `PreactDatefield--${theme}`,
          shouldUseTray && "PreactDatefield-options--tray"
        ),
        role: hasOptions ? "listbox" : void 0,
        "aria-labelledby": hasOptions ? ariaLabelledBy : void 0,
        "aria-label": hasOptions && !ariaLabelledBy ? ariaLabel : void 0,
        id: `${id}-options-listbox`,
        ref: (el) => {
          listRef.current = el;
          if (setDropdownRef && !shouldUseTray) setDropdownRef(el);
        },
        onMouseDown: shouldUseTray ? void 0 : (e3) => e3.preventDefault(),
        children: hasOptions ? filteredOptions.map((option) => {
          const isActive = resolvedActive === option.value;
          const isSelected = Boolean(selectedValue && selectedValue === option.value);
          return /* @__PURE__ */ u3(
            "div",
            {
              id: `${id}-option-${toHTMLId(option.value)}`,
              className: cx(
                "PreactDatefield-option",
                isActive && "PreactDatefield-option--active",
                isSelected && "PreactDatefield-option--selected"
              ),
              role: "option",
              tabIndex: -1,
              "aria-selected": isSelected,
              onMouseEnter: () => setActiveDescendant(option.value),
              onMouseDown: (e3) => {
                e3.preventDefault();
                e3.stopPropagation();
                onOptionSelect(option.value);
                onClose?.();
              },
              children: [
                /* @__PURE__ */ u3("span", { className: "PreactDatefield-optionLabel", children: option.label }),
                option.hint ? /* @__PURE__ */ u3("span", { className: "PreactDatefield-optionHint", children: option.hint }) : null
              ]
            },
            option.value
          );
        }) : /* @__PURE__ */ u3(
          "div",
          {
            className: cx(
              "PreactDatefield-option",
              isError ? "PreactDatefield-option--error" : "PreactDatefield-option--disabled"
            ),
            role: "status",
            "aria-live": "polite",
            children: noOptionsFound
          }
        )
      }
    );
  }
);
var OptionsListbox_default = OptionsListbox;

// lib/calendarUtils.js
var tzFormatterCache = /* @__PURE__ */ new Map();
var resolveTimezone = (timezone) => timezone || Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
var resolveLocale = (locale) => locale || (typeof navigator !== "undefined" ? navigator.language : void 0) || void 0;
var pad = (n2, size = 2) => String(n2).padStart(size, "0");
var daysInMonth = (year, month) => new Date(Date.UTC(year, month, 0)).getUTCDate();
var isValidDate = (year, month, day) => month >= 1 && month <= 12 && day >= 1 && day <= daysInMonth(year, month);
var formatISODate = (d3) => `${d3.year}-${pad(d3.month)}-${pad(d3.day)}`;
function parseISODate(str) {
  const m3 = str?.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (!m3) return null;
  const year = Number(m3[1]);
  const month = Number(m3[2]);
  const day = Number(m3[3]);
  return isValidDate(year, month, day) ? { year, month, day } : null;
}
var compareDates = (a3, b2) => (
  /** @type {-1 | 0 | 1} */
  Math.sign(a3.year - b2.year || a3.month - b2.month || a3.day - b2.day)
);
function shiftDate(d3, delta) {
  const u4 = new Date(Date.UTC(d3.year + (delta.years || 0), d3.month - 1 + (delta.months || 0), 1));
  u4.setUTCDate(
    Math.min(d3.day, daysInMonth(u4.getUTCFullYear(), u4.getUTCMonth() + 1)) + (delta.days || 0)
  );
  return { year: u4.getUTCFullYear(), month: u4.getUTCMonth() + 1, day: u4.getUTCDate() };
}
function startOfWeek(d3, firstDayOfWeek) {
  const dow = new Date(Date.UTC(d3.year, d3.month - 1, d3.day)).getUTCDay();
  return shiftDate(d3, { days: -((dow - firstDayOfWeek + 7) % 7) });
}
var endOfWeek = (d3, firstDayOfWeek) => shiftDate(startOfWeek(d3, firstDayOfWeek), { days: 6 });
function getCalendarMonthGrid(year, month, firstDayOfWeek = 0) {
  const start = (firstDayOfWeek % 7 + 7) % 7;
  const leading = (new Date(Date.UTC(year, month - 1, 1)).getUTCDay() - start + 7) % 7;
  const weeks = [];
  let offset = 1 - leading;
  for (let w3 = 0; w3 < 6; w3 += 1) {
    const week = [];
    for (let d3 = 0; d3 < 7; d3 += 1, offset += 1) {
      const u4 = new Date(Date.UTC(year, month - 1, offset));
      const cy = u4.getUTCFullYear();
      const cm = u4.getUTCMonth() + 1;
      const cd = u4.getUTCDate();
      week.push({
        year: cy,
        month: cm,
        day: cd,
        iso: formatISODate({ year: cy, month: cm, day: cd }),
        inMonth: cy === year && cm === month
      });
    }
    weeks.push(week);
  }
  return weeks;
}
function getFirstDayOfWeek(locale) {
  if (!locale || typeof Intl === "undefined" || typeof Intl.Locale !== "function") return 0;
  try {
    const loc = new Intl.Locale(locale);
    const info = loc.getWeekInfo?.() || loc.weekInfo;
    if (typeof info?.firstDay === "number") return info.firstDay % 7;
  } catch {
  }
  return 0;
}
var fmtUTC = (locale, opts) => new Intl.DateTimeFormat(locale, { ...opts, timeZone: "UTC" });
function getLocalizedWeekdays(locale, firstDayOfWeek) {
  const shortFmt = fmtUTC(locale, { weekday: "short" });
  const longFmt = fmtUTC(locale, { weekday: "long" });
  return Array.from({ length: 7 }, (_3, i4) => {
    const sample = new Date(Date.UTC(2024, 0, 7 + (firstDayOfWeek + i4) % 7));
    return { short: shortFmt.format(sample), long: longFmt.format(sample) };
  });
}
function getLocalizedMonths(locale) {
  const fmt = fmtUTC(locale, { month: "long" });
  return Array.from({ length: 12 }, (_3, m3) => fmt.format(new Date(Date.UTC(2024, m3, 15))));
}
var getLocalizedMonthLabel = (year, month, locale) => fmtUTC(locale, { month: "long", year: "numeric" }).format(
  new Date(Date.UTC(year, month - 1, 15))
);
var getLocalizedDayAriaLabel = (d3, locale) => fmtUTC(locale, { weekday: "long", month: "long", day: "numeric", year: "numeric" }).format(
  new Date(Date.UTC(d3.year, d3.month - 1, d3.day))
);
function getShortTimeZoneName(date, timezone, locale) {
  try {
    const part = new Intl.DateTimeFormat(locale, {
      timeZone: timezone,
      timeZoneName: "short"
    }).formatToParts(date).find((p3) => p3.type === "timeZoneName")?.value;
    return part || timezone;
  } catch {
    return timezone;
  }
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
  const p3 = {};
  for (const { type, value } of getTzFormatter(timezone).formatToParts(new Date(epochMs))) {
    if (type !== "literal") p3[type] = +value;
  }
  return {
    year: p3.year || 0,
    month: p3.month || 1,
    day: p3.day || 1,
    hour: p3.hour || 0,
    minute: p3.minute || 0,
    second: p3.second || 0
  };
}
function getCalendarDateInTimeZone(date, timezone) {
  try {
    const p3 = getZonedParts(date.getTime(), timezone);
    if (p3.year && p3.month && p3.day) {
      return {
        year: p3.year,
        month: p3.month,
        day: p3.day,
        weekday: new Date(Date.UTC(p3.year, p3.month - 1, p3.day)).getUTCDay()
      };
    }
  } catch {
  }
  return {
    year: date.getFullYear(),
    month: date.getMonth() + 1,
    day: date.getDate(),
    weekday: date.getDay()
  };
}
function isoToCalendarParts(value, mode, timezone) {
  if (!value) return null;
  const ms = mode === "datetime" ? Date.parse(value) : Number.NaN;
  if (Number.isNaN(ms)) {
    const p3 = parseISODate(value);
    return p3 ? { ...p3, hour: 0, minute: 0, second: 0, millisecond: 0 } : null;
  }
  const millisecond = new Date(ms).getUTCMilliseconds();
  try {
    return { ...getZonedParts(ms, timezone), millisecond };
  } catch {
    const d3 = new Date(ms);
    return {
      year: d3.getUTCFullYear(),
      month: d3.getUTCMonth() + 1,
      day: d3.getUTCDate(),
      hour: d3.getUTCHours(),
      minute: d3.getUTCMinutes(),
      second: d3.getUTCSeconds(),
      millisecond
    };
  }
}
function getOffsetMs(epochMs, timezone) {
  const baseMs = Math.trunc(epochMs / 1e3) * 1e3;
  const z3 = getZonedParts(baseMs, timezone);
  return Date.UTC(z3.year, z3.month - 1, z3.day, z3.hour, z3.minute, z3.second) - baseMs;
}
function calendarPartsToUTCISO(parts, timezone, millisecond = 0) {
  const desired = Date.UTC(
    parts.year,
    parts.month - 1,
    parts.day,
    parts.hour,
    parts.minute,
    parts.second,
    0
  );
  try {
    let guess = desired;
    for (let i4 = 0; i4 < 3; i4 += 1) {
      const next = desired - getOffsetMs(guess, timezone);
      if (next === guess) break;
      guess = next;
    }
    const finalEpoch = guess + millisecond;
    const c3 = getZonedParts(finalEpoch, timezone);
    if (c3.year !== parts.year || c3.month !== parts.month || c3.day !== parts.day || c3.hour !== parts.hour || c3.minute !== parts.minute || c3.second !== parts.second) {
      return { iso: null, dstGap: true };
    }
    return { iso: new Date(finalEpoch).toISOString(), dstGap: false };
  } catch {
    return { iso: new Date(desired + millisecond).toISOString(), dstGap: false };
  }
}
var SHORT_MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec"
];
function formatBoundLabel(iso, mode, timezone, allowSeconds = false) {
  const p3 = isoToCalendarParts(iso, mode, timezone);
  if (!p3) return null;
  const datePart = `${SHORT_MONTHS[p3.month - 1] || "Jan"} ${p3.day}, ${p3.year}`;
  if (mode === "date") return datePart;
  const sec = allowSeconds && p3.second !== 0 ? `:${pad(p3.second)}` : "";
  return `${datePart}, ${p3.hour % 12 || 12}:${pad(p3.minute)}${sec} ${p3.hour >= 12 ? "PM" : "AM"}`;
}
function formatInvalidDateMessage(detail, timezone, bounds) {
  if (detail === "dst_gap")
    return `Invalid time (skipped for daylight saving in ${timezone || "selected timezone"})`;
  if (detail === "invalid_date") return "Invalid calendar date";
  if (detail === "time_not_allowed") return "Enter a date (this field is date-only)";
  if (detail === "out_of_bounds") {
    if (bounds?.minLabel && bounds?.maxLabel) {
      return `Must be between ${bounds.minLabel} and ${bounds.maxLabel}`;
    }
    if (bounds?.minLabel) return `Must be on or after ${bounds.minLabel}`;
    if (bounds?.maxLabel) return `Must be on or before ${bounds.maxLabel}`;
    return "Outside allowed date range";
  }
  return null;
}
function isCalendarDateAllowed(date, { minDate, maxDate, mode, minValue, maxValue, timezone }) {
  if (mode === "date") {
    return (!minDate || compareDates(date, minDate) >= 0) && (!maxDate || compareDates(date, maxDate) <= 0);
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
  return (Number.isNaN(minMs) || Number.isNaN(endMs) || endMs >= minMs) && (Number.isNaN(maxMs) || Number.isNaN(startMs) || startMs <= maxMs);
}

// lib/PreactCalendar.jsx
var HOURS_12 = [12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
var SIXTY = Array.from({ length: 60 }, (_3, i4) => i4);
function PreactCalendar({
  id: idProp,
  className = "",
  mode = "date",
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
  theme = "inherit",
  autoFocus = false,
  showCloseButton = false,
  inNativeDialog = false,
  now
}) {
  const autoId = g2();
  const id = idProp || autoId;
  const timezone = resolveTimezone(timezoneProp);
  const locale = resolveLocale(localeProp);
  const firstDayOfWeek = firstDayProp ?? getFirstDayOfWeek(locale);
  const today = T2(
    () => getCalendarDateInTimeZone(now || /* @__PURE__ */ new Date(), timezone),
    [timezone, now]
  );
  const parsedValue = T2(
    () => isoToCalendarParts(value, mode, timezone),
    [value, mode, timezone]
  );
  const minDate = T2(
    () => minValue ? isoToCalendarParts(minValue, mode, timezone) : null,
    [minValue, mode, timezone]
  );
  const maxDate = T2(
    () => maxValue ? isoToCalendarParts(maxValue, mode, timezone) : null,
    [maxValue, mode, timezone]
  );
  const initialAnchor = parsedValue ? { year: parsedValue.year, month: parsedValue.month, day: parsedValue.day } : minDate && compareDates(today, minDate) < 0 ? { year: minDate.year, month: minDate.month, day: minDate.day } : maxDate && compareDates(today, maxDate) > 0 ? { year: maxDate.year, month: maxDate.month, day: maxDate.day } : today;
  const [viewMonth, setViewMonth] = h2(() => ({
    year: initialAnchor.year,
    month: initialAnchor.month
  }));
  const [focusedDate, setFocusedDate] = h2(
    /** @type {PlainDate} */
    initialAnchor
  );
  const [announcement, setAnnouncement] = h2("");
  const [timeError, setTimeError] = h2("");
  const isEndFavor = timeFavor === "end";
  const [timeParts, setTimeParts] = h2(() => ({
    hour: parsedValue ? parsedValue.hour : isEndFavor ? 23 : 0,
    minute: parsedValue ? parsedValue.minute : isEndFavor ? 59 : 0,
    second: parsedValue ? parsedValue.second : isEndFavor ? 59 : 0
  }));
  y2(() => {
    if (parsedValue) {
      const { year, month, day, hour, minute, second } = parsedValue;
      setTimeParts({ hour, minute, second });
      setFocusedDate({ year, month, day });
      setViewMonth({ year, month });
      setTimeError("");
    }
  }, [parsedValue]);
  const dialogRef = A2(
    /** @type {HTMLDivElement | null} */
    null
  );
  const dayButtonRefs = A2(
    /** @type {Map<string, HTMLButtonElement>} */
    /* @__PURE__ */ new Map()
  );
  const shouldFocusGridRef = A2(autoFocus);
  y2(() => {
    if (!shouldFocusGridRef.current) return;
    shouldFocusGridRef.current = false;
    dayButtonRefs.current.get(formatISODate(focusedDate))?.focus({ preventScroll: true });
  }, [focusedDate]);
  const isDateDisabled = (d3) => !isCalendarDateAllowed(d3, { minDate, maxDate, mode, minValue, maxValue, timezone });
  const weekdays = T2(
    () => getLocalizedWeekdays(locale, firstDayOfWeek),
    [locale, firstDayOfWeek]
  );
  const monthNames = T2(() => getLocalizedMonths(locale), [locale]);
  const minYM = minDate ? minDate.year * 12 + (minDate.month - 1) : null;
  const maxYM = maxDate ? maxDate.year * 12 + (maxDate.month - 1) : null;
  const boundsInverted = minYM !== null && maxYM !== null && minYM > maxYM;
  const viewYM = viewMonth.year * 12 + (viewMonth.month - 1);
  const canGoPrev = !boundsInverted && (minYM === null || viewYM > minYM);
  const canGoNext = !boundsInverted && (maxYM === null || viewYM < maxYM);
  const yearOptions = T2(() => {
    const minY = !boundsInverted && minDate ? minDate.year : Math.min(today.year, viewMonth.year) - 100;
    const maxY = !boundsInverted && maxDate ? maxDate.year : Math.max(today.year, viewMonth.year) + 20;
    const start = Math.min(minY, viewMonth.year);
    const end = Math.max(maxY, viewMonth.year);
    return Array.from({ length: end - start + 1 }, (_3, i4) => start + i4);
  }, [boundsInverted, minDate, maxDate, today.year, viewMonth.year]);
  const monthLabel = T2(
    () => getLocalizedMonthLabel(viewMonth.year, viewMonth.month, locale),
    [viewMonth, locale]
  );
  const weeks = T2(
    () => getCalendarMonthGrid(viewMonth.year, viewMonth.month, firstDayOfWeek),
    [viewMonth, firstDayOfWeek]
  );
  const setView = (year, month) => {
    let targetYear = year;
    let targetMonth = month;
    if (!boundsInverted) {
      const ym = year * 12 + (month - 1);
      if (minYM !== null && ym < minYM && minDate) {
        targetYear = minDate.year;
        targetMonth = minDate.month;
      } else if (maxYM !== null && ym > maxYM && maxDate) {
        targetYear = maxDate.year;
        targetMonth = maxDate.month;
      }
    }
    setViewMonth({ year: targetYear, month: targetMonth });
    setFocusedDate((d3) => ({
      year: targetYear,
      month: targetMonth,
      day: Math.min(d3.day, daysInMonth(targetYear, targetMonth))
    }));
  };
  const shiftViewMonth = (delta) => {
    if (delta < 0 && !canGoPrev || delta > 0 && !canGoNext) return;
    const next = shiftDate(
      { year: viewMonth.year, month: viewMonth.month, day: 1 },
      { months: delta }
    );
    setViewMonth({ year: next.year, month: next.month });
    setFocusedDate((d3) => shiftDate(d3, { months: delta }));
    setAnnouncement(getLocalizedMonthLabel(next.year, next.month, locale));
  };
  const commitDateTime = (date, time) => {
    const msPart = isEndFavor && time.hour === 23 && time.minute === 59 && time.second === 59 ? 999 : 0;
    const resolved = calendarPartsToUTCISO({ ...date, ...time }, timezone, msPart);
    if (!resolved.iso) {
      setTimeError(
        resolved.dstGap ? formatInvalidDateMessage("dst_gap", timezone) || "" : "Invalid time"
      );
      return;
    }
    const ms = Date.parse(resolved.iso);
    const minMs = minValue ? Date.parse(minValue) : Number.NaN;
    const maxMs = maxValue ? Date.parse(maxValue) : Number.NaN;
    const belowMin = !Number.isNaN(minMs) && ms < minMs;
    const aboveMax = !Number.isNaN(maxMs) && ms > maxMs;
    if (belowMin || aboveMax) {
      setTimeError(
        formatInvalidDateMessage("out_of_bounds", null, {
          minLabel: belowMin ? formatBoundLabel(minValue, mode, timezone, allowSeconds) : null,
          maxLabel: aboveMax ? formatBoundLabel(maxValue, mode, timezone, allowSeconds) : null
        }) || ""
      );
      return;
    }
    setTimeError("");
    onChange(resolved.iso);
  };
  const handleSelectDay = (date) => {
    if (isDateDisabled(date)) return;
    setFocusedDate(date);
    if (mode === "date") {
      onChange(formatISODate(date));
      onClose?.();
      return;
    }
    commitDateTime(date, timeParts);
  };
  const handleGridKeyDown = (e3) => {
    const d3 = focusedDate;
    const moves = {
      ArrowLeft: () => shiftDate(d3, { days: -1 }),
      ArrowRight: () => shiftDate(d3, { days: 1 }),
      ArrowUp: () => shiftDate(d3, { days: -7 }),
      ArrowDown: () => shiftDate(d3, { days: 7 }),
      Home: () => startOfWeek(d3, firstDayOfWeek),
      End: () => endOfWeek(d3, firstDayOfWeek),
      PageUp: () => shiftDate(d3, e3.shiftKey ? { years: -1 } : { months: -1 }),
      PageDown: () => shiftDate(d3, e3.shiftKey ? { years: 1 } : { months: 1 })
    };
    const next = moves[e3.key]?.();
    if (!next) return;
    e3.preventDefault();
    shouldFocusGridRef.current = true;
    setFocusedDate(next);
    if (next.year !== viewMonth.year || next.month !== viewMonth.month) {
      setViewMonth({ year: next.year, month: next.month });
      setAnnouncement(getLocalizedMonthLabel(next.year, next.month, locale));
    }
  };
  const updateTime = (nextTime) => {
    const normalized = {
      hour: nextTime.hour,
      minute: nextTime.minute,
      second: allowSeconds ? nextTime.second : isEndFavor && nextTime.hour === 23 && nextTime.minute === 59 ? 59 : 0
    };
    setTimeParts(normalized);
    const target = parsedValue ? { year: parsedValue.year, month: parsedValue.month, day: parsedValue.day } : focusedDate;
    if (!isDateDisabled(target)) commitDateTime(target, normalized);
  };
  const focusedIso = formatISODate(focusedDate);
  const todayIso = formatISODate(today);
  const selectedIso = parsedValue ? formatISODate(parsedValue) : "";
  const hour12 = timeParts.hour % 12 || 12;
  const isPM = timeParts.hour >= 12;
  const shortTz = T2(() => {
    if (mode !== "datetime") return "";
    const parsedMs = value ? Date.parse(value) : Number.NaN;
    const refDate = Number.isNaN(parsedMs) ? new Date(Date.UTC(focusedDate.year, focusedDate.month - 1, focusedDate.day, 12)) : new Date(parsedMs);
    return getShortTimeZoneName(refDate, timezone, locale);
  }, [mode, value, focusedDate.year, focusedDate.month, focusedDate.day, timezone, locale]);
  const renderTimeSelect = (label, val, list, onVal) => /* @__PURE__ */ u3(
    "select",
    {
      className: "PreactCalendar-timeSelect",
      "aria-label": label,
      value: val,
      onChange: (e3) => onVal(+e3.currentTarget.value),
      children: list.map((n2) => /* @__PURE__ */ u3("option", { value: n2, children: pad(n2) }, n2))
    }
  );
  return /* @__PURE__ */ u3(
    "div",
    {
      id: `${id}-calendar`,
      ref: dialogRef,
      className: cx(
        "PreactCalendar",
        theme !== "inherit" && `PreactDatefield--${theme}`,
        className
      ),
      role: inNativeDialog ? void 0 : "dialog",
      "aria-modal": inNativeDialog ? void 0 : "true",
      "aria-label": inNativeDialog ? void 0 : "Choose date",
      onKeyDown: (e3) => {
        if (e3.key === "Escape") {
          e3.preventDefault();
          e3.stopPropagation();
          onClose?.();
        } else {
          trapFocusTab(dialogRef.current, e3);
        }
      },
      children: [
        /* @__PURE__ */ u3("div", { className: "PreactDatefield-srOnly", "aria-live": "polite", "aria-atomic": "true", children: announcement }),
        showCloseButton && onClose ? /* @__PURE__ */ u3("div", { className: "PreactCalendar-modalBar", children: [
          /* @__PURE__ */ u3("span", { className: "PreactCalendar-modalTitle", children: "Choose date" }),
          /* @__PURE__ */ u3(
            "button",
            {
              type: "button",
              className: "PreactCalendar-closeButton",
              "aria-label": "Close",
              onClick: onClose,
              children: /* @__PURE__ */ u3("span", { "aria-hidden": "true", children: "\u2715" })
            }
          )
        ] }) : null,
        /* @__PURE__ */ u3("div", { className: "PreactCalendar-header", children: [
          /* @__PURE__ */ u3(
            "button",
            {
              type: "button",
              className: "PreactCalendar-navButton",
              "aria-label": "Previous month",
              disabled: !canGoPrev,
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
                onChange: (e3) => setView(viewMonth.year, +e3.currentTarget.value),
                children: monthNames.map((name, idx) => {
                  const mYM = viewMonth.year * 12 + idx;
                  const optDisabled = boundsInverted || minYM !== null && mYM < minYM || maxYM !== null && mYM > maxYM;
                  return /* @__PURE__ */ u3("option", { value: idx + 1, disabled: optDisabled, children: name }, name);
                })
              }
            ),
            /* @__PURE__ */ u3(
              "select",
              {
                className: "PreactCalendar-select",
                "aria-label": "Year",
                value: viewMonth.year,
                onChange: (e3) => setView(+e3.currentTarget.value, viewMonth.month),
                children: yearOptions.map((y3) => {
                  const optDisabled = boundsInverted || minDate !== null && y3 < minDate.year || maxDate !== null && y3 > maxDate.year;
                  return /* @__PURE__ */ u3("option", { value: y3, disabled: optDisabled, children: y3 }, y3);
                })
              }
            )
          ] }),
          /* @__PURE__ */ u3(
            "button",
            {
              type: "button",
              className: "PreactCalendar-navButton",
              "aria-label": "Next month",
              disabled: !canGoNext,
              onClick: () => shiftViewMonth(1),
              children: "\u203A"
            }
          )
        ] }),
        /* @__PURE__ */ u3("div", { id: `${id}-calendar-heading`, className: "PreactDatefield-srOnly", children: monthLabel }),
        /* @__PURE__ */ u3(
          "table",
          {
            className: "PreactCalendar-grid",
            role: "grid",
            "aria-labelledby": `${id}-calendar-heading`,
            onKeyDown: handleGridKeyDown,
            children: [
              /* @__PURE__ */ u3("thead", { children: /* @__PURE__ */ u3("tr", { children: weekdays.map((wd) => /* @__PURE__ */ u3("th", { scope: "col", abbr: wd.long, className: "PreactCalendar-weekday", children: wd.short }, wd.long)) }) }),
              /* @__PURE__ */ u3("tbody", { children: weeks.map((week, wIdx) => /* @__PURE__ */ u3("tr", { children: week.map((cell) => {
                const disabled = isDateDisabled(cell);
                const isToday = cell.iso === todayIso;
                const isSelected = cell.iso === selectedIso;
                return /* @__PURE__ */ u3(
                  "td",
                  {
                    className: "PreactCalendar-cell",
                    "aria-selected": isSelected ? "true" : void 0,
                    children: /* @__PURE__ */ u3(
                      "button",
                      {
                        type: "button",
                        ref: (el) => {
                          if (!cell.inMonth) return;
                          if (el) dayButtonRefs.current.set(cell.iso, el);
                          else dayButtonRefs.current.delete(cell.iso);
                        },
                        className: cx(
                          "PreactCalendar-day",
                          !cell.inMonth && "PreactCalendar-day--outside",
                          isToday && "PreactCalendar-day--today",
                          isSelected && "PreactCalendar-day--selected",
                          disabled && "PreactCalendar-day--disabled"
                        ),
                        tabIndex: cell.inMonth && cell.iso === focusedIso ? 0 : -1,
                        "aria-disabled": disabled ? "true" : void 0,
                        "aria-label": getLocalizedDayAriaLabel(cell, locale),
                        "aria-current": isToday ? "date" : void 0,
                        "data-date": cell.iso,
                        onClick: () => handleSelectDay(cell),
                        children: cell.day
                      }
                    )
                  },
                  cell.iso
                );
              }) }, `${viewMonth.year}-${viewMonth.month}-w${wIdx}`)) })
            ]
          }
        ),
        mode === "datetime" ? /* @__PURE__ */ u3("div", { className: "PreactCalendar-timeSection", children: [
          /* @__PURE__ */ u3("div", { className: "PreactCalendar-timeRow", children: [
            /* @__PURE__ */ u3("span", { id: `${id}-calendar-time-label`, className: "PreactCalendar-timeLabel", children: [
              "Time",
              shortTz ? /* @__PURE__ */ u3("span", { className: "PreactCalendar-timeZone", title: timezone, children: [
                " ",
                "(",
                shortTz,
                ")"
              ] }) : null
            ] }),
            /* @__PURE__ */ u3(
              "div",
              {
                className: "PreactCalendar-timeControls",
                role: "group",
                "aria-labelledby": `${id}-calendar-time-label`,
                children: [
                  renderTimeSelect(
                    "Hour",
                    hour12,
                    HOURS_12,
                    (h12) => updateTime({ ...timeParts, hour: isPM ? h12 % 12 + 12 : h12 % 12 })
                  ),
                  /* @__PURE__ */ u3("span", { className: "PreactCalendar-timeColon", "aria-hidden": "true", children: ":" }),
                  renderTimeSelect(
                    "Minute",
                    timeParts.minute,
                    SIXTY,
                    (minute) => updateTime({ ...timeParts, minute })
                  ),
                  allowSeconds ? /* @__PURE__ */ u3(k, { children: [
                    /* @__PURE__ */ u3("span", { className: "PreactCalendar-timeColon", "aria-hidden": "true", children: ":" }),
                    renderTimeSelect(
                      "Second",
                      timeParts.second,
                      SIXTY,
                      (second) => updateTime({ ...timeParts, second })
                    )
                  ] }) : null,
                  /* @__PURE__ */ u3(
                    "button",
                    {
                      type: "button",
                      className: "PreactCalendar-meridiemButton",
                      "aria-label": `Switch to ${isPM ? "AM" : "PM"}`,
                      onClick: () => updateTime({ ...timeParts, hour: timeParts.hour + (isPM ? -12 : 12) }),
                      children: isPM ? "PM" : "AM"
                    }
                  )
                ]
              }
            )
          ] }),
          timeError ? /* @__PURE__ */ u3("div", { className: "PreactCalendar-timeError", role: "alert", children: timeError }) : null
        ] }) : null,
        /* @__PURE__ */ u3("div", { className: "PreactCalendar-footer", children: [
          /* @__PURE__ */ u3(
            "button",
            {
              type: "button",
              className: "PreactCalendar-footerButton",
              disabled: isDateDisabled(today),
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
              onClick: onClose,
              children: "Close"
            }
          ) : null
        ] })
      ]
    }
  );
}

// lib/hooks.js
function useLive(initialValue) {
  const [tick, setTick] = h2(0);
  const ref = A2(initialValue);
  const get = T2(() => () => ref.current, [tick]);
  const set = q2(
    /** @param {T} v */
    (v3) => {
      if (v3 !== ref.current) {
        ref.current = v3;
        setTick((x3) => x3 + 1);
      }
    },
    []
  );
  return [get, set];
}
function subscribeToVirtualKeyboard({ heightCallback }) {
  if (typeof window === "undefined") return null;
  const vv = window.visualViewport;
  if (!vv || !window.matchMedia?.("(pointer: coarse)")?.matches) return null;
  let baseHeight = vv.height;
  let lastWidth = vv.width;
  const onResize = () => {
    if (vv.width !== lastWidth) {
      lastWidth = vv.width;
      baseHeight = vv.height;
      heightCallback?.(0, false);
      return;
    }
    if (vv.height > baseHeight) baseHeight = vv.height;
    const diff = baseHeight - vv.height;
    heightCallback?.(diff, diff > 150);
  };
  vv.addEventListener("resize", onResize, { passive: true });
  return () => vv.removeEventListener("resize", onResize);
}

// lib/TraySearchList.jsx
var CALENDAR_ICON_PATH = "M7 2a1 1 0 0 1 1 1v1h8V3a1 1 0 1 1 2 0v1h1a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h1V3a1 1 0 0 1 1-1zm12 8H5v9h14v-9zM5 8h14V6H5v2z";
var CalendarButton = ({ className, ...props }) => /* @__PURE__ */ u3(
  "button",
  {
    type: "button",
    "aria-label": "Open calendar",
    className: cx("PreactDatefield-calendarButton", className),
    ...props,
    children: /* @__PURE__ */ u3(
      "svg",
      {
        className: "PreactDatefield-calendarIcon",
        viewBox: "0 0 24 24",
        width: "18",
        height: "18",
        "aria-hidden": "true",
        children: /* @__PURE__ */ u3("path", { d: CALENDAR_ICON_PATH })
      }
    )
  }
);
var TraySearchList = ({
  id,
  isOpen,
  onClose,
  trayLabel,
  theme,
  placeholder,
  value,
  onInputChange,
  onKeyDown,
  onOpenCalendar,
  activeDescendantId,
  isInvalid = false,
  children
}) => {
  const [kbHeight, setKbHeight] = h2(0);
  const modalRef = A2(
    /** @type {HTMLDivElement | null} */
    null
  );
  const inputRef = A2(
    /** @type {HTMLInputElement | null} */
    null
  );
  const kbClosedRef = A2(false);
  const roTimerRef = A2(
    /** @type {ReturnType<typeof setTimeout> | null} */
    null
  );
  const preventKbReopen = () => {
    const input = inputRef.current;
    if (!input || !kbClosedRef.current || document.activeElement !== input) return;
    input.setAttribute("readonly", "readonly");
    if (roTimerRef.current) clearTimeout(roTimerRef.current);
    roTimerRef.current = setTimeout(() => {
      input.removeAttribute("readonly");
      roTimerRef.current = null;
    }, 10);
  };
  _2(() => {
    if (!isOpen) {
      setKbHeight(0);
      return;
    }
    const scroller = (
      /** @type {HTMLElement} */
      document.scrollingElement || document.documentElement
    );
    const prevOverflow = scroller.style.overflow;
    scroller.style.overflow = "hidden";
    const unsub = subscribeToVirtualKeyboard({
      heightCallback(h3, visible) {
        setKbHeight(visible ? h3 : 0);
        kbClosedRef.current = !visible;
      }
    });
    if (inputRef.current) {
      inputRef.current.focus();
      if (inputRef.current.value) inputRef.current.select();
    }
    return () => {
      scroller.style.overflow = prevOverflow;
      unsub?.();
      kbClosedRef.current = false;
      if (roTimerRef.current) {
        clearTimeout(roTimerRef.current);
        roTimerRef.current = null;
      }
      inputRef.current?.removeAttribute("readonly");
    };
  }, [isOpen]);
  if (!isOpen) return null;
  const closeButton = /* @__PURE__ */ u3(
    "button",
    {
      type: "button",
      className: "PreactDatefield-trayCloseButton",
      "aria-label": "Close",
      onClick: onClose,
      children: /* @__PURE__ */ u3("span", { "aria-hidden": "true", children: "\u2715" })
    }
  );
  const themeClass = theme !== "inherit" && `PreactDatefield--${theme}`;
  return /* @__PURE__ */ u3(
    "div",
    {
      id: `${id}-tray-modal`,
      ref: modalRef,
      className: cx("PreactDatefield-modal", themeClass),
      onClick: (e3) => {
        if (e3.target === e3.currentTarget) onClose();
      },
      onKeyDown: (e3) => {
        if (e3.key === "Escape") {
          e3.preventDefault();
          e3.stopPropagation();
          onClose();
        } else {
          trapFocusTab(modalRef.current, e3);
        }
      },
      role: "dialog",
      "aria-modal": "true",
      "aria-labelledby": trayLabel ? `${id}-tray-label` : void 0,
      "aria-label": trayLabel ? void 0 : "Select date",
      tabIndex: -1,
      children: /* @__PURE__ */ u3("div", { className: cx("PreactDatefield-tray", themeClass), children: [
        /* @__PURE__ */ u3("div", { className: "PreactDatefield-trayHeader", children: [
          trayLabel ? /* @__PURE__ */ u3("div", { className: "PreactDatefield-trayTop", children: [
            /* @__PURE__ */ u3(
              "label",
              {
                id: `${id}-tray-label`,
                className: "PreactDatefield-trayLabel",
                htmlFor: `${id}-tray-input`,
                children: trayLabel
              }
            ),
            closeButton
          ] }) : null,
          /* @__PURE__ */ u3(
            "div",
            {
              className: cx(
                "PreactDatefield-trayInputWrap",
                !trayLabel && "PreactDatefield-trayInputWrap--noLabel"
              ),
              children: [
                /* @__PURE__ */ u3(
                  "input",
                  {
                    id: `${id}-tray-input`,
                    ref: inputRef,
                    type: "text",
                    value,
                    placeholder,
                    onChange: (e3) => onInputChange(e3.currentTarget.value),
                    onKeyDown: (e3) => {
                      onKeyDown?.(e3);
                      if (e3.key === "Escape" && !e3.defaultPrevented) onClose();
                    },
                    className: "PreactDatefield-trayInput",
                    role: "combobox",
                    "aria-autocomplete": "list",
                    "aria-expanded": "true",
                    "aria-haspopup": "listbox",
                    "aria-controls": `${id}-options-listbox`,
                    "aria-activedescendant": activeDescendantId || void 0,
                    "aria-invalid": isInvalid ? "true" : void 0,
                    "aria-label": trayLabel || placeholder,
                    autoComplete: "off"
                  }
                ),
                value ? /* @__PURE__ */ u3(
                  "button",
                  {
                    type: "button",
                    className: "PreactDatefield-trayClearButton",
                    "aria-label": "Clear search",
                    onMouseDown: (e3) => e3.preventDefault(),
                    onClick: (e3) => {
                      e3.stopPropagation();
                      onInputChange("");
                      inputRef.current?.focus();
                    },
                    children: /* @__PURE__ */ u3("span", { "aria-hidden": "true", children: "\u2715" })
                  }
                ) : null,
                onOpenCalendar ? /* @__PURE__ */ u3(
                  CalendarButton,
                  {
                    className: "PreactDatefield-trayCalendarButton",
                    "aria-haspopup": "dialog",
                    "aria-controls": `${id}-calendar`,
                    onClick: (e3) => {
                      e3.stopPropagation();
                      onOpenCalendar();
                    }
                  }
                ) : null,
                !trayLabel ? closeButton : null
              ]
            }
          )
        ] }),
        /* @__PURE__ */ u3("div", { onMouseDownCapture: preventKbReopen, onTouchStartCapture: preventKbReopen, children }),
        kbHeight > 0 && /* @__PURE__ */ u3(
          "div",
          {
            className: "PreactDatefield-virtualKeyboardSpacer",
            style: { height: `${kbHeight}px` },
            "aria-hidden": "true"
          }
        )
      ] })
    }
  );
};
var TraySearchList_default = TraySearchList;

// lib/dateParser.js
var MONTH_KEYS = "january february march april may june july august september october november december".split(
  " "
);
var MONTH_ALIASES = MONTH_KEYS.map((m3) => [m3.slice(0, 3)]);
var MONTH_SHORT = MONTH_KEYS.map((m3) => (m3[0] || "").toUpperCase() + m3.slice(1, 3));
var WEEKDAY_KEYS = "sunday monday tuesday wednesday thursday friday saturday".split(" ");
var WEEKDAY_LABELS = WEEKDAY_KEYS.map((w3) => (w3[0] || "").toUpperCase() + w3.slice(1));
var WEEKDAY_ALIASES = "sun|mon|tue,tues|wed,weds|thu,thur,thurs|fri|sat".split("|").map((s3) => s3.split(","));
var WORD_ONES = "one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split(
  " "
);
var WORD_TENS = "twenty thirty forty fifty sixty seventy eighty ninety".split(" ");
var RELATIVE_DAY_KEYS = ["today", "tomorrow", "yesterday"];
var WEEKDAY_DIRECTION_KEYS = [
  "last",
  "past",
  "previous",
  "next",
  "coming",
  "upcoming",
  "following"
];
var RELATIVE_DAY_SHORTHANDS = {};
for (
  const [days, words] of
  /** @type {Array<[number, string]>} */
  [
    [0, "today tdy 2day"],
    [1, "tomorrow tmr tmrw tmrrw 2mrw tomrrow tomorow"],
    [-1, "yesterday yest ydy ystrdy yestrday yesturday"]
  ]
) {
  for (const w3 of words.split(" ")) RELATIVE_DAY_SHORTHANDS[w3] = days;
}
var QWERTY_COORDS = {};
["qwertyuiop", "asdfghjkl", "zxcvbnm"].forEach((row, r3) => {
  for (let c3 = 0; c3 < row.length; c3 += 1) {
    const ch = row[c3];
    if (ch) QWERTY_COORDS[ch] = [r3, c3 + r3 * 0.5];
  }
});
var normalizeInput = (s3) => s3.toLowerCase().replace(/[,]+/g, " ").replace(/\s+/g, " ").trim();
var normalizeToken = (s3) => s3.toLowerCase().replace(/,/g, "").replace(/^[.]+|[.]+$/g, "");
var toInt = (s3) => /^\d+$/.test(s3) ? Number(s3) : null;
var boundaryLabel = (b2) => b2 === "none" ? "" : b2.replace(/([A-Z])/g, " $1").toLowerCase();
var makeBoundary = (edge, unit) => (
  /** @type {InferredBoundary} */
  `${edge}Of${(unit[0] || "").toUpperCase()}${unit.slice(1)}`
);
var plural = (n2, u4) => `${n2} ${u4}${n2 === 1 ? "" : "s"}`;
function toDayNumber(token) {
  const n2 = toInt(token);
  if (n2 !== null) return n2 >= 1 && n2 <= 31 ? n2 : null;
  const m3 = token.toLowerCase().match(/^(\d{1,2})([a-z]{1,4})$/);
  if (!m3 || /^(a|am|p|pm)$/.test(m3[2] || "")) return null;
  const day = Number(m3[1]);
  return day >= 1 && day <= 31 ? day : null;
}
function damerauLevenshtein(a3, b2) {
  const rows = a3.length + 1;
  const cols = b2.length + 1;
  const mat = new Float32Array(rows * cols);
  for (let i4 = 0; i4 < rows; i4 += 1) mat[i4 * cols] = i4;
  for (let j4 = 0; j4 < cols; j4 += 1) mat[j4] = j4;
  for (let i4 = 1; i4 < rows; i4 += 1) {
    for (let j4 = 1; j4 < cols; j4 += 1) {
      const ca = a3[i4 - 1] || "";
      const cb = b2[j4 - 1] || "";
      let sub = 1;
      if (ca === cb) {
        sub = 0;
      } else {
        const pa = QWERTY_COORDS[ca];
        const pb = QWERTY_COORDS[cb];
        if (pa && pb && (pa[0] - pb[0]) ** 2 + (pa[1] - pb[1]) ** 2 <= 1.5) sub = 0.5;
      }
      const cell = i4 * cols + j4;
      let dist = Math.min(
        (mat[cell - cols] ?? 0) + 1,
        (mat[cell - 1] ?? 0) + 1,
        (mat[cell - cols - 1] ?? 0) + sub
      );
      if (i4 > 1 && j4 > 1 && ca === b2[j4 - 2] && a3[i4 - 2] === cb) {
        dist = Math.min(dist, (mat[cell - cols * 2 - 2] ?? 0) + 1);
      }
      mat[cell] = dist;
    }
  }
  return mat[rows * cols - 1] ?? 0;
}
function fuzzyWordMatches(token, keys) {
  const out = [];
  for (let i4 = 0; i4 < keys.length; i4 += 1) {
    const key = keys[i4];
    if (!key) continue;
    const distance = damerauLevenshtein(token, key);
    if (distance <= (key.length >= 8 ? 2 : 1)) out.push({ index: i4, distance });
  }
  return out.sort((a3, b2) => a3.distance - b2.distance || a3.index - b2.index);
}
function matchWordList(token, keys, aliases) {
  if (!token || !/^[a-z]+$/.test(token)) return [];
  const out = [];
  for (let i4 = 0; i4 < keys.length; i4 += 1) {
    const full = keys[i4] || "";
    const al = aliases[i4] || [];
    if (full.startsWith(token) || al.some((a3) => a3.startsWith(token))) {
      out.push({ index: i4, part: full !== token && !al.includes(token), pen: 0 });
    }
  }
  if (out.length || token.length < 4) return out;
  return fuzzyWordMatches(token, keys).map((m3) => ({
    index: m3.index,
    part: true,
    pen: m3.distance + 1
  }));
}
var monthMatches = (token) => matchWordList(token, MONTH_KEYS, MONTH_ALIASES).map((m3) => ({
  month: m3.index + 1,
  part: m3.part,
  pen: m3.pen
}));
var weekdayMatches = (token) => matchWordList(token, WEEKDAY_KEYS, WEEKDAY_ALIASES).map((w3) => ({
  weekday: w3.index,
  part: w3.part,
  pen: w3.pen
}));
function parseMeridiem(token) {
  const n2 = normalizeToken(token).replace(/\./g, "");
  return n2 === "a" || n2 === "am" ? "am" : n2 === "p" || n2 === "pm" ? "pm" : null;
}
function resolveDateOrder(dateOrder, locale) {
  if (dateOrder && dateOrder !== "auto") return dateOrder;
  if (!locale) return "DMY";
  const joined = new Intl.DateTimeFormat(locale).formatToParts(new Date(Date.UTC(2006, 0, 2))).filter((p3) => p3.type === "year" || p3.type === "month" || p3.type === "day").map((p3) => p3.type).join("-");
  return joined === "month-day-year" ? "MDY" : joined === "year-month-day" ? "YMD" : "DMY";
}
function normalizeYear(year, refYear) {
  if (year >= 1e3 && year <= 9999) return year;
  if (year >= 0 && year <= 99) {
    const candidate = Math.floor(refYear / 100) * 100 + year;
    return candidate > refYear + 20 ? candidate - 100 : candidate;
  }
  return null;
}
function getPairMonthDay(first, second, order) {
  if (first < 1 || second < 1 || first > 31 || second > 31 || first > 12 && second > 12)
    return [];
  if (first > 12) return [{ month: second, day: first, ambig: false, pen: 0, orderTag: "" }];
  if (second > 12) return [{ month: first, day: second, ambig: false, pen: 0, orderTag: "" }];
  if (first === second) return [{ month: first, day: second, ambig: false, pen: 0, orderTag: "" }];
  return order === "DMY" ? [
    { month: second, day: first, ambig: true, pen: 0, orderTag: "D/M" },
    { month: first, day: second, ambig: true, pen: 1, orderTag: "M/D" }
  ] : [
    { month: first, day: second, ambig: true, pen: 0, orderTag: "M/D" },
    { month: second, day: first, ambig: true, pen: 1, orderTag: "D/M" }
  ];
}
function parseTimeFields(hRaw, mRaw, sRaw, msRaw, meridiem, allowS, allowMs) {
  const hBase = Number(hRaw);
  const minute = mRaw ? Number(mRaw) : 0;
  const second = sRaw ? Number(sRaw) : 0;
  const millisecond = msRaw ? Number(msRaw.padEnd(3, "0").slice(0, 3)) : 0;
  if ([hBase, minute, second, millisecond].some(Number.isNaN) || minute < 0 || minute > 59 || second < 0 || second > 59 || millisecond < 0 || millisecond > 999 || !allowS && !allowMs && sRaw || !allowMs && msRaw) {
    return [];
  }
  const base = { minute, second, millisecond, hadS: Boolean(sRaw), hadMs: Boolean(msRaw) };
  if (meridiem) {
    if (hBase < 1 || hBase > 12) return [];
    return [{ ...base, hour: meridiem === "pm" ? hBase % 12 + 12 : hBase % 12, assumed: false }];
  }
  if (hBase < 0 || hBase > 23) return [];
  if (hBase >= 13 || hBase === 0) return [{ ...base, hour: hBase, assumed: false }];
  return [
    { ...base, hour: hBase % 12, assumed: true },
    { ...base, hour: hBase % 12 + 12, assumed: true }
  ];
}
var TIME_ATTACHED_RE = /^(\d{1,2})(?::(\d{2})(?::(\d{2})(?:[:.](\d{1,3}))?)?)?(a(?:\.?m)?|p(?:\.?m)?)$/;
var TIME_BASE_RE = /^(\d{1,2})(?::(\d{2})(?::(\d{2})(?:[:.](\d{1,3}))?)?)?$/;
function parseTimeCandidates(tokens, allowS, allowMs) {
  const out = [];
  const consumed = /* @__PURE__ */ new Set();
  const pushMatches = (match, meridiem, indices) => {
    const parsed = parseTimeFields(
      match[1] || "",
      match[2],
      match[3],
      match[4],
      meridiem,
      allowS,
      allowMs
    );
    if (!parsed.length) return;
    for (const idx of indices) consumed.add(idx);
    for (const item of parsed) out.push({ ...item, used: new Set(indices) });
  };
  for (let i4 = 0; i4 < tokens.length; i4 += 1) {
    if (consumed.has(i4)) continue;
    const token = normalizeToken(tokens[i4] || "");
    if (!token) continue;
    if (token === "noon" || token === "midday" || token === "midnight") {
      consumed.add(i4);
      out.push({
        hour: token === "midnight" ? 0 : 12,
        minute: 0,
        second: 0,
        millisecond: 0,
        used: /* @__PURE__ */ new Set([i4]),
        assumed: false,
        hadS: false,
        hadMs: false
      });
      continue;
    }
    const attached = token.match(TIME_ATTACHED_RE);
    if (attached) {
      pushMatches(attached, attached[5]?.startsWith("a") ? "am" : "pm", [i4]);
      continue;
    }
    const base = token.match(TIME_BASE_RE);
    if (!base) continue;
    const nextMeridiem = i4 + 1 < tokens.length ? parseMeridiem(tokens[i4 + 1] || "") : null;
    if (nextMeridiem) pushMatches(base, nextMeridiem, [i4, i4 + 1]);
    else if (base[2]) pushMatches(base, null, [i4]);
  }
  return out;
}
function getWeekdayDate(today, targetWeekday, dayFavor) {
  if (dayFavor === "past") {
    return shiftDate(today, { days: -((today.weekday - targetWeekday + 7) % 7) });
  }
  return shiftDate(today, { days: (targetWeekday - today.weekday + 7) % 7 || 7 });
}
function matchRelativeDayKeyword(token) {
  if (!token) return null;
  if (Object.hasOwn(RELATIVE_DAY_SHORTHANDS, token)) {
    return { days: RELATIVE_DAY_SHORTHANDS[token] ?? 0, part: false };
  }
  if (!/^[a-z]+$/.test(token)) return null;
  if (token.length >= 3) {
    for (let i4 = 0; i4 < 3; i4 += 1) {
      if (RELATIVE_DAY_KEYS[i4]?.startsWith(token)) {
        return { days: i4 === 2 ? -1 : i4, part: true };
      }
    }
  }
  if (token.length >= 4) {
    const fuzzy = fuzzyWordMatches(token, RELATIVE_DAY_KEYS)[0];
    if (fuzzy) return { days: fuzzy.index === 2 ? -1 : fuzzy.index, part: true };
  }
  return null;
}
function getDirectionOffset(token) {
  if (token === "this" || token === "current") return 0;
  if (/^(last|past|previous|prev)$/.test(token)) return -1;
  if (/^(next|coming|upcoming|following)$/.test(token)) return 1;
  return null;
}
function matchWeekdayDirection(token) {
  const direct = getDirectionOffset(token);
  if (direct !== null && token !== "current") {
    return direct === 0 ? "this" : direct > 0 ? "future" : "past";
  }
  if (token.length >= 4 && /^[a-z]+$/.test(token)) {
    const fuzzy = fuzzyWordMatches(token, WEEKDAY_DIRECTION_KEYS)[0];
    if (fuzzy) return fuzzy.index < 3 ? "past" : "future";
  }
  return null;
}
function parseWordOrInt(raw) {
  const t3 = raw.trim();
  if (!t3) return null;
  if (/^\d+$/.test(t3)) return Number(t3);
  if (t3 === "a" || t3 === "an") return 1;
  if (t3 === "couple" || t3 === "a couple" || t3 === "a couple of") return 2;
  const oneIdx = WORD_ONES.indexOf(t3);
  if (oneIdx !== -1) return oneIdx + 1;
  const tenIdx = WORD_TENS.indexOf(t3);
  if (tenIdx !== -1) return (tenIdx + 2) * 10;
  const c3 = t3.match(/^([a-z]+)[\s-]+([a-z]+)$/);
  if (c3?.[1] && c3[2]) {
    const ti = WORD_TENS.indexOf(c3[1]);
    const oi = WORD_ONES.indexOf(c3[2]);
    if (ti !== -1 && oi >= 0 && oi < 9) return (ti + 2) * 10 + oi + 1;
  }
  return null;
}
var PAST_OFFSET_RE = /^(?:(\d+)([a-z]+)|(.+?)\s+([a-z]+))\s+ago$/;
var FUTURE_IN_RE = /^in\s+(?:(\d+)([a-z]+)|(.+?)\s+([a-z]+))$/;
var FUTURE_AFTER_RE = /^(?:(\d+)([a-z]+)|(.+?)\s+([a-z]+))\s+(?:from\s+(?:now|today)|later|ahead)$/;
function timeUnitMs(unit) {
  if (/^(h|hrs?|hours?)$/.test(unit)) return 36e5;
  if (/^(m|mins?|minutes?)$/.test(unit)) return 6e4;
  if (/^(s|secs?|seconds?)$/.test(unit)) return 1e3;
  return 0;
}
function matchRelativeOffset(str) {
  const past = str.match(PAST_OFFSET_RE);
  const m3 = past || str.match(FUTURE_IN_RE) || str.match(FUTURE_AFTER_RE);
  if (!m3) return null;
  const amount = parseWordOrInt(m3[1] || m3[3] || "");
  if (amount === null) return null;
  return { amount, unit: m3[2] || m3[4] || "", sign: (
    /** @type {1 | -1} */
    past ? -1 : 1
  ) };
}
function normalizeDurationUnit(unit) {
  if (/^(d|days?)$/.test(unit)) return "day";
  if (/^(w|wks?|weeks?)$/.test(unit)) return "week";
  if (/^(mos?|months?)$/.test(unit)) return "month";
  if (/^(y|yrs?|years?)$/.test(unit)) return "year";
  return null;
}
function parseSingularPeriodUnit(tok) {
  if (tok.length < 2 || tok.endsWith("s")) return null;
  const u4 = normalizeDurationUnit(tok);
  return u4 && u4 !== "day" ? u4 : null;
}
function parseDurationDelta(amount, unit, sign) {
  if (Number.isNaN(amount) || amount < 0) return null;
  const u4 = normalizeDurationUnit(unit);
  return u4 === "day" ? { days: sign * amount } : u4 === "week" ? { days: sign * amount * 7 } : u4 === "month" ? { months: sign * amount } : u4 === "year" ? { years: sign * amount } : null;
}
var resolveYears = (hasPassed, todayYear, dayFavor) => !hasPassed ? [todayYear] : dayFavor === "future" ? [todayYear + 1, todayYear] : [todayYear, todayYear + 1];
function getPeriodRange(unit, offset, today) {
  if (unit === "week") {
    const base = shiftDate(startOfWeek(today, 1), { days: offset * 7 });
    return [base, shiftDate(base, { days: 6 })];
  }
  if (unit === "month") {
    const t3 = shiftDate({ year: today.year, month: today.month, day: 1 }, { months: offset });
    return [
      { year: t3.year, month: t3.month, day: 1 },
      { year: t3.year, month: t3.month, day: daysInMonth(t3.year, t3.month) }
    ];
  }
  const y3 = today.year + offset;
  return [
    { year: y3, month: 1, day: 1 },
    { year: y3, month: 12, day: 31 }
  ];
}
function makeParsedDate(date, used, overrides = {}) {
  return {
    year: date.year,
    month: date.month,
    day: date.day,
    used,
    exY: true,
    exM: true,
    exD: true,
    ambig: false,
    orderTag: "",
    pen: 0,
    part: false,
    boundary: "none",
    weekday: null,
    ...overrides
  };
}
function parsePeriodBoundaryCandidates(joined, allIndices, today, dayFavor) {
  const build = (edge2, unit, offset) => {
    const r3 = getPeriodRange(unit, offset, today);
    return [
      makeParsedDate(r3[edge2 === "end" ? 1 : 0], allIndices, {
        boundary: makeBoundary(edge2, unit)
      })
    ];
  };
  const sh = joined.match(/^([se])o([wmy])$/);
  if (sh?.[1] && sh[2]) {
    const unit = sh[2] === "w" ? "week" : sh[2] === "m" ? "month" : "year";
    return build(sh[1] === "e" ? "end" : "start", unit, 0);
  }
  const bm = joined.match(/^(start|beginning|begin|end)\s+of\s+(?:the\s+)?(.+)$/);
  if (!bm?.[1] || !bm[2]) return [];
  const edge = bm[1] === "end" ? "end" : "start";
  const target = bm[2].trim();
  const parts = target.split(" ");
  if (parts.length <= 2) {
    const uTok = parts[parts.length - 1] || "";
    const unit = parseSingularPeriodUnit(uTok);
    const dir = parts.length === 1 ? 0 : getDirectionOffset(parts[0] || "");
    if (unit && dir !== null) return build(edge, unit, dir);
  }
  if (/^\d{4}$/.test(target)) {
    const y3 = Number(target);
    return [
      makeParsedDate(
        edge === "end" ? { year: y3, month: 12, day: 31 } : { year: y3, month: 1, day: 1 },
        allIndices,
        { boundary: makeBoundary(edge, "year") }
      )
    ];
  }
  const qm = target.match(/^(?:q([1-4])(?:\s+(\d{2,4}))?|(\d{4})\s+q([1-4]))$/);
  if (qm) {
    const q4 = Number(qm[1] || qm[4]);
    const rawY = qm[2] || qm[3];
    const year = rawY ? normalizeYear(Number(rawY), today.year) : today.year;
    if (year !== null) {
      const m3 = (q4 - 1) * 3 + (edge === "end" ? 3 : 1);
      return [
        makeParsedDate(
          { year, month: m3, day: edge === "end" ? daysInMonth(year, m3) : 1 },
          allIndices,
          { boundary: makeBoundary(edge, "month") }
        )
      ];
    }
  }
  const mm = target.match(/^(?:([a-z]{3,})(?:\s+(\d{2,4}))?|(\d{4})\s+([a-z]{3,}))$/);
  if (mm) {
    const exact = monthMatches(mm[1] || mm[4] || "").filter((x3) => !x3.part);
    const rawY = mm[2] || mm[3] || "";
    const explicitYear = rawY ? normalizeYear(Number(rawY), today.year) : null;
    if (exact.length === 1 && exact[0] && (!rawY || explicitYear !== null)) {
      const month = exact[0].month;
      const years = explicitYear !== null ? [explicitYear] : resolveYears(month < today.month, today.year, dayFavor);
      return years.map(
        (year, idx) => makeParsedDate(
          { year, month, day: edge === "end" ? daysInMonth(year, month) : 1 },
          allIndices,
          { exY: explicitYear !== null, pen: idx * 2, boundary: makeBoundary(edge, "month") }
        )
      );
    }
  }
  return [];
}
function parseRelativeDateCandidates(tokens, consumed, today, dayFavor) {
  const rem = [];
  for (let i4 = 0; i4 < tokens.length; i4 += 1) {
    if (consumed.has(i4)) continue;
    const token = normalizeToken(tokens[i4] || "");
    if (token) rem.push({ index: i4, token });
  }
  if (!rem.length) return [];
  const allIndices = new Set(rem.map((x3) => x3.index));
  if (rem.length === 1 && rem[0]) {
    const kw = matchRelativeDayKeyword(rem[0].token);
    if (kw) {
      return [
        makeParsedDate(shiftDate(today, { days: kw.days }), /* @__PURE__ */ new Set([rem[0].index]), {
          part: kw.part
        })
      ];
    }
  }
  const joined = rem.map((x3) => x3.token).join(" ");
  if (/^(?:the )?day (?:after tomorrow|before yesterday)$/.test(joined)) {
    return [
      makeParsedDate(shiftDate(today, { days: joined.includes("after") ? 2 : -2 }), allIndices)
    ];
  }
  const boundaryCands = parsePeriodBoundaryCandidates(joined, allIndices, today, dayFavor);
  if (boundaryCands.length) return boundaryCands;
  if (rem.length === 2 && rem[0] && rem[1]) {
    const [mod, target] = rem;
    const dir = matchWeekdayDirection(mod.token);
    if (dir) {
      const pu = parseSingularPeriodUnit(target.token);
      if (pu) {
        const sign = dir === "future" ? 1 : -1;
        const startOfPeriod = getPeriodRange(pu, dir === "this" ? 0 : sign, today)[0];
        const rawDates = dir === "this" ? [startOfPeriod] : [
          shiftDate(
            today,
            pu === "week" ? { days: 7 * sign } : pu === "month" ? { months: sign } : { years: sign }
          ),
          startOfPeriod
        ];
        const seen = /* @__PURE__ */ new Set();
        const out = [];
        for (const d3 of rawDates) {
          const k3 = formatISODate(d3);
          if (!seen.has(k3)) {
            seen.add(k3);
            out.push(makeParsedDate(d3, allIndices, { pen: out.length }));
          }
        }
        return out;
      }
      const wMatches = weekdayMatches(target.token);
      if (wMatches.length) {
        const out = [];
        const todayIso = (today.weekday + 6) % 7;
        for (const w3 of wMatches) {
          let cands;
          if (dir === "this") {
            const targetIso = (w3.weekday + 6) % 7;
            const sameWeek = shiftDate(today, { days: targetIso - todayIso });
            if (w3.weekday === today.weekday) cands = [today];
            else if (targetIso > todayIso) cands = [sameWeek];
            else {
              const up = getWeekdayDate(today, w3.weekday, "future");
              cands = dayFavor === "future" ? [up, sameWeek] : [sameWeek, up];
            }
          } else {
            const step = dir === "future" ? 7 : -7;
            if (w3.weekday === today.weekday) cands = [shiftDate(today, { days: step })];
            else {
              const nearest = getWeekdayDate(today, w3.weekday, dir);
              cands = [nearest, shiftDate(nearest, { days: step })];
            }
          }
          cands.forEach((c3, idx) => {
            out.push(
              makeParsedDate(c3, /* @__PURE__ */ new Set([mod.index, target.index]), {
                exY: false,
                exM: false,
                exD: false,
                pen: w3.pen + idx,
                part: w3.part,
                weekday: w3.weekday
              })
            );
          });
        }
        return out;
      }
    }
  }
  const offset = matchRelativeOffset(joined);
  if (offset) {
    const delta = parseDurationDelta(offset.amount, offset.unit, offset.sign);
    if (delta) return [makeParsedDate(shiftDate(today, delta), allIndices)];
  }
  if (rem.length > 1) {
    const hasNonRelDate = rem.some(
      (r3) => /^(\d{1,4})[/.-](\d{1,2})/.test(r3.token) || monthMatches(r3.token).length > 0
    );
    if (!hasNonRelDate) {
      for (let i4 = 0; i4 < rem.length - 1; i4 += 1) {
        const a3 = rem[i4];
        const b2 = rem[i4 + 1];
        if (a3 && b2 && matchWeekdayDirection(a3.token) && weekdayMatches(b2.token).length) {
          return parseRelativeDateCandidates(
            tokens,
            new Set(
              tokens.map((_3, idx) => idx).filter((idx) => idx !== a3.index && idx !== b2.index)
            ),
            today,
            dayFavor
          );
        }
      }
      for (const r3 of rem) {
        const kw = matchRelativeDayKeyword(r3.token);
        if (kw && !kw.part) {
          return [makeParsedDate(shiftDate(today, { days: kw.days }), /* @__PURE__ */ new Set([r3.index]))];
        }
      }
    }
  }
  return [];
}
function parseDateCandidates(tokens, consumed, today, order, timeFavor, dayFavor, diag) {
  const rel = parseRelativeDateCandidates(tokens, consumed, today, dayFavor);
  if (rel.length) return rel;
  const out = [];
  const todayUTC = Date.UTC(today.year, today.month - 1, today.day);
  const push = (year, month, day, used, opts = {}) => {
    if (!isValidDate(year, month, day)) {
      if (diag) diag.bad = true;
      return;
    }
    out.push(makeParsedDate({ year, month, day }, used, opts));
  };
  const pushYearless = (month, day, used, ambig, basePen, part, orderTag = "") => {
    const passed = isValidDate(today.year, month, day) && Date.UTC(today.year, month - 1, day) < todayUTC;
    resolveYears(passed, today.year, dayFavor).forEach(
      (y3, i4) => push(y3, month, day, used, { exY: false, ambig, orderTag, pen: basePen + i4 * 1.5, part })
    );
  };
  const pushPair = (a3, b2, year, used) => {
    for (const p3 of getPairMonthDay(a3, b2, order)) {
      if (year !== null)
        push(year, p3.month, p3.day, used, { ambig: p3.ambig, orderTag: p3.orderTag, pen: p3.pen });
      else pushYearless(p3.month, p3.day, used, p3.ambig, p3.pen, false, p3.orderTag);
    }
  };
  const separated = [];
  const monthToks = [];
  const numToks = [];
  const dayToks = [];
  const weekdayToks = [];
  let hadNamedSep = false;
  const classify = (tok, pos, orig) => {
    const months = monthMatches(tok);
    if (months.length) monthToks.push({ pos, orig, len: tok.length, months });
    const weekdays = weekdayMatches(tok);
    if (weekdays.length) weekdayToks.push({ orig, weekdays });
    if (months.length || weekdays.length) return;
    const day = toDayNumber(tok);
    if (day !== null) dayToks.push({ pos, orig, value: day });
    const num = toInt(tok);
    if (num !== null) numToks.push({ pos, orig, value: num, len: tok.length });
  };
  for (let i4 = 0; i4 < tokens.length; i4 += 1) {
    if (consumed.has(i4)) continue;
    const token = normalizeToken(tokens[i4] || "");
    if (!token) continue;
    const sm = token.match(/^(\d{1,4})[/.-](\d{1,2})(?:[/.-](\d{1,4}))?$/);
    if (sm) {
      separated.push({
        orig: i4,
        a: Number(sm[1]),
        b: Number(sm[2]),
        c: sm[3] ? Number(sm[3]) : null
      });
      continue;
    }
    const nm = token.match(/^([a-z0-9]+)[/.-]([a-z0-9]+)(?:[/.-]([a-z0-9]+))?$/);
    if (nm) {
      const parts = [nm[1] || "", nm[2] || "", ...nm[3] ? [nm[3]] : []];
      const mIdx = parts.findIndex((p3) => /^[a-z]+$/.test(p3) && monthMatches(p3).length);
      if (mIdx !== -1 && parts.every((p3, idx) => idx === mIdx || toInt(p3) !== null || toDayNumber(p3) !== null)) {
        hadNamedSep = true;
        parts.forEach((p3, sub) => classify(p3, i4 * 4 + sub, i4));
        continue;
      }
    }
    classify(token, i4 * 4, i4);
  }
  for (const { a: a3, b: b2, c: c3, orig } of separated) {
    const used = /* @__PURE__ */ new Set([orig]);
    if (c3 !== null) {
      if (a3 >= 1e3 && a3 <= 9999) push(a3, b2, c3, used);
      else {
        const ny = normalizeYear(c3, today.year);
        if (ny !== null) pushPair(a3, b2, ny, used);
      }
    } else if (a3 >= 1e3 && a3 <= 9999 && b2 >= 1 && b2 <= 12) {
      const isEnd = timeFavor === "end";
      push(a3, b2, isEnd ? daysInMonth(a3, b2) : 1, used, {
        exD: false,
        boundary: isEnd ? "endOfMonth" : "startOfMonth"
      });
    } else {
      pushPair(a3, b2, null, used);
    }
  }
  const yearNums = numToks.filter((t3) => t3.value >= 1e3 && t3.value <= 9999).map((t3) => ({ pos: t3.pos, orig: t3.orig, value: t3.value, isShort: false }));
  const shortYears = numToks.filter((t3) => t3.len === 2 && t3.value >= 0 && t3.value <= 99).map((t3) => ({
    pos: t3.pos,
    orig: t3.orig,
    value: normalizeYear(t3.value, today.year) ?? 2e3 + t3.value,
    isShort: true
  }));
  const allYears = [...yearNums, ...shortYears];
  if (monthToks.length && dayToks.length) {
    for (const mt of monthToks) {
      for (const m3 of mt.months) {
        for (const dt of dayToks) {
          const years = allYears.filter((t3) => t3.pos !== dt.pos);
          if (years.length) {
            for (const yt of years) {
              const posPen = !yt.isShort ? 0 : mt.pos < yt.pos && yt.pos < dt.pos ? 2 : yt.pos < dt.pos ? order === "YMD" ? 0 : 1 : order === "YMD" ? 1 : 0;
              push(yt.value, m3.month, dt.value, /* @__PURE__ */ new Set([mt.orig, dt.orig, yt.orig]), {
                pen: m3.pen + posPen,
                part: m3.part
              });
            }
          } else {
            pushYearless(m3.month, dt.value, /* @__PURE__ */ new Set([mt.orig, dt.orig]), false, m3.pen, m3.part);
          }
        }
      }
    }
  } else if (monthToks.length) {
    const hasOutDay = numToks.some((t3) => t3.value >= 32 && t3.value < 1e3);
    if (numToks.some((t3) => t3.value === 0) || yearNums.length > 0 && hasOutDay) {
      if (diag) diag.bad = true;
    } else if (!separated.length && !hasOutDay && numToks.length === yearNums.length) {
      for (const mt of monthToks) {
        if (mt.len < 3) continue;
        for (const m3 of mt.months) {
          if (m3.part) continue;
          const entries = yearNums.length ? yearNums.map((y3) => ({
            year: y3.value,
            exY: true,
            yOrig: (
              /** @type {number | null} */
              y3.orig
            ),
            pen: 0
          })) : resolveYears(m3.month < today.month, today.year, dayFavor).map((year, idx) => ({
            year,
            exY: false,
            yOrig: (
              /** @type {number | null} */
              null
            ),
            pen: idx * 2
          }));
          for (const e3 of entries) {
            const used = /* @__PURE__ */ new Set([mt.orig, ...e3.yOrig !== null ? [e3.yOrig] : []]);
            const endDay = daysInMonth(e3.year, m3.month);
            const bounds = timeFavor === "end" ? [
              [endDay, "endOfMonth"],
              [1, "startOfMonth"]
            ] : [
              [1, "startOfMonth"],
              [endDay, "endOfMonth"]
            ];
            bounds.forEach(
              ([day, boundary], idx) => push(e3.year, m3.month, day, used, {
                exY: e3.exY,
                exD: false,
                pen: m3.pen + e3.pen + idx * 0.5,
                boundary
              })
            );
          }
        }
      }
    }
  }
  if (!monthToks.length && !separated.length) {
    if (yearNums.length === 1 && yearNums[0] && !dayToks.length && numToks.length === 1) {
      const isEnd = timeFavor === "end";
      push(yearNums[0].value, isEnd ? 12 : 1, isEnd ? 31 : 1, /* @__PURE__ */ new Set([yearNums[0].orig]), {
        exM: false,
        exD: false,
        boundary: isEnd ? "endOfYear" : "startOfYear"
      });
    }
    const nonYear = numToks.filter((t3) => t3.value < 1e3);
    if (nonYear.length >= 2 && nonYear[0] && nonYear[1]) {
      const [first, second] = nonYear;
      const fy = yearNums[0] || (nonYear.length >= 3 ? shortYears.find((t3) => t3.pos !== first.pos && t3.pos !== second.pos) || null : null);
      pushPair(
        first.value,
        second.value,
        fy ? fy.value : null,
        /* @__PURE__ */ new Set([first.orig, second.orig, ...fy ? [fy.orig] : []])
      );
    }
    if (dayToks[0] && !weekdayToks.length) {
      const fd = dayToks[0];
      const fy = yearNums[0] || null;
      push(
        fy ? fy.value : today.year,
        today.month,
        fd.value,
        /* @__PURE__ */ new Set([fd.orig, ...fy ? [fy.orig] : []]),
        { exY: Boolean(fy), exM: false }
      );
    }
  }
  if (!separated.length && !hadNamedSep && !numToks.length && !dayToks.length && weekdayToks.length) {
    for (const wt of weekdayToks) {
      for (const w3 of wt.weekdays) {
        const past = getWeekdayDate(today, w3.weekday, "past");
        const up = getWeekdayDate(today, w3.weekday, "future");
        const cands = w3.weekday === today.weekday ? dayFavor === "future" ? [up, today, shiftDate(today, { days: -7 })] : [shiftDate(today, { days: -7 }), today, up] : dayFavor === "future" ? [up, past] : [past, up];
        cands.forEach(
          (c3, idx) => push(c3.year, c3.month, c3.day, /* @__PURE__ */ new Set([wt.orig]), {
            exY: false,
            exM: false,
            exD: false,
            pen: idx + w3.pen,
            part: w3.part,
            weekday: w3.weekday
          })
        );
      }
    }
  }
  if (diag && (separated.length || hadNamedSep) && !out.length) diag.bad = true;
  return out;
}
function scoreCandidate(c3, exTime, assumed, ignored, mode) {
  return 100 + (c3.exY ? 9 : -9) + (c3.exM ? 8 : -8) + (c3.exD ? 8 : -8) + (exTime ? 12 : mode === "datetime" ? -4 : 0) - (c3.ambig ? 3 : 0) - c3.pen * 2 - (c3.part ? 2 : 0) - (assumed ? 2 : 0) - (c3.boundary !== "none" ? 2 : 0) - ignored * 2;
}
function toTimeLabel(h3, min, s3, ms, incS, incMs) {
  const sec = incMs ? `:${pad(s3)}.${pad(ms, 3)}` : incS ? `:${pad(s3)}` : "";
  return `${h3 % 12 || 12}:${pad(min)}${sec} ${h3 >= 12 ? "PM" : "AM"}`;
}
var toDateLabel = (y3, m3, d3) => `${MONTH_SHORT[m3 - 1] || MONTH_SHORT[0]} ${d3}, ${y3}`;
var formatDateTimeLabel = (y3, m3, d3, h3, min, s3, ms, tz, allowS, allowMs) => `${toDateLabel(y3, m3, d3)} - ${toTimeLabel(
  h3,
  min,
  s3,
  ms,
  (allowS || allowMs) && (s3 !== 0 || ms !== 0),
  allowMs && ms !== 0
)} (${tz})`;
function toParsedDateLabel(d3, today) {
  const base = toDateLabel(d3.year, d3.month, d3.day);
  if (d3.weekday == null) return base;
  const diff = Date.UTC(d3.year, d3.month - 1, d3.day) - Date.UTC(today.year, today.month - 1, today.day);
  return `${diff < 0 ? "Past" : diff > 0 ? "Upcoming" : "Today"} ${WEEKDAY_LABELS[d3.weekday]}, ${base}`;
}
function resolveZonedDateTime(p3, ms, tz, allowGapShift = false) {
  const exact = calendarPartsToUTCISO(p3, tz, ms);
  if (exact.iso) return { iso: exact.iso, dstGap: false, parts: { ...p3, millisecond: ms } };
  if (!allowGapShift) return { iso: null, dstGap: exact.dstGap, parts: null };
  const desired = Date.UTC(p3.year, p3.month - 1, p3.day, p3.hour, p3.minute, p3.second, 0);
  const shifted = desired - getOffsetMs(desired - 216e5, tz) + ms;
  return {
    iso: new Date(shifted).toISOString(),
    dstGap: false,
    parts: { ...getZonedParts(shifted, tz), millisecond: ms }
  };
}
function projectToTimeZone(value, srcTz, tz, fallback) {
  if (srcTz !== tz) {
    const ms = Date.parse(value);
    if (!Number.isNaN(ms)) {
      return {
        parts: { ...getZonedParts(ms, tz), millisecond: new Date(ms).getUTCMilliseconds() },
        conv: true
      };
    }
  }
  return { parts: fallback, conv: false };
}
function toComparableValue(value, mode) {
  if (!value) return null;
  if (mode === "date") {
    const p3 = value.length === 10 ? parseISODate(value) : null;
    return p3 ? Date.UTC(p3.year, p3.month - 1, p3.day) : null;
  }
  const t3 = Date.parse(value);
  return Number.isNaN(t3) ? null : t3;
}
function isWithinBounds(s3, min, max) {
  const v3 = s3.mode === "date" ? Date.UTC(s3.year, s3.month - 1, s3.day) : Date.parse(s3.value);
  return !Number.isNaN(v3) && (min === null || v3 >= min) && (max === null || v3 <= max);
}
function getOutOfBoundsInfo(items, opts) {
  const { min, max, minIso, maxIso, mode, timezone, allowS, allowMs } = opts;
  if (min !== null && max !== null && min > max) return void 0;
  let belowMin = false;
  let aboveMax = false;
  for (const s3 of items) {
    const v3 = s3.mode === "date" ? Date.UTC(s3.year, s3.month - 1, s3.day) : Date.parse(s3.value);
    if (Number.isNaN(v3)) continue;
    if (min !== null && v3 < min) belowMin = true;
    if (max !== null && v3 > max) aboveMax = true;
  }
  return {
    minLabel: belowMin ? formatBoundLabel(minIso, mode, timezone, allowS || allowMs) : null,
    maxLabel: aboveMax ? formatBoundLabel(maxIso, mode, timezone, allowS || allowMs) : null
  };
}
function formatRelativeHint(year, month, day, valueIso, inferredTime, today, now, mode) {
  const diffDays = Math.round(
    (Date.UTC(year, month - 1, day) - Date.UTC(today.year, today.month - 1, today.day)) / 864e5
  );
  const rel = (diff, lbl) => diff > 0 ? `in ${lbl}` : `${lbl} ago`;
  if (mode === "datetime" && diffDays === 0 && !inferredTime) {
    const ms = Date.parse(valueIso);
    if (!Number.isNaN(ms)) {
      const diffMins = Math.round((ms - now.getTime()) / 6e4);
      if (diffMins === 0) return "now";
      const abs2 = Math.abs(diffMins);
      return rel(diffMins, abs2 < 60 ? `${abs2} min` : plural(Math.round(abs2 / 60), "hour"));
    }
  }
  if (diffDays === 0) return "today";
  if (diffDays === 1) return "tomorrow";
  if (diffDays === -1) return "yesterday";
  const abs = Math.abs(diffDays);
  if (abs < 30) return rel(diffDays, `${abs} days`);
  if (abs < 365)
    return rel(diffDays, plural(Math.max(1, Math.min(11, Math.round(abs / 30.4375))), "month"));
  return rel(diffDays, plural(Math.max(1, Math.round(abs / 365.25)), "year"));
}
function makeSuggestion(f4, today, now) {
  return {
    inferredBoundary: "none",
    hour: 0,
    minute: 0,
    second: 0,
    millisecond: 0,
    ...f4,
    hint: f4.hint ?? formatRelativeHint(f4.year, f4.month, f4.day, f4.value, f4.inferredTime, today, now, f4.mode)
  };
}
function buildBoundarySuggestion(dc, opts, today, { boundary, score, inferredTime, srcTz }) {
  const { mode, timezone, now, allowS, allowMs } = opts;
  const base = {
    timezone,
    mode,
    score,
    inferredYear: !dc.exY,
    inferredMonth: !dc.exM,
    inferredDay: !dc.exD,
    inferredBoundary: boundary,
    inferredTime
  };
  if (mode === "date") {
    const value = formatISODate(dc);
    const rel2 = formatRelativeHint(dc.year, dc.month, dc.day, value, true, today, now, mode);
    return makeSuggestion(
      {
        ...base,
        label: toParsedDateLabel(dc, today),
        hint: [dc.orderTag, boundaryLabel(boundary), rel2].filter(Boolean).join(" \xB7 "),
        value,
        year: dc.year,
        month: dc.month,
        day: dc.day
      },
      today,
      now
    );
  }
  const [hour, minute, second, millisecond] = boundary.startsWith("end") ? [23, 59, 59, 999] : [0, 0, 0, 0];
  const res = resolveZonedDateTime(
    { year: dc.year, month: dc.month, day: dc.day, hour, minute, second },
    millisecond,
    srcTz,
    true
  );
  if (!res.iso) return null;
  const { parts: p3, conv } = projectToTimeZone(
    res.iso,
    srcTz,
    timezone,
    res.parts || { year: dc.year, month: dc.month, day: dc.day, hour, minute, second, millisecond }
  );
  const rel = formatRelativeHint(p3.year, p3.month, p3.day, res.iso, inferredTime, today, now, mode);
  return makeSuggestion(
    {
      ...base,
      label: conv ? formatDateTimeLabel(
        p3.year,
        p3.month,
        p3.day,
        p3.hour,
        p3.minute,
        p3.second,
        p3.millisecond,
        timezone,
        allowS,
        allowMs
      ) : `${toParsedDateLabel(dc, today)} - ${boundaryLabel(boundary)} (${timezone})`,
      hint: dc.orderTag ? `${dc.orderTag} \xB7 ${rel}` : rel,
      value: res.iso,
      ...p3
    },
    today,
    now
  );
}
function resolveParserOptions(options = {}) {
  const mode = options.mode || "date";
  const now = options.now || /* @__PURE__ */ new Date();
  return {
    mode,
    timeFavor: options.timeFavor === "end" ? "end" : "start",
    dayFavor: options.dayFavor === "future" ? "future" : "past",
    now,
    defaultDate: options.defaultDate || now,
    includeDefault: options.includeDefaultOption !== false,
    timezone: resolveTimezone(options.timezone),
    order: resolveDateOrder(options.dateOrder || "DMY", options.locale),
    allowS: Boolean(options.allowSeconds),
    allowMs: Boolean(options.allowMilliseconds),
    min: toComparableValue(options.minValue, mode),
    max: toComparableValue(options.maxValue, mode),
    minIso: options.minValue,
    maxIso: options.maxValue,
    maxOpts: Math.max(1, options.maxOptions || 10)
  };
}
function resolveCanonicalTimeZone(rawTz, fallback) {
  if (!rawTz) return null;
  if (rawTz.toLowerCase() === fallback.toLowerCase()) return fallback;
  try {
    return new Intl.DateTimeFormat("en-CA", { timeZone: rawTz }).resolvedOptions().timeZone;
  } catch {
    return null;
  }
}
function extractExplicitDisplayHints(tokens, defaultTz) {
  const consumed = /* @__PURE__ */ new Set();
  let explicitBoundary = null;
  let sourceTimezone = defaultTz;
  const lastIdx = tokens.length - 1;
  const lastTok = tokens[lastIdx] || "";
  const tzMatch = lastTok.match(/^\(([^()]+)\)$/);
  const rawTz = tzMatch?.[1] || (tokens.length > 1 && (/^(utc|gmt)$/.test(lastTok) || /^[a-z][a-z_+-]+\/[a-z][a-z0-9_+-]+(?:\/[a-z0-9_+-]+)?$/.test(lastTok)) ? lastTok : "");
  if (rawTz) {
    const canonical = resolveCanonicalTimeZone(rawTz, defaultTz);
    if (canonical) {
      sourceTimezone = canonical;
      consumed.add(lastIdx);
    }
  }
  for (let i4 = 0; i4 < tokens.length; i4 += 1) {
    if (consumed.has(i4)) continue;
    const t3 = normalizeToken(tokens[i4] || "");
    if (t3 === "eod" || t3 === "sod") {
      explicitBoundary = t3 === "eod" ? "endOfDay" : "startOfDay";
      consumed.add(i4);
      if (i4 > 0 && tokens[i4 - 1] === "-") consumed.add(i4 - 1);
      break;
    }
    if (i4 + 2 >= tokens.length || consumed.has(i4 + 1) || consumed.has(i4 + 2)) continue;
    const third = normalizeToken(tokens[i4 + 2] || "");
    if (normalizeToken(tokens[i4 + 1] || "") !== "of" || t3 !== "start" && t3 !== "end" || !/^(day|week|month|year)$/.test(third) || third !== "day" && !(i4 > 0 && tokens[i4 - 1] === "-")) {
      continue;
    }
    explicitBoundary = makeBoundary(t3, third);
    consumed.add(i4);
    consumed.add(i4 + 1);
    consumed.add(i4 + 2);
    if (i4 > 0 && tokens[i4 - 1] === "-") consumed.add(i4 - 1);
    break;
  }
  return { consumed, explicitBoundary, sourceTimezone };
}
function addTimeIndices(tokens, timeIndices, target) {
  for (const idx of timeIndices) {
    target.add(idx);
    if (idx > 0 && (tokens[idx - 1] === "-" || tokens[idx - 1] === "at")) target.add(idx - 1);
  }
}
function parseISODateTimeSuggestion(input, opts) {
  const m3 = input.match(
    /^(\d{4})-(\d{2})-(\d{2})t(\d{2}):(\d{2})(?::(\d{2})(?:\.(\d{1,9}))?)?(z|[+-]\d{2}:?\d{2})?$/
  );
  if (!m3) return null;
  const year = Number(m3[1]);
  const month = Number(m3[2]);
  const day = Number(m3[3]);
  const hour = Number(m3[4]);
  const minute = Number(m3[5]);
  const second = m3[6] ? Number(m3[6]) : 0;
  const millisecond = m3[7] ? Number(m3[7].padEnd(3, "0").slice(0, 3)) : 0;
  const offsetRaw = m3[8] || null;
  if (!isValidDate(year, month, day)) return { suggestion: null, detail: "invalid_date" };
  if (hour > 23 || minute > 59 || second > 59) return { suggestion: null, detail: null };
  const { mode, timezone, allowS, allowMs, min, max } = opts;
  let target = { year, month, day, hour, minute, second, millisecond };
  let isoValue = "";
  if (offsetRaw) {
    let offsetMs = 0;
    if (offsetRaw !== "z") {
      const digits = offsetRaw.slice(1).replace(":", "");
      const oh = Number(digits.slice(0, 2));
      const om = Number(digits.slice(2, 4));
      if (oh > 23 || om > 59) return { suggestion: null, detail: null };
      offsetMs = (offsetRaw[0] === "-" ? -1 : 1) * (oh * 60 + om) * 6e4;
    }
    const epochMs = Date.UTC(year, month - 1, day, hour, minute, second, millisecond) - offsetMs;
    target = {
      ...getZonedParts(epochMs, timezone),
      millisecond: new Date(epochMs).getUTCMilliseconds()
    };
    isoValue = new Date(epochMs).toISOString();
  } else if (mode === "datetime") {
    const res = resolveZonedDateTime(target, millisecond, timezone);
    if (!res.iso) return { suggestion: null, detail: res.dstGap ? "dst_gap" : null };
    isoValue = res.iso;
  }
  const today = getCalendarDateInTimeZone(opts.now, timezone);
  const suggestion = makeSuggestion(
    {
      score: 140,
      timezone,
      mode,
      inferredYear: false,
      inferredMonth: false,
      inferredDay: false,
      inferredTime: mode === "date",
      ...mode === "date" ? {
        label: toDateLabel(target.year, target.month, target.day),
        value: formatISODate(target),
        year: target.year,
        month: target.month,
        day: target.day
      } : {
        label: formatDateTimeLabel(
          target.year,
          target.month,
          target.day,
          target.hour,
          target.minute,
          target.second,
          target.millisecond,
          timezone,
          allowS,
          allowMs
        ),
        value: isoValue,
        ...target
      }
    },
    today,
    opts.now
  );
  const ok = !(min !== null && max !== null && min > max) && isWithinBounds(suggestion, min, max);
  return {
    suggestion: ok ? suggestion : null,
    detail: ok ? null : "out_of_bounds",
    bounds: ok ? void 0 : getOutOfBoundsInfo([suggestion], opts)
  };
}
function parseRelativeTimeSuggestion(input, opts) {
  const isNow = input === "now" || input === "right now";
  let deltaMs = 0;
  let hadSec = false;
  if (!isNow) {
    const offset = matchRelativeOffset(input);
    if (!offset) return null;
    const unitMs = timeUnitMs(offset.unit);
    if (!unitMs) return null;
    deltaMs = offset.sign * offset.amount * unitMs;
    hadSec = unitMs === 1e3;
  }
  if (opts.mode !== "datetime") return { suggestion: null, detail: "time_not_allowed" };
  if (hadSec && !opts.allowS && !opts.allowMs) return { suggestion: null, detail: null };
  const { now, timezone, allowS, allowMs, min, max } = opts;
  const rawMs = now.getTime();
  const baseMs = allowMs ? rawMs : allowS || hadSec ? Math.floor(rawMs / 1e3) * 1e3 : Math.floor(rawMs / 6e4) * 6e4;
  const epochMs = baseMs + deltaMs;
  const z3 = getZonedParts(epochMs, timezone);
  const ms = new Date(epochMs).getUTCMilliseconds();
  const today = getCalendarDateInTimeZone(now, timezone);
  const suggestion = makeSuggestion(
    {
      label: formatDateTimeLabel(
        z3.year,
        z3.month,
        z3.day,
        z3.hour,
        z3.minute,
        z3.second,
        ms,
        timezone,
        allowS || hadSec,
        allowMs
      ),
      value: new Date(epochMs).toISOString(),
      score: 135,
      timezone,
      mode: "datetime",
      inferredYear: false,
      inferredMonth: false,
      inferredDay: false,
      inferredTime: false,
      ...isNow ? { hint: "now" } : {},
      ...z3,
      millisecond: ms
    },
    today,
    now
  );
  const ok = !(min !== null && max !== null && min > max) && isWithinBounds(suggestion, min, max);
  return {
    suggestion: ok ? suggestion : null,
    detail: ok ? null : "out_of_bounds",
    bounds: ok ? void 0 : getOutOfBoundsInfo([suggestion], opts)
  };
}
function parsePointInput(input, opts) {
  const normalized = normalizeInput(input || "");
  const {
    mode,
    timeFavor,
    dayFavor,
    now,
    defaultDate,
    includeDefault,
    timezone,
    order,
    allowS,
    allowMs,
    min,
    max,
    maxOpts
  } = opts;
  const inverted = min !== null && max !== null && min > max;
  const today = getCalendarDateInTimeZone(now, timezone);
  if (!normalized) {
    if (!includeDefault || inverted)
      return { suggestions: [], invalidDetail: null, invalidTimezone: null };
    const boundary = mode === "date" ? "none" : timeFavor === "end" ? "endOfDay" : "startOfDay";
    const makeDefault = (d3) => buildBoundarySuggestion(
      makeParsedDate(d3, /* @__PURE__ */ new Set(), { exY: false, exM: false, exD: false }),
      opts,
      today,
      { boundary, score: -1e3, inferredTime: true, srcTz: timezone }
    );
    let def = makeDefault(getCalendarDateInTimeZone(defaultDate, timezone));
    if (def && !isWithinBounds(def, min, max)) {
      const defVal = mode === "date" ? Date.UTC(def.year, def.month - 1, def.day) : Date.parse(def.value);
      const bound = min !== null && defVal < min ? min : max;
      if (bound !== null) {
        const bd = new Date(bound);
        const boundDate = mode === "date" ? { year: bd.getUTCFullYear(), month: bd.getUTCMonth() + 1, day: bd.getUTCDate() } : getCalendarDateInTimeZone(bd, timezone);
        const clampedDay = makeDefault(boundDate);
        if (clampedDay && isWithinBounds(clampedDay, min, max)) {
          def = clampedDay;
        } else if (mode === "datetime") {
          const z3 = getZonedParts(bound, timezone);
          const ms = bd.getUTCMilliseconds();
          def = makeSuggestion(
            {
              label: formatDateTimeLabel(
                z3.year,
                z3.month,
                z3.day,
                z3.hour,
                z3.minute,
                z3.second,
                ms,
                timezone,
                allowS,
                allowMs
              ),
              value: bd.toISOString(),
              score: -1e3,
              timezone,
              mode,
              inferredYear: true,
              inferredMonth: true,
              inferredDay: true,
              inferredTime: true,
              ...z3,
              millisecond: ms
            },
            today,
            now
          );
        } else {
          def = null;
        }
      }
    }
    return {
      suggestions: def && isWithinBounds(def, min, max) ? [def] : [],
      invalidDetail: null,
      invalidTimezone: null
    };
  }
  const iso = parseISODateTimeSuggestion(normalized, opts);
  if (iso) {
    return {
      suggestions: iso.suggestion ? [iso.suggestion] : [],
      invalidDetail: iso.detail,
      invalidTimezone: iso.detail === "dst_gap" ? timezone : null,
      bounds: iso.bounds
    };
  }
  const relTime = parseRelativeTimeSuggestion(normalized, opts);
  if (relTime) {
    return {
      suggestions: relTime.suggestion ? [relTime.suggestion] : [],
      invalidDetail: relTime.detail,
      invalidTimezone: null,
      bounds: relTime.bounds
    };
  }
  const tokens = normalized.split(" ").filter(Boolean);
  const {
    consumed: hintIndices,
    explicitBoundary,
    sourceTimezone
  } = extractExplicitDisplayHints(tokens, timezone);
  const effFavor = explicitBoundary?.startsWith("end") ? "end" : explicitBoundary?.startsWith("start") ? "start" : timeFavor;
  const timeCands = parseTimeCandidates(tokens, allowS, allowMs);
  const consumed = new Set(hintIndices);
  for (const t3 of timeCands) addTimeIndices(tokens, t3.used, consumed);
  const diag = { bad: false };
  let dateCands = parseDateCandidates(tokens, consumed, today, order, effFavor, dayFavor, diag);
  if (mode === "datetime" && !timeCands.length) {
    for (let i4 = tokens.length - 1; i4 >= 0; i4 -= 1) {
      if (consumed.has(i4)) continue;
      const t3 = normalizeToken(tokens[i4] || "");
      const h3 = toInt(t3);
      if (h3 === null || h3 > 23 || t3.length > 2) continue;
      const unusedByDates = dateCands.length > 0 && dateCands.every((dc) => !dc.used.has(i4) && (dc.exM || dc.weekday != null));
      if (!unusedByDates && dateCands.length > 0) continue;
      let nextDates = dateCands;
      if (!nextDates.length) {
        const tryConsumed = new Set(consumed);
        addTimeIndices(tokens, /* @__PURE__ */ new Set([i4]), tryConsumed);
        if (tryConsumed.size >= tokens.length) continue;
        nextDates = parseDateCandidates(tokens, tryConsumed, today, order, effFavor, dayFavor);
      }
      if (nextDates.length) {
        const parsedHours = parseTimeFields(
          t3,
          void 0,
          void 0,
          void 0,
          null,
          allowS,
          allowMs
        );
        if (parsedHours.length) {
          dateCands = nextDates;
          for (const item of parsedHours) timeCands.push({ ...item, used: /* @__PURE__ */ new Set([i4]) });
          addTimeIndices(tokens, /* @__PURE__ */ new Set([i4]), consumed);
          break;
        }
      }
    }
  }
  if (!dateCands.length && mode === "datetime" && consumed.size === tokens.length && (timeCands.length || explicitBoundary === "startOfDay" || explicitBoundary === "endOfDay")) {
    const fallbackDay = sourceTimezone !== timezone ? getCalendarDateInTimeZone(now, sourceTimezone) : today;
    dateCands = [makeParsedDate(fallbackDay, /* @__PURE__ */ new Set(), { exY: false, exM: false, exD: false })];
  }
  if (!dateCands.length) {
    const timeOnlyInDateMode = mode === "date" && consumed.size === tokens.length && (timeCands.length > 0 || explicitBoundary === "startOfDay" || explicitBoundary === "endOfDay");
    return {
      suggestions: [],
      invalidDetail: diag.bad ? "invalid_date" : timeOnlyInDateMode ? "time_not_allowed" : null,
      invalidTimezone: null
    };
  }
  const suggestions = [];
  const seen = /* @__PURE__ */ new Set();
  let sawDstGap = false;
  for (const dc of dateCands) {
    const baseUsed = /* @__PURE__ */ new Set([...dc.used, ...hintIndices]);
    const baseIgnored = Math.max(0, tokens.length - baseUsed.size);
    if (mode === "datetime" && timeCands.length) {
      for (const tc of timeCands) {
        const rawParts = {
          year: dc.year,
          month: dc.month,
          day: dc.day,
          hour: tc.hour,
          minute: tc.minute,
          second: tc.second
        };
        const res = resolveZonedDateTime(rawParts, tc.millisecond, sourceTimezone);
        if (!res.iso) {
          if (res.dstGap) sawDstGap = true;
          continue;
        }
        if (seen.has(res.iso)) continue;
        seen.add(res.iso);
        const used = new Set(baseUsed);
        addTimeIndices(tokens, tc.used, used);
        const { parts: p3, conv } = projectToTimeZone(res.iso, sourceTimezone, timezone, {
          ...rawParts,
          millisecond: tc.millisecond
        });
        const dLbl = conv ? toDateLabel(p3.year, p3.month, p3.day) : toParsedDateLabel(dc, today);
        const rel = formatRelativeHint(p3.year, p3.month, p3.day, res.iso, false, today, now, mode);
        suggestions.push(
          makeSuggestion(
            {
              timezone,
              mode,
              inferredYear: !dc.exY,
              inferredMonth: !dc.exM,
              inferredDay: !dc.exD,
              label: `${dLbl} - ${toTimeLabel(p3.hour, p3.minute, p3.second, p3.millisecond, tc.hadS, tc.hadMs)} (${timezone})`,
              hint: dc.orderTag ? `${dc.orderTag} \xB7 ${rel}` : rel,
              value: res.iso,
              score: scoreCandidate(
                dc,
                true,
                tc.assumed,
                Math.max(0, tokens.length - used.size),
                mode
              ),
              inferredTime: false,
              ...p3
            },
            today,
            now
          )
        );
      }
      continue;
    }
    const boundary = mode === "date" ? dc.boundary : explicitBoundary || (dc.boundary === "none" ? effFavor === "end" ? "endOfDay" : "startOfDay" : dc.boundary);
    const score = scoreCandidate(dc, false, false, baseIgnored, mode) + (mode === "datetime" && (boundary === "startOfYear" || boundary === "endOfYear") ? 1 : 0);
    const s3 = buildBoundarySuggestion(dc, opts, today, {
      boundary,
      score,
      inferredTime: mode === "date" || !explicitBoundary,
      srcTz: sourceTimezone
    });
    if (s3 && !seen.has(s3.value)) {
      seen.add(s3.value);
      suggestions.push(s3);
    }
  }
  const sliced = (inverted ? [] : suggestions.filter((s3) => isWithinBounds(s3, min, max))).sort(
    (a3, b2) => b2.score - a3.score || a3.year - b2.year || a3.month - b2.month || a3.day - b2.day || a3.hour - b2.hour || a3.minute - b2.minute || a3.second - b2.second || a3.millisecond - b2.millisecond || a3.label.localeCompare(b2.label)
  ).slice(0, maxOpts);
  const invalidDetail = sliced.length ? null : suggestions.length ? "out_of_bounds" : sawDstGap ? "dst_gap" : diag.bad ? "invalid_date" : null;
  return {
    suggestions: sliced,
    invalidDetail,
    invalidTimezone: invalidDetail === "dst_gap" ? sourceTimezone : null,
    bounds: invalidDetail === "out_of_bounds" ? getOutOfBoundsInfo(suggestions, opts) : void 0
  };
}
function parseDate(input, options = {}) {
  const isEmpty = !normalizeInput(input || "");
  const parsed = parsePointInput(input, resolveParserOptions(options));
  const isValid = isEmpty ? !options.required : parsed.suggestions.length > 0;
  const invalidDetail = isEmpty || isValid ? null : parsed.invalidDetail;
  return {
    suggestions: parsed.suggestions,
    isEmpty,
    isValid,
    reason: isValid ? null : isEmpty ? "empty" : "invalid",
    invalidDetail,
    error: formatInvalidDateMessage(invalidDetail, parsed.invalidTimezone, parsed.bounds)
  };
}
var GHOST_UNITS = ["minute", "hour", "day", "week", "month", "year"];
var GHOST_PLURAL_UNITS = GHOST_UNITS.map((u4) => `${u4}s`);
var GHOST_GENERAL_WORDS = [
  ...RELATIVE_DAY_KEYS,
  ...WEEKDAY_KEYS,
  ...MONTH_KEYS,
  ...WEEKDAY_DIRECTION_KEYS,
  "this",
  "from",
  "start",
  "beginning",
  "end",
  "midnight"
];
function getDateGhostCompletion(input) {
  if (!input || /\s$/.test(input)) return "";
  const m3 = input.match(/^(.*?)([a-zA-Z]+)$/);
  if (!m3) return "";
  const rawWord = m3[2] || "";
  const word = rawWord.toLowerCase();
  const prevTokens = (m3[1] || "").trim().toLowerCase().split(/\s+/).filter(Boolean);
  const prev = prevTokens[prevTokens.length - 1] || "";
  let candidates = GHOST_GENERAL_WORDS;
  let minLen = 2;
  const prevNum = prev ? parseWordOrInt(prev) : null;
  if (prevNum !== null) {
    const isDigit = /^\d+$/.test(prev);
    candidates = prevNum === 1 ? [...GHOST_UNITS, ...isDigit ? MONTH_KEYS : []] : isDigit && prevNum <= 31 ? [...GHOST_PLURAL_UNITS, ...MONTH_KEYS] : prev === "couple" ? [...GHOST_PLURAL_UNITS, "of"] : GHOST_PLURAL_UNITS;
    minLen = 1;
  } else if (/^(start|beginning|begin|end)$/.test(prev)) {
    candidates = ["of"];
    minLen = 1;
  } else if (prev === "of") {
    candidates = [
      "week",
      "month",
      "year",
      "this",
      "next",
      "last",
      ...word.length > 1 ? MONTH_KEYS : []
    ];
    minLen = 1;
  } else if (getDirectionOffset(prev) !== null && prev !== "current") {
    candidates = [...WEEKDAY_KEYS, "week", "month", "year"];
  } else if (/^(seconds?|secs?|minutes?|mins?|hours?|hrs?|days?|weeks?|months?|years?)$/.test(prev)) {
    candidates = ["ago", "from"];
    minLen = 1;
  } else if (prev === "from") {
    candidates = ["now", "today"];
    minLen = 1;
  }
  if (word.length < minLen || candidates.includes(word)) return "";
  let best = "";
  for (const c3 of candidates) {
    if (c3.startsWith(word) && c3 !== word && (!best || c3.length < best.length)) best = c3;
  }
  if (!best) return "";
  const tail = best.slice(word.length);
  return rawWord.length > 1 && rawWord === rawWord.toUpperCase() ? tail.toUpperCase() : tail;
}
function isoToDisplayLabel(value, options = {}) {
  if (!value) return "";
  const mode = options.mode || "date";
  const timezone = resolveTimezone(options.timezone);
  if (mode === "datetime" && Number.isNaN(Date.parse(value))) return "";
  const p3 = isoToCalendarParts(value, mode, timezone);
  if (!p3) return "";
  if (options.labelFormatter) return options.labelFormatter({ ...p3, timezone, mode });
  return mode === "date" ? toDateLabel(p3.year, p3.month, p3.day) : formatDateTimeLabel(
    p3.year,
    p3.month,
    p3.day,
    p3.hour,
    p3.minute,
    p3.second,
    p3.millisecond,
    timezone,
    Boolean(options.allowSeconds),
    Boolean(options.allowMilliseconds)
  );
}

// lib/PreactDatefield.jsx
var Portal = ({ parent, children, rootElementRef }) => {
  const target = parent ?? (typeof document !== "undefined" ? document.body : null);
  const [inherited, setInherited] = h2(
    /** @type {{ dir: string | null, colorScheme: string | null }} */
    {
      dir: null,
      colorScheme: null
    }
  );
  y2(() => {
    if (rootElementRef?.current && target && typeof window !== "undefined") {
      const rootStyle = window.getComputedStyle(rootElementRef.current);
      const targetStyle = window.getComputedStyle(target);
      setInherited({
        dir: rootStyle.direction !== targetStyle.direction ? rootStyle.direction : null,
        colorScheme: rootStyle.colorScheme && rootStyle.colorScheme !== targetStyle.colorScheme ? rootStyle.colorScheme : null
      });
    }
  }, [rootElementRef, target]);
  if (!target) return null;
  const needsWrap = Boolean(inherited.dir || inherited.colorScheme);
  return $2(
    needsWrap ? /* @__PURE__ */ u3(
      "div",
      {
        dir: (
          /** @type {"auto" | "rtl" | "ltr" | undefined} */
          inherited.dir || void 0
        ),
        style: {
          ...inherited.dir ? { direction: inherited.dir } : null,
          ...inherited.colorScheme ? { colorScheme: inherited.colorScheme } : null
        },
        children
      }
    ) : children,
    target
  );
};
var CalendarModalDialog = ({ dialogRef, theme, onClose, children }) => {
  _2(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const scroller = (
      /** @type {HTMLElement} */
      document.scrollingElement || document.documentElement
    );
    const prevOverflow = scroller.style.overflow;
    scroller.style.overflow = "hidden";
    if (typeof dialog.showModal === "function" && !dialog.open) {
      dialog.showModal();
    }
    return () => {
      scroller.style.overflow = prevOverflow;
      if (typeof dialog.close === "function" && dialog.open) dialog.close();
    };
  }, [dialogRef]);
  return (
    // biome-ignore lint/a11y/useKeyWithClickEvents: Escape is handled via dialog cancel event and PreactCalendar
    /* @__PURE__ */ u3(
      "dialog",
      {
        ref: dialogRef,
        className: cx(
          "PreactDatefield-calendarModal",
          theme !== "inherit" && `PreactDatefield--${theme}`
        ),
        "aria-label": "Choose date",
        onCancel: (e3) => {
          e3.preventDefault();
          onClose();
        },
        onClick: (e3) => {
          if (e3.target === e3.currentTarget) onClose();
        },
        children
      }
    )
  );
};
function attachPopover(anchor, popper, { offset = 0, matchWidth = false } = {}) {
  const s3 = popper.style;
  const isRtl = window.getComputedStyle(anchor).direction === "rtl";
  s3.position = "fixed";
  s3.inset = "auto";
  s3.margin = "0";
  const reset = () => {
    s3.position = "";
    s3.inset = "";
    s3.top = "";
    s3.left = "";
    s3.right = "";
    s3.margin = "";
    s3.minWidth = "";
  };
  if (typeof CSS !== "undefined" && typeof CSS.supports === "function" && CSS.supports("anchor-name", "--a") && CSS.supports("position-try-fallbacks", "flip-block")) {
    const name = `--pdf-${anchor.id.replace(/[^a-zA-Z0-9_-]/g, "_")}`;
    anchor.style.setProperty("anchor-name", name);
    s3.setProperty("position-anchor", name);
    s3.top = "anchor(bottom)";
    if (offset) s3.marginTop = `${offset}px`;
    if (isRtl) s3.right = "anchor(right)";
    else s3.left = "anchor(left)";
    s3.setProperty("position-try-fallbacks", "flip-block, flip-inline, flip-block flip-inline");
    if (matchWidth) s3.minWidth = "anchor-size(width)";
    return () => {
      anchor.style.removeProperty("anchor-name");
      s3.removeProperty("position-anchor");
      s3.removeProperty("position-try-fallbacks");
      reset();
    };
  }
  const update = () => {
    const ar = anchor.getBoundingClientRect();
    if (matchWidth && ar.width) s3.minWidth = `${ar.width}px`;
    const pr = popper.getBoundingClientRect();
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const flipY = ar.bottom + offset + pr.height > vh && ar.top - offset - pr.height >= 0;
    const top = flipY ? ar.top - offset - pr.height : ar.bottom + offset;
    const rawLeft = isRtl ? ar.right - pr.width : ar.left;
    const left = vw > 0 ? Math.max(8, Math.min(rawLeft, vw - pr.width - 8)) : rawLeft;
    s3.top = `${Math.max(0, top)}px`;
    s3.left = `${left}px`;
  };
  update();
  const ro = typeof ResizeObserver === "function" ? new ResizeObserver(update) : null;
  ro?.observe(popper);
  window.addEventListener("scroll", update, true);
  window.addEventListener("resize", update);
  return () => {
    ro?.disconnect();
    window.removeEventListener("scroll", update, true);
    window.removeEventListener("resize", update);
    reset();
  };
}
var preventMouseDown = (e3) => e3.preventDefault();
var isUnambiguousMatch = (list) => {
  const s3 = list[0];
  return list.length === 1 && Boolean(s3 && !s3.inferredYear && !s3.inferredMonth && !s3.inferredDay);
};
var NAV_KEY_METHOD = {
  ArrowDown: "navigateDown",
  ArrowUp: "navigateUp",
  PageDown: "navigatePageDown",
  PageUp: "navigatePageUp",
  Home: "navigateToFirst",
  End: "navigateToLast"
};
var PreactDatefield = ({
  id: idProp,
  name,
  className = "",
  value,
  onChange,
  onBlur: onBlurProp,
  mode = "date",
  timeFavor = "start",
  dayFavor = "past",
  timezone: timezoneProp,
  dateOrder = "auto",
  locale: localeProp,
  allowSeconds = false,
  allowMilliseconds = false,
  minValue,
  maxValue,
  labelFormatter,
  placeholder = "",
  required = false,
  disabled = false,
  formSubmitCompatible = false,
  theme = "inherit",
  tray = "auto",
  trayBreakpoint = "768px",
  trayLabel: trayLabelProp,
  showClearButton = false,
  quickPicks,
  portal,
  rootElementProps,
  inputProps = {},
  maxSuggestions = 10,
  showCalendar = true,
  calendar: calendarProp,
  firstDayOfWeek
}) => {
  const CalendarComponent = showCalendar ? calendarProp || PreactCalendar : null;
  const timezone = resolveTimezone(timezoneProp);
  const locale = resolveLocale(localeProp);
  const resolvedTimeFavor = (
    /** @type {DateBoundaryPreference} */
    timeFavor === "end" ? "end" : "start"
  );
  const autoId = g2();
  const id = idProp || autoId;
  const [inputValue, setInputValue] = h2("");
  const [getIsDropdownOpen, setIsDropdownOpen] = useLive(false);
  const [getIsCalendarOpen, setIsCalendarOpen] = useLive(false);
  const [getIsFocused, setIsFocused] = useLive(false);
  const [getIsTrayOpen, setIsTrayOpen] = useLive(false);
  const [announcement, setAnnouncement] = h2("");
  const [isInvalid, setIsInvalid] = h2(false);
  const [activeDescendantValue, setActiveDescendantValue] = h2("");
  const [trayLabel, setTrayLabel] = h2(trayLabelProp || "");
  const [listboxLabelId, setListboxLabelId] = h2("");
  const [trayActiveInputValue, setTrayActiveInputValue] = h2("");
  const optionsListboxRef = A2(
    /** @type {OptionsListboxRef | null} */
    null
  );
  const inputRef = A2(
    /** @type {HTMLInputElement | null} */
    null
  );
  const rootElementRef = A2(
    /** @type {HTMLDivElement | null} */
    null
  );
  const dropdownPopperRef = A2(
    /** @type {HTMLElement | null} */
    null
  );
  const calendarPopperRef = A2(
    /** @type {HTMLDivElement | null} */
    null
  );
  const calendarDialogRef = A2(
    /** @type {HTMLDialogElement | null} */
    null
  );
  const announceTimerRef = A2(
    /** @type {ReturnType<typeof setTimeout> | null} */
    null
  );
  const suppressFocusOpenRef = A2(false);
  const previousValidValueRef = A2(value || "");
  const lastCommittedRef = A2({ value: value || "", label: "" });
  const setValidity = (msg) => {
    inputRef.current?.setCustomValidity(msg);
    setIsInvalid(Boolean(msg));
  };
  const announce = (msg) => {
    if (announceTimerRef.current) {
      clearTimeout(announceTimerRef.current);
      announceTimerRef.current = null;
    }
    setAnnouncement(msg);
    if (msg) {
      announceTimerRef.current = setTimeout(() => {
        setAnnouncement("");
        announceTimerRef.current = null;
      }, 1500);
    }
  };
  y2(
    () => () => {
      if (announceTimerRef.current) clearTimeout(announceTimerRef.current);
    },
    []
  );
  y2(() => {
    previousValidValueRef.current = value || "";
    if (!value) lastCommittedRef.current = { value: "", label: "" };
    if (value || !required) {
      inputRef.current?.setCustomValidity("");
      setIsInvalid(false);
    }
  }, [value, required]);
  const [isMobileScreen, setIsMobileScreen] = h2(
    () => tray === "auto" && typeof window !== "undefined" && typeof window.matchMedia === "function" && window.matchMedia(`(max-width: ${trayBreakpoint})`).matches
  );
  y2(() => {
    if (tray !== "auto" || typeof window === "undefined" || typeof window.matchMedia !== "function") {
      return;
    }
    const mq = window.matchMedia(`(max-width: ${trayBreakpoint})`);
    setIsMobileScreen(mq.matches);
    const onMatch = (e3) => setIsMobileScreen(e3.matches);
    mq.addEventListener("change", onMatch);
    return () => mq.removeEventListener("change", onMatch);
  }, [tray, trayBreakpoint]);
  const shouldUseTray = tray === true || tray === "auto" && isMobileScreen;
  const activeInputValue = getIsTrayOpen() ? trayActiveInputValue : inputValue;
  const labelOptions = T2(
    () => ({ mode, timezone, allowSeconds, allowMilliseconds, labelFormatter }),
    [mode, timezone, allowSeconds, allowMilliseconds, labelFormatter]
  );
  const displayLabel = T2(() => isoToDisplayLabel(value, labelOptions), [value, labelOptions]);
  const parserOptions = T2(
    () => ({
      mode,
      timeFavor: resolvedTimeFavor,
      dayFavor,
      timezone,
      dateOrder,
      locale,
      allowSeconds,
      allowMilliseconds,
      minValue,
      maxValue,
      maxOptions: maxSuggestions
    }),
    [
      mode,
      resolvedTimeFavor,
      dayFavor,
      timezone,
      dateOrder,
      locale,
      allowSeconds,
      allowMilliseconds,
      minValue,
      maxValue,
      maxSuggestions
    ]
  );
  const effectivePlaceholder = placeholder || (mode === "datetime" ? 'Try "Mar 6 5pm", "tomorrow 9am", "6:30pm"' : 'Try "Mar 6", "tomorrow", "next Friday"');
  const parsed = T2(
    () => parseDate(activeInputValue, parserOptions),
    [activeInputValue, parserOptions]
  );
  const resolvedQuickPicks = T2(() => {
    if (activeInputValue.trim() || !quickPicks?.length) return null;
    const qpOpts = { ...parserOptions, includeDefaultOption: false, maxOptions: 1 };
    const seen = /* @__PURE__ */ new Set();
    const pickedSuggestions = [];
    const pickedOptions = [];
    for (const item of quickPicks) {
      const raw = typeof item === "string" ? item : item?.value;
      if (!raw?.trim()) continue;
      const match = parseDate(raw, qpOpts).suggestions[0];
      if (!match || seen.has(match.value)) continue;
      seen.add(match.value);
      const formatted = labelFormatter ? labelFormatter(match) : match.label;
      const customLabel = typeof item === "string" ? "" : item.label || "";
      const customHint = typeof item === "string" ? void 0 : item.hint;
      pickedSuggestions.push(match);
      pickedOptions.push({
        label: customLabel || formatted,
        hint: customHint !== void 0 ? customHint : customLabel ? formatted : match.hint,
        value: match.value
      });
      if (pickedOptions.length >= maxSuggestions) break;
    }
    return pickedOptions.length ? { suggestions: pickedSuggestions, options: pickedOptions } : null;
  }, [activeInputValue, quickPicks, parserOptions, labelFormatter, maxSuggestions]);
  const suggestions = resolvedQuickPicks ? resolvedQuickPicks.suggestions : parsed.suggestions;
  const filteredOptions = T2(
    () => resolvedQuickPicks ? resolvedQuickPicks.options : suggestions.map((s3) => ({
      label: labelFormatter ? labelFormatter(s3) : s3.label,
      hint: s3.hint,
      value: s3.value
    })),
    [resolvedQuickPicks, suggestions, labelFormatter]
  );
  const hasEditedInput = Boolean(inputValue.trim() && inputValue !== displayLabel);
  const ghostTail = T2(
    () => shouldUseTray || !getIsFocused() || !hasEditedInput ? "" : getDateGhostCompletion(inputValue),
    [shouldUseTray, getIsFocused, hasEditedInput, inputValue]
  );
  const [isGhostOverflowing, setIsGhostOverflowing] = h2(false);
  _2(() => {
    const el = inputRef.current;
    if (!ghostTail || !inputValue || !el) {
      setIsGhostOverflowing(false);
      return;
    }
    setIsGhostOverflowing(el.scrollWidth > el.clientWidth + 1 || el.scrollLeft > 0);
  }, [ghostTail, inputValue]);
  const visibleGhostTail = isGhostOverflowing ? "" : ghostTail;
  const noOptionsFound = parsed.error || "No dates found";
  _2(() => {
    const el = typeof document !== "undefined" ? inputRef.current : null;
    const labelledBy = el?.getAttribute("aria-labelledby") || "";
    const forLabel = el?.id ? document.querySelector(`label[for="${el.id}"]`) : null;
    const wrapLabel = el?.closest("label") || null;
    const labelEl = labelledBy && document.getElementById(labelledBy) || forLabel || wrapLabel;
    setListboxLabelId(labelledBy || labelEl?.id || "");
    if (trayLabelProp) {
      setTrayLabel(trayLabelProp);
      return;
    }
    if (!el) return;
    const label = labelEl?.textContent || el.getAttribute("aria-label") || el.getAttribute("title") || "";
    setTrayLabel(label.trim());
  }, [trayLabelProp]);
  const isListOpen = shouldUseTray ? getIsTrayOpen() : getIsDropdownOpen();
  const closeDropdown = () => {
    setIsDropdownOpen(false);
    optionsListboxRef.current?.clearActiveDescendant();
  };
  _2(() => {
    if (shouldUseTray || !rootElementRef.current) return;
    if (getIsDropdownOpen() && dropdownPopperRef.current) {
      return attachPopover(rootElementRef.current, dropdownPopperRef.current, {
        offset: 2,
        matchWidth: true
      });
    }
    if (getIsCalendarOpen() && CalendarComponent && calendarPopperRef.current) {
      return attachPopover(rootElementRef.current, calendarPopperRef.current, { offset: 4 });
    }
  }, [getIsDropdownOpen, getIsCalendarOpen, CalendarComponent, shouldUseTray]);
  const finalizeInputRef = A2(() => {
  });
  y2(() => {
    if (!getIsCalendarOpen() || !CalendarComponent || shouldUseTray) return;
    const onOutside = (e3) => {
      const t3 = (
        /** @type {Node | null} */
        e3.target
      );
      if (t3 && !rootElementRef.current?.contains(t3) && !calendarPopperRef.current?.contains(t3)) {
        setIsCalendarOpen(false);
        finalizeInputRef.current();
      }
    };
    document.addEventListener("mousedown", onOutside);
    document.addEventListener("focusin", onOutside);
    return () => {
      document.removeEventListener("mousedown", onOutside);
      document.removeEventListener("focusin", onOutside);
    };
  }, [getIsCalendarOpen, CalendarComponent, shouldUseTray, setIsCalendarOpen]);
  const clearCommitted = () => {
    previousValidValueRef.current = "";
    lastCommittedRef.current = { value: "", label: "" };
    setInputValue("");
  };
  const commitValue = (nextValue, fallbackLabel = nextValue, alwaysNotify = true) => {
    const canonicalLabel = isoToDisplayLabel(nextValue, labelOptions) || fallbackLabel;
    previousValidValueRef.current = nextValue;
    lastCommittedRef.current = { value: nextValue, label: canonicalLabel };
    setInputValue(canonicalLabel);
    if (inputRef.current) inputRef.current.value = canonicalLabel;
    setValidity("");
    announce(`Selected ${canonicalLabel}`);
    if (alwaysNotify || nextValue !== value) onChange(nextValue);
  };
  const handleOptionSelect = (selectedValue) => {
    const match = suggestions.find((s3) => s3.value === selectedValue);
    const fallback = match ? labelFormatter ? labelFormatter(match) : match.label : selectedValue;
    commitValue(selectedValue, fallback, true);
    closeDropdown();
  };
  const openTray = () => {
    if (!shouldUseTray) return;
    setTrayActiveInputValue(displayLabel);
    setIsTrayOpen(true);
    setIsDropdownOpen(false);
  };
  const closeTray = () => {
    setIsTrayOpen(false);
    setTrayActiveInputValue("");
    suppressFocusOpenRef.current = true;
    inputRef.current?.focus();
  };
  const applyEditedInput = (next, moveCaret = false) => {
    lastCommittedRef.current = { value: "", label: "" };
    setValidity("");
    setInputValue(next);
    if (moveCaret && inputRef.current) {
      inputRef.current.value = next;
      inputRef.current.setSelectionRange(next.length, next.length);
    }
    setIsDropdownOpen(true);
  };
  const handleInputChange = (e3) => {
    if (shouldUseTray) {
      e3.preventDefault();
      openTray();
      return;
    }
    applyEditedInput(e3.currentTarget.value);
  };
  const acceptGhostCompletion = () => {
    if (!visibleGhostTail) return false;
    applyEditedInput(inputValue + visibleGhostTail, true);
    return true;
  };
  const handleInputFocus = () => {
    setIsFocused(true);
    if (suppressFocusOpenRef.current) {
      suppressFocusOpenRef.current = false;
      return;
    }
    if (getIsCalendarOpen()) setIsCalendarOpen(false);
    if (shouldUseTray) {
      openTray();
    } else {
      if (value) inputRef.current?.select();
      setIsDropdownOpen(true);
    }
  };
  const finalizeInput = () => {
    const wasFocused = getIsFocused();
    setIsFocused(false);
    closeDropdown();
    const input = inputRef.current;
    const text = input?.value?.trim() || "";
    if (!text) {
      clearCommitted();
      if (value !== "") onChange("");
      setValidity(required ? "Please select a date" : "");
    } else if (text === displayLabel || lastCommittedRef.current.value && text === lastCommittedRef.current.label) {
      setValidity("");
    } else {
      const res = text === activeInputValue.trim() ? parsed : parseDate(text, parserOptions);
      const best = isUnambiguousMatch(res.suggestions) && !getDateGhostCompletion(text) ? res.suggestions[0] : null;
      if (best) {
        commitValue(best.value, labelFormatter ? labelFormatter(best) : best.label, false);
      } else if (previousValidValueRef.current) {
        const prevLabel = isoToDisplayLabel(previousValidValueRef.current, labelOptions);
        setInputValue(prevLabel);
        setValidity("");
        announce(
          res.suggestions.length ? `Reverted to ${prevLabel}` : `Invalid date, reverted to ${prevLabel}`
        );
      } else {
        setInputValue("");
        if (value !== "") onChange("");
        setValidity(
          required ? res.error || (res.suggestions.length ? "Please select a date" : "Please enter a valid date") : ""
        );
        announce(
          res.suggestions.length ? "Date not selected, cleared" : `${res.error || "Invalid date"}, cleared`
        );
      }
    }
    if (wasFocused && onBlurProp && input) onBlurProp(new FocusEvent("blur"));
  };
  finalizeInputRef.current = finalizeInput;
  const handleInputBlur = () => {
    if (getIsTrayOpen() || getIsCalendarOpen()) return;
    finalizeInput();
  };
  const handleKeyDown = (e3, isTray = false) => {
    if (shouldUseTray && !isTray) {
      if (e3.key === "Enter" || e3.key === " " || e3.key === "ArrowDown") {
        e3.preventDefault();
        openTray();
      }
      return;
    }
    const navMethod = NAV_KEY_METHOD[e3.key];
    if (navMethod) {
      const isHomeEnd = e3.key === "Home" || e3.key === "End";
      const isEmpty = !(isTray ? trayActiveInputValue : inputValue);
      if (isHomeEnd && (!e3.ctrlKey && !isEmpty || !isTray && !getIsDropdownOpen())) return;
      e3.preventDefault();
      if (!isTray && !isHomeEnd) setIsDropdownOpen(true);
      optionsListboxRef.current?.[navMethod]();
      return;
    }
    if (!isTray && e3.key === "ArrowRight") {
      const input = inputRef.current;
      if (visibleGhostTail && input && input.selectionStart === inputValue.length && input.selectionEnd === inputValue.length) {
        e3.preventDefault();
        acceptGhostCompletion();
      }
    } else if (e3.key === "Enter") {
      if (isTray) {
        e3.preventDefault();
        if (!optionsListboxRef.current?.selectActive() && !trayActiveInputValue.trim()) {
          clearCommitted();
          if (value !== "") onChange("");
          closeTray();
        }
      } else if (getIsDropdownOpen()) {
        e3.preventDefault();
        optionsListboxRef.current?.selectActive();
      }
    } else if (e3.key === "Escape") {
      if (isTray) {
        e3.preventDefault();
        e3.stopPropagation();
        closeTray();
      } else if (getIsDropdownOpen()) {
        e3.preventDefault();
        e3.stopPropagation();
        setInputValue(displayLabel);
        closeDropdown();
      }
    }
  };
  const closeCalendar = (restoreFocus = true) => {
    if (calendarDialogRef.current?.open && typeof calendarDialogRef.current.close === "function") {
      calendarDialogRef.current.close();
    }
    setIsCalendarOpen(false);
    if (restoreFocus && inputRef.current) {
      suppressFocusOpenRef.current = true;
      inputRef.current.focus();
    } else {
      finalizeInput();
    }
  };
  const handleCalendarToggle = (e3) => {
    e3.stopPropagation();
    if (disabled || !CalendarComponent) return;
    if (getIsCalendarOpen()) {
      closeCalendar(true);
    } else {
      closeDropdown();
      if (getIsTrayOpen()) setIsTrayOpen(false);
      setIsCalendarOpen(true);
    }
  };
  const openOrToggleList = (toggle) => {
    if (disabled) return;
    if (getIsCalendarOpen()) setIsCalendarOpen(false);
    if (shouldUseTray) {
      if (toggle && getIsTrayOpen()) closeTray();
      else openTray();
    } else if (toggle && getIsDropdownOpen()) {
      closeDropdown();
    } else {
      if (document.activeElement !== inputRef.current) inputRef.current?.focus();
      setIsDropdownOpen(true);
    }
  };
  const handleClearValue = (e3) => {
    e3.stopPropagation();
    clearCommitted();
    onChange("");
    announce("Date cleared");
    setValidity(required ? "Please select a date" : "");
    if (inputRef.current && document.activeElement !== inputRef.current) {
      suppressFocusOpenRef.current = true;
      inputRef.current.focus();
    }
  };
  _2(() => {
    if (!getIsFocused()) setInputValue(displayLabel);
  }, [displayLabel, getIsFocused]);
  const activeDescendantId = activeDescendantValue ? `${id}-option-${toHTMLId(activeDescendantValue)}` : void 0;
  const listboxLabelledBy = shouldUseTray ? trayLabel ? `${id}-tray-label` : void 0 : listboxLabelId || void 0;
  const listboxAriaLabel = listboxLabelledBy ? void 0 : trayLabel || "Date suggestions";
  const optionsListbox = /* @__PURE__ */ u3(
    OptionsListbox_default,
    {
      ref: optionsListboxRef,
      id,
      filteredOptions,
      selectedValue: value || "",
      onOptionSelect: handleOptionSelect,
      onActiveDescendantChange: setActiveDescendantValue,
      onClose: shouldUseTray ? closeTray : closeDropdown,
      noOptionsFound,
      isError: Boolean(parsed.error),
      theme,
      isOpen: isListOpen,
      shouldUseTray,
      ariaLabelledBy: listboxLabelledBy,
      ariaLabel: listboxAriaLabel,
      setDropdownRef: (el) => {
        dropdownPopperRef.current = el;
      }
    }
  );
  const calendarElement = CalendarComponent && getIsCalendarOpen() ? /* @__PURE__ */ u3(
    CalendarComponent,
    {
      id,
      mode,
      value: value || "",
      onChange: (next) => commitValue(next, next, true),
      onClose: () => closeCalendar(true),
      timeFavor: resolvedTimeFavor,
      timezone,
      locale,
      firstDayOfWeek,
      allowSeconds,
      minValue,
      maxValue,
      theme,
      autoFocus: true,
      showCloseButton: shouldUseTray,
      inNativeDialog: shouldUseTray
    }
  ) : null;
  return /* @__PURE__ */ u3(
    "div",
    {
      className: cx(
        className,
        "PreactDatefield",
        disabled && "PreactDatefield--disabled",
        theme !== "inherit" && `PreactDatefield--${theme}`
      ),
      onClick: () => openOrToggleList(false),
      id: `${id}-root`,
      ref: rootElementRef,
      ...rootElementProps,
      children: [
        /* @__PURE__ */ u3("div", { className: "PreactDatefield-srOnly", "aria-live": "polite", "aria-atomic": "true", children: announcement }),
        /* @__PURE__ */ u3(
          "div",
          {
            className: cx("PreactDatefield-field", disabled && "PreactDatefield-field--disabled"),
            onMouseDown: (e3) => {
              if (!disabled && e3.target !== inputRef.current) e3.preventDefault();
            },
            children: [
              /* @__PURE__ */ u3("div", { className: "PreactDatefield-inputWrap", children: [
                /* @__PURE__ */ u3(
                  "input",
                  {
                    id,
                    ref: inputRef,
                    type: "text",
                    value: inputValue,
                    placeholder: !shouldUseTray && getIsDropdownOpen() ? effectivePlaceholder : displayLabel || effectivePlaceholder,
                    onChange: handleInputChange,
                    onKeyDown: handleKeyDown,
                    onFocus: handleInputFocus,
                    onBlur: handleInputBlur,
                    className: cx("PreactDatefield-input", disabled && "PreactDatefield-input--disabled"),
                    role: "combobox",
                    "aria-autocomplete": shouldUseTray ? void 0 : "list",
                    "aria-expanded": shouldUseTray ? getIsTrayOpen() : getIsDropdownOpen(),
                    "aria-haspopup": shouldUseTray ? "dialog" : "listbox",
                    "aria-controls": shouldUseTray ? `${id}-tray-modal` : `${id}-options-listbox`,
                    "aria-activedescendant": shouldUseTray ? void 0 : activeDescendantId,
                    "aria-invalid": isInvalid || hasEditedInput && Boolean(parsed.error) ? "true" : void 0,
                    readOnly: shouldUseTray,
                    inputMode: shouldUseTray ? "none" : void 0,
                    autocomplete: "off",
                    disabled,
                    required: required && !value,
                    ...inputProps
                  }
                ),
                visibleGhostTail ? /* @__PURE__ */ u3("span", { className: "PreactDatefield-ghost", "aria-hidden": "true", children: [
                  /* @__PURE__ */ u3("span", { className: "PreactDatefield-ghostTyped", children: inputValue }),
                  /* @__PURE__ */ u3("span", { className: "PreactDatefield-ghostTail", children: visibleGhostTail })
                ] }) : null
              ] }),
              !disabled && showClearButton && value ? /* @__PURE__ */ u3(
                "button",
                {
                  type: "button",
                  className: "PreactDatefield-clearButton",
                  "aria-label": "Clear date",
                  onMouseDown: preventMouseDown,
                  onClick: handleClearValue,
                  children: /* @__PURE__ */ u3("span", { "aria-hidden": "true", children: "\u2715" })
                }
              ) : null,
              CalendarComponent ? /* @__PURE__ */ u3(
                CalendarButton,
                {
                  disabled,
                  className: getIsCalendarOpen() ? "PreactDatefield-calendarButton--open" : void 0,
                  "aria-expanded": getIsCalendarOpen(),
                  "aria-haspopup": "dialog",
                  "aria-controls": `${id}-calendar`,
                  onMouseDown: preventMouseDown,
                  onClick: handleCalendarToggle
                }
              ) : null,
              /* @__PURE__ */ u3(
                "button",
                {
                  type: "button",
                  tabIndex: -1,
                  "aria-hidden": "true",
                  disabled,
                  className: "PreactDatefield-chevronButton",
                  onMouseDown: preventMouseDown,
                  onClick: (e3) => {
                    e3.stopPropagation();
                    openOrToggleList(true);
                  },
                  children: /* @__PURE__ */ u3(
                    "svg",
                    {
                      className: cx("PreactDatefield-chevron", isListOpen && "PreactDatefield-chevron--open"),
                      viewBox: "0 0 24 24",
                      width: "24",
                      height: "24",
                      "aria-hidden": "true",
                      children: /* @__PURE__ */ u3("path", { d: "M7 10l5 5 5-5z" })
                    }
                  )
                }
              ),
              formSubmitCompatible ? /* @__PURE__ */ u3("input", { type: "hidden", name, value: value || "" }) : null
            ]
          }
        ),
        /* @__PURE__ */ u3(Portal, { parent: portal, rootElementRef, children: /* @__PURE__ */ u3(k, { children: [
          shouldUseTray ? /* @__PURE__ */ u3(
            TraySearchList_default,
            {
              id,
              isOpen: getIsTrayOpen(),
              onClose: closeTray,
              trayLabel,
              theme,
              placeholder: effectivePlaceholder,
              value: trayActiveInputValue,
              onInputChange: setTrayActiveInputValue,
              onKeyDown: (e3) => handleKeyDown(e3, true),
              onOpenCalendar: CalendarComponent ? () => {
                if (disabled) return;
                setIsTrayOpen(false);
                setTrayActiveInputValue("");
                setIsCalendarOpen(true);
              } : void 0,
              activeDescendantId,
              isInvalid: Boolean(parsed.error),
              children: optionsListbox
            }
          ) : optionsListbox,
          calendarElement ? shouldUseTray ? /* @__PURE__ */ u3(
            CalendarModalDialog,
            {
              dialogRef: calendarDialogRef,
              theme,
              onClose: () => closeCalendar(true),
              children: calendarElement
            }
          ) : /* @__PURE__ */ u3("div", { ref: calendarPopperRef, className: "PreactDatefield-calendarPopper", children: calendarElement }) : null
        ] }) })
      ]
    }
  );
};
var PreactDatefield_default = PreactDatefield;
//# sourceMappingURL=PreactDatefield.js.map
