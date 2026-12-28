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
  buildDateRangeSuggestions: () => buildDateRangeSuggestions,
  buildDateSuggestions: () => buildDateSuggestions,
  default: () => PreactDatefield_default,
  getDateGhostCompletion: () => getDateGhostCompletion,
  isoToDisplayLabel: () => isoToDisplayLabel,
  validateDateInput: () => validateDateInput
});
module.exports = __toCommonJS(PreactDatefield_exports);

// node_modules/@popperjs/core/lib/enums.js
var top = "top";
var bottom = "bottom";
var right = "right";
var left = "left";
var auto = "auto";
var basePlacements = [top, bottom, right, left];
var start = "start";
var end = "end";
var clippingParents = "clippingParents";
var viewport = "viewport";
var popper = "popper";
var reference = "reference";
var variationPlacements = /* @__PURE__ */ basePlacements.reduce(function(acc, placement) {
  return acc.concat([placement + "-" + start, placement + "-" + end]);
}, []);
var placements = /* @__PURE__ */ [].concat(basePlacements, [auto]).reduce(function(acc, placement) {
  return acc.concat([placement, placement + "-" + start, placement + "-" + end]);
}, []);
var beforeRead = "beforeRead";
var read = "read";
var afterRead = "afterRead";
var beforeMain = "beforeMain";
var main = "main";
var afterMain = "afterMain";
var beforeWrite = "beforeWrite";
var write = "write";
var afterWrite = "afterWrite";
var modifierPhases = [beforeRead, read, afterRead, beforeMain, main, afterMain, beforeWrite, write, afterWrite];

// node_modules/@popperjs/core/lib/dom-utils/getNodeName.js
function getNodeName(element) {
  return element ? (element.nodeName || "").toLowerCase() : null;
}

// node_modules/@popperjs/core/lib/dom-utils/getWindow.js
function getWindow(node) {
  if (node == null) {
    return window;
  }
  if (node.toString() !== "[object Window]") {
    var ownerDocument = node.ownerDocument;
    return ownerDocument ? ownerDocument.defaultView || window : window;
  }
  return node;
}

// node_modules/@popperjs/core/lib/dom-utils/instanceOf.js
function isElement(node) {
  var OwnElement = getWindow(node).Element;
  return node instanceof OwnElement || node instanceof Element;
}
function isHTMLElement(node) {
  var OwnElement = getWindow(node).HTMLElement;
  return node instanceof OwnElement || node instanceof HTMLElement;
}
function isShadowRoot(node) {
  if (typeof ShadowRoot === "undefined") {
    return false;
  }
  var OwnElement = getWindow(node).ShadowRoot;
  return node instanceof OwnElement || node instanceof ShadowRoot;
}

// node_modules/@popperjs/core/lib/modifiers/applyStyles.js
function applyStyles(_ref) {
  var state = _ref.state;
  Object.keys(state.elements).forEach(function(name) {
    var style = state.styles[name] || {};
    var attributes = state.attributes[name] || {};
    var element = state.elements[name];
    if (!isHTMLElement(element) || !getNodeName(element)) {
      return;
    }
    Object.assign(element.style, style);
    Object.keys(attributes).forEach(function(name2) {
      var value = attributes[name2];
      if (value === false) {
        element.removeAttribute(name2);
      } else {
        element.setAttribute(name2, value === true ? "" : value);
      }
    });
  });
}
function effect(_ref2) {
  var state = _ref2.state;
  var initialStyles = {
    popper: {
      position: state.options.strategy,
      left: "0",
      top: "0",
      margin: "0"
    },
    arrow: {
      position: "absolute"
    },
    reference: {}
  };
  Object.assign(state.elements.popper.style, initialStyles.popper);
  state.styles = initialStyles;
  if (state.elements.arrow) {
    Object.assign(state.elements.arrow.style, initialStyles.arrow);
  }
  return function() {
    Object.keys(state.elements).forEach(function(name) {
      var element = state.elements[name];
      var attributes = state.attributes[name] || {};
      var styleProperties = Object.keys(state.styles.hasOwnProperty(name) ? state.styles[name] : initialStyles[name]);
      var style = styleProperties.reduce(function(style2, property) {
        style2[property] = "";
        return style2;
      }, {});
      if (!isHTMLElement(element) || !getNodeName(element)) {
        return;
      }
      Object.assign(element.style, style);
      Object.keys(attributes).forEach(function(attribute) {
        element.removeAttribute(attribute);
      });
    });
  };
}
var applyStyles_default = {
  name: "applyStyles",
  enabled: true,
  phase: "write",
  fn: applyStyles,
  effect,
  requires: ["computeStyles"]
};

// node_modules/@popperjs/core/lib/utils/getBasePlacement.js
function getBasePlacement(placement) {
  return placement.split("-")[0];
}

// node_modules/@popperjs/core/lib/utils/math.js
var max = Math.max;
var min = Math.min;
var round = Math.round;

// node_modules/@popperjs/core/lib/utils/userAgent.js
function getUAString() {
  var uaData = navigator.userAgentData;
  if (uaData != null && uaData.brands && Array.isArray(uaData.brands)) {
    return uaData.brands.map(function(item) {
      return item.brand + "/" + item.version;
    }).join(" ");
  }
  return navigator.userAgent;
}

// node_modules/@popperjs/core/lib/dom-utils/isLayoutViewport.js
function isLayoutViewport() {
  return !/^((?!chrome|android).)*safari/i.test(getUAString());
}

// node_modules/@popperjs/core/lib/dom-utils/getBoundingClientRect.js
function getBoundingClientRect(element, includeScale, isFixedStrategy) {
  if (includeScale === void 0) {
    includeScale = false;
  }
  if (isFixedStrategy === void 0) {
    isFixedStrategy = false;
  }
  var clientRect = element.getBoundingClientRect();
  var scaleX = 1;
  var scaleY = 1;
  if (includeScale && isHTMLElement(element)) {
    scaleX = element.offsetWidth > 0 ? round(clientRect.width) / element.offsetWidth || 1 : 1;
    scaleY = element.offsetHeight > 0 ? round(clientRect.height) / element.offsetHeight || 1 : 1;
  }
  var _ref = isElement(element) ? getWindow(element) : window, visualViewport = _ref.visualViewport;
  var addVisualOffsets = !isLayoutViewport() && isFixedStrategy;
  var x3 = (clientRect.left + (addVisualOffsets && visualViewport ? visualViewport.offsetLeft : 0)) / scaleX;
  var y3 = (clientRect.top + (addVisualOffsets && visualViewport ? visualViewport.offsetTop : 0)) / scaleY;
  var width = clientRect.width / scaleX;
  var height = clientRect.height / scaleY;
  return {
    width,
    height,
    top: y3,
    right: x3 + width,
    bottom: y3 + height,
    left: x3,
    x: x3,
    y: y3
  };
}

// node_modules/@popperjs/core/lib/dom-utils/getLayoutRect.js
function getLayoutRect(element) {
  var clientRect = getBoundingClientRect(element);
  var width = element.offsetWidth;
  var height = element.offsetHeight;
  if (Math.abs(clientRect.width - width) <= 1) {
    width = clientRect.width;
  }
  if (Math.abs(clientRect.height - height) <= 1) {
    height = clientRect.height;
  }
  return {
    x: element.offsetLeft,
    y: element.offsetTop,
    width,
    height
  };
}

// node_modules/@popperjs/core/lib/dom-utils/contains.js
function contains(parent, child) {
  var rootNode = child.getRootNode && child.getRootNode();
  if (parent.contains(child)) {
    return true;
  } else if (rootNode && isShadowRoot(rootNode)) {
    var next = child;
    do {
      if (next && parent.isSameNode(next)) {
        return true;
      }
      next = next.parentNode || next.host;
    } while (next);
  }
  return false;
}

// node_modules/@popperjs/core/lib/dom-utils/getComputedStyle.js
function getComputedStyle(element) {
  return getWindow(element).getComputedStyle(element);
}

// node_modules/@popperjs/core/lib/dom-utils/isTableElement.js
function isTableElement(element) {
  return ["table", "td", "th"].indexOf(getNodeName(element)) >= 0;
}

// node_modules/@popperjs/core/lib/dom-utils/getDocumentElement.js
function getDocumentElement(element) {
  return ((isElement(element) ? element.ownerDocument : (
    // $FlowFixMe[prop-missing]
    element.document
  )) || window.document).documentElement;
}

// node_modules/@popperjs/core/lib/dom-utils/getParentNode.js
function getParentNode(element) {
  if (getNodeName(element) === "html") {
    return element;
  }
  return (
    // this is a quicker (but less type safe) way to save quite some bytes from the bundle
    // $FlowFixMe[incompatible-return]
    // $FlowFixMe[prop-missing]
    element.assignedSlot || // step into the shadow DOM of the parent of a slotted node
    element.parentNode || // DOM Element detected
    (isShadowRoot(element) ? element.host : null) || // ShadowRoot detected
    // $FlowFixMe[incompatible-call]: HTMLElement is a Node
    getDocumentElement(element)
  );
}

// node_modules/@popperjs/core/lib/dom-utils/getOffsetParent.js
function getTrueOffsetParent(element) {
  if (!isHTMLElement(element) || // https://github.com/popperjs/popper-core/issues/837
  getComputedStyle(element).position === "fixed") {
    return null;
  }
  return element.offsetParent;
}
function getContainingBlock(element) {
  var isFirefox = /firefox/i.test(getUAString());
  var isIE = /Trident/i.test(getUAString());
  if (isIE && isHTMLElement(element)) {
    var elementCss = getComputedStyle(element);
    if (elementCss.position === "fixed") {
      return null;
    }
  }
  var currentNode = getParentNode(element);
  if (isShadowRoot(currentNode)) {
    currentNode = currentNode.host;
  }
  while (isHTMLElement(currentNode) && ["html", "body"].indexOf(getNodeName(currentNode)) < 0) {
    var css = getComputedStyle(currentNode);
    if (css.transform !== "none" || css.perspective !== "none" || css.contain === "paint" || ["transform", "perspective"].indexOf(css.willChange) !== -1 || isFirefox && css.willChange === "filter" || isFirefox && css.filter && css.filter !== "none") {
      return currentNode;
    } else {
      currentNode = currentNode.parentNode;
    }
  }
  return null;
}
function getOffsetParent(element) {
  var window2 = getWindow(element);
  var offsetParent = getTrueOffsetParent(element);
  while (offsetParent && isTableElement(offsetParent) && getComputedStyle(offsetParent).position === "static") {
    offsetParent = getTrueOffsetParent(offsetParent);
  }
  if (offsetParent && (getNodeName(offsetParent) === "html" || getNodeName(offsetParent) === "body" && getComputedStyle(offsetParent).position === "static")) {
    return window2;
  }
  return offsetParent || getContainingBlock(element) || window2;
}

// node_modules/@popperjs/core/lib/utils/getMainAxisFromPlacement.js
function getMainAxisFromPlacement(placement) {
  return ["top", "bottom"].indexOf(placement) >= 0 ? "x" : "y";
}

// node_modules/@popperjs/core/lib/utils/within.js
function within(min2, value, max2) {
  return max(min2, min(value, max2));
}
function withinMaxClamp(min2, value, max2) {
  var v3 = within(min2, value, max2);
  return v3 > max2 ? max2 : v3;
}

// node_modules/@popperjs/core/lib/utils/getFreshSideObject.js
function getFreshSideObject() {
  return {
    top: 0,
    right: 0,
    bottom: 0,
    left: 0
  };
}

// node_modules/@popperjs/core/lib/utils/mergePaddingObject.js
function mergePaddingObject(paddingObject) {
  return Object.assign({}, getFreshSideObject(), paddingObject);
}

// node_modules/@popperjs/core/lib/utils/expandToHashMap.js
function expandToHashMap(value, keys) {
  return keys.reduce(function(hashMap, key) {
    hashMap[key] = value;
    return hashMap;
  }, {});
}

// node_modules/@popperjs/core/lib/modifiers/arrow.js
var toPaddingObject = function toPaddingObject2(padding, state) {
  padding = typeof padding === "function" ? padding(Object.assign({}, state.rects, {
    placement: state.placement
  })) : padding;
  return mergePaddingObject(typeof padding !== "number" ? padding : expandToHashMap(padding, basePlacements));
};
function arrow(_ref) {
  var _state$modifiersData$;
  var state = _ref.state, name = _ref.name, options = _ref.options;
  var arrowElement = state.elements.arrow;
  var popperOffsets2 = state.modifiersData.popperOffsets;
  var basePlacement = getBasePlacement(state.placement);
  var axis = getMainAxisFromPlacement(basePlacement);
  var isVertical = [left, right].indexOf(basePlacement) >= 0;
  var len = isVertical ? "height" : "width";
  if (!arrowElement || !popperOffsets2) {
    return;
  }
  var paddingObject = toPaddingObject(options.padding, state);
  var arrowRect = getLayoutRect(arrowElement);
  var minProp = axis === "y" ? top : left;
  var maxProp = axis === "y" ? bottom : right;
  var endDiff = state.rects.reference[len] + state.rects.reference[axis] - popperOffsets2[axis] - state.rects.popper[len];
  var startDiff = popperOffsets2[axis] - state.rects.reference[axis];
  var arrowOffsetParent = getOffsetParent(arrowElement);
  var clientSize = arrowOffsetParent ? axis === "y" ? arrowOffsetParent.clientHeight || 0 : arrowOffsetParent.clientWidth || 0 : 0;
  var centerToReference = endDiff / 2 - startDiff / 2;
  var min2 = paddingObject[minProp];
  var max2 = clientSize - arrowRect[len] - paddingObject[maxProp];
  var center = clientSize / 2 - arrowRect[len] / 2 + centerToReference;
  var offset2 = within(min2, center, max2);
  var axisProp = axis;
  state.modifiersData[name] = (_state$modifiersData$ = {}, _state$modifiersData$[axisProp] = offset2, _state$modifiersData$.centerOffset = offset2 - center, _state$modifiersData$);
}
function effect2(_ref2) {
  var state = _ref2.state, options = _ref2.options;
  var _options$element = options.element, arrowElement = _options$element === void 0 ? "[data-popper-arrow]" : _options$element;
  if (arrowElement == null) {
    return;
  }
  if (typeof arrowElement === "string") {
    arrowElement = state.elements.popper.querySelector(arrowElement);
    if (!arrowElement) {
      return;
    }
  }
  if (!contains(state.elements.popper, arrowElement)) {
    return;
  }
  state.elements.arrow = arrowElement;
}
var arrow_default = {
  name: "arrow",
  enabled: true,
  phase: "main",
  fn: arrow,
  effect: effect2,
  requires: ["popperOffsets"],
  requiresIfExists: ["preventOverflow"]
};

// node_modules/@popperjs/core/lib/utils/getVariation.js
function getVariation(placement) {
  return placement.split("-")[1];
}

// node_modules/@popperjs/core/lib/modifiers/computeStyles.js
var unsetSides = {
  top: "auto",
  right: "auto",
  bottom: "auto",
  left: "auto"
};
function roundOffsetsByDPR(_ref, win) {
  var x3 = _ref.x, y3 = _ref.y;
  var dpr = win.devicePixelRatio || 1;
  return {
    x: round(x3 * dpr) / dpr || 0,
    y: round(y3 * dpr) / dpr || 0
  };
}
function mapToStyles(_ref2) {
  var _Object$assign2;
  var popper2 = _ref2.popper, popperRect = _ref2.popperRect, placement = _ref2.placement, variation = _ref2.variation, offsets = _ref2.offsets, position = _ref2.position, gpuAcceleration = _ref2.gpuAcceleration, adaptive = _ref2.adaptive, roundOffsets = _ref2.roundOffsets, isFixed = _ref2.isFixed;
  var _offsets$x = offsets.x, x3 = _offsets$x === void 0 ? 0 : _offsets$x, _offsets$y = offsets.y, y3 = _offsets$y === void 0 ? 0 : _offsets$y;
  var _ref3 = typeof roundOffsets === "function" ? roundOffsets({
    x: x3,
    y: y3
  }) : {
    x: x3,
    y: y3
  };
  x3 = _ref3.x;
  y3 = _ref3.y;
  var hasX = offsets.hasOwnProperty("x");
  var hasY = offsets.hasOwnProperty("y");
  var sideX = left;
  var sideY = top;
  var win = window;
  if (adaptive) {
    var offsetParent = getOffsetParent(popper2);
    var heightProp = "clientHeight";
    var widthProp = "clientWidth";
    if (offsetParent === getWindow(popper2)) {
      offsetParent = getDocumentElement(popper2);
      if (getComputedStyle(offsetParent).position !== "static" && position === "absolute") {
        heightProp = "scrollHeight";
        widthProp = "scrollWidth";
      }
    }
    offsetParent = offsetParent;
    if (placement === top || (placement === left || placement === right) && variation === end) {
      sideY = bottom;
      var offsetY = isFixed && offsetParent === win && win.visualViewport ? win.visualViewport.height : (
        // $FlowFixMe[prop-missing]
        offsetParent[heightProp]
      );
      y3 -= offsetY - popperRect.height;
      y3 *= gpuAcceleration ? 1 : -1;
    }
    if (placement === left || (placement === top || placement === bottom) && variation === end) {
      sideX = right;
      var offsetX = isFixed && offsetParent === win && win.visualViewport ? win.visualViewport.width : (
        // $FlowFixMe[prop-missing]
        offsetParent[widthProp]
      );
      x3 -= offsetX - popperRect.width;
      x3 *= gpuAcceleration ? 1 : -1;
    }
  }
  var commonStyles = Object.assign({
    position
  }, adaptive && unsetSides);
  var _ref4 = roundOffsets === true ? roundOffsetsByDPR({
    x: x3,
    y: y3
  }, getWindow(popper2)) : {
    x: x3,
    y: y3
  };
  x3 = _ref4.x;
  y3 = _ref4.y;
  if (gpuAcceleration) {
    var _Object$assign;
    return Object.assign({}, commonStyles, (_Object$assign = {}, _Object$assign[sideY] = hasY ? "0" : "", _Object$assign[sideX] = hasX ? "0" : "", _Object$assign.transform = (win.devicePixelRatio || 1) <= 1 ? "translate(" + x3 + "px, " + y3 + "px)" : "translate3d(" + x3 + "px, " + y3 + "px, 0)", _Object$assign));
  }
  return Object.assign({}, commonStyles, (_Object$assign2 = {}, _Object$assign2[sideY] = hasY ? y3 + "px" : "", _Object$assign2[sideX] = hasX ? x3 + "px" : "", _Object$assign2.transform = "", _Object$assign2));
}
function computeStyles(_ref5) {
  var state = _ref5.state, options = _ref5.options;
  var _options$gpuAccelerat = options.gpuAcceleration, gpuAcceleration = _options$gpuAccelerat === void 0 ? true : _options$gpuAccelerat, _options$adaptive = options.adaptive, adaptive = _options$adaptive === void 0 ? true : _options$adaptive, _options$roundOffsets = options.roundOffsets, roundOffsets = _options$roundOffsets === void 0 ? true : _options$roundOffsets;
  var commonStyles = {
    placement: getBasePlacement(state.placement),
    variation: getVariation(state.placement),
    popper: state.elements.popper,
    popperRect: state.rects.popper,
    gpuAcceleration,
    isFixed: state.options.strategy === "fixed"
  };
  if (state.modifiersData.popperOffsets != null) {
    state.styles.popper = Object.assign({}, state.styles.popper, mapToStyles(Object.assign({}, commonStyles, {
      offsets: state.modifiersData.popperOffsets,
      position: state.options.strategy,
      adaptive,
      roundOffsets
    })));
  }
  if (state.modifiersData.arrow != null) {
    state.styles.arrow = Object.assign({}, state.styles.arrow, mapToStyles(Object.assign({}, commonStyles, {
      offsets: state.modifiersData.arrow,
      position: "absolute",
      adaptive: false,
      roundOffsets
    })));
  }
  state.attributes.popper = Object.assign({}, state.attributes.popper, {
    "data-popper-placement": state.placement
  });
}
var computeStyles_default = {
  name: "computeStyles",
  enabled: true,
  phase: "beforeWrite",
  fn: computeStyles,
  data: {}
};

// node_modules/@popperjs/core/lib/modifiers/eventListeners.js
var passive = {
  passive: true
};
function effect3(_ref) {
  var state = _ref.state, instance = _ref.instance, options = _ref.options;
  var _options$scroll = options.scroll, scroll = _options$scroll === void 0 ? true : _options$scroll, _options$resize = options.resize, resize = _options$resize === void 0 ? true : _options$resize;
  var window2 = getWindow(state.elements.popper);
  var scrollParents = [].concat(state.scrollParents.reference, state.scrollParents.popper);
  if (scroll) {
    scrollParents.forEach(function(scrollParent) {
      scrollParent.addEventListener("scroll", instance.update, passive);
    });
  }
  if (resize) {
    window2.addEventListener("resize", instance.update, passive);
  }
  return function() {
    if (scroll) {
      scrollParents.forEach(function(scrollParent) {
        scrollParent.removeEventListener("scroll", instance.update, passive);
      });
    }
    if (resize) {
      window2.removeEventListener("resize", instance.update, passive);
    }
  };
}
var eventListeners_default = {
  name: "eventListeners",
  enabled: true,
  phase: "write",
  fn: function fn() {
  },
  effect: effect3,
  data: {}
};

// node_modules/@popperjs/core/lib/utils/getOppositePlacement.js
var hash = {
  left: "right",
  right: "left",
  bottom: "top",
  top: "bottom"
};
function getOppositePlacement(placement) {
  return placement.replace(/left|right|bottom|top/g, function(matched) {
    return hash[matched];
  });
}

// node_modules/@popperjs/core/lib/utils/getOppositeVariationPlacement.js
var hash2 = {
  start: "end",
  end: "start"
};
function getOppositeVariationPlacement(placement) {
  return placement.replace(/start|end/g, function(matched) {
    return hash2[matched];
  });
}

// node_modules/@popperjs/core/lib/dom-utils/getWindowScroll.js
function getWindowScroll(node) {
  var win = getWindow(node);
  var scrollLeft = win.pageXOffset;
  var scrollTop = win.pageYOffset;
  return {
    scrollLeft,
    scrollTop
  };
}

// node_modules/@popperjs/core/lib/dom-utils/getWindowScrollBarX.js
function getWindowScrollBarX(element) {
  return getBoundingClientRect(getDocumentElement(element)).left + getWindowScroll(element).scrollLeft;
}

// node_modules/@popperjs/core/lib/dom-utils/getViewportRect.js
function getViewportRect(element, strategy) {
  var win = getWindow(element);
  var html = getDocumentElement(element);
  var visualViewport = win.visualViewport;
  var width = html.clientWidth;
  var height = html.clientHeight;
  var x3 = 0;
  var y3 = 0;
  if (visualViewport) {
    width = visualViewport.width;
    height = visualViewport.height;
    var layoutViewport = isLayoutViewport();
    if (layoutViewport || !layoutViewport && strategy === "fixed") {
      x3 = visualViewport.offsetLeft;
      y3 = visualViewport.offsetTop;
    }
  }
  return {
    width,
    height,
    x: x3 + getWindowScrollBarX(element),
    y: y3
  };
}

// node_modules/@popperjs/core/lib/dom-utils/getDocumentRect.js
function getDocumentRect(element) {
  var _element$ownerDocumen;
  var html = getDocumentElement(element);
  var winScroll = getWindowScroll(element);
  var body = (_element$ownerDocumen = element.ownerDocument) == null ? void 0 : _element$ownerDocumen.body;
  var width = max(html.scrollWidth, html.clientWidth, body ? body.scrollWidth : 0, body ? body.clientWidth : 0);
  var height = max(html.scrollHeight, html.clientHeight, body ? body.scrollHeight : 0, body ? body.clientHeight : 0);
  var x3 = -winScroll.scrollLeft + getWindowScrollBarX(element);
  var y3 = -winScroll.scrollTop;
  if (getComputedStyle(body || html).direction === "rtl") {
    x3 += max(html.clientWidth, body ? body.clientWidth : 0) - width;
  }
  return {
    width,
    height,
    x: x3,
    y: y3
  };
}

// node_modules/@popperjs/core/lib/dom-utils/isScrollParent.js
function isScrollParent(element) {
  var _getComputedStyle = getComputedStyle(element), overflow = _getComputedStyle.overflow, overflowX = _getComputedStyle.overflowX, overflowY = _getComputedStyle.overflowY;
  return /auto|scroll|overlay|hidden/.test(overflow + overflowY + overflowX);
}

// node_modules/@popperjs/core/lib/dom-utils/getScrollParent.js
function getScrollParent(node) {
  if (["html", "body", "#document"].indexOf(getNodeName(node)) >= 0) {
    return node.ownerDocument.body;
  }
  if (isHTMLElement(node) && isScrollParent(node)) {
    return node;
  }
  return getScrollParent(getParentNode(node));
}

// node_modules/@popperjs/core/lib/dom-utils/listScrollParents.js
function listScrollParents(element, list) {
  var _element$ownerDocumen;
  if (list === void 0) {
    list = [];
  }
  var scrollParent = getScrollParent(element);
  var isBody = scrollParent === ((_element$ownerDocumen = element.ownerDocument) == null ? void 0 : _element$ownerDocumen.body);
  var win = getWindow(scrollParent);
  var target = isBody ? [win].concat(win.visualViewport || [], isScrollParent(scrollParent) ? scrollParent : []) : scrollParent;
  var updatedList = list.concat(target);
  return isBody ? updatedList : (
    // $FlowFixMe[incompatible-call]: isBody tells us target will be an HTMLElement here
    updatedList.concat(listScrollParents(getParentNode(target)))
  );
}

// node_modules/@popperjs/core/lib/utils/rectToClientRect.js
function rectToClientRect(rect) {
  return Object.assign({}, rect, {
    left: rect.x,
    top: rect.y,
    right: rect.x + rect.width,
    bottom: rect.y + rect.height
  });
}

// node_modules/@popperjs/core/lib/dom-utils/getClippingRect.js
function getInnerBoundingClientRect(element, strategy) {
  var rect = getBoundingClientRect(element, false, strategy === "fixed");
  rect.top = rect.top + element.clientTop;
  rect.left = rect.left + element.clientLeft;
  rect.bottom = rect.top + element.clientHeight;
  rect.right = rect.left + element.clientWidth;
  rect.width = element.clientWidth;
  rect.height = element.clientHeight;
  rect.x = rect.left;
  rect.y = rect.top;
  return rect;
}
function getClientRectFromMixedType(element, clippingParent, strategy) {
  return clippingParent === viewport ? rectToClientRect(getViewportRect(element, strategy)) : isElement(clippingParent) ? getInnerBoundingClientRect(clippingParent, strategy) : rectToClientRect(getDocumentRect(getDocumentElement(element)));
}
function getClippingParents(element) {
  var clippingParents2 = listScrollParents(getParentNode(element));
  var canEscapeClipping = ["absolute", "fixed"].indexOf(getComputedStyle(element).position) >= 0;
  var clipperElement = canEscapeClipping && isHTMLElement(element) ? getOffsetParent(element) : element;
  if (!isElement(clipperElement)) {
    return [];
  }
  return clippingParents2.filter(function(clippingParent) {
    return isElement(clippingParent) && contains(clippingParent, clipperElement) && getNodeName(clippingParent) !== "body";
  });
}
function getClippingRect(element, boundary, rootBoundary, strategy) {
  var mainClippingParents = boundary === "clippingParents" ? getClippingParents(element) : [].concat(boundary);
  var clippingParents2 = [].concat(mainClippingParents, [rootBoundary]);
  var firstClippingParent = clippingParents2[0];
  var clippingRect = clippingParents2.reduce(function(accRect, clippingParent) {
    var rect = getClientRectFromMixedType(element, clippingParent, strategy);
    accRect.top = max(rect.top, accRect.top);
    accRect.right = min(rect.right, accRect.right);
    accRect.bottom = min(rect.bottom, accRect.bottom);
    accRect.left = max(rect.left, accRect.left);
    return accRect;
  }, getClientRectFromMixedType(element, firstClippingParent, strategy));
  clippingRect.width = clippingRect.right - clippingRect.left;
  clippingRect.height = clippingRect.bottom - clippingRect.top;
  clippingRect.x = clippingRect.left;
  clippingRect.y = clippingRect.top;
  return clippingRect;
}

// node_modules/@popperjs/core/lib/utils/computeOffsets.js
function computeOffsets(_ref) {
  var reference2 = _ref.reference, element = _ref.element, placement = _ref.placement;
  var basePlacement = placement ? getBasePlacement(placement) : null;
  var variation = placement ? getVariation(placement) : null;
  var commonX = reference2.x + reference2.width / 2 - element.width / 2;
  var commonY = reference2.y + reference2.height / 2 - element.height / 2;
  var offsets;
  switch (basePlacement) {
    case top:
      offsets = {
        x: commonX,
        y: reference2.y - element.height
      };
      break;
    case bottom:
      offsets = {
        x: commonX,
        y: reference2.y + reference2.height
      };
      break;
    case right:
      offsets = {
        x: reference2.x + reference2.width,
        y: commonY
      };
      break;
    case left:
      offsets = {
        x: reference2.x - element.width,
        y: commonY
      };
      break;
    default:
      offsets = {
        x: reference2.x,
        y: reference2.y
      };
  }
  var mainAxis = basePlacement ? getMainAxisFromPlacement(basePlacement) : null;
  if (mainAxis != null) {
    var len = mainAxis === "y" ? "height" : "width";
    switch (variation) {
      case start:
        offsets[mainAxis] = offsets[mainAxis] - (reference2[len] / 2 - element[len] / 2);
        break;
      case end:
        offsets[mainAxis] = offsets[mainAxis] + (reference2[len] / 2 - element[len] / 2);
        break;
      default:
    }
  }
  return offsets;
}

// node_modules/@popperjs/core/lib/utils/detectOverflow.js
function detectOverflow(state, options) {
  if (options === void 0) {
    options = {};
  }
  var _options = options, _options$placement = _options.placement, placement = _options$placement === void 0 ? state.placement : _options$placement, _options$strategy = _options.strategy, strategy = _options$strategy === void 0 ? state.strategy : _options$strategy, _options$boundary = _options.boundary, boundary = _options$boundary === void 0 ? clippingParents : _options$boundary, _options$rootBoundary = _options.rootBoundary, rootBoundary = _options$rootBoundary === void 0 ? viewport : _options$rootBoundary, _options$elementConte = _options.elementContext, elementContext = _options$elementConte === void 0 ? popper : _options$elementConte, _options$altBoundary = _options.altBoundary, altBoundary = _options$altBoundary === void 0 ? false : _options$altBoundary, _options$padding = _options.padding, padding = _options$padding === void 0 ? 0 : _options$padding;
  var paddingObject = mergePaddingObject(typeof padding !== "number" ? padding : expandToHashMap(padding, basePlacements));
  var altContext = elementContext === popper ? reference : popper;
  var popperRect = state.rects.popper;
  var element = state.elements[altBoundary ? altContext : elementContext];
  var clippingClientRect = getClippingRect(isElement(element) ? element : element.contextElement || getDocumentElement(state.elements.popper), boundary, rootBoundary, strategy);
  var referenceClientRect = getBoundingClientRect(state.elements.reference);
  var popperOffsets2 = computeOffsets({
    reference: referenceClientRect,
    element: popperRect,
    strategy: "absolute",
    placement
  });
  var popperClientRect = rectToClientRect(Object.assign({}, popperRect, popperOffsets2));
  var elementClientRect = elementContext === popper ? popperClientRect : referenceClientRect;
  var overflowOffsets = {
    top: clippingClientRect.top - elementClientRect.top + paddingObject.top,
    bottom: elementClientRect.bottom - clippingClientRect.bottom + paddingObject.bottom,
    left: clippingClientRect.left - elementClientRect.left + paddingObject.left,
    right: elementClientRect.right - clippingClientRect.right + paddingObject.right
  };
  var offsetData = state.modifiersData.offset;
  if (elementContext === popper && offsetData) {
    var offset2 = offsetData[placement];
    Object.keys(overflowOffsets).forEach(function(key) {
      var multiply = [right, bottom].indexOf(key) >= 0 ? 1 : -1;
      var axis = [top, bottom].indexOf(key) >= 0 ? "y" : "x";
      overflowOffsets[key] += offset2[axis] * multiply;
    });
  }
  return overflowOffsets;
}

// node_modules/@popperjs/core/lib/utils/computeAutoPlacement.js
function computeAutoPlacement(state, options) {
  if (options === void 0) {
    options = {};
  }
  var _options = options, placement = _options.placement, boundary = _options.boundary, rootBoundary = _options.rootBoundary, padding = _options.padding, flipVariations = _options.flipVariations, _options$allowedAutoP = _options.allowedAutoPlacements, allowedAutoPlacements = _options$allowedAutoP === void 0 ? placements : _options$allowedAutoP;
  var variation = getVariation(placement);
  var placements2 = variation ? flipVariations ? variationPlacements : variationPlacements.filter(function(placement2) {
    return getVariation(placement2) === variation;
  }) : basePlacements;
  var allowedPlacements = placements2.filter(function(placement2) {
    return allowedAutoPlacements.indexOf(placement2) >= 0;
  });
  if (allowedPlacements.length === 0) {
    allowedPlacements = placements2;
  }
  var overflows = allowedPlacements.reduce(function(acc, placement2) {
    acc[placement2] = detectOverflow(state, {
      placement: placement2,
      boundary,
      rootBoundary,
      padding
    })[getBasePlacement(placement2)];
    return acc;
  }, {});
  return Object.keys(overflows).sort(function(a3, b2) {
    return overflows[a3] - overflows[b2];
  });
}

// node_modules/@popperjs/core/lib/modifiers/flip.js
function getExpandedFallbackPlacements(placement) {
  if (getBasePlacement(placement) === auto) {
    return [];
  }
  var oppositePlacement = getOppositePlacement(placement);
  return [getOppositeVariationPlacement(placement), oppositePlacement, getOppositeVariationPlacement(oppositePlacement)];
}
function flip(_ref) {
  var state = _ref.state, options = _ref.options, name = _ref.name;
  if (state.modifiersData[name]._skip) {
    return;
  }
  var _options$mainAxis = options.mainAxis, checkMainAxis = _options$mainAxis === void 0 ? true : _options$mainAxis, _options$altAxis = options.altAxis, checkAltAxis = _options$altAxis === void 0 ? true : _options$altAxis, specifiedFallbackPlacements = options.fallbackPlacements, padding = options.padding, boundary = options.boundary, rootBoundary = options.rootBoundary, altBoundary = options.altBoundary, _options$flipVariatio = options.flipVariations, flipVariations = _options$flipVariatio === void 0 ? true : _options$flipVariatio, allowedAutoPlacements = options.allowedAutoPlacements;
  var preferredPlacement = state.options.placement;
  var basePlacement = getBasePlacement(preferredPlacement);
  var isBasePlacement = basePlacement === preferredPlacement;
  var fallbackPlacements = specifiedFallbackPlacements || (isBasePlacement || !flipVariations ? [getOppositePlacement(preferredPlacement)] : getExpandedFallbackPlacements(preferredPlacement));
  var placements2 = [preferredPlacement].concat(fallbackPlacements).reduce(function(acc, placement2) {
    return acc.concat(getBasePlacement(placement2) === auto ? computeAutoPlacement(state, {
      placement: placement2,
      boundary,
      rootBoundary,
      padding,
      flipVariations,
      allowedAutoPlacements
    }) : placement2);
  }, []);
  var referenceRect = state.rects.reference;
  var popperRect = state.rects.popper;
  var checksMap = /* @__PURE__ */ new Map();
  var makeFallbackChecks = true;
  var firstFittingPlacement = placements2[0];
  for (var i4 = 0; i4 < placements2.length; i4++) {
    var placement = placements2[i4];
    var _basePlacement = getBasePlacement(placement);
    var isStartVariation = getVariation(placement) === start;
    var isVertical = [top, bottom].indexOf(_basePlacement) >= 0;
    var len = isVertical ? "width" : "height";
    var overflow = detectOverflow(state, {
      placement,
      boundary,
      rootBoundary,
      altBoundary,
      padding
    });
    var mainVariationSide = isVertical ? isStartVariation ? right : left : isStartVariation ? bottom : top;
    if (referenceRect[len] > popperRect[len]) {
      mainVariationSide = getOppositePlacement(mainVariationSide);
    }
    var altVariationSide = getOppositePlacement(mainVariationSide);
    var checks = [];
    if (checkMainAxis) {
      checks.push(overflow[_basePlacement] <= 0);
    }
    if (checkAltAxis) {
      checks.push(overflow[mainVariationSide] <= 0, overflow[altVariationSide] <= 0);
    }
    if (checks.every(function(check) {
      return check;
    })) {
      firstFittingPlacement = placement;
      makeFallbackChecks = false;
      break;
    }
    checksMap.set(placement, checks);
  }
  if (makeFallbackChecks) {
    var numberOfChecks = flipVariations ? 3 : 1;
    var _loop = function _loop2(_i2) {
      var fittingPlacement = placements2.find(function(placement2) {
        var checks2 = checksMap.get(placement2);
        if (checks2) {
          return checks2.slice(0, _i2).every(function(check) {
            return check;
          });
        }
      });
      if (fittingPlacement) {
        firstFittingPlacement = fittingPlacement;
        return "break";
      }
    };
    for (var _i = numberOfChecks; _i > 0; _i--) {
      var _ret = _loop(_i);
      if (_ret === "break") break;
    }
  }
  if (state.placement !== firstFittingPlacement) {
    state.modifiersData[name]._skip = true;
    state.placement = firstFittingPlacement;
    state.reset = true;
  }
}
var flip_default = {
  name: "flip",
  enabled: true,
  phase: "main",
  fn: flip,
  requiresIfExists: ["offset"],
  data: {
    _skip: false
  }
};

// node_modules/@popperjs/core/lib/modifiers/hide.js
function getSideOffsets(overflow, rect, preventedOffsets) {
  if (preventedOffsets === void 0) {
    preventedOffsets = {
      x: 0,
      y: 0
    };
  }
  return {
    top: overflow.top - rect.height - preventedOffsets.y,
    right: overflow.right - rect.width + preventedOffsets.x,
    bottom: overflow.bottom - rect.height + preventedOffsets.y,
    left: overflow.left - rect.width - preventedOffsets.x
  };
}
function isAnySideFullyClipped(overflow) {
  return [top, right, bottom, left].some(function(side) {
    return overflow[side] >= 0;
  });
}
function hide(_ref) {
  var state = _ref.state, name = _ref.name;
  var referenceRect = state.rects.reference;
  var popperRect = state.rects.popper;
  var preventedOffsets = state.modifiersData.preventOverflow;
  var referenceOverflow = detectOverflow(state, {
    elementContext: "reference"
  });
  var popperAltOverflow = detectOverflow(state, {
    altBoundary: true
  });
  var referenceClippingOffsets = getSideOffsets(referenceOverflow, referenceRect);
  var popperEscapeOffsets = getSideOffsets(popperAltOverflow, popperRect, preventedOffsets);
  var isReferenceHidden = isAnySideFullyClipped(referenceClippingOffsets);
  var hasPopperEscaped = isAnySideFullyClipped(popperEscapeOffsets);
  state.modifiersData[name] = {
    referenceClippingOffsets,
    popperEscapeOffsets,
    isReferenceHidden,
    hasPopperEscaped
  };
  state.attributes.popper = Object.assign({}, state.attributes.popper, {
    "data-popper-reference-hidden": isReferenceHidden,
    "data-popper-escaped": hasPopperEscaped
  });
}
var hide_default = {
  name: "hide",
  enabled: true,
  phase: "main",
  requiresIfExists: ["preventOverflow"],
  fn: hide
};

// node_modules/@popperjs/core/lib/modifiers/offset.js
function distanceAndSkiddingToXY(placement, rects, offset2) {
  var basePlacement = getBasePlacement(placement);
  var invertDistance = [left, top].indexOf(basePlacement) >= 0 ? -1 : 1;
  var _ref = typeof offset2 === "function" ? offset2(Object.assign({}, rects, {
    placement
  })) : offset2, skidding = _ref[0], distance = _ref[1];
  skidding = skidding || 0;
  distance = (distance || 0) * invertDistance;
  return [left, right].indexOf(basePlacement) >= 0 ? {
    x: distance,
    y: skidding
  } : {
    x: skidding,
    y: distance
  };
}
function offset(_ref2) {
  var state = _ref2.state, options = _ref2.options, name = _ref2.name;
  var _options$offset = options.offset, offset2 = _options$offset === void 0 ? [0, 0] : _options$offset;
  var data = placements.reduce(function(acc, placement) {
    acc[placement] = distanceAndSkiddingToXY(placement, state.rects, offset2);
    return acc;
  }, {});
  var _data$state$placement = data[state.placement], x3 = _data$state$placement.x, y3 = _data$state$placement.y;
  if (state.modifiersData.popperOffsets != null) {
    state.modifiersData.popperOffsets.x += x3;
    state.modifiersData.popperOffsets.y += y3;
  }
  state.modifiersData[name] = data;
}
var offset_default = {
  name: "offset",
  enabled: true,
  phase: "main",
  requires: ["popperOffsets"],
  fn: offset
};

// node_modules/@popperjs/core/lib/modifiers/popperOffsets.js
function popperOffsets(_ref) {
  var state = _ref.state, name = _ref.name;
  state.modifiersData[name] = computeOffsets({
    reference: state.rects.reference,
    element: state.rects.popper,
    strategy: "absolute",
    placement: state.placement
  });
}
var popperOffsets_default = {
  name: "popperOffsets",
  enabled: true,
  phase: "read",
  fn: popperOffsets,
  data: {}
};

// node_modules/@popperjs/core/lib/utils/getAltAxis.js
function getAltAxis(axis) {
  return axis === "x" ? "y" : "x";
}

// node_modules/@popperjs/core/lib/modifiers/preventOverflow.js
function preventOverflow(_ref) {
  var state = _ref.state, options = _ref.options, name = _ref.name;
  var _options$mainAxis = options.mainAxis, checkMainAxis = _options$mainAxis === void 0 ? true : _options$mainAxis, _options$altAxis = options.altAxis, checkAltAxis = _options$altAxis === void 0 ? false : _options$altAxis, boundary = options.boundary, rootBoundary = options.rootBoundary, altBoundary = options.altBoundary, padding = options.padding, _options$tether = options.tether, tether = _options$tether === void 0 ? true : _options$tether, _options$tetherOffset = options.tetherOffset, tetherOffset = _options$tetherOffset === void 0 ? 0 : _options$tetherOffset;
  var overflow = detectOverflow(state, {
    boundary,
    rootBoundary,
    padding,
    altBoundary
  });
  var basePlacement = getBasePlacement(state.placement);
  var variation = getVariation(state.placement);
  var isBasePlacement = !variation;
  var mainAxis = getMainAxisFromPlacement(basePlacement);
  var altAxis = getAltAxis(mainAxis);
  var popperOffsets2 = state.modifiersData.popperOffsets;
  var referenceRect = state.rects.reference;
  var popperRect = state.rects.popper;
  var tetherOffsetValue = typeof tetherOffset === "function" ? tetherOffset(Object.assign({}, state.rects, {
    placement: state.placement
  })) : tetherOffset;
  var normalizedTetherOffsetValue = typeof tetherOffsetValue === "number" ? {
    mainAxis: tetherOffsetValue,
    altAxis: tetherOffsetValue
  } : Object.assign({
    mainAxis: 0,
    altAxis: 0
  }, tetherOffsetValue);
  var offsetModifierState = state.modifiersData.offset ? state.modifiersData.offset[state.placement] : null;
  var data = {
    x: 0,
    y: 0
  };
  if (!popperOffsets2) {
    return;
  }
  if (checkMainAxis) {
    var _offsetModifierState$;
    var mainSide = mainAxis === "y" ? top : left;
    var altSide = mainAxis === "y" ? bottom : right;
    var len = mainAxis === "y" ? "height" : "width";
    var offset2 = popperOffsets2[mainAxis];
    var min2 = offset2 + overflow[mainSide];
    var max2 = offset2 - overflow[altSide];
    var additive = tether ? -popperRect[len] / 2 : 0;
    var minLen = variation === start ? referenceRect[len] : popperRect[len];
    var maxLen = variation === start ? -popperRect[len] : -referenceRect[len];
    var arrowElement = state.elements.arrow;
    var arrowRect = tether && arrowElement ? getLayoutRect(arrowElement) : {
      width: 0,
      height: 0
    };
    var arrowPaddingObject = state.modifiersData["arrow#persistent"] ? state.modifiersData["arrow#persistent"].padding : getFreshSideObject();
    var arrowPaddingMin = arrowPaddingObject[mainSide];
    var arrowPaddingMax = arrowPaddingObject[altSide];
    var arrowLen = within(0, referenceRect[len], arrowRect[len]);
    var minOffset = isBasePlacement ? referenceRect[len] / 2 - additive - arrowLen - arrowPaddingMin - normalizedTetherOffsetValue.mainAxis : minLen - arrowLen - arrowPaddingMin - normalizedTetherOffsetValue.mainAxis;
    var maxOffset = isBasePlacement ? -referenceRect[len] / 2 + additive + arrowLen + arrowPaddingMax + normalizedTetherOffsetValue.mainAxis : maxLen + arrowLen + arrowPaddingMax + normalizedTetherOffsetValue.mainAxis;
    var arrowOffsetParent = state.elements.arrow && getOffsetParent(state.elements.arrow);
    var clientOffset = arrowOffsetParent ? mainAxis === "y" ? arrowOffsetParent.clientTop || 0 : arrowOffsetParent.clientLeft || 0 : 0;
    var offsetModifierValue = (_offsetModifierState$ = offsetModifierState == null ? void 0 : offsetModifierState[mainAxis]) != null ? _offsetModifierState$ : 0;
    var tetherMin = offset2 + minOffset - offsetModifierValue - clientOffset;
    var tetherMax = offset2 + maxOffset - offsetModifierValue;
    var preventedOffset = within(tether ? min(min2, tetherMin) : min2, offset2, tether ? max(max2, tetherMax) : max2);
    popperOffsets2[mainAxis] = preventedOffset;
    data[mainAxis] = preventedOffset - offset2;
  }
  if (checkAltAxis) {
    var _offsetModifierState$2;
    var _mainSide = mainAxis === "x" ? top : left;
    var _altSide = mainAxis === "x" ? bottom : right;
    var _offset = popperOffsets2[altAxis];
    var _len = altAxis === "y" ? "height" : "width";
    var _min = _offset + overflow[_mainSide];
    var _max = _offset - overflow[_altSide];
    var isOriginSide = [top, left].indexOf(basePlacement) !== -1;
    var _offsetModifierValue = (_offsetModifierState$2 = offsetModifierState == null ? void 0 : offsetModifierState[altAxis]) != null ? _offsetModifierState$2 : 0;
    var _tetherMin = isOriginSide ? _min : _offset - referenceRect[_len] - popperRect[_len] - _offsetModifierValue + normalizedTetherOffsetValue.altAxis;
    var _tetherMax = isOriginSide ? _offset + referenceRect[_len] + popperRect[_len] - _offsetModifierValue - normalizedTetherOffsetValue.altAxis : _max;
    var _preventedOffset = tether && isOriginSide ? withinMaxClamp(_tetherMin, _offset, _tetherMax) : within(tether ? _tetherMin : _min, _offset, tether ? _tetherMax : _max);
    popperOffsets2[altAxis] = _preventedOffset;
    data[altAxis] = _preventedOffset - _offset;
  }
  state.modifiersData[name] = data;
}
var preventOverflow_default = {
  name: "preventOverflow",
  enabled: true,
  phase: "main",
  fn: preventOverflow,
  requiresIfExists: ["offset"]
};

// node_modules/@popperjs/core/lib/dom-utils/getHTMLElementScroll.js
function getHTMLElementScroll(element) {
  return {
    scrollLeft: element.scrollLeft,
    scrollTop: element.scrollTop
  };
}

// node_modules/@popperjs/core/lib/dom-utils/getNodeScroll.js
function getNodeScroll(node) {
  if (node === getWindow(node) || !isHTMLElement(node)) {
    return getWindowScroll(node);
  } else {
    return getHTMLElementScroll(node);
  }
}

// node_modules/@popperjs/core/lib/dom-utils/getCompositeRect.js
function isElementScaled(element) {
  var rect = element.getBoundingClientRect();
  var scaleX = round(rect.width) / element.offsetWidth || 1;
  var scaleY = round(rect.height) / element.offsetHeight || 1;
  return scaleX !== 1 || scaleY !== 1;
}
function getCompositeRect(elementOrVirtualElement, offsetParent, isFixed) {
  if (isFixed === void 0) {
    isFixed = false;
  }
  var isOffsetParentAnElement = isHTMLElement(offsetParent);
  var offsetParentIsScaled = isHTMLElement(offsetParent) && isElementScaled(offsetParent);
  var documentElement = getDocumentElement(offsetParent);
  var rect = getBoundingClientRect(elementOrVirtualElement, offsetParentIsScaled, isFixed);
  var scroll = {
    scrollLeft: 0,
    scrollTop: 0
  };
  var offsets = {
    x: 0,
    y: 0
  };
  if (isOffsetParentAnElement || !isOffsetParentAnElement && !isFixed) {
    if (getNodeName(offsetParent) !== "body" || // https://github.com/popperjs/popper-core/issues/1078
    isScrollParent(documentElement)) {
      scroll = getNodeScroll(offsetParent);
    }
    if (isHTMLElement(offsetParent)) {
      offsets = getBoundingClientRect(offsetParent, true);
      offsets.x += offsetParent.clientLeft;
      offsets.y += offsetParent.clientTop;
    } else if (documentElement) {
      offsets.x = getWindowScrollBarX(documentElement);
    }
  }
  return {
    x: rect.left + scroll.scrollLeft - offsets.x,
    y: rect.top + scroll.scrollTop - offsets.y,
    width: rect.width,
    height: rect.height
  };
}

// node_modules/@popperjs/core/lib/utils/orderModifiers.js
function order(modifiers) {
  var map = /* @__PURE__ */ new Map();
  var visited = /* @__PURE__ */ new Set();
  var result = [];
  modifiers.forEach(function(modifier) {
    map.set(modifier.name, modifier);
  });
  function sort(modifier) {
    visited.add(modifier.name);
    var requires = [].concat(modifier.requires || [], modifier.requiresIfExists || []);
    requires.forEach(function(dep) {
      if (!visited.has(dep)) {
        var depModifier = map.get(dep);
        if (depModifier) {
          sort(depModifier);
        }
      }
    });
    result.push(modifier);
  }
  modifiers.forEach(function(modifier) {
    if (!visited.has(modifier.name)) {
      sort(modifier);
    }
  });
  return result;
}
function orderModifiers(modifiers) {
  var orderedModifiers = order(modifiers);
  return modifierPhases.reduce(function(acc, phase) {
    return acc.concat(orderedModifiers.filter(function(modifier) {
      return modifier.phase === phase;
    }));
  }, []);
}

// node_modules/@popperjs/core/lib/utils/debounce.js
function debounce(fn3) {
  var pending;
  return function() {
    if (!pending) {
      pending = new Promise(function(resolve) {
        Promise.resolve().then(function() {
          pending = void 0;
          resolve(fn3());
        });
      });
    }
    return pending;
  };
}

// node_modules/@popperjs/core/lib/utils/mergeByName.js
function mergeByName(modifiers) {
  var merged = modifiers.reduce(function(merged2, current) {
    var existing = merged2[current.name];
    merged2[current.name] = existing ? Object.assign({}, existing, current, {
      options: Object.assign({}, existing.options, current.options),
      data: Object.assign({}, existing.data, current.data)
    }) : current;
    return merged2;
  }, {});
  return Object.keys(merged).map(function(key) {
    return merged[key];
  });
}

// node_modules/@popperjs/core/lib/createPopper.js
var DEFAULT_OPTIONS = {
  placement: "bottom",
  modifiers: [],
  strategy: "absolute"
};
function areValidElements() {
  for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
    args[_key] = arguments[_key];
  }
  return !args.some(function(element) {
    return !(element && typeof element.getBoundingClientRect === "function");
  });
}
function popperGenerator(generatorOptions) {
  if (generatorOptions === void 0) {
    generatorOptions = {};
  }
  var _generatorOptions = generatorOptions, _generatorOptions$def = _generatorOptions.defaultModifiers, defaultModifiers2 = _generatorOptions$def === void 0 ? [] : _generatorOptions$def, _generatorOptions$def2 = _generatorOptions.defaultOptions, defaultOptions = _generatorOptions$def2 === void 0 ? DEFAULT_OPTIONS : _generatorOptions$def2;
  return function createPopper2(reference2, popper2, options) {
    if (options === void 0) {
      options = defaultOptions;
    }
    var state = {
      placement: "bottom",
      orderedModifiers: [],
      options: Object.assign({}, DEFAULT_OPTIONS, defaultOptions),
      modifiersData: {},
      elements: {
        reference: reference2,
        popper: popper2
      },
      attributes: {},
      styles: {}
    };
    var effectCleanupFns = [];
    var isDestroyed = false;
    var instance = {
      state,
      setOptions: function setOptions(setOptionsAction) {
        var options2 = typeof setOptionsAction === "function" ? setOptionsAction(state.options) : setOptionsAction;
        cleanupModifierEffects();
        state.options = Object.assign({}, defaultOptions, state.options, options2);
        state.scrollParents = {
          reference: isElement(reference2) ? listScrollParents(reference2) : reference2.contextElement ? listScrollParents(reference2.contextElement) : [],
          popper: listScrollParents(popper2)
        };
        var orderedModifiers = orderModifiers(mergeByName([].concat(defaultModifiers2, state.options.modifiers)));
        state.orderedModifiers = orderedModifiers.filter(function(m3) {
          return m3.enabled;
        });
        runModifierEffects();
        return instance.update();
      },
      // Sync update – it will always be executed, even if not necessary. This
      // is useful for low frequency updates where sync behavior simplifies the
      // logic.
      // For high frequency updates (e.g. `resize` and `scroll` events), always
      // prefer the async Popper#update method
      forceUpdate: function forceUpdate() {
        if (isDestroyed) {
          return;
        }
        var _state$elements = state.elements, reference3 = _state$elements.reference, popper3 = _state$elements.popper;
        if (!areValidElements(reference3, popper3)) {
          return;
        }
        state.rects = {
          reference: getCompositeRect(reference3, getOffsetParent(popper3), state.options.strategy === "fixed"),
          popper: getLayoutRect(popper3)
        };
        state.reset = false;
        state.placement = state.options.placement;
        state.orderedModifiers.forEach(function(modifier) {
          return state.modifiersData[modifier.name] = Object.assign({}, modifier.data);
        });
        for (var index = 0; index < state.orderedModifiers.length; index++) {
          if (state.reset === true) {
            state.reset = false;
            index = -1;
            continue;
          }
          var _state$orderedModifie = state.orderedModifiers[index], fn3 = _state$orderedModifie.fn, _state$orderedModifie2 = _state$orderedModifie.options, _options = _state$orderedModifie2 === void 0 ? {} : _state$orderedModifie2, name = _state$orderedModifie.name;
          if (typeof fn3 === "function") {
            state = fn3({
              state,
              options: _options,
              name,
              instance
            }) || state;
          }
        }
      },
      // Async and optimistically optimized update – it will not be executed if
      // not necessary (debounced to run at most once-per-tick)
      update: debounce(function() {
        return new Promise(function(resolve) {
          instance.forceUpdate();
          resolve(state);
        });
      }),
      destroy: function destroy() {
        cleanupModifierEffects();
        isDestroyed = true;
      }
    };
    if (!areValidElements(reference2, popper2)) {
      return instance;
    }
    instance.setOptions(options).then(function(state2) {
      if (!isDestroyed && options.onFirstUpdate) {
        options.onFirstUpdate(state2);
      }
    });
    function runModifierEffects() {
      state.orderedModifiers.forEach(function(_ref) {
        var name = _ref.name, _ref$options = _ref.options, options2 = _ref$options === void 0 ? {} : _ref$options, effect4 = _ref.effect;
        if (typeof effect4 === "function") {
          var cleanupFn = effect4({
            state,
            name,
            instance,
            options: options2
          });
          var noopFn = function noopFn2() {
          };
          effectCleanupFns.push(cleanupFn || noopFn);
        }
      });
    }
    function cleanupModifierEffects() {
      effectCleanupFns.forEach(function(fn3) {
        return fn3();
      });
      effectCleanupFns = [];
    }
    return instance;
  };
}

// node_modules/@popperjs/core/lib/popper.js
var defaultModifiers = [eventListeners_default, popperOffsets_default, computeStyles_default, applyStyles_default, offset_default, flip_default, preventOverflow_default, arrow_default, hide_default];
var createPopper = /* @__PURE__ */ popperGenerator({
  defaultModifiers
});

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
var fn2 = l.vnode;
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
  }(n2), n2.$$typeof = q3, fn2 && fn2(n2);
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
var CALENDAR_ICON_PATH = "M7 2a1 1 0 0 1 1 1v1h8V3a1 1 0 1 1 2 0v1h1a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h1V3a1 1 0 0 1 1-1zm12 8H5v9h14v-9zM5 8h14V6H5v2z";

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
    theme,
    isOpen,
    shouldUseTray,
    showTabHint = true,
    setDropdownRef
  }, ref) => {
    const [activeDescendant, setActiveDescendant] = h2("");
    const listRef = A2(
      /** @type {HTMLUListElement | null} */
      null
    );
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
        const cur = () => activeDescendant ? filteredOptions.findIndex((o3) => o3.value === activeDescendant) : -1;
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
            if (!activeDescendant || !filteredOptions.some((o3) => o3.value === activeDescendant)) {
              return false;
            }
            onOptionSelect(activeDescendant);
            onClose?.();
            return true;
          },
          clearActiveDescendant: () => setActiveDescendant("")
        };
      },
      [activeDescendant, filteredOptions, scrollOptionIntoView, onOptionSelect, onClose]
    );
    y2(() => {
      setActiveDescendant(isOpen ? filteredOptions[0]?.value || "" : "");
    }, [isOpen, filteredOptions]);
    y2(() => {
      onActiveDescendantChange?.(activeDescendant);
    }, [activeDescendant, onActiveDescendantChange]);
    if (!isOpen) return null;
    return (
      // biome-ignore lint/a11y/useFocusableInteractive: listbox focus stays on the combobox input via aria-activedescendant
      /* @__PURE__ */ u3(
        "ul",
        {
          className: cx(
            "PreactDatefield-options",
            `PreactDatefield--${theme}`,
            shouldUseTray && "PreactDatefield-options--tray"
          ),
          role: "listbox",
          id: `${id}-options-listbox`,
          ref: (el) => {
            listRef.current = el;
            if (setDropdownRef && !shouldUseTray) setDropdownRef(el);
          },
          onMouseDown: shouldUseTray ? void 0 : (e3) => e3.preventDefault(),
          children: [
            filteredOptions.map((option) => {
              const isActive = activeDescendant === option.value;
              const isSelected = Boolean(selectedValue && selectedValue === option.value);
              return /* @__PURE__ */ u3(
                "li",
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
                    option.hint ? /* @__PURE__ */ u3("span", { className: "PreactDatefield-optionHint", children: option.hint }) : null,
                    !shouldUseTray && showTabHint && isActive ? /* @__PURE__ */ u3("kbd", { className: "PreactDatefield-optionTabHint", children: [
                      /* @__PURE__ */ u3("span", { className: "PreactDatefield-optionTabIcon", children: "\u21E5" }),
                      "Tab"
                    ] }) : null
                  ]
                },
                option.value
              );
            }),
            filteredOptions.length === 0 && /* @__PURE__ */ u3(
              "li",
              {
                className: "PreactDatefield-option PreactDatefield-option--disabled",
                "aria-disabled": "true",
                children: noOptionsFound
              }
            )
          ]
        }
      )
    );
  }
);
var OptionsListbox_default = OptionsListbox;

// lib/calendarUtils.js
var tzFormatterCache = /* @__PURE__ */ new Map();
var pad = (n2, size = 2) => String(n2).padStart(size, "0");
var daysInMonth = (year, month) => new Date(Date.UTC(year, month, 0)).getUTCDate();
var formatISODate = (d3) => `${d3.year}-${pad(d3.month)}-${pad(d3.day)}`;
function parseISODate(str) {
  const m3 = str?.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (!m3) return null;
  const year = Number(m3[1]);
  const month = Number(m3[2]);
  const day = Number(m3[3]);
  return month >= 1 && month <= 12 && day >= 1 && day <= daysInMonth(year, month) ? { year, month, day } : null;
}
var compareDates = (a3, b2) => (
  /** @type {-1 | 0 | 1} */
  Math.sign(a3.year - b2.year || a3.month - b2.month || a3.day - b2.day)
);
function addDays(d3, deltaDays) {
  const u4 = new Date(Date.UTC(d3.year, d3.month - 1, d3.day + deltaDays));
  return { year: u4.getUTCFullYear(), month: u4.getUTCMonth() + 1, day: u4.getUTCDate() };
}
function addMonths(d3, deltaMonths) {
  const u4 = new Date(Date.UTC(d3.year, d3.month - 1 + deltaMonths, 1));
  const year = u4.getUTCFullYear();
  const month = u4.getUTCMonth() + 1;
  return { year, month, day: Math.min(d3.day, daysInMonth(year, month)) };
}
var addYears = (d3, deltaYears) => addMonths(d3, deltaYears * 12);
function startOfWeek(d3, firstDayOfWeek) {
  const dow = new Date(Date.UTC(d3.year, d3.month - 1, d3.day)).getUTCDay();
  return addDays(d3, -((dow - firstDayOfWeek + 7) % 7));
}
var endOfWeek = (d3, firstDayOfWeek) => addDays(startOfWeek(d3, firstDayOfWeek), 6);
function getCalendarMonthGrid(year, month, firstDayOfWeek = 0) {
  const start2 = (firstDayOfWeek % 7 + 7) % 7;
  const leading = (new Date(Date.UTC(year, month - 1, 1)).getUTCDay() - start2 + 7) % 7;
  const weekCount = Math.ceil((leading + daysInMonth(year, month)) / 7);
  const weeks = [];
  let offset2 = 1 - leading;
  for (let w3 = 0; w3 < weekCount; w3 += 1) {
    const week = [];
    for (let d3 = 0; d3 < 7; d3 += 1, offset2 += 1) {
      const u4 = new Date(Date.UTC(year, month - 1, offset2));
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
function getTodayInTimezone(timezone, now = /* @__PURE__ */ new Date()) {
  try {
    const { year, month, day } = getZonedParts(now.getTime(), timezone);
    return { year, month, day };
  } catch {
    return { year: now.getUTCFullYear(), month: now.getUTCMonth() + 1, day: now.getUTCDate() };
  }
}
function isoToCalendarParts(value, mode, timezone) {
  if (!value) return null;
  const ms = mode === "datetime" ? Date.parse(value) : Number.NaN;
  if (Number.isNaN(ms)) {
    const p3 = parseISODate(value);
    return p3 ? { ...p3, hour: 0, minute: 0, second: 0 } : null;
  }
  try {
    return getZonedParts(ms, timezone);
  } catch {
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
function parseRangeValue(value) {
  if (!value) return { start: null, end: null };
  const [s3, e3] = value.split("/");
  return { start: parseISODate(s3 || ""), end: parseISODate(e3 || "") };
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
  months: monthsProp = 1,
  theme = "system",
  autoFocus = false,
  now
}) {
  const autoId = g2();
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
  const [pendingStart, setPendingStart] = h2(
    /** @type {PlainDate | null} */
    null
  );
  const [hoveredDate, setHoveredDate] = h2(
    /** @type {PlainDate | null} */
    null
  );
  const [announcement, setAnnouncement] = h2("");
  const [timeError, setTimeError] = h2("");
  const isEndFavor = timeFavor === "end";
  const [timeParts, setTimeParts] = h2(() => ({
    hour: parsedSingle ? parsedSingle.hour : isEndFavor ? 23 : 0,
    minute: parsedSingle ? parsedSingle.minute : isEndFavor ? 59 : 0,
    second: parsedSingle ? parsedSingle.second : isEndFavor ? 59 : 0
  }));
  y2(() => {
    if (selectionMode === "single" && parsedSingle) {
      const { year, month, day, hour, minute, second } = parsedSingle;
      setTimeParts({ hour, minute, second });
      setFocusedDate({ year, month, day });
      setViewMonth({ year, month });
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
    dayButtonRefs.current.get(formatISODate(focusedDate))?.focus({ preventScroll: true });
  }, [focusedDate]);
  const minDate = T2(
    () => minValue ? isoToCalendarParts(minValue, mode, timezone) : null,
    [minValue, mode, timezone]
  );
  const maxDate = T2(
    () => maxValue ? isoToCalendarParts(maxValue, mode, timezone) : null,
    [maxValue, mode, timezone]
  );
  const isDateDisabled = (d3) => !isCalendarDateAllowed(d3, { minDate, maxDate, mode, minValue, maxValue, timezone });
  const weekdays = T2(
    () => getLocalizedWeekdays(locale, firstDayOfWeek),
    [locale, firstDayOfWeek]
  );
  const monthNames = T2(() => getLocalizedMonths(locale), [locale]);
  const yearOptions = T2(() => {
    const start2 = Math.min(
      minDate ? minDate.year : Math.min(today.year, viewMonth.year) - 100,
      viewMonth.year
    );
    const end2 = Math.max(
      maxDate ? maxDate.year : Math.max(today.year, viewMonth.year) + 20,
      viewMonth.year
    );
    return Array.from({ length: end2 - start2 + 1 }, (_3, i4) => start2 + i4);
  }, [minDate, maxDate, today.year, viewMonth.year]);
  const displayedMonths = T2(
    () => Array.from({ length: monthCount }, (_3, offset2) => {
      const m3 = addMonths({ year: viewMonth.year, month: viewMonth.month, day: 1 }, offset2);
      return {
        offset: offset2,
        year: m3.year,
        month: m3.month,
        label: getLocalizedMonthLabel(m3.year, m3.month, locale),
        weeks: getCalendarMonthGrid(m3.year, m3.month, firstDayOfWeek)
      };
    }),
    [viewMonth, monthCount, locale, firstDayOfWeek]
  );
  const setView = (year, month) => {
    setViewMonth({ year, month });
    setFocusedDate((d3) => ({ year, month, day: Math.min(d3.day, daysInMonth(year, month)) }));
  };
  const shiftViewMonth = (delta) => {
    const next = addMonths({ year: viewMonth.year, month: viewMonth.month, day: 1 }, delta);
    setViewMonth({ year: next.year, month: next.month });
    setFocusedDate((d3) => addMonths(d3, delta));
    setAnnouncement(getLocalizedMonthLabel(next.year, next.month, locale));
  };
  const commitDateTime = (date, time) => {
    const msPart = isEndFavor && time.hour === 23 && time.minute === 59 && time.second === 59 ? 999 : 0;
    const resolved = calendarPartsToUTCISO({ ...date, ...time }, timezone, msPart);
    if (!resolved.iso) {
      setTimeError(
        resolved.dstGap ? `Invalid time (skipped for daylight saving in ${timezone})` : "Invalid time"
      );
      return;
    }
    const ms = Date.parse(resolved.iso);
    const minMs = minValue ? Date.parse(minValue) : Number.NaN;
    const maxMs = maxValue ? Date.parse(maxValue) : Number.NaN;
    if (!Number.isNaN(minMs) && ms < minMs || !Number.isNaN(maxMs) && ms > maxMs) {
      setTimeError("Outside allowed date range");
      return;
    }
    setTimeError("");
    onChange(resolved.iso);
  };
  const handleSelectDay = (date) => {
    if (isDateDisabled(date)) return;
    setFocusedDate(date);
    if (selectionMode === "range") {
      if (!pendingStart) {
        setPendingStart(date);
        setAnnouncement(
          `Start date ${getLocalizedDayAriaLabel(date, locale)} selected. Choose an end date.`
        );
        return;
      }
      const [start2, end2] = compareDates(pendingStart, date) <= 0 ? [pendingStart, date] : [date, pendingStart];
      setPendingStart(null);
      setHoveredDate(null);
      setAnnouncement(
        `Range selected: ${getLocalizedDayAriaLabel(start2, locale)} to ${getLocalizedDayAriaLabel(end2, locale)}`
      );
      onChange(`${formatISODate(start2)}/${formatISODate(end2)}`);
      onClose?.();
      return;
    }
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
      ArrowLeft: () => addDays(d3, -1),
      ArrowRight: () => addDays(d3, 1),
      ArrowUp: () => addDays(d3, -7),
      ArrowDown: () => addDays(d3, 7),
      Home: () => startOfWeek(d3, firstDayOfWeek),
      End: () => endOfWeek(d3, firstDayOfWeek),
      PageUp: () => e3.shiftKey ? addYears(d3, -1) : addMonths(d3, -1),
      PageDown: () => e3.shiftKey ? addYears(d3, 1) : addMonths(d3, 1)
    };
    const next = moves[e3.key]?.();
    if (!next) return;
    e3.preventDefault();
    shouldFocusGridRef.current = true;
    setFocusedDate(next);
    const firstVis = viewMonth.year * 12 + viewMonth.month - 1;
    const idx = next.year * 12 + next.month - 1;
    if (idx < firstVis || idx > firstVis + monthCount - 1) {
      setViewMonth({ year: next.year, month: next.month });
      setAnnouncement(getLocalizedMonthLabel(next.year, next.month, locale));
    }
  };
  const updateTime = (nextTime) => {
    setTimeParts(nextTime);
    const target = parsedSingle ? { year: parsedSingle.year, month: parsedSingle.month, day: parsedSingle.day } : focusedDate;
    if (!isDateDisabled(target)) commitDateTime(target, nextTime);
  };
  const activeRange = T2(() => {
    if (selectionMode !== "range") return { start: null, end: null };
    if (!pendingStart) return parsedRange;
    const end2 = hoveredDate || focusedDate || pendingStart;
    return compareDates(pendingStart, end2) <= 0 ? { start: pendingStart, end: end2 } : { start: end2, end: pendingStart };
  }, [selectionMode, pendingStart, hoveredDate, focusedDate, parsedRange]);
  const focusedIso = formatISODate(focusedDate);
  const todayIso = formatISODate(today);
  const selectedIso = parsedSingle ? formatISODate(parsedSingle) : "";
  const rangeStartIso = activeRange.start ? formatISODate(activeRange.start) : "";
  const rangeEndIso = activeRange.end ? formatISODate(activeRange.end) : "";
  const hour12 = timeParts.hour % 12 || 12;
  const isPM = timeParts.hour >= 12;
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
      className: cx("PreactCalendar", `PreactDatefield--${theme}`, className),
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
                onChange: (e3) => setView(viewMonth.year, +e3.currentTarget.value),
                children: monthNames.map((name, idx) => /* @__PURE__ */ u3("option", { value: idx + 1, children: name }, name))
              }
            ),
            /* @__PURE__ */ u3(
              "select",
              {
                className: "PreactCalendar-select",
                "aria-label": "Year",
                value: viewMonth.year,
                onChange: (e3) => setView(+e3.currentTarget.value, viewMonth.month),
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
            className: cx("PreactCalendar-months", monthCount > 1 && "PreactCalendar-months--multi"),
            children: displayedMonths.map((monthObj) => {
              const headingId = `${id}-calendar-heading-${monthObj.offset}`;
              return /* @__PURE__ */ u3("div", { className: "PreactCalendar-month", children: [
                /* @__PURE__ */ u3(
                  "div",
                  {
                    id: headingId,
                    className: monthCount > 1 ? "PreactCalendar-monthHeading" : "PreactDatefield-srOnly",
                    children: monthObj.label
                  }
                ),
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
                        const isRangeStart = selectionMode === "range" && cell.iso === rangeStartIso;
                        const isRangeEnd = selectionMode === "range" && cell.iso === rangeEndIso;
                        const isInRange = selectionMode === "range" && activeRange.start !== null && activeRange.end !== null && compareDates(cell, activeRange.start) > 0 && compareDates(cell, activeRange.end) < 0;
                        const isSelected = selectionMode === "single" && cell.iso === selectedIso || isRangeStart || isRangeEnd;
                        return /* @__PURE__ */ u3("td", { className: "PreactCalendar-cell", children: /* @__PURE__ */ u3(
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
                              isRangeStart && "PreactCalendar-day--rangeStart",
                              isRangeEnd && "PreactCalendar-day--rangeEnd",
                              isInRange && "PreactCalendar-day--inRange",
                              disabled && "PreactCalendar-day--disabled"
                            ),
                            tabIndex: cell.inMonth && cell.iso === focusedIso ? 0 : -1,
                            disabled,
                            "aria-label": getLocalizedDayAriaLabel(cell, locale),
                            "aria-current": isToday ? "date" : void 0,
                            "aria-pressed": isSelected ? "true" : "false",
                            "data-date": cell.iso,
                            onClick: () => handleSelectDay(cell),
                            onMouseEnter: () => {
                              if (selectionMode === "range" && pendingStart && !disabled) {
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
              children: "Done"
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
var isTouch = typeof window !== "undefined" && window.matchMedia?.("(pointer: coarse)")?.matches;
var initHeight = typeof window !== "undefined" ? window.visualViewport?.height ?? 0 : 0;
function subscribeToVirtualKeyboard({ heightCallback }) {
  const vv = typeof window !== "undefined" ? window.visualViewport : null;
  if (!isTouch || !vv) return null;
  const onResize = () => {
    const diff = initHeight - vv.height;
    heightCallback?.(diff, diff > 150);
  };
  vv.addEventListener("resize", onResize, { passive: true });
  return () => vv.removeEventListener("resize", onResize);
}

// lib/TraySearchList.jsx
var TraySearchList = ({
  id,
  isOpen,
  onClose,
  trayLabel,
  theme,
  placeholder,
  onInputChange,
  initialInputValue = "",
  onKeyDown,
  onOpenCalendar,
  activeDescendantId,
  children
}) => {
  const [trayInputValue, setTrayInputValue] = h2("");
  const [kbHeight, setKbHeight] = h2(0);
  const inputRef = A2(
    /** @type {HTMLInputElement | null} */
    null
  );
  const initialRef = A2(initialInputValue);
  initialRef.current = initialInputValue;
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
  y2(() => {
    if (!isOpen) {
      setTrayInputValue("");
      setKbHeight(0);
      return;
    }
    const initial = initialRef.current || "";
    setTrayInputValue(initial);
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
      if (initial) inputRef.current.select();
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
  return /* @__PURE__ */ u3(
    "div",
    {
      className: `PreactDatefield-modal PreactDatefield--${theme}`,
      onClick: (e3) => {
        if (e3.target === e3.currentTarget) onClose();
      },
      onKeyDown: (e3) => {
        if (e3.key === "Escape") onClose();
      },
      role: "dialog",
      "aria-modal": "true",
      "aria-labelledby": trayLabel ? `${id}-tray-label` : void 0,
      tabIndex: -1,
      children: /* @__PURE__ */ u3("div", { className: `PreactDatefield-tray PreactDatefield--${theme}`, children: [
        /* @__PURE__ */ u3("div", { className: "PreactDatefield-trayHeader", children: [
          trayLabel && /* @__PURE__ */ u3(
            "label",
            {
              id: `${id}-tray-label`,
              className: "PreactDatefield-trayLabel",
              htmlFor: `${id}-tray-input`,
              children: trayLabel
            }
          ),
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
                    value: trayInputValue,
                    placeholder,
                    onChange: (e3) => {
                      const v3 = e3.currentTarget.value;
                      setTrayInputValue(v3);
                      onInputChange(v3);
                    },
                    onKeyDown: (e3) => {
                      onKeyDown?.(e3);
                      if (e3.key === "Escape" && !e3.defaultPrevented) onClose();
                    },
                    className: "PreactDatefield-trayInput",
                    role: "combobox",
                    "aria-expanded": "true",
                    "aria-haspopup": "listbox",
                    "aria-controls": `${id}-options-listbox`,
                    "aria-activedescendant": activeDescendantId || void 0,
                    "aria-label": trayLabel || placeholder,
                    autoComplete: "off"
                  }
                ),
                onOpenCalendar ? /* @__PURE__ */ u3(
                  "button",
                  {
                    type: "button",
                    className: "PreactDatefield-calendarButton PreactDatefield-trayCalendarButton",
                    "aria-label": "Open calendar",
                    onClick: (e3) => {
                      e3.stopPropagation();
                      onOpenCalendar();
                    },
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
                ) : null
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
var isValidDate = (y3, m3, d3) => m3 >= 1 && m3 <= 12 && d3 >= 1 && d3 <= daysInMonth(y3, m3);
var boundaryLabel = (b2) => b2 === "none" ? "" : b2.replace(/([A-Z])/g, " $1").toLowerCase();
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
function monthMatches(token) {
  if (!token || !/^[a-z]+$/.test(token)) return [];
  const out = [];
  for (let i4 = 0; i4 < 12; i4 += 1) {
    const full = MONTH_KEYS[i4] || "";
    const short = full.slice(0, 3);
    if (full.startsWith(token) || short.startsWith(token)) {
      out.push({ month: i4 + 1, part: token !== full && token !== short, pen: 0 });
    }
  }
  if (out.length || token.length < 4) return out;
  return fuzzyWordMatches(token, MONTH_KEYS).map((m3) => ({
    month: m3.index + 1,
    part: true,
    pen: m3.distance + 1
  }));
}
function weekdayMatches(token) {
  if (!token || !/^[a-z]+$/.test(token)) return [];
  const out = [];
  for (let i4 = 0; i4 < 7; i4 += 1) {
    const full = WEEKDAY_KEYS[i4] || "";
    const aliases = WEEKDAY_ALIASES[i4] || [];
    if (full.startsWith(token) || aliases.some((a3) => a3.startsWith(token))) {
      out.push({ weekday: i4, part: full !== token && !aliases.includes(token), pen: 0 });
    }
  }
  if (out.length || token.length < 4) return out;
  return fuzzyWordMatches(token, WEEKDAY_KEYS).map((m3) => ({
    weekday: m3.index,
    part: true,
    pen: m3.distance + 1
  }));
}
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
function getPairMonthDay(first, second, order2) {
  if (first < 1 || second < 1 || first > 31 || second > 31 || first > 12 && second > 12)
    return [];
  if (first > 12) return [{ month: second, day: first, ambig: false, pen: 0 }];
  if (second > 12) return [{ month: first, day: second, ambig: false, pen: 0 }];
  return order2 === "DMY" ? [
    { month: second, day: first, ambig: true, pen: 0 },
    { month: first, day: second, ambig: true, pen: 1 }
  ] : [
    { month: first, day: second, ambig: true, pen: 0 },
    { month: second, day: first, ambig: true, pen: 1 }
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
function shiftDate(date, delta) {
  const s3 = new Date(
    Date.UTC(date.year + (delta.years || 0), date.month - 1 + (delta.months || 0), 1)
  );
  s3.setUTCDate(
    Math.min(date.day, daysInMonth(s3.getUTCFullYear(), s3.getUTCMonth() + 1)) + (delta.days || 0)
  );
  return { year: s3.getUTCFullYear(), month: s3.getUTCMonth() + 1, day: s3.getUTCDate() };
}
function getWeekdayDate(today, targetWeekday, dayFavor) {
  if (dayFavor === "past") {
    return shiftDate(today, { days: -((today.weekday - targetWeekday + 7) % 7) });
  }
  return shiftDate(today, { days: (targetWeekday - today.weekday + 7) % 7 || 7 });
}
var startOfIsoWeek = (date) => shiftDate(date, { days: -((date.weekday + 6) % 7) });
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
function normalizeDurationUnit(unit) {
  if (/^(d|days?)$/.test(unit)) return "day";
  if (/^(w|wks?|weeks?)$/.test(unit)) return "week";
  if (/^(mos?|months?)$/.test(unit)) return "month";
  if (/^(y|yrs?|years?)$/.test(unit)) return "year";
  return null;
}
function parseDurationDelta(amount, unit, sign) {
  if (Number.isNaN(amount) || amount < 0) return null;
  const u4 = normalizeDurationUnit(unit);
  return u4 === "day" ? { days: sign * amount } : u4 === "week" ? { days: sign * amount * 7 } : u4 === "month" ? { months: sign * amount } : u4 === "year" ? { years: sign * amount } : null;
}
var resolveYears = (hasPassed, todayYear, dayFavor) => !hasPassed ? [todayYear] : dayFavor === "future" ? [todayYear + 1, todayYear] : [todayYear, todayYear + 1];
function getPeriodRange(unit, offset2, today) {
  if (unit === "week" || unit === "weekend") {
    const base = shiftDate(startOfIsoWeek(today), {
      days: offset2 * 7 + (unit === "weekend" ? 5 : 0)
    });
    return [base, shiftDate(base, { days: unit === "weekend" ? 1 : 6 })];
  }
  if (unit === "month") {
    const t3 = shiftDate({ year: today.year, month: today.month, day: 1 }, { months: offset2 });
    return [
      { year: t3.year, month: t3.month, day: 1 },
      { year: t3.year, month: t3.month, day: daysInMonth(t3.year, t3.month) }
    ];
  }
  const y3 = today.year + offset2;
  return [
    { year: y3, month: 1, day: 1 },
    { year: y3, month: 12, day: 31 }
  ];
}
function parseQuarterRange(str, refYear) {
  const m3 = str.match(/^(?:q([1-4])(?:\s+(\d{2,4}))?|(\d{4})\s+q([1-4]))$/);
  if (!m3) return null;
  const q4 = Number(m3[1] || m3[4]);
  const rawY = m3[2] || m3[3];
  const year = rawY ? normalizeYear(Number(rawY), refYear) : refYear;
  if (year === null) return null;
  const sm = (q4 - 1) * 3 + 1;
  const em = sm + 2;
  return [
    { year, month: sm, day: 1 },
    { year, month: em, day: daysInMonth(year, em) }
  ];
}
function parseMonthTarget(str, today, dayFavor, allowShortYear) {
  const m3 = str.match(
    allowShortYear ? /^(?:([a-z]{3,})(?:\s+(\d{2,4}))?|(\d{4})\s+([a-z]{3,}))$/ : /^(?:([a-z]{3,})(?:\s+(\d{4}))?|(\d{4})\s+([a-z]{3,}))$/
  );
  if (!m3) return null;
  const exact = monthMatches(m3[1] || m3[4] || "").filter((x3) => !x3.part);
  if (exact.length !== 1 || !exact[0]) return null;
  const month = exact[0].month;
  const rawY = m3[2] || m3[3] || "";
  const explicitYear = rawY ? normalizeYear(Number(rawY), today.year) : null;
  if (rawY && explicitYear === null) return null;
  const years = explicitYear !== null ? [explicitYear] : resolveYears(month < today.month, today.year, dayFavor);
  return { month, exY: explicitYear !== null, years };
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
    pen: 0,
    part: false,
    boundary: "none",
    weekday: null,
    ...overrides
  };
}
function parsePeriodBoundaryCandidates(joined, allIndices, today, dayFavor) {
  const build = (edge2, unit, offset2) => {
    const r3 = getPeriodRange(unit, offset2, today);
    const boundary = (
      /** @type {InferredBoundary} */
      `${edge2}Of${(unit[0] || "").toUpperCase()}${unit.slice(1)}`
    );
    return [makeParsedDate(r3[edge2 === "end" ? 1 : 0], allIndices, { boundary })];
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
  const rm = target.match(
    /^(?:(this|current|last|past|previous|prev|next|coming|upcoming|following)\s+)?(week|wk|month|mo|year|yr)$/
  );
  if (rm?.[2]) {
    const offset2 = getDirectionOffset(rm[1] || "this") ?? 0;
    const unit = rm[2].startsWith("w") ? "week" : rm[2].startsWith("m") ? "month" : "year";
    return build(edge, unit, offset2);
  }
  if (/^\d{4}$/.test(target)) {
    const y3 = Number(target);
    return [
      makeParsedDate(
        edge === "end" ? { year: y3, month: 12, day: 31 } : { year: y3, month: 1, day: 1 },
        allIndices,
        { boundary: edge === "end" ? "endOfYear" : "startOfYear" }
      )
    ];
  }
  const qRange = parseQuarterRange(target, today.year);
  if (qRange) {
    return [
      makeParsedDate(qRange[edge === "end" ? 1 : 0], allIndices, {
        boundary: edge === "end" ? "endOfMonth" : "startOfMonth"
      })
    ];
  }
  const mt = parseMonthTarget(target, today, dayFavor, true);
  if (mt) {
    return mt.years.map(
      (year, idx) => makeParsedDate(
        { year, month: mt.month, day: edge === "end" ? daysInMonth(year, mt.month) : 1 },
        allIndices,
        {
          exY: mt.exY,
          pen: idx * 2,
          boundary: edge === "end" ? "endOfMonth" : "startOfMonth"
        }
      )
    );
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
      const pu = /^(week|wk)$/.test(target.token) ? "week" : /^(month|mo)$/.test(target.token) ? "month" : /^(year|yr)$/.test(target.token) ? "year" : null;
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
  const pastMatch = joined.match(/^(?:(\d+)([a-z]+)|(.+?)\s+([a-z]+))\s+ago$/);
  const futureMatch = joined.match(/^in\s+(?:(\d+)([a-z]+)|(.+?)\s+([a-z]+))$/) || joined.match(/^(?:(\d+)([a-z]+)|(.+?)\s+([a-z]+))\s+(?:from\s+(?:now|today)|later|ahead)$/);
  const om = pastMatch || futureMatch;
  if (!om) return [];
  const amount = parseWordOrInt(om[1] || om[3] || "");
  if (amount === null) return [];
  const delta = parseDurationDelta(amount, om[2] || om[4] || "", pastMatch ? -1 : 1);
  return delta ? [makeParsedDate(shiftDate(today, delta), allIndices)] : [];
}
function parseDateCandidates(tokens, consumed, today, order2, timeFavor, dayFavor, diag) {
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
  const pushYearless = (month, day, used, ambig, basePen, part) => {
    const passed = isValidDate(today.year, month, day) && Date.UTC(today.year, month - 1, day) < todayUTC;
    resolveYears(passed, today.year, dayFavor).forEach(
      (y3, i4) => push(y3, month, day, used, { exY: false, ambig, pen: basePen + i4 * 1.5, part })
    );
  };
  const separated = [];
  const namedSep = [];
  const monthToks = [];
  const numToks = [];
  const dayToks = [];
  const weekdayToks = [];
  for (let i4 = 0; i4 < tokens.length; i4 += 1) {
    if (consumed.has(i4)) continue;
    const token = normalizeToken(tokens[i4] || "");
    if (!token) continue;
    const sm = token.match(/^(\d{1,4})[/.-](\d{1,2})(?:[/.-](\d{1,4}))?$/);
    if (sm) {
      separated.push({
        index: i4,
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
      if (mIdx !== -1) {
        namedSep.push({
          index: i4,
          other: parts.filter((_3, idx) => idx !== mIdx),
          months: monthMatches(parts[mIdx] || "")
        });
        continue;
      }
    }
    const months = monthMatches(token);
    if (months.length) monthToks.push({ index: i4, len: token.length, months });
    const weekdays = weekdayMatches(token);
    if (weekdays.length) weekdayToks.push({ index: i4, weekdays });
    if (months.length || weekdays.length) continue;
    const day = toDayNumber(token);
    if (day !== null) dayToks.push({ index: i4, value: day });
    const num = toInt(token);
    if (num !== null) numToks.push({ index: i4, value: num, len: token.length });
  }
  for (const { a: a3, b: b2, c: c3, index } of separated) {
    const used = /* @__PURE__ */ new Set([index]);
    if (c3 !== null) {
      if (a3 >= 1e3 && a3 <= 9999) {
        push(a3, b2, c3, used);
      } else {
        const ny = normalizeYear(c3, today.year);
        if (ny !== null) {
          for (const p3 of getPairMonthDay(a3, b2, order2)) {
            push(ny, p3.month, p3.day, used, { ambig: p3.ambig, pen: p3.pen });
          }
        }
      }
    } else if (a3 >= 1e3 && a3 <= 9999 && b2 >= 1 && b2 <= 12) {
      const isEnd = timeFavor === "end";
      push(a3, b2, isEnd ? daysInMonth(a3, b2) : 1, used, {
        exD: false,
        boundary: isEnd ? "endOfMonth" : "startOfMonth"
      });
    } else {
      for (const p3 of getPairMonthDay(a3, b2, order2)) {
        pushYearless(p3.month, p3.day, used, p3.ambig, p3.pen, false);
      }
    }
  }
  for (const { other, months, index } of namedSep) {
    const entries = other.map((raw) => ({ raw, num: toInt(raw), day: toDayNumber(raw) }));
    if (entries.some((e3) => e3.num === null && e3.day === null)) continue;
    const used = /* @__PURE__ */ new Set([index]);
    if (entries.length === 1 && entries[0]) {
      const e3 = entries[0];
      if (e3.day !== null && e3.raw.length <= 4 && (e3.num === null || e3.num <= 31)) {
        for (const m3 of months) pushYearless(m3.month, e3.day, used, false, m3.pen, m3.part);
      } else if (diag && e3.num !== null && (e3.num === 0 || e3.num >= 32 && e3.num < 1e3)) {
        diag.bad = true;
      }
    } else if (entries.length === 2 && entries[0] && entries[1]) {
      const [e1, e22] = entries;
      const interps = [];
      const addInterp = (dE, yE, pen) => {
        if (dE.day === null || yE.num === null || yE.raw.length !== 4 && yE.raw.length !== 2) {
          return;
        }
        const ny = normalizeYear(yE.num, today.year);
        if (ny !== null) interps.push({ day: dE.day, year: ny, pen });
      };
      if (e1.raw.length === 4 && e1.num !== null && e1.num >= 1e3) addInterp(e22, e1, 0);
      else if (e22.raw.length === 4 && e22.num !== null && e22.num >= 1e3) addInterp(e1, e22, 0);
      else {
        addInterp(e1, e22, order2 === "YMD" ? 1 : 0);
        addInterp(e22, e1, order2 === "YMD" ? 0 : 1);
      }
      if (!interps.length && diag) diag.bad = true;
      for (const m3 of months) {
        for (const it of interps) {
          push(it.year, m3.month, it.day, used, { pen: m3.pen + it.pen, part: m3.part });
        }
      }
    }
  }
  const yearNums = numToks.filter((t3) => t3.value >= 1e3 && t3.value <= 9999).map((t3) => ({ index: t3.index, value: t3.value, isShort: false }));
  const shortYears = numToks.filter((t3) => t3.len === 2 && t3.value >= 0 && t3.value <= 99).map((t3) => ({
    index: t3.index,
    value: normalizeYear(t3.value, today.year) ?? 2e3 + t3.value,
    isShort: true
  }));
  const allYears = [...yearNums, ...shortYears];
  if (monthToks.length && dayToks.length) {
    for (const mt of monthToks) {
      for (const m3 of mt.months) {
        for (const dt of dayToks) {
          const years = allYears.filter((t3) => t3.index !== dt.index);
          if (years.length) {
            for (const yt of years) {
              const posPen = !yt.isShort ? 0 : mt.index < yt.index && yt.index < dt.index ? 2 : yt.index < dt.index ? order2 === "YMD" ? 0 : 1 : order2 === "YMD" ? 1 : 0;
              push(yt.value, m3.month, dt.value, /* @__PURE__ */ new Set([mt.index, dt.index, yt.index]), {
                pen: m3.pen + posPen,
                part: m3.part
              });
            }
          } else {
            pushYearless(m3.month, dt.value, /* @__PURE__ */ new Set([mt.index, dt.index]), false, m3.pen, m3.part);
          }
        }
      }
    }
  } else if (monthToks.length) {
    const hasOutDay = numToks.some((t3) => t3.value >= 32 && t3.value < 1e3);
    if (numToks.some((t3) => t3.value === 0) || yearNums.length > 0 && hasOutDay) {
      if (diag) diag.bad = true;
    } else if (!separated.length && !namedSep.length && !hasOutDay && numToks.length === yearNums.length) {
      for (const mt of monthToks) {
        if (mt.len < 3) continue;
        for (const m3 of mt.months) {
          if (m3.part) continue;
          const entries = yearNums.length ? yearNums.map((y3) => ({
            year: y3.value,
            exY: true,
            yIdx: (
              /** @type {number | null} */
              y3.index
            ),
            pen: 0
          })) : resolveYears(m3.month < today.month, today.year, dayFavor).map((year, idx) => ({
            year,
            exY: false,
            yIdx: (
              /** @type {number | null} */
              null
            ),
            pen: idx * 2
          }));
          for (const e3 of entries) {
            const used = /* @__PURE__ */ new Set([mt.index, ...e3.yIdx !== null ? [e3.yIdx] : []]);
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
  if (!monthToks.length && !separated.length && !namedSep.length) {
    if (yearNums.length === 1 && yearNums[0] && !dayToks.length && numToks.length === 1) {
      const isEnd = timeFavor === "end";
      push(yearNums[0].value, isEnd ? 12 : 1, isEnd ? 31 : 1, /* @__PURE__ */ new Set([yearNums[0].index]), {
        exM: false,
        exD: false,
        boundary: isEnd ? "endOfYear" : "startOfYear"
      });
    }
    const nonYear = numToks.filter((t3) => t3.value < 1e3);
    if (nonYear.length >= 2 && nonYear[0] && nonYear[1]) {
      const [first, second] = nonYear;
      const fy = yearNums[0] || (nonYear.length >= 3 ? shortYears.find((t3) => t3.index !== first.index && t3.index !== second.index) || null : null);
      for (const p3 of getPairMonthDay(first.value, second.value, order2)) {
        if (fy) {
          push(fy.value, p3.month, p3.day, /* @__PURE__ */ new Set([first.index, second.index, fy.index]), {
            ambig: p3.ambig,
            pen: p3.pen
          });
        } else {
          pushYearless(p3.month, p3.day, /* @__PURE__ */ new Set([first.index, second.index]), p3.ambig, p3.pen, false);
        }
      }
    }
    if (dayToks[0]) {
      const fd = dayToks[0];
      const fy = yearNums[0] || null;
      push(
        fy ? fy.value : today.year,
        today.month,
        fd.value,
        /* @__PURE__ */ new Set([fd.index, ...fy ? [fy.index] : []]),
        { exY: Boolean(fy), exM: false }
      );
    }
  }
  if (!separated.length && !namedSep.length && !numToks.length && !dayToks.length && weekdayToks.length) {
    for (const wt of weekdayToks) {
      for (const w3 of wt.weekdays) {
        const past = getWeekdayDate(today, w3.weekday, "past");
        const up = getWeekdayDate(today, w3.weekday, "future");
        const cands = w3.weekday === today.weekday ? dayFavor === "future" ? [up, today, shiftDate(today, { days: -7 })] : [shiftDate(today, { days: -7 }), today, up] : dayFavor === "future" ? [up, past] : [past, up];
        cands.forEach(
          (c3, idx) => push(c3.year, c3.month, c3.day, /* @__PURE__ */ new Set([wt.index]), {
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
  if (diag && (separated.length || namedSep.length) && !out.length) diag.bad = true;
  return out;
}
function scoreCandidate(c3, exTime, assumed, ignored, mode) {
  return 100 + (c3.exY ? 9 : -9) + (c3.exM ? 8 : -8) + (c3.exD ? 8 : -8) + (exTime ? 12 : mode === "datetime" ? -4 : 0) - (c3.ambig ? 3 : 0) - c3.pen * 2 - (c3.part ? 2 : 0) - (assumed ? 2 : 0) - (c3.boundary !== "none" ? 2 : 0) - ignored * 2;
}
function toTimeLabel(h3, min2, s3, ms, incS, incMs) {
  const sec = incMs ? `:${pad(s3)}.${pad(ms, 3)}` : incS ? `:${pad(s3)}` : "";
  return `${h3 % 12 || 12}:${pad(min2)}${sec} ${h3 >= 12 ? "PM" : "AM"}`;
}
var toDateLabel = (y3, m3, d3) => `${MONTH_SHORT[m3 - 1] || MONTH_SHORT[0]} ${d3}, ${y3}`;
var formatDateTimeLabel = (y3, m3, d3, h3, min2, s3, ms, tz, allowS, allowMs, dateLbl) => `${dateLbl || toDateLabel(y3, m3, d3)} - ${toTimeLabel(
  h3,
  min2,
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
var suggestionComparableValue = (s3) => s3.mode === "date" ? Date.UTC(s3.year, s3.month - 1, s3.day) : Date.parse(s3.value);
function isWithinBounds(s3, min2, max2) {
  const v3 = suggestionComparableValue(s3);
  return !Number.isNaN(v3) && (min2 === null || v3 >= min2) && (max2 === null || v3 <= max2);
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
function formatRangeDurationHint(start2, end2, mode, swapped = false) {
  let base = "";
  if (mode === "datetime" && !start2.inferredTime && !end2.inferredTime) {
    const sm = Date.parse(start2.value);
    const em = Date.parse(end2.value);
    if (!Number.isNaN(sm) && !Number.isNaN(em) && em >= sm) {
      const mins = Math.round((em - sm) / 6e4);
      if (mins < 2880) {
        base = mins < 60 ? `${mins} min` : mins % 60 === 0 ? plural(mins / 60, "hour") : `${Math.floor(mins / 60)}h ${mins % 60}m`;
      }
    }
  }
  if (!base) {
    const days = Math.max(
      1,
      Math.round(
        (Date.UTC(end2.year, end2.month - 1, end2.day) - Date.UTC(start2.year, start2.month - 1, start2.day)) / 864e5
      ) + 1
    );
    base = days <= 31 ? plural(days, "day") : days < 365 ? `~${plural(Math.max(1, Math.round(days / 30.4375)), "month")}` : `~${plural(Math.max(1, Math.round(days / 365.25)), "year")}`;
  }
  return swapped ? `${base} (swapped)` : base;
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
function buildDefaultSuggestion(mode, timeFavor, timezone, defaultDate, now) {
  const { year, month, day } = getCalendarDateInTimeZone(defaultDate, timezone);
  const today = getCalendarDateInTimeZone(now, timezone);
  const common = {
    score: -1e3,
    timezone,
    mode,
    inferredYear: true,
    inferredMonth: true,
    inferredDay: true,
    inferredTime: true
  };
  if (mode === "date") {
    return makeSuggestion(
      {
        ...common,
        label: toDateLabel(year, month, day),
        value: formatISODate({ year, month, day }),
        year,
        month,
        day
      },
      today,
      now
    );
  }
  const isEnd = timeFavor === "end";
  const [hour, minute, second, millisecond] = isEnd ? [23, 59, 59, 999] : [0, 0, 0, 0];
  const inferredBoundary = isEnd ? "endOfDay" : "startOfDay";
  const res = resolveZonedDateTime(
    { year, month, day, hour, minute, second },
    millisecond,
    timezone,
    true
  );
  return makeSuggestion(
    {
      ...common,
      label: `${toDateLabel(year, month, day)} - ${boundaryLabel(inferredBoundary)} (${timezone})`,
      value: res.iso || "",
      inferredBoundary,
      ...res.parts || { year, month, day, hour, minute, second, millisecond }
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
    timezone: options.timezone || Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC",
    order: resolveDateOrder(options.dateOrder || "DMY", options.locale),
    allowS: Boolean(options.allowSeconds),
    allowMs: Boolean(options.allowMilliseconds),
    min: toComparableValue(options.minValue, mode),
    max: toComparableValue(options.maxValue, mode),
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
  const tzMatch = (tokens[lastIdx] || "").match(/^\(([^()]+)\)$/);
  if (tzMatch?.[1]) {
    const canonical = resolveCanonicalTimeZone(tzMatch[1], defaultTz);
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
    explicitBoundary = /** @type {InferredBoundary} */
    `${t3}Of${(third[0] || "").toUpperCase()}${third.slice(1)}`;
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
  const { mode, timezone, allowS, allowMs, min: min2, max: max2 } = opts;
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
    mode === "date" ? {
      label: toDateLabel(target.year, target.month, target.day),
      value: formatISODate(target),
      score: 140,
      timezone,
      mode,
      inferredYear: false,
      inferredMonth: false,
      inferredDay: false,
      inferredTime: true,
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
      score: 140,
      timezone,
      mode,
      inferredYear: false,
      inferredMonth: false,
      inferredDay: false,
      inferredTime: false,
      ...target
    },
    today,
    opts.now
  );
  const ok = !(min2 !== null && max2 !== null && min2 > max2) && isWithinBounds(suggestion, min2, max2);
  return { suggestion: ok ? suggestion : null, detail: ok ? null : "out_of_bounds" };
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
    order: order2,
    allowS,
    allowMs,
    min: min2,
    max: max2,
    maxOpts
  } = opts;
  const inverted = min2 !== null && max2 !== null && min2 > max2;
  if (!normalized) {
    if (!includeDefault || inverted)
      return { suggestions: [], invalidDetail: null, invalidTimezone: null };
    const def = buildDefaultSuggestion(mode, timeFavor, timezone, defaultDate, now);
    return {
      suggestions: isWithinBounds(def, min2, max2) ? [def] : [],
      invalidDetail: null,
      invalidTimezone: null
    };
  }
  const iso = parseISODateTimeSuggestion(normalized, opts);
  if (iso) {
    return {
      suggestions: iso.suggestion ? [iso.suggestion] : [],
      invalidDetail: iso.detail,
      invalidTimezone: iso.detail === "dst_gap" ? timezone : null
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
  const today = getCalendarDateInTimeZone(now, timezone);
  const diag = { bad: false };
  let dateCands = parseDateCandidates(tokens, consumed, today, order2, effFavor, dayFavor, diag);
  if (!dateCands.length && mode === "datetime" && (timeCands.length || explicitBoundary === "startOfDay" || explicitBoundary === "endOfDay")) {
    dateCands = [makeParsedDate(today, /* @__PURE__ */ new Set(), { exY: false, exM: false, exD: false })];
  }
  if (!dateCands.length) {
    return {
      suggestions: [],
      invalidDetail: diag.bad ? "invalid_date" : null,
      invalidTimezone: null
    };
  }
  const suggestions = [];
  const seen = /* @__PURE__ */ new Set();
  let sawDstGap = false;
  for (const dc of dateCands) {
    const baseUsed = /* @__PURE__ */ new Set([...dc.used, ...hintIndices]);
    const inferredFlags = {
      timezone,
      mode,
      inferredYear: !dc.exY,
      inferredMonth: !dc.exM,
      inferredDay: !dc.exD
    };
    if (mode === "date") {
      const value = formatISODate(dc);
      if (seen.has(value)) continue;
      seen.add(value);
      const rel = formatRelativeHint(dc.year, dc.month, dc.day, value, true, today, now, mode);
      const pref = boundaryLabel(dc.boundary);
      suggestions.push(
        makeSuggestion(
          {
            ...inferredFlags,
            label: toParsedDateLabel(dc, today),
            hint: pref ? `${pref} \xB7 ${rel}` : rel,
            value,
            score: scoreCandidate(
              dc,
              false,
              false,
              Math.max(0, tokens.length - baseUsed.size),
              mode
            ),
            inferredBoundary: dc.boundary,
            inferredTime: true,
            year: dc.year,
            month: dc.month,
            day: dc.day
          },
          today,
          now
        )
      );
      continue;
    }
    if (timeCands.length) {
      for (const tc of timeCands) {
        const rawParts = {
          year: dc.year,
          month: dc.month,
          day: dc.day,
          hour: tc.hour,
          minute: tc.minute,
          second: tc.second
        };
        const res2 = resolveZonedDateTime(rawParts, tc.millisecond, sourceTimezone);
        if (!res2.iso) {
          if (res2.dstGap) sawDstGap = true;
          continue;
        }
        if (seen.has(res2.iso)) continue;
        seen.add(res2.iso);
        const used = new Set(baseUsed);
        addTimeIndices(tokens, tc.used, used);
        const { parts: p4, conv: conv2 } = projectToTimeZone(res2.iso, sourceTimezone, timezone, {
          ...rawParts,
          millisecond: tc.millisecond
        });
        const dLbl = conv2 ? toDateLabel(p4.year, p4.month, p4.day) : toParsedDateLabel(dc, today);
        suggestions.push(
          makeSuggestion(
            {
              ...inferredFlags,
              label: `${dLbl} - ${toTimeLabel(p4.hour, p4.minute, p4.second, p4.millisecond, tc.hadS, tc.hadMs)} (${timezone})`,
              value: res2.iso,
              score: scoreCandidate(
                dc,
                true,
                tc.assumed,
                Math.max(0, tokens.length - used.size),
                mode
              ),
              inferredTime: false,
              ...p4
            },
            today,
            now
          )
        );
      }
      continue;
    }
    const b2 = explicitBoundary || (dc.boundary === "none" ? effFavor === "end" ? "endOfDay" : "startOfDay" : dc.boundary);
    const [hour, minute, second, millisecond] = b2.startsWith("end") ? [23, 59, 59, 999] : [0, 0, 0, 0];
    const res = resolveZonedDateTime(
      { year: dc.year, month: dc.month, day: dc.day, hour, minute, second },
      millisecond,
      sourceTimezone,
      true
    );
    if (!res.iso || seen.has(res.iso)) continue;
    seen.add(res.iso);
    const { parts: p3, conv } = projectToTimeZone(
      res.iso,
      sourceTimezone,
      timezone,
      res.parts || {
        year: dc.year,
        month: dc.month,
        day: dc.day,
        hour,
        minute,
        second,
        millisecond
      }
    );
    const score = scoreCandidate(dc, false, false, Math.max(0, tokens.length - baseUsed.size), mode) + (b2 === "startOfYear" || b2 === "endOfYear" ? 1 : 0);
    suggestions.push(
      makeSuggestion(
        {
          ...inferredFlags,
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
          ) : `${toParsedDateLabel(dc, today)} - ${boundaryLabel(b2)} (${timezone})`,
          value: res.iso,
          score,
          inferredBoundary: b2,
          inferredTime: !explicitBoundary,
          ...p3
        },
        today,
        now
      )
    );
  }
  const sliced = (inverted ? [] : suggestions.filter((s3) => isWithinBounds(s3, min2, max2))).sort(
    (a3, b2) => b2.score - a3.score || a3.year - b2.year || a3.month - b2.month || a3.day - b2.day || a3.hour - b2.hour || a3.minute - b2.minute || a3.second - b2.second || a3.millisecond - b2.millisecond || a3.label.localeCompare(b2.label)
  ).slice(0, maxOpts);
  const invalidDetail = sliced.length ? null : suggestions.length ? "out_of_bounds" : sawDstGap ? "dst_gap" : diag.bad ? "invalid_date" : null;
  return {
    suggestions: sliced,
    invalidDetail,
    invalidTimezone: invalidDetail === "dst_gap" ? sourceTimezone : null
  };
}
var buildPointSuggestions = (input, opts) => parsePointInput(input, opts).suggestions;
function buildDateSuggestions(input, options = {}) {
  return buildPointSuggestions(input, resolveParserOptions(options));
}
function anchorDate(y3, m3, d3, tz) {
  const { iso } = calendarPartsToUTCISO(
    { year: y3, month: m3, day: d3, hour: 12, minute: 0, second: 0 },
    tz
  );
  return new Date(iso || Date.UTC(y3, m3 - 1, d3, 12));
}
function isTimeOnlySegment(input, opts) {
  if (opts.mode !== "datetime") return false;
  const norm = normalizeInput(input || "");
  if (!norm || parseISODateTimeSuggestion(norm, opts)) return false;
  const tokens = norm.split(" ").filter(Boolean);
  const { consumed, explicitBoundary } = extractExplicitDisplayHints(tokens, opts.timezone);
  const times = parseTimeCandidates(tokens, opts.allowS, opts.allowMs);
  if (!times.length && explicitBoundary !== "startOfDay" && explicitBoundary !== "endOfDay")
    return false;
  for (const t3 of times) addTimeIndices(tokens, t3.used, consumed);
  return !parseDateCandidates(
    tokens,
    consumed,
    getCalendarDateInTimeZone(opts.now, opts.timezone),
    opts.order,
    opts.timeFavor,
    opts.dayFavor
  ).length;
}
var isBareDaySegment = (list) => list.length > 0 && list.every((s3) => s3.inferredMonth && !s3.inferredDay);
var isYearlessMonthDay = (s3) => s3.inferredYear && !s3.inferredMonth;
var GHOST_UNIT_WORDS = ["days", "weeks", "months", "years"];
var GHOST_GENERAL_WORDS = [
  ...RELATIVE_DAY_KEYS,
  ...WEEKDAY_KEYS,
  ...MONTH_KEYS,
  ...WEEKDAY_DIRECTION_KEYS,
  "this",
  "from",
  "between",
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
    candidates = prevNum === 1 ? ["day", "week", "month", "year", ...isDigit ? MONTH_KEYS : []] : isDigit && prevNum <= 31 ? [...GHOST_UNIT_WORDS, ...MONTH_KEYS] : GHOST_UNIT_WORDS;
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
    candidates = [...WEEKDAY_KEYS, "week", "weekend", "month", "year"];
  } else if (/^(days?|weeks?|months?|years?)$/.test(prev)) {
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
var RANGE_CONNECTOR_FUZZY_KEYS = ["until", "through", "upto"];
function splitRangeInput(norm) {
  const between = norm.match(/^between\s+(.+?)\s+and\s+(.+)$/);
  if (between?.[1] && between[2]) return [between[1], between[2]];
  const cleaned = norm.replace(/^from\s+/, "");
  const direct = cleaned.match(
    /^(.*?)\s(?:to|until|til|till|through|thru|upto|up to|->|[–—])\s(.*)$|^(.*?)\s*\.\.\s*(.*)$/
  );
  if (direct) {
    const l3 = direct[1] || direct[3] || "";
    const r3 = direct[2] || direct[4] || "";
    if (l3 && r3) return [l3, r3];
  }
  const yr = cleaned.match(/^(\d{4})-(\d{4})$/);
  if (yr?.[1] && yr[2]) return [yr[1], yr[2]];
  const md = cleaned.match(/^([a-z]+)\s+(\d{1,2})-(\d{1,2})(?:\s+(\d{2,4}))?$/);
  if (md?.[1] && monthMatches(md[1]).length) {
    return [`${md[1]} ${md[2]}`, `${md[3]}${md[4] ? ` ${md[4]}` : ""}`];
  }
  const dm = cleaned.match(/^(\d{1,2})-(\d{1,2})\s+([a-z]+)(?:\s+(\d{2,4}))?$/);
  if (dm?.[3] && monthMatches(dm[3]).length) {
    return [dm[1] || "", `${dm[2]} ${dm[3]}${dm[4] ? ` ${dm[4]}` : ""}`];
  }
  const tokens = cleaned.split(" ").filter(Boolean);
  for (let i4 = 1; i4 < tokens.length - 1; i4 += 1) {
    const t3 = normalizeToken(tokens[i4] || "");
    if (t3.length >= 4 && /^[a-z]+$/.test(t3) && !monthMatches(t3).length && !weekdayMatches(t3).length && !matchRelativeDayKeyword(t3) && fuzzyWordMatches(t3, RANGE_CONNECTOR_FUZZY_KEYS).length) {
      return [tokens.slice(0, i4).join(" "), tokens.slice(i4 + 1).join(" ")];
    }
  }
  const hy = cleaned.match(/^(.*?)\s-\s(.*)$/);
  return hy?.[1] && hy[2] ? [hy[1], hy[2]] : null;
}
function resolveRangePresetBounds(norm, today, dayFavor) {
  const rm = norm.match(
    /^(last|past|previous|prev|next|coming|upcoming)\s+(?:(\d+)\s*([a-z]+)|(.+?)\s+([a-z]+))$/
  );
  if (rm) {
    const amount = parseWordOrInt(rm[2] || rm[4] || "");
    const unit = normalizeDurationUnit(rm[3] || rm[5] || "");
    if (amount && amount >= 1 && unit) {
      const sign = getDirectionOffset(rm[1] || "") === 1 ? 1 : -1;
      const shift = unit === "day" ? { days: sign * (amount - 1) } : unit === "week" ? { days: sign * (amount * 7 - 1) } : unit === "month" ? { months: sign * amount, days: -sign } : { years: sign * amount, days: -sign };
      const other = shiftDate(today, shift);
      return [sign > 0 ? [today, other] : [other, today]];
    }
  }
  const pm = norm.match(
    /^(this|last|past|previous|prev|next|coming|upcoming)\s+(week|wk|month|mo|year|yr|weekend)$/
  );
  if (pm?.[1] && pm[2]) {
    const unit = pm[2] === "weekend" ? "weekend" : pm[2].startsWith("w") ? "week" : pm[2].startsWith("m") ? "month" : "year";
    return [getPeriodRange(unit, getDirectionOffset(pm[1]) ?? 0, today)];
  }
  const qRange = parseQuarterRange(norm, today.year);
  if (qRange) return [qRange];
  if (norm === "ytd" || norm === "year to date")
    return [[{ year: today.year, month: 1, day: 1 }, today]];
  if (norm === "mtd" || norm === "month to date")
    return [[{ year: today.year, month: today.month, day: 1 }, today]];
  if (norm === "wtd" || norm === "week to date") return [[startOfIsoWeek(today), today]];
  const mt = parseMonthTarget(norm, today, dayFavor, false);
  if (mt) {
    return mt.years.map((year) => [
      { year, month: mt.month, day: 1 },
      { year, month: mt.month, day: daysInMonth(year, mt.month) }
    ]);
  }
  return [];
}
function formatRangeLabel(s3, e3, tz, mode) {
  const hasWd = /^(Past|Upcoming|Today)\s+/.test(s3.label) || /^(Past|Upcoming|Today)\s+/.test(e3.label);
  const sameDay = s3.year === e3.year && s3.month === e3.month && s3.day === e3.day;
  if (mode === "date") {
    if (hasWd) return `${s3.label} to ${e3.label}`;
    if (sameDay) return s3.label;
    const sm = MONTH_SHORT[s3.month - 1] || MONTH_SHORT[0];
    const em = MONTH_SHORT[e3.month - 1] || MONTH_SHORT[0];
    if (s3.year === e3.year && s3.month === e3.month) return `${sm} ${s3.day} \u2013 ${e3.day}, ${s3.year}`;
    if (s3.year === e3.year) return `${sm} ${s3.day} \u2013 ${em} ${e3.day}, ${s3.year}`;
    return `${s3.label} \u2013 ${e3.label}`;
  }
  const suf = ` (${tz})`;
  const strip = (lbl) => lbl.endsWith(suf) ? lbl.slice(0, -suf.length) : lbl;
  const sc = strip(s3.label);
  const ec = strip(e3.label);
  if (sameDay && !hasWd) {
    const si = sc.indexOf(" - ");
    const ei = ec.indexOf(" - ");
    if (si !== -1 && ei !== -1)
      return `${sc.slice(0, si)} - ${sc.slice(si + 3)} \u2013 ${ec.slice(ei + 3)}${suf}`;
  }
  return `${sc} to ${ec}${suf}`;
}
function buildDateRangeSuggestions(input, options = {}) {
  const norm = normalizeInput(input || "");
  if (!norm) return [];
  const opts = resolveParserOptions({ ...options, includeDefaultOption: false });
  const { min: min2, max: max2, maxOpts, mode, now, timezone } = opts;
  const unbounded = { ...opts, min: null, max: null };
  const leftOpts = { ...unbounded, timeFavor: (
    /** @type {const} */
    "start"
  ) };
  const rightOpts = { ...unbounded, timeFavor: (
    /** @type {const} */
    "end"
  ) };
  const parseAt = (seg, so, y3, m3, d3) => buildPointSuggestions(seg, { ...so, now: anchorDate(y3, m3, d3, timezone) });
  const ranges = [];
  const seen = /* @__PURE__ */ new Set();
  const addPair = (s3, e3, bonus = 10, swapped = false) => {
    const sc = suggestionComparableValue(s3);
    const ec = suggestionComparableValue(e3);
    if (Number.isNaN(sc) || Number.isNaN(ec) || sc > ec || !isWithinBounds(s3, min2, max2) || !isWithinBounds(e3, min2, max2)) {
      return false;
    }
    const key = `${s3.value}::${e3.value}`;
    if (seen.has(key)) return true;
    seen.add(key);
    ranges.push({
      label: formatRangeLabel(s3, e3, timezone, mode),
      hint: formatRangeDurationHint(s3, e3, mode, swapped),
      startLabel: s3.label,
      endLabel: e3.label,
      startValue: s3.value,
      endValue: e3.value,
      score: s3.score + e3.score + bonus,
      timezone,
      mode
    });
    return true;
  };
  const today = getCalendarDateInTimeZone(now, timezone);
  const presets = resolveRangePresetBounds(norm, today, opts.dayFavor);
  if (presets.length) {
    presets.forEach(([sd, ed], idx) => {
      const s3 = buildPointSuggestions(formatISODate(sd), leftOpts)[0];
      const e3 = buildPointSuggestions(formatISODate(ed), rightOpts)[0];
      if (s3 && e3) addPair(s3, e3, 20 - idx * 2);
    });
    return ranges.slice(0, maxOpts);
  }
  const split = splitRangeInput(norm);
  if (!split) return [];
  let [leftInput, rightInput] = split;
  let sharedTz = null;
  const rTz = rightInput.match(/\s\(([^()]+)\)$/);
  if (rTz?.[1] && !/\([^()]+\)$/.test(leftInput)) {
    const canonical = resolveCanonicalTimeZone(rTz[1], timezone);
    if (canonical) {
      sharedTz = canonical;
      leftInput = `${leftInput} (${canonical})`;
    }
  }
  const lTime = isTimeOnlySegment(leftInput, leftOpts);
  const rTime = isTimeOnlySegment(rightInput, rightOpts);
  if (rTime && !lTime) {
    for (const s3 of buildPointSuggestions(leftInput, leftOpts)) {
      const cal = sharedTz && sharedTz !== timezone ? getCalendarDateInTimeZone(new Date(s3.value), sharedTz) : s3;
      let matched = false;
      for (const e3 of parseAt(rightInput, rightOpts, cal.year, cal.month, cal.day)) {
        if (addPair(s3, e3, 12)) matched = true;
      }
      if (!matched) {
        const next = shiftDate(cal, { days: 1 });
        for (const e3 of parseAt(rightInput, rightOpts, next.year, next.month, next.day))
          addPair(s3, e3, 10);
      }
    }
  } else if (lTime && !rTime) {
    for (const e3 of buildPointSuggestions(rightInput, rightOpts)) {
      for (const s3 of parseAt(leftInput, leftOpts, e3.year, e3.month, e3.day)) addPair(s3, e3, 12);
    }
  } else if (lTime && rTime) {
    const starts = buildPointSuggestions(leftInput, leftOpts);
    const ends = buildPointSuggestions(rightInput, rightOpts);
    let matched = false;
    for (const s3 of starts) for (const e3 of ends) if (addPair(s3, e3, 10)) matched = true;
    if (!matched) {
      for (const s3 of starts) {
        const next = shiftDate(s3, { days: 1 });
        for (const e3 of parseAt(rightInput, rightOpts, next.year, next.month, next.day))
          addPair(s3, e3, 8);
      }
    }
  } else {
    let starts = buildPointSuggestions(leftInput, leftOpts);
    let ends = buildPointSuggestions(rightInput, rightOpts);
    const recover = (known, target, to, dy) => known.flatMap(
      (s3) => s3.inferredYear ? [] : [...parseAt(target, to, s3.year, s3.month, 1), ...parseAt(target, to, s3.year + dy, 1, 1)]
    );
    if (starts.length && !ends.length) ends = recover(starts, rightInput, rightOpts, 1);
    else if (ends.length && !starts.length) starts = recover(ends, leftInput, leftOpts, -1);
    if (!starts.length || !ends.length) return [];
    const lBare = isBareDaySegment(starts);
    const rBare = isBareDaySegment(ends);
    if (rBare && !lBare) {
      const addBareEnd = (s3, e3, bonus) => {
        if (s3.inferredYear && !e3.inferredYear) {
          let ok = false;
          for (const rs of parseAt(leftInput, leftOpts, e3.year, 1, 1))
            if (addPair(rs, e3, bonus)) ok = true;
          return ok;
        }
        return addPair(s3, e3, bonus);
      };
      for (const s3 of starts) {
        if (s3.inferredMonth) continue;
        const ctxEnds = parseAt(rightInput, rightOpts, s3.year, s3.month, 1);
        let matched = false;
        for (const e3 of ctxEnds) if (addBareEnd(s3, e3, 14)) matched = true;
        if (!matched && ctxEnds.length) {
          const nm = shiftDate({ year: s3.year, month: s3.month, day: 1 }, { months: 1 });
          for (const e3 of parseAt(rightInput, rightOpts, nm.year, nm.month, 1))
            addBareEnd(s3, e3, 10);
        }
      }
    } else if (lBare && !rBare) {
      for (const e3 of ends) {
        if (e3.inferredMonth) continue;
        for (const s3 of parseAt(leftInput, leftOpts, e3.year, e3.month, 1)) addPair(s3, e3, 14);
      }
    } else {
      const tryYears = (seg, so, y1, y22, fn3) => {
        let ok = false;
        for (const c3 of parseAt(seg, so, y1, 1, 1)) if (fn3(c3, 16)) ok = true;
        if (!ok) for (const c3 of parseAt(seg, so, y22, 1, 1)) fn3(c3, 14);
      };
      for (const s3 of starts) {
        for (const e3 of ends) {
          if (isYearlessMonthDay(s3) && !e3.inferredYear) {
            tryYears(leftInput, leftOpts, e3.year, e3.year - 1, (rs, b2) => addPair(rs, e3, b2));
            addPair(s3, e3, 10);
          } else if (!s3.inferredYear && isYearlessMonthDay(e3)) {
            tryYears(rightInput, rightOpts, s3.year, s3.year + 1, (re, b2) => addPair(s3, re, b2));
          } else {
            addPair(s3, e3, 10);
          }
        }
      }
      if (!ranges.length && ends.some(isYearlessMonthDay)) {
        for (const s3 of starts) {
          for (const re of parseAt(rightInput, rightOpts, s3.year + 1, 1, 1)) addPair(s3, re, 10);
        }
      }
      const [pS, pE] = [starts[0], ends[0]];
      const sameMonthRev = Boolean(
        pS && pE && pS.year === pE.year && pS.month === pE.month && pS.day > pE.day
      );
      if (!ranges.length || sameMonthRev) {
        const swStarts = buildPointSuggestions(rightInput, leftOpts);
        const swEnds = buildPointSuggestions(leftInput, rightOpts);
        for (const ss of swStarts) {
          for (const se of swEnds) {
            if (sameMonthRev && (ss.year !== se.year || ss.month !== se.month)) continue;
            addPair(ss, se, sameMonthRev ? 14 : -5, true);
          }
        }
      }
    }
  }
  return ranges.sort(
    (a3, b2) => b2.score - a3.score || a3.startValue.localeCompare(b2.startValue) || a3.endValue.localeCompare(b2.endValue) || a3.label.localeCompare(b2.label)
  ).slice(0, maxOpts);
}
function isoToDisplayLabel(value, options = {}) {
  if (!value) return "";
  const mode = options.mode || "date";
  const timezone = options.timezone || Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
  try {
    if (mode === "date") {
      const p3 = parseISODate(value);
      if (!p3) return "";
      if (options.labelFormatter) {
        return options.labelFormatter({
          ...p3,
          hour: 0,
          minute: 0,
          second: 0,
          millisecond: 0,
          timezone,
          mode
        });
      }
      return toDateLabel(p3.year, p3.month, p3.day);
    }
    const msEpoch = Date.parse(value);
    if (Number.isNaN(msEpoch)) return "";
    const z3 = getZonedParts(msEpoch, timezone);
    const ms = new Date(msEpoch).getUTCMilliseconds();
    if (options.labelFormatter)
      return options.labelFormatter({ ...z3, millisecond: ms, timezone, mode });
    return formatDateTimeLabel(
      z3.year,
      z3.month,
      z3.day,
      z3.hour,
      z3.minute,
      z3.second,
      ms,
      timezone,
      Boolean(options.allowSeconds),
      Boolean(options.allowMilliseconds)
    );
  } catch {
    return "";
  }
}
function validateDateInput(input, options = {}) {
  if (!normalizeInput(input || "")) {
    return {
      isValid: !options.required,
      isEmpty: true,
      reason: options.required ? "empty" : null,
      invalidDetail: null,
      message: null,
      suggestions: []
    };
  }
  const parsed = parsePointInput(
    input,
    resolveParserOptions({ ...options, includeDefaultOption: false })
  );
  const isValid = parsed.suggestions.length > 0;
  const invalidDetail = isValid ? null : parsed.invalidDetail;
  const message = invalidDetail === "dst_gap" ? `Invalid time (skipped for daylight saving in ${parsed.invalidTimezone || "selected timezone"})` : invalidDetail === "invalid_date" ? "Invalid calendar date" : invalidDetail === "out_of_bounds" ? "Outside allowed date range" : null;
  return {
    isValid,
    isEmpty: false,
    reason: isValid ? null : "invalid",
    invalidDetail,
    message,
    suggestions: parsed.suggestions
  };
}

// lib/PreactDatefield.jsx
var Portal = ({ parent, children, rootElementRef }) => {
  const target = parent ?? (typeof document !== "undefined" ? document.body : null);
  const [dir, setDir] = h2(
    /** @type {string | null} */
    null
  );
  y2(() => {
    if (rootElementRef?.current && target && typeof window !== "undefined") {
      const rootDir = window.getComputedStyle(rootElementRef.current).direction;
      setDir(rootDir !== window.getComputedStyle(target).direction ? rootDir : null);
    }
  }, [rootElementRef, target]);
  if (!target) return null;
  return $2(
    dir ? /* @__PURE__ */ u3("div", { dir: (
      /** @type {"auto" | "rtl" | "ltr"} */
      dir
    ), style: { direction: dir }, children }) : children,
    target
  );
};
var BASE_POPPER_MODIFIERS = [
  { name: "flip", enabled: true },
  { name: "eventListeners", enabled: true, options: { scroll: true, resize: true } }
];
var dropdownPopperModifiers = [
  ...BASE_POPPER_MODIFIERS,
  {
    name: "referenceElementWidth",
    enabled: true,
    phase: "beforeWrite",
    requires: ["computeStyles"],
    // @ts-ignore
    fn: ({ state }) => {
      state.styles.popper.minWidth = `${state.rects.reference.width}px`;
    },
    // @ts-ignore
    effect: ({ state }) => {
      state.elements.popper.style.minWidth = `${state.elements.reference.offsetWidth}px`;
    }
  }
];
var calendarPopperModifiers = [
  ...BASE_POPPER_MODIFIERS,
  { name: "offset", options: { offset: [0, 4] } }
];
var getPlacement = (el) => window.getComputedStyle(el).direction === "rtl" ? "bottom-end" : "bottom-start";
var preventMouseDown = (e3) => e3.preventDefault();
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
  theme = "system",
  tray = false,
  trayBreakpoint = "768px",
  trayLabel: trayLabelProp,
  showClearButton = false,
  portal,
  rootElementProps,
  inputProps = {},
  maxSuggestions = 10,
  showCalendar = true,
  calendar: calendarProp,
  firstDayOfWeek
}) => {
  const CalendarComponent = showCalendar ? calendarProp || PreactCalendar : null;
  const timezone = timezoneProp || Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
  const locale = localeProp || (typeof navigator !== "undefined" ? navigator.language : void 0) || void 0;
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
  const [hasUserNavigated, setHasUserNavigated] = h2(false);
  const [announcement, setAnnouncement] = h2("");
  const [activeDescendantValue, setActiveDescendantValue] = h2("");
  const [trayLabel, setTrayLabel] = h2(trayLabelProp || "");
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
    /** @type {HTMLUListElement | null} */
    null
  );
  const calendarPopperRef = A2(
    /** @type {HTMLDivElement | null} */
    null
  );
  const suppressFocusOpenRef = A2(false);
  const trayClosedExplicitlyRef = A2(false);
  const previousValidValueRef = A2(value || "");
  const lastCommittedRef = A2({ value: value || "", label: "" });
  y2(() => {
    previousValidValueRef.current = value || "";
    if (!value) lastCommittedRef.current = { value: "", label: "" };
  }, [value]);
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
  const suggestions = T2(
    () => buildDateSuggestions(activeInputValue, parserOptions),
    [activeInputValue, parserOptions]
  );
  const filteredOptions = T2(
    () => suggestions.map((s3) => ({
      label: labelFormatter ? labelFormatter(s3) : s3.label,
      hint: s3.hint,
      value: s3.value
    })),
    [suggestions, labelFormatter]
  );
  const hasEditedInput = Boolean(inputValue.trim() && inputValue !== displayLabel);
  const ghostTail = T2(
    () => shouldUseTray || !getIsFocused() || !hasEditedInput ? "" : getDateGhostCompletion(inputValue),
    [shouldUseTray, getIsFocused, hasEditedInput, inputValue]
  );
  const noOptionsFound = T2(() => {
    if (suggestions.length > 0 || !activeInputValue.trim()) return "No dates found";
    return validateDateInput(activeInputValue, parserOptions).message || "No dates found";
  }, [suggestions.length, activeInputValue, parserOptions]);
  _2(() => {
    if (trayLabelProp) {
      setTrayLabel(trayLabelProp);
      return;
    }
    const el = typeof document !== "undefined" ? inputRef.current : null;
    if (!el) return;
    const labelledBy = el.getAttribute("aria-labelledby");
    const label = labelledBy && document.getElementById(labelledBy)?.textContent || el.getAttribute("aria-label") || el.id && document.querySelector(`label[for="${el.id}"]`)?.textContent || el.closest("label")?.textContent || el.getAttribute("title") || "";
    setTrayLabel(label.trim());
  }, [trayLabelProp]);
  const isListOpen = shouldUseTray ? getIsTrayOpen() : getIsDropdownOpen();
  const closeDropdown = () => {
    setIsDropdownOpen(false);
    setHasUserNavigated(false);
    if (dropdownPopperRef.current) dropdownPopperRef.current.style.display = "none";
    optionsListboxRef.current?.clearActiveDescendant();
  };
  _2(() => {
    if (getIsDropdownOpen() && !shouldUseTray && rootElementRef.current && dropdownPopperRef.current) {
      const popper2 = createPopper(rootElementRef.current, dropdownPopperRef.current, {
        placement: getPlacement(rootElementRef.current),
        // @ts-ignore
        modifiers: dropdownPopperModifiers
      });
      dropdownPopperRef.current.style.display = "block";
      return () => popper2.destroy();
    }
    if (shouldUseTray && dropdownPopperRef.current) {
      dropdownPopperRef.current.style.display = "none";
    }
  }, [getIsDropdownOpen, shouldUseTray]);
  _2(() => {
    if (!getIsCalendarOpen() || !CalendarComponent) return;
    const popper2 = !shouldUseTray && rootElementRef.current && calendarPopperRef.current ? createPopper(rootElementRef.current, calendarPopperRef.current, {
      placement: getPlacement(rootElementRef.current),
      // @ts-ignore
      modifiers: calendarPopperModifiers
    }) : null;
    const onOutside = (e3) => {
      const t3 = (
        /** @type {Node | null} */
        e3.target
      );
      if (t3 && !rootElementRef.current?.contains(t3) && !calendarPopperRef.current?.contains(t3)) {
        setIsCalendarOpen(false);
      }
    };
    document.addEventListener("mousedown", onOutside);
    document.addEventListener("focusin", onOutside);
    return () => {
      document.removeEventListener("mousedown", onOutside);
      document.removeEventListener("focusin", onOutside);
      popper2?.destroy();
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
    if (inputRef.current) {
      inputRef.current.value = canonicalLabel;
      inputRef.current.setCustomValidity("");
    }
    setAnnouncement(`Selected ${canonicalLabel}`);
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
    trayClosedExplicitlyRef.current = false;
  };
  const closeTray = () => {
    setIsTrayOpen(false);
    setTrayActiveInputValue("");
    trayClosedExplicitlyRef.current = true;
    inputRef.current?.focus();
  };
  const applyEditedInput = (next, moveCaret = false) => {
    lastCommittedRef.current = { value: "", label: "" };
    setHasUserNavigated(false);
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
    if (!ghostTail) return false;
    applyEditedInput(inputValue + ghostTail, true);
    return true;
  };
  const handleInputFocus = () => {
    setIsFocused(true);
    setHasUserNavigated(false);
    if (suppressFocusOpenRef.current) {
      suppressFocusOpenRef.current = false;
      return;
    }
    if (getIsCalendarOpen()) setIsCalendarOpen(false);
    if (shouldUseTray) {
      if (!trayClosedExplicitlyRef.current) openTray();
      trayClosedExplicitlyRef.current = false;
    } else {
      if (value) inputRef.current?.select();
      setIsDropdownOpen(true);
    }
  };
  const handleInputBlur = () => {
    if (getIsTrayOpen() || getIsCalendarOpen()) return;
    setIsFocused(false);
    closeDropdown();
    const input = inputRef.current;
    const text = input?.value?.trim() || "";
    if (!text) {
      clearCommitted();
      if (value !== "") onChange("");
      input?.setCustomValidity(required ? "Please select a date" : "");
    } else if (text === displayLabel || lastCommittedRef.current.value && text === lastCommittedRef.current.label) {
      input?.setCustomValidity("");
    } else {
      const validation = validateDateInput(text, parserOptions);
      const best = validation.suggestions[0];
      if (best) {
        commitValue(best.value, labelFormatter ? labelFormatter(best) : best.label, false);
      } else if (previousValidValueRef.current) {
        setInputValue(isoToDisplayLabel(previousValidValueRef.current, labelOptions));
        input?.setCustomValidity("");
      } else {
        setInputValue("");
        if (value !== "") onChange("");
        input?.setCustomValidity(required ? validation.message || "Please enter a valid date" : "");
      }
    }
    setAnnouncement("");
    if (onBlurProp && input) onBlurProp(new FocusEvent("blur"));
  };
  const handleNavKey = (e3, isEmpty, isTray) => {
    const method = NAV_KEY_METHOD[e3.key];
    if (!method) return false;
    const isHomeEnd = e3.key === "Home" || e3.key === "End";
    if (isHomeEnd && (!e3.ctrlKey && !isEmpty || !isTray && !getIsDropdownOpen())) {
      return false;
    }
    e3.preventDefault();
    if (!isTray) {
      if (!isHomeEnd) setIsDropdownOpen(true);
      setHasUserNavigated(true);
    }
    optionsListboxRef.current?.[method]();
    return true;
  };
  const handleTrayKeyDown = (e3) => {
    if (handleNavKey(e3, !trayActiveInputValue, true)) return;
    if (e3.key === "Tab" && !e3.shiftKey) {
      e3.preventDefault();
      optionsListboxRef.current?.selectActive();
    } else if (e3.key === "Enter") {
      e3.preventDefault();
      if (!optionsListboxRef.current?.selectActive() && !trayActiveInputValue.trim()) {
        clearCommitted();
        if (value !== "") onChange("");
        closeTray();
      }
    } else if (e3.key === "Escape") {
      e3.preventDefault();
      closeTray();
    }
  };
  const handleKeyDown = (e3) => {
    if (handleNavKey(e3, !inputValue, false)) return;
    if (e3.key === "ArrowRight") {
      const input = inputRef.current;
      if (ghostTail && input && input.selectionStart === inputValue.length && input.selectionEnd === inputValue.length) {
        e3.preventDefault();
        acceptGhostCompletion();
      }
    } else if (e3.key === "Tab" && !e3.shiftKey && getIsDropdownOpen()) {
      if (hasEditedInput || hasUserNavigated) {
        if (suggestions.length > 0) {
          optionsListboxRef.current?.selectActive();
        } else if (ghostTail) {
          e3.preventDefault();
          acceptGhostCompletion();
        }
      }
    } else if (e3.key === "Enter" && getIsDropdownOpen()) {
      e3.preventDefault();
      optionsListboxRef.current?.selectActive();
    } else if (e3.key === "Escape") {
      setInputValue(displayLabel);
      closeDropdown();
    }
  };
  const closeCalendar = (restoreFocus = true) => {
    setIsCalendarOpen(false);
    if (restoreFocus && !shouldUseTray && inputRef.current) {
      suppressFocusOpenRef.current = true;
      inputRef.current.focus();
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
    setAnnouncement("Date cleared");
    inputRef.current?.setCustomValidity(required ? "Please select a date" : "");
  };
  y2(() => {
    if (!getIsFocused()) setInputValue(displayLabel);
  }, [displayLabel, getIsFocused]);
  const activeDescendantId = activeDescendantValue ? `${id}-option-${toHTMLId(activeDescendantValue)}` : void 0;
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
      theme,
      isOpen: isListOpen,
      shouldUseTray,
      showTabHint: hasEditedInput || hasUserNavigated,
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
      autoFocus: true
    }
  ) : null;
  return /* @__PURE__ */ u3(
    "div",
    {
      className: cx(
        className,
        "PreactDatefield",
        disabled && "PreactDatefield--disabled",
        `PreactDatefield--${theme}`
      ),
      "aria-disabled": disabled,
      onClick: () => openOrToggleList(false),
      id: `${id}-root`,
      ref: rootElementRef,
      ...rootElementProps,
      children: [
        /* @__PURE__ */ u3("div", { className: "PreactDatefield-srOnly", "aria-live": "polite", "aria-atomic": "true", children: getIsFocused() ? announcement : "" }),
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
                    "aria-expanded": getIsDropdownOpen(),
                    "aria-haspopup": "listbox",
                    "aria-controls": `${id}-options-listbox`,
                    "aria-activedescendant": activeDescendantId,
                    autocomplete: "off",
                    disabled,
                    required: required && !value,
                    ...inputProps
                  }
                ),
                ghostTail ? /* @__PURE__ */ u3("span", { className: "PreactDatefield-ghost", "aria-hidden": "true", children: [
                  /* @__PURE__ */ u3("span", { className: "PreactDatefield-ghostTyped", children: inputValue }),
                  /* @__PURE__ */ u3("span", { className: "PreactDatefield-ghostTail", children: ghostTail })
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
                "button",
                {
                  type: "button",
                  disabled,
                  className: cx(
                    "PreactDatefield-calendarButton",
                    getIsCalendarOpen() && "PreactDatefield-calendarButton--open"
                  ),
                  "aria-label": "Open calendar",
                  "aria-expanded": getIsCalendarOpen(),
                  "aria-haspopup": "dialog",
                  onMouseDown: preventMouseDown,
                  onClick: handleCalendarToggle,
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
              onInputChange: setTrayActiveInputValue,
              initialInputValue: displayLabel,
              onKeyDown: handleTrayKeyDown,
              onOpenCalendar: CalendarComponent ? () => {
                if (disabled) return;
                setIsTrayOpen(false);
                setTrayActiveInputValue("");
                setIsCalendarOpen(true);
              } : void 0,
              activeDescendantId,
              children: optionsListbox
            }
          ) : optionsListbox,
          calendarElement ? shouldUseTray ? (
            // biome-ignore lint/a11y/useKeyWithClickEvents: Escape is handled by PreactCalendar dialog
            /* @__PURE__ */ u3(
              "div",
              {
                ref: calendarPopperRef,
                className: `PreactDatefield-modal PreactDatefield-calendarModal PreactDatefield--${theme}`,
                onClick: (e3) => {
                  if (e3.target === e3.currentTarget) closeCalendar(true);
                },
                children: calendarElement
              }
            )
          ) : /* @__PURE__ */ u3("div", { ref: calendarPopperRef, className: "PreactDatefield-calendarPopper", children: calendarElement }) : null
        ] }) })
      ]
    }
  );
};
var PreactDatefield_default = PreactDatefield;
//# sourceMappingURL=PreactDatefield.js.map
