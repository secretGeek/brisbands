var Rd = Object.defineProperty;
var Id = (e, t, n) => t in e ? Rd(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n;
var Pt = (e, t, n) => Id(e, typeof t != "symbol" ? t + "" : t, n);
var Ia = { exports: {} }, rl = {}, Oa = { exports: {} }, Q = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Kr = Symbol.for("react.element"), Od = Symbol.for("react.portal"), Fd = Symbol.for("react.fragment"), Dd = Symbol.for("react.strict_mode"), Ad = Symbol.for("react.profiler"), Ud = Symbol.for("react.provider"), Bd = Symbol.for("react.context"), Vd = Symbol.for("react.forward_ref"), Hd = Symbol.for("react.suspense"), Wd = Symbol.for("react.memo"), Gd = Symbol.for("react.lazy"), lu = Symbol.iterator;
function Qd(e) {
  return e === null || typeof e != "object" ? null : (e = lu && e[lu] || e["@@iterator"], typeof e == "function" ? e : null);
}
var Fa = { isMounted: function() {
  return !1;
}, enqueueForceUpdate: function() {
}, enqueueReplaceState: function() {
}, enqueueSetState: function() {
} }, Da = Object.assign, Aa = {};
function bn(e, t, n) {
  this.props = e, this.context = t, this.refs = Aa, this.updater = n || Fa;
}
bn.prototype.isReactComponent = {};
bn.prototype.setState = function(e, t) {
  if (typeof e != "object" && typeof e != "function" && e != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
  this.updater.enqueueSetState(this, e, t, "setState");
};
bn.prototype.forceUpdate = function(e) {
  this.updater.enqueueForceUpdate(this, e, "forceUpdate");
};
function Ua() {
}
Ua.prototype = bn.prototype;
function bi(e, t, n) {
  this.props = e, this.context = t, this.refs = Aa, this.updater = n || Fa;
}
var es = bi.prototype = new Ua();
es.constructor = bi;
Da(es, bn.prototype);
es.isPureReactComponent = !0;
var iu = Array.isArray, Ba = Object.prototype.hasOwnProperty, ts = { current: null }, Va = { key: !0, ref: !0, __self: !0, __source: !0 };
function Ha(e, t, n) {
  var r, o = {}, l = null, i = null;
  if (t != null) for (r in t.ref !== void 0 && (i = t.ref), t.key !== void 0 && (l = "" + t.key), t) Ba.call(t, r) && !Va.hasOwnProperty(r) && (o[r] = t[r]);
  var s = arguments.length - 2;
  if (s === 1) o.children = n;
  else if (1 < s) {
    for (var u = Array(s), a = 0; a < s; a++) u[a] = arguments[a + 2];
    o.children = u;
  }
  if (e && e.defaultProps) for (r in s = e.defaultProps, s) o[r] === void 0 && (o[r] = s[r]);
  return { $$typeof: Kr, type: e, key: l, ref: i, props: o, _owner: ts.current };
}
function Kd(e, t) {
  return { $$typeof: Kr, type: e.type, key: t, ref: e.ref, props: e.props, _owner: e._owner };
}
function ns(e) {
  return typeof e == "object" && e !== null && e.$$typeof === Kr;
}
function Yd(e) {
  var t = { "=": "=0", ":": "=2" };
  return "$" + e.replace(/[=:]/g, function(n) {
    return t[n];
  });
}
var su = /\/+/g;
function kl(e, t) {
  return typeof e == "object" && e !== null && e.key != null ? Yd("" + e.key) : t.toString(36);
}
function wo(e, t, n, r, o) {
  var l = typeof e;
  (l === "undefined" || l === "boolean") && (e = null);
  var i = !1;
  if (e === null) i = !0;
  else switch (l) {
    case "string":
    case "number":
      i = !0;
      break;
    case "object":
      switch (e.$$typeof) {
        case Kr:
        case Od:
          i = !0;
      }
  }
  if (i) return i = e, o = o(i), e = r === "" ? "." + kl(i, 0) : r, iu(o) ? (n = "", e != null && (n = e.replace(su, "$&/") + "/"), wo(o, t, n, "", function(a) {
    return a;
  })) : o != null && (ns(o) && (o = Kd(o, n + (!o.key || i && i.key === o.key ? "" : ("" + o.key).replace(su, "$&/") + "/") + e)), t.push(o)), 1;
  if (i = 0, r = r === "" ? "." : r + ":", iu(e)) for (var s = 0; s < e.length; s++) {
    l = e[s];
    var u = r + kl(l, s);
    i += wo(l, t, n, u, o);
  }
  else if (u = Qd(e), typeof u == "function") for (e = u.call(e), s = 0; !(l = e.next()).done; ) l = l.value, u = r + kl(l, s++), i += wo(l, t, n, u, o);
  else if (l === "object") throw t = String(e), Error("Objects are not valid as a React child (found: " + (t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t) + "). If you meant to render a collection of children, use an array instead.");
  return i;
}
function br(e, t, n) {
  if (e == null) return e;
  var r = [], o = 0;
  return wo(e, r, "", "", function(l) {
    return t.call(n, l, o++);
  }), r;
}
function Xd(e) {
  if (e._status === -1) {
    var t = e._result;
    t = t(), t.then(function(n) {
      (e._status === 0 || e._status === -1) && (e._status = 1, e._result = n);
    }, function(n) {
      (e._status === 0 || e._status === -1) && (e._status = 2, e._result = n);
    }), e._status === -1 && (e._status = 0, e._result = t);
  }
  if (e._status === 1) return e._result.default;
  throw e._result;
}
var Ue = { current: null }, xo = { transition: null }, Zd = { ReactCurrentDispatcher: Ue, ReactCurrentBatchConfig: xo, ReactCurrentOwner: ts };
function Wa() {
  throw Error("act(...) is not supported in production builds of React.");
}
Q.Children = { map: br, forEach: function(e, t, n) {
  br(e, function() {
    t.apply(this, arguments);
  }, n);
}, count: function(e) {
  var t = 0;
  return br(e, function() {
    t++;
  }), t;
}, toArray: function(e) {
  return br(e, function(t) {
    return t;
  }) || [];
}, only: function(e) {
  if (!ns(e)) throw Error("React.Children.only expected to receive a single React element child.");
  return e;
} };
Q.Component = bn;
Q.Fragment = Fd;
Q.Profiler = Ad;
Q.PureComponent = bi;
Q.StrictMode = Dd;
Q.Suspense = Hd;
Q.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Zd;
Q.act = Wa;
Q.cloneElement = function(e, t, n) {
  if (e == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + e + ".");
  var r = Da({}, e.props), o = e.key, l = e.ref, i = e._owner;
  if (t != null) {
    if (t.ref !== void 0 && (l = t.ref, i = ts.current), t.key !== void 0 && (o = "" + t.key), e.type && e.type.defaultProps) var s = e.type.defaultProps;
    for (u in t) Ba.call(t, u) && !Va.hasOwnProperty(u) && (r[u] = t[u] === void 0 && s !== void 0 ? s[u] : t[u]);
  }
  var u = arguments.length - 2;
  if (u === 1) r.children = n;
  else if (1 < u) {
    s = Array(u);
    for (var a = 0; a < u; a++) s[a] = arguments[a + 2];
    r.children = s;
  }
  return { $$typeof: Kr, type: e.type, key: o, ref: l, props: r, _owner: i };
};
Q.createContext = function(e) {
  return e = { $$typeof: Bd, _currentValue: e, _currentValue2: e, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, e.Provider = { $$typeof: Ud, _context: e }, e.Consumer = e;
};
Q.createElement = Ha;
Q.createFactory = function(e) {
  var t = Ha.bind(null, e);
  return t.type = e, t;
};
Q.createRef = function() {
  return { current: null };
};
Q.forwardRef = function(e) {
  return { $$typeof: Vd, render: e };
};
Q.isValidElement = ns;
Q.lazy = function(e) {
  return { $$typeof: Gd, _payload: { _status: -1, _result: e }, _init: Xd };
};
Q.memo = function(e, t) {
  return { $$typeof: Wd, type: e, compare: t === void 0 ? null : t };
};
Q.startTransition = function(e) {
  var t = xo.transition;
  xo.transition = {};
  try {
    e();
  } finally {
    xo.transition = t;
  }
};
Q.unstable_act = Wa;
Q.useCallback = function(e, t) {
  return Ue.current.useCallback(e, t);
};
Q.useContext = function(e) {
  return Ue.current.useContext(e);
};
Q.useDebugValue = function() {
};
Q.useDeferredValue = function(e) {
  return Ue.current.useDeferredValue(e);
};
Q.useEffect = function(e, t) {
  return Ue.current.useEffect(e, t);
};
Q.useId = function() {
  return Ue.current.useId();
};
Q.useImperativeHandle = function(e, t, n) {
  return Ue.current.useImperativeHandle(e, t, n);
};
Q.useInsertionEffect = function(e, t) {
  return Ue.current.useInsertionEffect(e, t);
};
Q.useLayoutEffect = function(e, t) {
  return Ue.current.useLayoutEffect(e, t);
};
Q.useMemo = function(e, t) {
  return Ue.current.useMemo(e, t);
};
Q.useReducer = function(e, t, n) {
  return Ue.current.useReducer(e, t, n);
};
Q.useRef = function(e) {
  return Ue.current.useRef(e);
};
Q.useState = function(e) {
  return Ue.current.useState(e);
};
Q.useSyncExternalStore = function(e, t, n) {
  return Ue.current.useSyncExternalStore(e, t, n);
};
Q.useTransition = function() {
  return Ue.current.useTransition();
};
Q.version = "18.3.1";
Oa.exports = Q;
var j = Oa.exports;
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Jd = j, qd = Symbol.for("react.element"), bd = Symbol.for("react.fragment"), ep = Object.prototype.hasOwnProperty, tp = Jd.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, np = { key: !0, ref: !0, __self: !0, __source: !0 };
function Ga(e, t, n) {
  var r, o = {}, l = null, i = null;
  n !== void 0 && (l = "" + n), t.key !== void 0 && (l = "" + t.key), t.ref !== void 0 && (i = t.ref);
  for (r in t) ep.call(t, r) && !np.hasOwnProperty(r) && (o[r] = t[r]);
  if (e && e.defaultProps) for (r in t = e.defaultProps, t) o[r] === void 0 && (o[r] = t[r]);
  return { $$typeof: qd, type: e, key: l, ref: i, props: o, _owner: tp.current };
}
rl.Fragment = bd;
rl.jsx = Ga;
rl.jsxs = Ga;
Ia.exports = rl;
var d = Ia.exports, Qa = { exports: {} }, ot = {}, Ka = { exports: {} }, Ya = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
(function(e) {
  function t(P, F) {
    var D = P.length;
    P.push(F);
    e: for (; 0 < D; ) {
      var H = D - 1 >>> 1, G = P[H];
      if (0 < o(G, F)) P[H] = F, P[D] = G, D = H;
      else break e;
    }
  }
  function n(P) {
    return P.length === 0 ? null : P[0];
  }
  function r(P) {
    if (P.length === 0) return null;
    var F = P[0], D = P.pop();
    if (D !== F) {
      P[0] = D;
      e: for (var H = 0, G = P.length, He = G >>> 1; H < He; ) {
        var ye = 2 * (H + 1) - 1, Ze = P[ye], O = ye + 1, X = P[O];
        if (0 > o(Ze, D)) O < G && 0 > o(X, Ze) ? (P[H] = X, P[O] = D, H = O) : (P[H] = Ze, P[ye] = D, H = ye);
        else if (O < G && 0 > o(X, D)) P[H] = X, P[O] = D, H = O;
        else break e;
      }
    }
    return F;
  }
  function o(P, F) {
    var D = P.sortIndex - F.sortIndex;
    return D !== 0 ? D : P.id - F.id;
  }
  if (typeof performance == "object" && typeof performance.now == "function") {
    var l = performance;
    e.unstable_now = function() {
      return l.now();
    };
  } else {
    var i = Date, s = i.now();
    e.unstable_now = function() {
      return i.now() - s;
    };
  }
  var u = [], a = [], h = 1, g = null, y = 3, k = !1, v = !1, p = !1, x = typeof setTimeout == "function" ? setTimeout : null, f = typeof clearTimeout == "function" ? clearTimeout : null, c = typeof setImmediate < "u" ? setImmediate : null;
  typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
  function m(P) {
    for (var F = n(a); F !== null; ) {
      if (F.callback === null) r(a);
      else if (F.startTime <= P) r(a), F.sortIndex = F.expirationTime, t(u, F);
      else break;
      F = n(a);
    }
  }
  function w(P) {
    if (p = !1, m(P), !v) if (n(u) !== null) v = !0, Oe(E);
    else {
      var F = n(a);
      F !== null && ce(w, F.startTime - P);
    }
  }
  function E(P, F) {
    v = !1, p && (p = !1, f(L), L = -1), k = !0;
    var D = y;
    try {
      for (m(F), g = n(u); g !== null && (!(g.expirationTime > F) || P && !q()); ) {
        var H = g.callback;
        if (typeof H == "function") {
          g.callback = null, y = g.priorityLevel;
          var G = H(g.expirationTime <= F);
          F = e.unstable_now(), typeof G == "function" ? g.callback = G : g === n(u) && r(u), m(F);
        } else r(u);
        g = n(u);
      }
      if (g !== null) var He = !0;
      else {
        var ye = n(a);
        ye !== null && ce(w, ye.startTime - F), He = !1;
      }
      return He;
    } finally {
      g = null, y = D, k = !1;
    }
  }
  var _ = !1, z = null, L = -1, A = 5, T = -1;
  function q() {
    return !(e.unstable_now() - T < A);
  }
  function Ne() {
    if (z !== null) {
      var P = e.unstable_now();
      T = P;
      var F = !0;
      try {
        F = z(!0, P);
      } finally {
        F ? ue() : (_ = !1, z = null);
      }
    } else _ = !1;
  }
  var ue;
  if (typeof c == "function") ue = function() {
    c(Ne);
  };
  else if (typeof MessageChannel < "u") {
    var kt = new MessageChannel(), Ve = kt.port2;
    kt.port1.onmessage = Ne, ue = function() {
      Ve.postMessage(null);
    };
  } else ue = function() {
    x(Ne, 0);
  };
  function Oe(P) {
    z = P, _ || (_ = !0, ue());
  }
  function ce(P, F) {
    L = x(function() {
      P(e.unstable_now());
    }, F);
  }
  e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(P) {
    P.callback = null;
  }, e.unstable_continueExecution = function() {
    v || k || (v = !0, Oe(E));
  }, e.unstable_forceFrameRate = function(P) {
    0 > P || 125 < P ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : A = 0 < P ? Math.floor(1e3 / P) : 5;
  }, e.unstable_getCurrentPriorityLevel = function() {
    return y;
  }, e.unstable_getFirstCallbackNode = function() {
    return n(u);
  }, e.unstable_next = function(P) {
    switch (y) {
      case 1:
      case 2:
      case 3:
        var F = 3;
        break;
      default:
        F = y;
    }
    var D = y;
    y = F;
    try {
      return P();
    } finally {
      y = D;
    }
  }, e.unstable_pauseExecution = function() {
  }, e.unstable_requestPaint = function() {
  }, e.unstable_runWithPriority = function(P, F) {
    switch (P) {
      case 1:
      case 2:
      case 3:
      case 4:
      case 5:
        break;
      default:
        P = 3;
    }
    var D = y;
    y = P;
    try {
      return F();
    } finally {
      y = D;
    }
  }, e.unstable_scheduleCallback = function(P, F, D) {
    var H = e.unstable_now();
    switch (typeof D == "object" && D !== null ? (D = D.delay, D = typeof D == "number" && 0 < D ? H + D : H) : D = H, P) {
      case 1:
        var G = -1;
        break;
      case 2:
        G = 250;
        break;
      case 5:
        G = 1073741823;
        break;
      case 4:
        G = 1e4;
        break;
      default:
        G = 5e3;
    }
    return G = D + G, P = { id: h++, callback: F, priorityLevel: P, startTime: D, expirationTime: G, sortIndex: -1 }, D > H ? (P.sortIndex = D, t(a, P), n(u) === null && P === n(a) && (p ? (f(L), L = -1) : p = !0, ce(w, D - H))) : (P.sortIndex = G, t(u, P), v || k || (v = !0, Oe(E))), P;
  }, e.unstable_shouldYield = q, e.unstable_wrapCallback = function(P) {
    var F = y;
    return function() {
      var D = y;
      y = F;
      try {
        return P.apply(this, arguments);
      } finally {
        y = D;
      }
    };
  };
})(Ya);
Ka.exports = Ya;
var rp = Ka.exports;
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var op = j, rt = rp;
function M(e) {
  for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
  return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
}
var Xa = /* @__PURE__ */ new Set(), zr = {};
function En(e, t) {
  Qn(e, t), Qn(e + "Capture", t);
}
function Qn(e, t) {
  for (zr[e] = t, e = 0; e < t.length; e++) Xa.add(t[e]);
}
var Ft = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), ei = Object.prototype.hasOwnProperty, lp = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, uu = {}, au = {};
function ip(e) {
  return ei.call(au, e) ? !0 : ei.call(uu, e) ? !1 : lp.test(e) ? au[e] = !0 : (uu[e] = !0, !1);
}
function sp(e, t, n, r) {
  if (n !== null && n.type === 0) return !1;
  switch (typeof t) {
    case "function":
    case "symbol":
      return !0;
    case "boolean":
      return r ? !1 : n !== null ? !n.acceptsBooleans : (e = e.toLowerCase().slice(0, 5), e !== "data-" && e !== "aria-");
    default:
      return !1;
  }
}
function up(e, t, n, r) {
  if (t === null || typeof t > "u" || sp(e, t, n, r)) return !0;
  if (r) return !1;
  if (n !== null) switch (n.type) {
    case 3:
      return !t;
    case 4:
      return t === !1;
    case 5:
      return isNaN(t);
    case 6:
      return isNaN(t) || 1 > t;
  }
  return !1;
}
function Be(e, t, n, r, o, l, i) {
  this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = r, this.attributeNamespace = o, this.mustUseProperty = n, this.propertyName = e, this.type = t, this.sanitizeURL = l, this.removeEmptyString = i;
}
var _e = {};
"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
  _e[e] = new Be(e, 0, !1, e, null, !1, !1);
});
[["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(e) {
  var t = e[0];
  _e[t] = new Be(t, 1, !1, e[1], null, !1, !1);
});
["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
  _e[e] = new Be(e, 2, !1, e.toLowerCase(), null, !1, !1);
});
["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
  _e[e] = new Be(e, 2, !1, e, null, !1, !1);
});
"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
  _e[e] = new Be(e, 3, !1, e.toLowerCase(), null, !1, !1);
});
["checked", "multiple", "muted", "selected"].forEach(function(e) {
  _e[e] = new Be(e, 3, !0, e, null, !1, !1);
});
["capture", "download"].forEach(function(e) {
  _e[e] = new Be(e, 4, !1, e, null, !1, !1);
});
["cols", "rows", "size", "span"].forEach(function(e) {
  _e[e] = new Be(e, 6, !1, e, null, !1, !1);
});
["rowSpan", "start"].forEach(function(e) {
  _e[e] = new Be(e, 5, !1, e.toLowerCase(), null, !1, !1);
});
var rs = /[\-:]([a-z])/g;
function os(e) {
  return e[1].toUpperCase();
}
"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
  var t = e.replace(
    rs,
    os
  );
  _e[t] = new Be(t, 1, !1, e, null, !1, !1);
});
"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
  var t = e.replace(rs, os);
  _e[t] = new Be(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
});
["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
  var t = e.replace(rs, os);
  _e[t] = new Be(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
});
["tabIndex", "crossOrigin"].forEach(function(e) {
  _e[e] = new Be(e, 1, !1, e.toLowerCase(), null, !1, !1);
});
_e.xlinkHref = new Be("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1);
["src", "href", "action", "formAction"].forEach(function(e) {
  _e[e] = new Be(e, 1, !1, e.toLowerCase(), null, !0, !0);
});
function ls(e, t, n, r) {
  var o = _e.hasOwnProperty(t) ? _e[t] : null;
  (o !== null ? o.type !== 0 : r || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (up(t, n, o, r) && (n = null), r || o === null ? ip(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : o.mustUseProperty ? e[o.propertyName] = n === null ? o.type === 3 ? !1 : "" : n : (t = o.attributeName, r = o.attributeNamespace, n === null ? e.removeAttribute(t) : (o = o.type, n = o === 3 || o === 4 && n === !0 ? "" : "" + n, r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))));
}
var Bt = op.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, eo = Symbol.for("react.element"), _n = Symbol.for("react.portal"), Nn = Symbol.for("react.fragment"), is = Symbol.for("react.strict_mode"), ti = Symbol.for("react.profiler"), Za = Symbol.for("react.provider"), Ja = Symbol.for("react.context"), ss = Symbol.for("react.forward_ref"), ni = Symbol.for("react.suspense"), ri = Symbol.for("react.suspense_list"), us = Symbol.for("react.memo"), Ht = Symbol.for("react.lazy"), qa = Symbol.for("react.offscreen"), cu = Symbol.iterator;
function nr(e) {
  return e === null || typeof e != "object" ? null : (e = cu && e[cu] || e["@@iterator"], typeof e == "function" ? e : null);
}
var se = Object.assign, Sl;
function fr(e) {
  if (Sl === void 0) try {
    throw Error();
  } catch (n) {
    var t = n.stack.trim().match(/\n( *(at )?)/);
    Sl = t && t[1] || "";
  }
  return `
` + Sl + e;
}
var El = !1;
function Cl(e, t) {
  if (!e || El) return "";
  El = !0;
  var n = Error.prepareStackTrace;
  Error.prepareStackTrace = void 0;
  try {
    if (t) if (t = function() {
      throw Error();
    }, Object.defineProperty(t.prototype, "props", { set: function() {
      throw Error();
    } }), typeof Reflect == "object" && Reflect.construct) {
      try {
        Reflect.construct(t, []);
      } catch (a) {
        var r = a;
      }
      Reflect.construct(e, [], t);
    } else {
      try {
        t.call();
      } catch (a) {
        r = a;
      }
      e.call(t.prototype);
    }
    else {
      try {
        throw Error();
      } catch (a) {
        r = a;
      }
      e();
    }
  } catch (a) {
    if (a && r && typeof a.stack == "string") {
      for (var o = a.stack.split(`
`), l = r.stack.split(`
`), i = o.length - 1, s = l.length - 1; 1 <= i && 0 <= s && o[i] !== l[s]; ) s--;
      for (; 1 <= i && 0 <= s; i--, s--) if (o[i] !== l[s]) {
        if (i !== 1 || s !== 1)
          do
            if (i--, s--, 0 > s || o[i] !== l[s]) {
              var u = `
` + o[i].replace(" at new ", " at ");
              return e.displayName && u.includes("<anonymous>") && (u = u.replace("<anonymous>", e.displayName)), u;
            }
          while (1 <= i && 0 <= s);
        break;
      }
    }
  } finally {
    El = !1, Error.prepareStackTrace = n;
  }
  return (e = e ? e.displayName || e.name : "") ? fr(e) : "";
}
function ap(e) {
  switch (e.tag) {
    case 5:
      return fr(e.type);
    case 16:
      return fr("Lazy");
    case 13:
      return fr("Suspense");
    case 19:
      return fr("SuspenseList");
    case 0:
    case 2:
    case 15:
      return e = Cl(e.type, !1), e;
    case 11:
      return e = Cl(e.type.render, !1), e;
    case 1:
      return e = Cl(e.type, !0), e;
    default:
      return "";
  }
}
function oi(e) {
  if (e == null) return null;
  if (typeof e == "function") return e.displayName || e.name || null;
  if (typeof e == "string") return e;
  switch (e) {
    case Nn:
      return "Fragment";
    case _n:
      return "Portal";
    case ti:
      return "Profiler";
    case is:
      return "StrictMode";
    case ni:
      return "Suspense";
    case ri:
      return "SuspenseList";
  }
  if (typeof e == "object") switch (e.$$typeof) {
    case Ja:
      return (e.displayName || "Context") + ".Consumer";
    case Za:
      return (e._context.displayName || "Context") + ".Provider";
    case ss:
      var t = e.render;
      return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
    case us:
      return t = e.displayName || null, t !== null ? t : oi(e.type) || "Memo";
    case Ht:
      t = e._payload, e = e._init;
      try {
        return oi(e(t));
      } catch {
      }
  }
  return null;
}
function cp(e) {
  var t = e.type;
  switch (e.tag) {
    case 24:
      return "Cache";
    case 9:
      return (t.displayName || "Context") + ".Consumer";
    case 10:
      return (t._context.displayName || "Context") + ".Provider";
    case 18:
      return "DehydratedFragment";
    case 11:
      return e = t.render, e = e.displayName || e.name || "", t.displayName || (e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef");
    case 7:
      return "Fragment";
    case 5:
      return t;
    case 4:
      return "Portal";
    case 3:
      return "Root";
    case 6:
      return "Text";
    case 16:
      return oi(t);
    case 8:
      return t === is ? "StrictMode" : "Mode";
    case 22:
      return "Offscreen";
    case 12:
      return "Profiler";
    case 21:
      return "Scope";
    case 13:
      return "Suspense";
    case 19:
      return "SuspenseList";
    case 25:
      return "TracingMarker";
    case 1:
    case 0:
    case 17:
    case 2:
    case 14:
    case 15:
      if (typeof t == "function") return t.displayName || t.name || null;
      if (typeof t == "string") return t;
  }
  return null;
}
function on(e) {
  switch (typeof e) {
    case "boolean":
    case "number":
    case "string":
    case "undefined":
      return e;
    case "object":
      return e;
    default:
      return "";
  }
}
function ba(e) {
  var t = e.type;
  return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
}
function fp(e) {
  var t = ba(e) ? "checked" : "value", n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t), r = "" + e[t];
  if (!e.hasOwnProperty(t) && typeof n < "u" && typeof n.get == "function" && typeof n.set == "function") {
    var o = n.get, l = n.set;
    return Object.defineProperty(e, t, { configurable: !0, get: function() {
      return o.call(this);
    }, set: function(i) {
      r = "" + i, l.call(this, i);
    } }), Object.defineProperty(e, t, { enumerable: n.enumerable }), { getValue: function() {
      return r;
    }, setValue: function(i) {
      r = "" + i;
    }, stopTracking: function() {
      e._valueTracker = null, delete e[t];
    } };
  }
}
function to(e) {
  e._valueTracker || (e._valueTracker = fp(e));
}
function ec(e) {
  if (!e) return !1;
  var t = e._valueTracker;
  if (!t) return !0;
  var n = t.getValue(), r = "";
  return e && (r = ba(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== n ? (t.setValue(e), !0) : !1;
}
function To(e) {
  if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
  try {
    return e.activeElement || e.body;
  } catch {
    return e.body;
  }
}
function li(e, t) {
  var n = t.checked;
  return se({}, t, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: n ?? e._wrapperState.initialChecked });
}
function fu(e, t) {
  var n = t.defaultValue == null ? "" : t.defaultValue, r = t.checked != null ? t.checked : t.defaultChecked;
  n = on(t.value != null ? t.value : n), e._wrapperState = { initialChecked: r, initialValue: n, controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null };
}
function tc(e, t) {
  t = t.checked, t != null && ls(e, "checked", t, !1);
}
function ii(e, t) {
  tc(e, t);
  var n = on(t.value), r = t.type;
  if (n != null) r === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
  else if (r === "submit" || r === "reset") {
    e.removeAttribute("value");
    return;
  }
  t.hasOwnProperty("value") ? si(e, t.type, n) : t.hasOwnProperty("defaultValue") && si(e, t.type, on(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked);
}
function du(e, t, n) {
  if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
    var r = t.type;
    if (!(r !== "submit" && r !== "reset" || t.value !== void 0 && t.value !== null)) return;
    t = "" + e._wrapperState.initialValue, n || t === e.value || (e.value = t), e.defaultValue = t;
  }
  n = e.name, n !== "" && (e.name = ""), e.defaultChecked = !!e._wrapperState.initialChecked, n !== "" && (e.name = n);
}
function si(e, t, n) {
  (t !== "number" || To(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
}
var dr = Array.isArray;
function An(e, t, n, r) {
  if (e = e.options, t) {
    t = {};
    for (var o = 0; o < n.length; o++) t["$" + n[o]] = !0;
    for (n = 0; n < e.length; n++) o = t.hasOwnProperty("$" + e[n].value), e[n].selected !== o && (e[n].selected = o), o && r && (e[n].defaultSelected = !0);
  } else {
    for (n = "" + on(n), t = null, o = 0; o < e.length; o++) {
      if (e[o].value === n) {
        e[o].selected = !0, r && (e[o].defaultSelected = !0);
        return;
      }
      t !== null || e[o].disabled || (t = e[o]);
    }
    t !== null && (t.selected = !0);
  }
}
function ui(e, t) {
  if (t.dangerouslySetInnerHTML != null) throw Error(M(91));
  return se({}, t, { value: void 0, defaultValue: void 0, children: "" + e._wrapperState.initialValue });
}
function pu(e, t) {
  var n = t.value;
  if (n == null) {
    if (n = t.children, t = t.defaultValue, n != null) {
      if (t != null) throw Error(M(92));
      if (dr(n)) {
        if (1 < n.length) throw Error(M(93));
        n = n[0];
      }
      t = n;
    }
    t == null && (t = ""), n = t;
  }
  e._wrapperState = { initialValue: on(n) };
}
function nc(e, t) {
  var n = on(t.value), r = on(t.defaultValue);
  n != null && (n = "" + n, n !== e.value && (e.value = n), t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)), r != null && (e.defaultValue = "" + r);
}
function hu(e) {
  var t = e.textContent;
  t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t);
}
function rc(e) {
  switch (e) {
    case "svg":
      return "http://www.w3.org/2000/svg";
    case "math":
      return "http://www.w3.org/1998/Math/MathML";
    default:
      return "http://www.w3.org/1999/xhtml";
  }
}
function ai(e, t) {
  return e == null || e === "http://www.w3.org/1999/xhtml" ? rc(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e;
}
var no, oc = function(e) {
  return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, n, r, o) {
    MSApp.execUnsafeLocalFunction(function() {
      return e(t, n, r, o);
    });
  } : e;
}(function(e, t) {
  if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e) e.innerHTML = t;
  else {
    for (no = no || document.createElement("div"), no.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>", t = no.firstChild; e.firstChild; ) e.removeChild(e.firstChild);
    for (; t.firstChild; ) e.appendChild(t.firstChild);
  }
});
function Pr(e, t) {
  if (t) {
    var n = e.firstChild;
    if (n && n === e.lastChild && n.nodeType === 3) {
      n.nodeValue = t;
      return;
    }
  }
  e.textContent = t;
}
var gr = {
  animationIterationCount: !0,
  aspectRatio: !0,
  borderImageOutset: !0,
  borderImageSlice: !0,
  borderImageWidth: !0,
  boxFlex: !0,
  boxFlexGroup: !0,
  boxOrdinalGroup: !0,
  columnCount: !0,
  columns: !0,
  flex: !0,
  flexGrow: !0,
  flexPositive: !0,
  flexShrink: !0,
  flexNegative: !0,
  flexOrder: !0,
  gridArea: !0,
  gridRow: !0,
  gridRowEnd: !0,
  gridRowSpan: !0,
  gridRowStart: !0,
  gridColumn: !0,
  gridColumnEnd: !0,
  gridColumnSpan: !0,
  gridColumnStart: !0,
  fontWeight: !0,
  lineClamp: !0,
  lineHeight: !0,
  opacity: !0,
  order: !0,
  orphans: !0,
  tabSize: !0,
  widows: !0,
  zIndex: !0,
  zoom: !0,
  fillOpacity: !0,
  floodOpacity: !0,
  stopOpacity: !0,
  strokeDasharray: !0,
  strokeDashoffset: !0,
  strokeMiterlimit: !0,
  strokeOpacity: !0,
  strokeWidth: !0
}, dp = ["Webkit", "ms", "Moz", "O"];
Object.keys(gr).forEach(function(e) {
  dp.forEach(function(t) {
    t = t + e.charAt(0).toUpperCase() + e.substring(1), gr[t] = gr[e];
  });
});
function lc(e, t, n) {
  return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || gr.hasOwnProperty(e) && gr[e] ? ("" + t).trim() : t + "px";
}
function ic(e, t) {
  e = e.style;
  for (var n in t) if (t.hasOwnProperty(n)) {
    var r = n.indexOf("--") === 0, o = lc(n, t[n], r);
    n === "float" && (n = "cssFloat"), r ? e.setProperty(n, o) : e[n] = o;
  }
}
var pp = se({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
function ci(e, t) {
  if (t) {
    if (pp[e] && (t.children != null || t.dangerouslySetInnerHTML != null)) throw Error(M(137, e));
    if (t.dangerouslySetInnerHTML != null) {
      if (t.children != null) throw Error(M(60));
      if (typeof t.dangerouslySetInnerHTML != "object" || !("__html" in t.dangerouslySetInnerHTML)) throw Error(M(61));
    }
    if (t.style != null && typeof t.style != "object") throw Error(M(62));
  }
}
function fi(e, t) {
  if (e.indexOf("-") === -1) return typeof t.is == "string";
  switch (e) {
    case "annotation-xml":
    case "color-profile":
    case "font-face":
    case "font-face-src":
    case "font-face-uri":
    case "font-face-format":
    case "font-face-name":
    case "missing-glyph":
      return !1;
    default:
      return !0;
  }
}
var di = null;
function as(e) {
  return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
}
var pi = null, Un = null, Bn = null;
function mu(e) {
  if (e = Zr(e)) {
    if (typeof pi != "function") throw Error(M(280));
    var t = e.stateNode;
    t && (t = ul(t), pi(e.stateNode, e.type, t));
  }
}
function sc(e) {
  Un ? Bn ? Bn.push(e) : Bn = [e] : Un = e;
}
function uc() {
  if (Un) {
    var e = Un, t = Bn;
    if (Bn = Un = null, mu(e), t) for (e = 0; e < t.length; e++) mu(t[e]);
  }
}
function ac(e, t) {
  return e(t);
}
function cc() {
}
var jl = !1;
function fc(e, t, n) {
  if (jl) return e(t, n);
  jl = !0;
  try {
    return ac(e, t, n);
  } finally {
    jl = !1, (Un !== null || Bn !== null) && (cc(), uc());
  }
}
function Lr(e, t) {
  var n = e.stateNode;
  if (n === null) return null;
  var r = ul(n);
  if (r === null) return null;
  n = r[t];
  e: switch (t) {
    case "onClick":
    case "onClickCapture":
    case "onDoubleClick":
    case "onDoubleClickCapture":
    case "onMouseDown":
    case "onMouseDownCapture":
    case "onMouseMove":
    case "onMouseMoveCapture":
    case "onMouseUp":
    case "onMouseUpCapture":
    case "onMouseEnter":
      (r = !r.disabled) || (e = e.type, r = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !r;
      break e;
    default:
      e = !1;
  }
  if (e) return null;
  if (n && typeof n != "function") throw Error(M(231, t, typeof n));
  return n;
}
var hi = !1;
if (Ft) try {
  var rr = {};
  Object.defineProperty(rr, "passive", { get: function() {
    hi = !0;
  } }), window.addEventListener("test", rr, rr), window.removeEventListener("test", rr, rr);
} catch {
  hi = !1;
}
function hp(e, t, n, r, o, l, i, s, u) {
  var a = Array.prototype.slice.call(arguments, 3);
  try {
    t.apply(n, a);
  } catch (h) {
    this.onError(h);
  }
}
var yr = !1, $o = null, Ro = !1, mi = null, mp = { onError: function(e) {
  yr = !0, $o = e;
} };
function gp(e, t, n, r, o, l, i, s, u) {
  yr = !1, $o = null, hp.apply(mp, arguments);
}
function yp(e, t, n, r, o, l, i, s, u) {
  if (gp.apply(this, arguments), yr) {
    if (yr) {
      var a = $o;
      yr = !1, $o = null;
    } else throw Error(M(198));
    Ro || (Ro = !0, mi = a);
  }
}
function Cn(e) {
  var t = e, n = e;
  if (e.alternate) for (; t.return; ) t = t.return;
  else {
    e = t;
    do
      t = e, t.flags & 4098 && (n = t.return), e = t.return;
    while (e);
  }
  return t.tag === 3 ? n : null;
}
function dc(e) {
  if (e.tag === 13) {
    var t = e.memoizedState;
    if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
  }
  return null;
}
function gu(e) {
  if (Cn(e) !== e) throw Error(M(188));
}
function vp(e) {
  var t = e.alternate;
  if (!t) {
    if (t = Cn(e), t === null) throw Error(M(188));
    return t !== e ? null : e;
  }
  for (var n = e, r = t; ; ) {
    var o = n.return;
    if (o === null) break;
    var l = o.alternate;
    if (l === null) {
      if (r = o.return, r !== null) {
        n = r;
        continue;
      }
      break;
    }
    if (o.child === l.child) {
      for (l = o.child; l; ) {
        if (l === n) return gu(o), e;
        if (l === r) return gu(o), t;
        l = l.sibling;
      }
      throw Error(M(188));
    }
    if (n.return !== r.return) n = o, r = l;
    else {
      for (var i = !1, s = o.child; s; ) {
        if (s === n) {
          i = !0, n = o, r = l;
          break;
        }
        if (s === r) {
          i = !0, r = o, n = l;
          break;
        }
        s = s.sibling;
      }
      if (!i) {
        for (s = l.child; s; ) {
          if (s === n) {
            i = !0, n = l, r = o;
            break;
          }
          if (s === r) {
            i = !0, r = l, n = o;
            break;
          }
          s = s.sibling;
        }
        if (!i) throw Error(M(189));
      }
    }
    if (n.alternate !== r) throw Error(M(190));
  }
  if (n.tag !== 3) throw Error(M(188));
  return n.stateNode.current === n ? e : t;
}
function pc(e) {
  return e = vp(e), e !== null ? hc(e) : null;
}
function hc(e) {
  if (e.tag === 5 || e.tag === 6) return e;
  for (e = e.child; e !== null; ) {
    var t = hc(e);
    if (t !== null) return t;
    e = e.sibling;
  }
  return null;
}
var mc = rt.unstable_scheduleCallback, yu = rt.unstable_cancelCallback, wp = rt.unstable_shouldYield, xp = rt.unstable_requestPaint, pe = rt.unstable_now, kp = rt.unstable_getCurrentPriorityLevel, cs = rt.unstable_ImmediatePriority, gc = rt.unstable_UserBlockingPriority, Io = rt.unstable_NormalPriority, Sp = rt.unstable_LowPriority, yc = rt.unstable_IdlePriority, ol = null, jt = null;
function Ep(e) {
  if (jt && typeof jt.onCommitFiberRoot == "function") try {
    jt.onCommitFiberRoot(ol, e, void 0, (e.current.flags & 128) === 128);
  } catch {
  }
}
var vt = Math.clz32 ? Math.clz32 : Mp, Cp = Math.log, jp = Math.LN2;
function Mp(e) {
  return e >>>= 0, e === 0 ? 32 : 31 - (Cp(e) / jp | 0) | 0;
}
var ro = 64, oo = 4194304;
function pr(e) {
  switch (e & -e) {
    case 1:
      return 1;
    case 2:
      return 2;
    case 4:
      return 4;
    case 8:
      return 8;
    case 16:
      return 16;
    case 32:
      return 32;
    case 64:
    case 128:
    case 256:
    case 512:
    case 1024:
    case 2048:
    case 4096:
    case 8192:
    case 16384:
    case 32768:
    case 65536:
    case 131072:
    case 262144:
    case 524288:
    case 1048576:
    case 2097152:
      return e & 4194240;
    case 4194304:
    case 8388608:
    case 16777216:
    case 33554432:
    case 67108864:
      return e & 130023424;
    case 134217728:
      return 134217728;
    case 268435456:
      return 268435456;
    case 536870912:
      return 536870912;
    case 1073741824:
      return 1073741824;
    default:
      return e;
  }
}
function Oo(e, t) {
  var n = e.pendingLanes;
  if (n === 0) return 0;
  var r = 0, o = e.suspendedLanes, l = e.pingedLanes, i = n & 268435455;
  if (i !== 0) {
    var s = i & ~o;
    s !== 0 ? r = pr(s) : (l &= i, l !== 0 && (r = pr(l)));
  } else i = n & ~o, i !== 0 ? r = pr(i) : l !== 0 && (r = pr(l));
  if (r === 0) return 0;
  if (t !== 0 && t !== r && !(t & o) && (o = r & -r, l = t & -t, o >= l || o === 16 && (l & 4194240) !== 0)) return t;
  if (r & 4 && (r |= n & 16), t = e.entangledLanes, t !== 0) for (e = e.entanglements, t &= r; 0 < t; ) n = 31 - vt(t), o = 1 << n, r |= e[n], t &= ~o;
  return r;
}
function _p(e, t) {
  switch (e) {
    case 1:
    case 2:
    case 4:
      return t + 250;
    case 8:
    case 16:
    case 32:
    case 64:
    case 128:
    case 256:
    case 512:
    case 1024:
    case 2048:
    case 4096:
    case 8192:
    case 16384:
    case 32768:
    case 65536:
    case 131072:
    case 262144:
    case 524288:
    case 1048576:
    case 2097152:
      return t + 5e3;
    case 4194304:
    case 8388608:
    case 16777216:
    case 33554432:
    case 67108864:
      return -1;
    case 134217728:
    case 268435456:
    case 536870912:
    case 1073741824:
      return -1;
    default:
      return -1;
  }
}
function Np(e, t) {
  for (var n = e.suspendedLanes, r = e.pingedLanes, o = e.expirationTimes, l = e.pendingLanes; 0 < l; ) {
    var i = 31 - vt(l), s = 1 << i, u = o[i];
    u === -1 ? (!(s & n) || s & r) && (o[i] = _p(s, t)) : u <= t && (e.expiredLanes |= s), l &= ~s;
  }
}
function gi(e) {
  return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
}
function vc() {
  var e = ro;
  return ro <<= 1, !(ro & 4194240) && (ro = 64), e;
}
function Ml(e) {
  for (var t = [], n = 0; 31 > n; n++) t.push(e);
  return t;
}
function Yr(e, t, n) {
  e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - vt(t), e[t] = n;
}
function zp(e, t) {
  var n = e.pendingLanes & ~t;
  e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
  var r = e.eventTimes;
  for (e = e.expirationTimes; 0 < n; ) {
    var o = 31 - vt(n), l = 1 << o;
    t[o] = 0, r[o] = -1, e[o] = -1, n &= ~l;
  }
}
function fs(e, t) {
  var n = e.entangledLanes |= t;
  for (e = e.entanglements; n; ) {
    var r = 31 - vt(n), o = 1 << r;
    o & t | e[r] & t && (e[r] |= t), n &= ~o;
  }
}
var J = 0;
function wc(e) {
  return e &= -e, 1 < e ? 4 < e ? e & 268435455 ? 16 : 536870912 : 4 : 1;
}
var xc, ds, kc, Sc, Ec, yi = !1, lo = [], Zt = null, Jt = null, qt = null, Tr = /* @__PURE__ */ new Map(), $r = /* @__PURE__ */ new Map(), Gt = [], Pp = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
function vu(e, t) {
  switch (e) {
    case "focusin":
    case "focusout":
      Zt = null;
      break;
    case "dragenter":
    case "dragleave":
      Jt = null;
      break;
    case "mouseover":
    case "mouseout":
      qt = null;
      break;
    case "pointerover":
    case "pointerout":
      Tr.delete(t.pointerId);
      break;
    case "gotpointercapture":
    case "lostpointercapture":
      $r.delete(t.pointerId);
  }
}
function or(e, t, n, r, o, l) {
  return e === null || e.nativeEvent !== l ? (e = { blockedOn: t, domEventName: n, eventSystemFlags: r, nativeEvent: l, targetContainers: [o] }, t !== null && (t = Zr(t), t !== null && ds(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, o !== null && t.indexOf(o) === -1 && t.push(o), e);
}
function Lp(e, t, n, r, o) {
  switch (t) {
    case "focusin":
      return Zt = or(Zt, e, t, n, r, o), !0;
    case "dragenter":
      return Jt = or(Jt, e, t, n, r, o), !0;
    case "mouseover":
      return qt = or(qt, e, t, n, r, o), !0;
    case "pointerover":
      var l = o.pointerId;
      return Tr.set(l, or(Tr.get(l) || null, e, t, n, r, o)), !0;
    case "gotpointercapture":
      return l = o.pointerId, $r.set(l, or($r.get(l) || null, e, t, n, r, o)), !0;
  }
  return !1;
}
function Cc(e) {
  var t = pn(e.target);
  if (t !== null) {
    var n = Cn(t);
    if (n !== null) {
      if (t = n.tag, t === 13) {
        if (t = dc(n), t !== null) {
          e.blockedOn = t, Ec(e.priority, function() {
            kc(n);
          });
          return;
        }
      } else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
        e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
        return;
      }
    }
  }
  e.blockedOn = null;
}
function ko(e) {
  if (e.blockedOn !== null) return !1;
  for (var t = e.targetContainers; 0 < t.length; ) {
    var n = vi(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
    if (n === null) {
      n = e.nativeEvent;
      var r = new n.constructor(n.type, n);
      di = r, n.target.dispatchEvent(r), di = null;
    } else return t = Zr(n), t !== null && ds(t), e.blockedOn = n, !1;
    t.shift();
  }
  return !0;
}
function wu(e, t, n) {
  ko(e) && n.delete(t);
}
function Tp() {
  yi = !1, Zt !== null && ko(Zt) && (Zt = null), Jt !== null && ko(Jt) && (Jt = null), qt !== null && ko(qt) && (qt = null), Tr.forEach(wu), $r.forEach(wu);
}
function lr(e, t) {
  e.blockedOn === t && (e.blockedOn = null, yi || (yi = !0, rt.unstable_scheduleCallback(rt.unstable_NormalPriority, Tp)));
}
function Rr(e) {
  function t(o) {
    return lr(o, e);
  }
  if (0 < lo.length) {
    lr(lo[0], e);
    for (var n = 1; n < lo.length; n++) {
      var r = lo[n];
      r.blockedOn === e && (r.blockedOn = null);
    }
  }
  for (Zt !== null && lr(Zt, e), Jt !== null && lr(Jt, e), qt !== null && lr(qt, e), Tr.forEach(t), $r.forEach(t), n = 0; n < Gt.length; n++) r = Gt[n], r.blockedOn === e && (r.blockedOn = null);
  for (; 0 < Gt.length && (n = Gt[0], n.blockedOn === null); ) Cc(n), n.blockedOn === null && Gt.shift();
}
var Vn = Bt.ReactCurrentBatchConfig, Fo = !0;
function $p(e, t, n, r) {
  var o = J, l = Vn.transition;
  Vn.transition = null;
  try {
    J = 1, ps(e, t, n, r);
  } finally {
    J = o, Vn.transition = l;
  }
}
function Rp(e, t, n, r) {
  var o = J, l = Vn.transition;
  Vn.transition = null;
  try {
    J = 4, ps(e, t, n, r);
  } finally {
    J = o, Vn.transition = l;
  }
}
function ps(e, t, n, r) {
  if (Fo) {
    var o = vi(e, t, n, r);
    if (o === null) Ol(e, t, r, Do, n), vu(e, r);
    else if (Lp(o, e, t, n, r)) r.stopPropagation();
    else if (vu(e, r), t & 4 && -1 < Pp.indexOf(e)) {
      for (; o !== null; ) {
        var l = Zr(o);
        if (l !== null && xc(l), l = vi(e, t, n, r), l === null && Ol(e, t, r, Do, n), l === o) break;
        o = l;
      }
      o !== null && r.stopPropagation();
    } else Ol(e, t, r, null, n);
  }
}
var Do = null;
function vi(e, t, n, r) {
  if (Do = null, e = as(r), e = pn(e), e !== null) if (t = Cn(e), t === null) e = null;
  else if (n = t.tag, n === 13) {
    if (e = dc(t), e !== null) return e;
    e = null;
  } else if (n === 3) {
    if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
    e = null;
  } else t !== e && (e = null);
  return Do = e, null;
}
function jc(e) {
  switch (e) {
    case "cancel":
    case "click":
    case "close":
    case "contextmenu":
    case "copy":
    case "cut":
    case "auxclick":
    case "dblclick":
    case "dragend":
    case "dragstart":
    case "drop":
    case "focusin":
    case "focusout":
    case "input":
    case "invalid":
    case "keydown":
    case "keypress":
    case "keyup":
    case "mousedown":
    case "mouseup":
    case "paste":
    case "pause":
    case "play":
    case "pointercancel":
    case "pointerdown":
    case "pointerup":
    case "ratechange":
    case "reset":
    case "resize":
    case "seeked":
    case "submit":
    case "touchcancel":
    case "touchend":
    case "touchstart":
    case "volumechange":
    case "change":
    case "selectionchange":
    case "textInput":
    case "compositionstart":
    case "compositionend":
    case "compositionupdate":
    case "beforeblur":
    case "afterblur":
    case "beforeinput":
    case "blur":
    case "fullscreenchange":
    case "focus":
    case "hashchange":
    case "popstate":
    case "select":
    case "selectstart":
      return 1;
    case "drag":
    case "dragenter":
    case "dragexit":
    case "dragleave":
    case "dragover":
    case "mousemove":
    case "mouseout":
    case "mouseover":
    case "pointermove":
    case "pointerout":
    case "pointerover":
    case "scroll":
    case "toggle":
    case "touchmove":
    case "wheel":
    case "mouseenter":
    case "mouseleave":
    case "pointerenter":
    case "pointerleave":
      return 4;
    case "message":
      switch (kp()) {
        case cs:
          return 1;
        case gc:
          return 4;
        case Io:
        case Sp:
          return 16;
        case yc:
          return 536870912;
        default:
          return 16;
      }
    default:
      return 16;
  }
}
var Kt = null, hs = null, So = null;
function Mc() {
  if (So) return So;
  var e, t = hs, n = t.length, r, o = "value" in Kt ? Kt.value : Kt.textContent, l = o.length;
  for (e = 0; e < n && t[e] === o[e]; e++) ;
  var i = n - e;
  for (r = 1; r <= i && t[n - r] === o[l - r]; r++) ;
  return So = o.slice(e, 1 < r ? 1 - r : void 0);
}
function Eo(e) {
  var t = e.keyCode;
  return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
}
function io() {
  return !0;
}
function xu() {
  return !1;
}
function lt(e) {
  function t(n, r, o, l, i) {
    this._reactName = n, this._targetInst = o, this.type = r, this.nativeEvent = l, this.target = i, this.currentTarget = null;
    for (var s in e) e.hasOwnProperty(s) && (n = e[s], this[s] = n ? n(l) : l[s]);
    return this.isDefaultPrevented = (l.defaultPrevented != null ? l.defaultPrevented : l.returnValue === !1) ? io : xu, this.isPropagationStopped = xu, this;
  }
  return se(t.prototype, { preventDefault: function() {
    this.defaultPrevented = !0;
    var n = this.nativeEvent;
    n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = io);
  }, stopPropagation: function() {
    var n = this.nativeEvent;
    n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = io);
  }, persist: function() {
  }, isPersistent: io }), t;
}
var er = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e) {
  return e.timeStamp || Date.now();
}, defaultPrevented: 0, isTrusted: 0 }, ms = lt(er), Xr = se({}, er, { view: 0, detail: 0 }), Ip = lt(Xr), _l, Nl, ir, ll = se({}, Xr, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: gs, button: 0, buttons: 0, relatedTarget: function(e) {
  return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
}, movementX: function(e) {
  return "movementX" in e ? e.movementX : (e !== ir && (ir && e.type === "mousemove" ? (_l = e.screenX - ir.screenX, Nl = e.screenY - ir.screenY) : Nl = _l = 0, ir = e), _l);
}, movementY: function(e) {
  return "movementY" in e ? e.movementY : Nl;
} }), ku = lt(ll), Op = se({}, ll, { dataTransfer: 0 }), Fp = lt(Op), Dp = se({}, Xr, { relatedTarget: 0 }), zl = lt(Dp), Ap = se({}, er, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), Up = lt(Ap), Bp = se({}, er, { clipboardData: function(e) {
  return "clipboardData" in e ? e.clipboardData : window.clipboardData;
} }), Vp = lt(Bp), Hp = se({}, er, { data: 0 }), Su = lt(Hp), Wp = {
  Esc: "Escape",
  Spacebar: " ",
  Left: "ArrowLeft",
  Up: "ArrowUp",
  Right: "ArrowRight",
  Down: "ArrowDown",
  Del: "Delete",
  Win: "OS",
  Menu: "ContextMenu",
  Apps: "ContextMenu",
  Scroll: "ScrollLock",
  MozPrintableKey: "Unidentified"
}, Gp = {
  8: "Backspace",
  9: "Tab",
  12: "Clear",
  13: "Enter",
  16: "Shift",
  17: "Control",
  18: "Alt",
  19: "Pause",
  20: "CapsLock",
  27: "Escape",
  32: " ",
  33: "PageUp",
  34: "PageDown",
  35: "End",
  36: "Home",
  37: "ArrowLeft",
  38: "ArrowUp",
  39: "ArrowRight",
  40: "ArrowDown",
  45: "Insert",
  46: "Delete",
  112: "F1",
  113: "F2",
  114: "F3",
  115: "F4",
  116: "F5",
  117: "F6",
  118: "F7",
  119: "F8",
  120: "F9",
  121: "F10",
  122: "F11",
  123: "F12",
  144: "NumLock",
  145: "ScrollLock",
  224: "Meta"
}, Qp = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
function Kp(e) {
  var t = this.nativeEvent;
  return t.getModifierState ? t.getModifierState(e) : (e = Qp[e]) ? !!t[e] : !1;
}
function gs() {
  return Kp;
}
var Yp = se({}, Xr, { key: function(e) {
  if (e.key) {
    var t = Wp[e.key] || e.key;
    if (t !== "Unidentified") return t;
  }
  return e.type === "keypress" ? (e = Eo(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Gp[e.keyCode] || "Unidentified" : "";
}, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: gs, charCode: function(e) {
  return e.type === "keypress" ? Eo(e) : 0;
}, keyCode: function(e) {
  return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
}, which: function(e) {
  return e.type === "keypress" ? Eo(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
} }), Xp = lt(Yp), Zp = se({}, ll, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), Eu = lt(Zp), Jp = se({}, Xr, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: gs }), qp = lt(Jp), bp = se({}, er, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), eh = lt(bp), th = se({}, ll, {
  deltaX: function(e) {
    return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
  },
  deltaY: function(e) {
    return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
  },
  deltaZ: 0,
  deltaMode: 0
}), nh = lt(th), rh = [9, 13, 27, 32], ys = Ft && "CompositionEvent" in window, vr = null;
Ft && "documentMode" in document && (vr = document.documentMode);
var oh = Ft && "TextEvent" in window && !vr, _c = Ft && (!ys || vr && 8 < vr && 11 >= vr), Cu = " ", ju = !1;
function Nc(e, t) {
  switch (e) {
    case "keyup":
      return rh.indexOf(t.keyCode) !== -1;
    case "keydown":
      return t.keyCode !== 229;
    case "keypress":
    case "mousedown":
    case "focusout":
      return !0;
    default:
      return !1;
  }
}
function zc(e) {
  return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
}
var zn = !1;
function lh(e, t) {
  switch (e) {
    case "compositionend":
      return zc(t);
    case "keypress":
      return t.which !== 32 ? null : (ju = !0, Cu);
    case "textInput":
      return e = t.data, e === Cu && ju ? null : e;
    default:
      return null;
  }
}
function ih(e, t) {
  if (zn) return e === "compositionend" || !ys && Nc(e, t) ? (e = Mc(), So = hs = Kt = null, zn = !1, e) : null;
  switch (e) {
    case "paste":
      return null;
    case "keypress":
      if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
        if (t.char && 1 < t.char.length) return t.char;
        if (t.which) return String.fromCharCode(t.which);
      }
      return null;
    case "compositionend":
      return _c && t.locale !== "ko" ? null : t.data;
    default:
      return null;
  }
}
var sh = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
function Mu(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return t === "input" ? !!sh[e.type] : t === "textarea";
}
function Pc(e, t, n, r) {
  sc(r), t = Ao(t, "onChange"), 0 < t.length && (n = new ms("onChange", "change", null, n, r), e.push({ event: n, listeners: t }));
}
var wr = null, Ir = null;
function uh(e) {
  Bc(e, 0);
}
function il(e) {
  var t = Tn(e);
  if (ec(t)) return e;
}
function ah(e, t) {
  if (e === "change") return t;
}
var Lc = !1;
if (Ft) {
  var Pl;
  if (Ft) {
    var Ll = "oninput" in document;
    if (!Ll) {
      var _u = document.createElement("div");
      _u.setAttribute("oninput", "return;"), Ll = typeof _u.oninput == "function";
    }
    Pl = Ll;
  } else Pl = !1;
  Lc = Pl && (!document.documentMode || 9 < document.documentMode);
}
function Nu() {
  wr && (wr.detachEvent("onpropertychange", Tc), Ir = wr = null);
}
function Tc(e) {
  if (e.propertyName === "value" && il(Ir)) {
    var t = [];
    Pc(t, Ir, e, as(e)), fc(uh, t);
  }
}
function ch(e, t, n) {
  e === "focusin" ? (Nu(), wr = t, Ir = n, wr.attachEvent("onpropertychange", Tc)) : e === "focusout" && Nu();
}
function fh(e) {
  if (e === "selectionchange" || e === "keyup" || e === "keydown") return il(Ir);
}
function dh(e, t) {
  if (e === "click") return il(t);
}
function ph(e, t) {
  if (e === "input" || e === "change") return il(t);
}
function hh(e, t) {
  return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
}
var xt = typeof Object.is == "function" ? Object.is : hh;
function Or(e, t) {
  if (xt(e, t)) return !0;
  if (typeof e != "object" || e === null || typeof t != "object" || t === null) return !1;
  var n = Object.keys(e), r = Object.keys(t);
  if (n.length !== r.length) return !1;
  for (r = 0; r < n.length; r++) {
    var o = n[r];
    if (!ei.call(t, o) || !xt(e[o], t[o])) return !1;
  }
  return !0;
}
function zu(e) {
  for (; e && e.firstChild; ) e = e.firstChild;
  return e;
}
function Pu(e, t) {
  var n = zu(e);
  e = 0;
  for (var r; n; ) {
    if (n.nodeType === 3) {
      if (r = e + n.textContent.length, e <= t && r >= t) return { node: n, offset: t - e };
      e = r;
    }
    e: {
      for (; n; ) {
        if (n.nextSibling) {
          n = n.nextSibling;
          break e;
        }
        n = n.parentNode;
      }
      n = void 0;
    }
    n = zu(n);
  }
}
function $c(e, t) {
  return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? $c(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
}
function Rc() {
  for (var e = window, t = To(); t instanceof e.HTMLIFrameElement; ) {
    try {
      var n = typeof t.contentWindow.location.href == "string";
    } catch {
      n = !1;
    }
    if (n) e = t.contentWindow;
    else break;
    t = To(e.document);
  }
  return t;
}
function vs(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
}
function mh(e) {
  var t = Rc(), n = e.focusedElem, r = e.selectionRange;
  if (t !== n && n && n.ownerDocument && $c(n.ownerDocument.documentElement, n)) {
    if (r !== null && vs(n)) {
      if (t = r.start, e = r.end, e === void 0 && (e = t), "selectionStart" in n) n.selectionStart = t, n.selectionEnd = Math.min(e, n.value.length);
      else if (e = (t = n.ownerDocument || document) && t.defaultView || window, e.getSelection) {
        e = e.getSelection();
        var o = n.textContent.length, l = Math.min(r.start, o);
        r = r.end === void 0 ? l : Math.min(r.end, o), !e.extend && l > r && (o = r, r = l, l = o), o = Pu(n, l);
        var i = Pu(
          n,
          r
        );
        o && i && (e.rangeCount !== 1 || e.anchorNode !== o.node || e.anchorOffset !== o.offset || e.focusNode !== i.node || e.focusOffset !== i.offset) && (t = t.createRange(), t.setStart(o.node, o.offset), e.removeAllRanges(), l > r ? (e.addRange(t), e.extend(i.node, i.offset)) : (t.setEnd(i.node, i.offset), e.addRange(t)));
      }
    }
    for (t = [], e = n; e = e.parentNode; ) e.nodeType === 1 && t.push({ element: e, left: e.scrollLeft, top: e.scrollTop });
    for (typeof n.focus == "function" && n.focus(), n = 0; n < t.length; n++) e = t[n], e.element.scrollLeft = e.left, e.element.scrollTop = e.top;
  }
}
var gh = Ft && "documentMode" in document && 11 >= document.documentMode, Pn = null, wi = null, xr = null, xi = !1;
function Lu(e, t, n) {
  var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
  xi || Pn == null || Pn !== To(r) || (r = Pn, "selectionStart" in r && vs(r) ? r = { start: r.selectionStart, end: r.selectionEnd } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = { anchorNode: r.anchorNode, anchorOffset: r.anchorOffset, focusNode: r.focusNode, focusOffset: r.focusOffset }), xr && Or(xr, r) || (xr = r, r = Ao(wi, "onSelect"), 0 < r.length && (t = new ms("onSelect", "select", null, t, n), e.push({ event: t, listeners: r }), t.target = Pn)));
}
function so(e, t) {
  var n = {};
  return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
}
var Ln = { animationend: so("Animation", "AnimationEnd"), animationiteration: so("Animation", "AnimationIteration"), animationstart: so("Animation", "AnimationStart"), transitionend: so("Transition", "TransitionEnd") }, Tl = {}, Ic = {};
Ft && (Ic = document.createElement("div").style, "AnimationEvent" in window || (delete Ln.animationend.animation, delete Ln.animationiteration.animation, delete Ln.animationstart.animation), "TransitionEvent" in window || delete Ln.transitionend.transition);
function sl(e) {
  if (Tl[e]) return Tl[e];
  if (!Ln[e]) return e;
  var t = Ln[e], n;
  for (n in t) if (t.hasOwnProperty(n) && n in Ic) return Tl[e] = t[n];
  return e;
}
var Oc = sl("animationend"), Fc = sl("animationiteration"), Dc = sl("animationstart"), Ac = sl("transitionend"), Uc = /* @__PURE__ */ new Map(), Tu = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
function sn(e, t) {
  Uc.set(e, t), En(t, [e]);
}
for (var $l = 0; $l < Tu.length; $l++) {
  var Rl = Tu[$l], yh = Rl.toLowerCase(), vh = Rl[0].toUpperCase() + Rl.slice(1);
  sn(yh, "on" + vh);
}
sn(Oc, "onAnimationEnd");
sn(Fc, "onAnimationIteration");
sn(Dc, "onAnimationStart");
sn("dblclick", "onDoubleClick");
sn("focusin", "onFocus");
sn("focusout", "onBlur");
sn(Ac, "onTransitionEnd");
Qn("onMouseEnter", ["mouseout", "mouseover"]);
Qn("onMouseLeave", ["mouseout", "mouseover"]);
Qn("onPointerEnter", ["pointerout", "pointerover"]);
Qn("onPointerLeave", ["pointerout", "pointerover"]);
En("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" "));
En("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));
En("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
En("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" "));
En("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" "));
En("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
var hr = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), wh = new Set("cancel close invalid load scroll toggle".split(" ").concat(hr));
function $u(e, t, n) {
  var r = e.type || "unknown-event";
  e.currentTarget = n, yp(r, t, void 0, e), e.currentTarget = null;
}
function Bc(e, t) {
  t = (t & 4) !== 0;
  for (var n = 0; n < e.length; n++) {
    var r = e[n], o = r.event;
    r = r.listeners;
    e: {
      var l = void 0;
      if (t) for (var i = r.length - 1; 0 <= i; i--) {
        var s = r[i], u = s.instance, a = s.currentTarget;
        if (s = s.listener, u !== l && o.isPropagationStopped()) break e;
        $u(o, s, a), l = u;
      }
      else for (i = 0; i < r.length; i++) {
        if (s = r[i], u = s.instance, a = s.currentTarget, s = s.listener, u !== l && o.isPropagationStopped()) break e;
        $u(o, s, a), l = u;
      }
    }
  }
  if (Ro) throw e = mi, Ro = !1, mi = null, e;
}
function ee(e, t) {
  var n = t[ji];
  n === void 0 && (n = t[ji] = /* @__PURE__ */ new Set());
  var r = e + "__bubble";
  n.has(r) || (Vc(t, e, 2, !1), n.add(r));
}
function Il(e, t, n) {
  var r = 0;
  t && (r |= 4), Vc(n, e, r, t);
}
var uo = "_reactListening" + Math.random().toString(36).slice(2);
function Fr(e) {
  if (!e[uo]) {
    e[uo] = !0, Xa.forEach(function(n) {
      n !== "selectionchange" && (wh.has(n) || Il(n, !1, e), Il(n, !0, e));
    });
    var t = e.nodeType === 9 ? e : e.ownerDocument;
    t === null || t[uo] || (t[uo] = !0, Il("selectionchange", !1, t));
  }
}
function Vc(e, t, n, r) {
  switch (jc(t)) {
    case 1:
      var o = $p;
      break;
    case 4:
      o = Rp;
      break;
    default:
      o = ps;
  }
  n = o.bind(null, t, n, e), o = void 0, !hi || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (o = !0), r ? o !== void 0 ? e.addEventListener(t, n, { capture: !0, passive: o }) : e.addEventListener(t, n, !0) : o !== void 0 ? e.addEventListener(t, n, { passive: o }) : e.addEventListener(t, n, !1);
}
function Ol(e, t, n, r, o) {
  var l = r;
  if (!(t & 1) && !(t & 2) && r !== null) e: for (; ; ) {
    if (r === null) return;
    var i = r.tag;
    if (i === 3 || i === 4) {
      var s = r.stateNode.containerInfo;
      if (s === o || s.nodeType === 8 && s.parentNode === o) break;
      if (i === 4) for (i = r.return; i !== null; ) {
        var u = i.tag;
        if ((u === 3 || u === 4) && (u = i.stateNode.containerInfo, u === o || u.nodeType === 8 && u.parentNode === o)) return;
        i = i.return;
      }
      for (; s !== null; ) {
        if (i = pn(s), i === null) return;
        if (u = i.tag, u === 5 || u === 6) {
          r = l = i;
          continue e;
        }
        s = s.parentNode;
      }
    }
    r = r.return;
  }
  fc(function() {
    var a = l, h = as(n), g = [];
    e: {
      var y = Uc.get(e);
      if (y !== void 0) {
        var k = ms, v = e;
        switch (e) {
          case "keypress":
            if (Eo(n) === 0) break e;
          case "keydown":
          case "keyup":
            k = Xp;
            break;
          case "focusin":
            v = "focus", k = zl;
            break;
          case "focusout":
            v = "blur", k = zl;
            break;
          case "beforeblur":
          case "afterblur":
            k = zl;
            break;
          case "click":
            if (n.button === 2) break e;
          case "auxclick":
          case "dblclick":
          case "mousedown":
          case "mousemove":
          case "mouseup":
          case "mouseout":
          case "mouseover":
          case "contextmenu":
            k = ku;
            break;
          case "drag":
          case "dragend":
          case "dragenter":
          case "dragexit":
          case "dragleave":
          case "dragover":
          case "dragstart":
          case "drop":
            k = Fp;
            break;
          case "touchcancel":
          case "touchend":
          case "touchmove":
          case "touchstart":
            k = qp;
            break;
          case Oc:
          case Fc:
          case Dc:
            k = Up;
            break;
          case Ac:
            k = eh;
            break;
          case "scroll":
            k = Ip;
            break;
          case "wheel":
            k = nh;
            break;
          case "copy":
          case "cut":
          case "paste":
            k = Vp;
            break;
          case "gotpointercapture":
          case "lostpointercapture":
          case "pointercancel":
          case "pointerdown":
          case "pointermove":
          case "pointerout":
          case "pointerover":
          case "pointerup":
            k = Eu;
        }
        var p = (t & 4) !== 0, x = !p && e === "scroll", f = p ? y !== null ? y + "Capture" : null : y;
        p = [];
        for (var c = a, m; c !== null; ) {
          m = c;
          var w = m.stateNode;
          if (m.tag === 5 && w !== null && (m = w, f !== null && (w = Lr(c, f), w != null && p.push(Dr(c, w, m)))), x) break;
          c = c.return;
        }
        0 < p.length && (y = new k(y, v, null, n, h), g.push({ event: y, listeners: p }));
      }
    }
    if (!(t & 7)) {
      e: {
        if (y = e === "mouseover" || e === "pointerover", k = e === "mouseout" || e === "pointerout", y && n !== di && (v = n.relatedTarget || n.fromElement) && (pn(v) || v[Dt])) break e;
        if ((k || y) && (y = h.window === h ? h : (y = h.ownerDocument) ? y.defaultView || y.parentWindow : window, k ? (v = n.relatedTarget || n.toElement, k = a, v = v ? pn(v) : null, v !== null && (x = Cn(v), v !== x || v.tag !== 5 && v.tag !== 6) && (v = null)) : (k = null, v = a), k !== v)) {
          if (p = ku, w = "onMouseLeave", f = "onMouseEnter", c = "mouse", (e === "pointerout" || e === "pointerover") && (p = Eu, w = "onPointerLeave", f = "onPointerEnter", c = "pointer"), x = k == null ? y : Tn(k), m = v == null ? y : Tn(v), y = new p(w, c + "leave", k, n, h), y.target = x, y.relatedTarget = m, w = null, pn(h) === a && (p = new p(f, c + "enter", v, n, h), p.target = m, p.relatedTarget = x, w = p), x = w, k && v) t: {
            for (p = k, f = v, c = 0, m = p; m; m = jn(m)) c++;
            for (m = 0, w = f; w; w = jn(w)) m++;
            for (; 0 < c - m; ) p = jn(p), c--;
            for (; 0 < m - c; ) f = jn(f), m--;
            for (; c--; ) {
              if (p === f || f !== null && p === f.alternate) break t;
              p = jn(p), f = jn(f);
            }
            p = null;
          }
          else p = null;
          k !== null && Ru(g, y, k, p, !1), v !== null && x !== null && Ru(g, x, v, p, !0);
        }
      }
      e: {
        if (y = a ? Tn(a) : window, k = y.nodeName && y.nodeName.toLowerCase(), k === "select" || k === "input" && y.type === "file") var E = ah;
        else if (Mu(y)) if (Lc) E = ph;
        else {
          E = fh;
          var _ = ch;
        }
        else (k = y.nodeName) && k.toLowerCase() === "input" && (y.type === "checkbox" || y.type === "radio") && (E = dh);
        if (E && (E = E(e, a))) {
          Pc(g, E, n, h);
          break e;
        }
        _ && _(e, y, a), e === "focusout" && (_ = y._wrapperState) && _.controlled && y.type === "number" && si(y, "number", y.value);
      }
      switch (_ = a ? Tn(a) : window, e) {
        case "focusin":
          (Mu(_) || _.contentEditable === "true") && (Pn = _, wi = a, xr = null);
          break;
        case "focusout":
          xr = wi = Pn = null;
          break;
        case "mousedown":
          xi = !0;
          break;
        case "contextmenu":
        case "mouseup":
        case "dragend":
          xi = !1, Lu(g, n, h);
          break;
        case "selectionchange":
          if (gh) break;
        case "keydown":
        case "keyup":
          Lu(g, n, h);
      }
      var z;
      if (ys) e: {
        switch (e) {
          case "compositionstart":
            var L = "onCompositionStart";
            break e;
          case "compositionend":
            L = "onCompositionEnd";
            break e;
          case "compositionupdate":
            L = "onCompositionUpdate";
            break e;
        }
        L = void 0;
      }
      else zn ? Nc(e, n) && (L = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (L = "onCompositionStart");
      L && (_c && n.locale !== "ko" && (zn || L !== "onCompositionStart" ? L === "onCompositionEnd" && zn && (z = Mc()) : (Kt = h, hs = "value" in Kt ? Kt.value : Kt.textContent, zn = !0)), _ = Ao(a, L), 0 < _.length && (L = new Su(L, e, null, n, h), g.push({ event: L, listeners: _ }), z ? L.data = z : (z = zc(n), z !== null && (L.data = z)))), (z = oh ? lh(e, n) : ih(e, n)) && (a = Ao(a, "onBeforeInput"), 0 < a.length && (h = new Su("onBeforeInput", "beforeinput", null, n, h), g.push({ event: h, listeners: a }), h.data = z));
    }
    Bc(g, t);
  });
}
function Dr(e, t, n) {
  return { instance: e, listener: t, currentTarget: n };
}
function Ao(e, t) {
  for (var n = t + "Capture", r = []; e !== null; ) {
    var o = e, l = o.stateNode;
    o.tag === 5 && l !== null && (o = l, l = Lr(e, n), l != null && r.unshift(Dr(e, l, o)), l = Lr(e, t), l != null && r.push(Dr(e, l, o))), e = e.return;
  }
  return r;
}
function jn(e) {
  if (e === null) return null;
  do
    e = e.return;
  while (e && e.tag !== 5);
  return e || null;
}
function Ru(e, t, n, r, o) {
  for (var l = t._reactName, i = []; n !== null && n !== r; ) {
    var s = n, u = s.alternate, a = s.stateNode;
    if (u !== null && u === r) break;
    s.tag === 5 && a !== null && (s = a, o ? (u = Lr(n, l), u != null && i.unshift(Dr(n, u, s))) : o || (u = Lr(n, l), u != null && i.push(Dr(n, u, s)))), n = n.return;
  }
  i.length !== 0 && e.push({ event: t, listeners: i });
}
var xh = /\r\n?/g, kh = /\u0000|\uFFFD/g;
function Iu(e) {
  return (typeof e == "string" ? e : "" + e).replace(xh, `
`).replace(kh, "");
}
function ao(e, t, n) {
  if (t = Iu(t), Iu(e) !== t && n) throw Error(M(425));
}
function Uo() {
}
var ki = null, Si = null;
function Ei(e, t) {
  return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
}
var Ci = typeof setTimeout == "function" ? setTimeout : void 0, Sh = typeof clearTimeout == "function" ? clearTimeout : void 0, Ou = typeof Promise == "function" ? Promise : void 0, Eh = typeof queueMicrotask == "function" ? queueMicrotask : typeof Ou < "u" ? function(e) {
  return Ou.resolve(null).then(e).catch(Ch);
} : Ci;
function Ch(e) {
  setTimeout(function() {
    throw e;
  });
}
function Fl(e, t) {
  var n = t, r = 0;
  do {
    var o = n.nextSibling;
    if (e.removeChild(n), o && o.nodeType === 8) if (n = o.data, n === "/$") {
      if (r === 0) {
        e.removeChild(o), Rr(t);
        return;
      }
      r--;
    } else n !== "$" && n !== "$?" && n !== "$!" || r++;
    n = o;
  } while (n);
  Rr(t);
}
function bt(e) {
  for (; e != null; e = e.nextSibling) {
    var t = e.nodeType;
    if (t === 1 || t === 3) break;
    if (t === 8) {
      if (t = e.data, t === "$" || t === "$!" || t === "$?") break;
      if (t === "/$") return null;
    }
  }
  return e;
}
function Fu(e) {
  e = e.previousSibling;
  for (var t = 0; e; ) {
    if (e.nodeType === 8) {
      var n = e.data;
      if (n === "$" || n === "$!" || n === "$?") {
        if (t === 0) return e;
        t--;
      } else n === "/$" && t++;
    }
    e = e.previousSibling;
  }
  return null;
}
var tr = Math.random().toString(36).slice(2), Ct = "__reactFiber$" + tr, Ar = "__reactProps$" + tr, Dt = "__reactContainer$" + tr, ji = "__reactEvents$" + tr, jh = "__reactListeners$" + tr, Mh = "__reactHandles$" + tr;
function pn(e) {
  var t = e[Ct];
  if (t) return t;
  for (var n = e.parentNode; n; ) {
    if (t = n[Dt] || n[Ct]) {
      if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = Fu(e); e !== null; ) {
        if (n = e[Ct]) return n;
        e = Fu(e);
      }
      return t;
    }
    e = n, n = e.parentNode;
  }
  return null;
}
function Zr(e) {
  return e = e[Ct] || e[Dt], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e;
}
function Tn(e) {
  if (e.tag === 5 || e.tag === 6) return e.stateNode;
  throw Error(M(33));
}
function ul(e) {
  return e[Ar] || null;
}
var Mi = [], $n = -1;
function un(e) {
  return { current: e };
}
function ne(e) {
  0 > $n || (e.current = Mi[$n], Mi[$n] = null, $n--);
}
function b(e, t) {
  $n++, Mi[$n] = e.current, e.current = t;
}
var ln = {}, Ie = un(ln), Ke = un(!1), vn = ln;
function Kn(e, t) {
  var n = e.type.contextTypes;
  if (!n) return ln;
  var r = e.stateNode;
  if (r && r.__reactInternalMemoizedUnmaskedChildContext === t) return r.__reactInternalMemoizedMaskedChildContext;
  var o = {}, l;
  for (l in n) o[l] = t[l];
  return r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = o), o;
}
function Ye(e) {
  return e = e.childContextTypes, e != null;
}
function Bo() {
  ne(Ke), ne(Ie);
}
function Du(e, t, n) {
  if (Ie.current !== ln) throw Error(M(168));
  b(Ie, t), b(Ke, n);
}
function Hc(e, t, n) {
  var r = e.stateNode;
  if (t = t.childContextTypes, typeof r.getChildContext != "function") return n;
  r = r.getChildContext();
  for (var o in r) if (!(o in t)) throw Error(M(108, cp(e) || "Unknown", o));
  return se({}, n, r);
}
function Vo(e) {
  return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || ln, vn = Ie.current, b(Ie, e), b(Ke, Ke.current), !0;
}
function Au(e, t, n) {
  var r = e.stateNode;
  if (!r) throw Error(M(169));
  n ? (e = Hc(e, t, vn), r.__reactInternalMemoizedMergedChildContext = e, ne(Ke), ne(Ie), b(Ie, e)) : ne(Ke), b(Ke, n);
}
var Tt = null, al = !1, Dl = !1;
function Wc(e) {
  Tt === null ? Tt = [e] : Tt.push(e);
}
function _h(e) {
  al = !0, Wc(e);
}
function an() {
  if (!Dl && Tt !== null) {
    Dl = !0;
    var e = 0, t = J;
    try {
      var n = Tt;
      for (J = 1; e < n.length; e++) {
        var r = n[e];
        do
          r = r(!0);
        while (r !== null);
      }
      Tt = null, al = !1;
    } catch (o) {
      throw Tt !== null && (Tt = Tt.slice(e + 1)), mc(cs, an), o;
    } finally {
      J = t, Dl = !1;
    }
  }
  return null;
}
var Rn = [], In = 0, Ho = null, Wo = 0, st = [], ut = 0, wn = null, $t = 1, Rt = "";
function fn(e, t) {
  Rn[In++] = Wo, Rn[In++] = Ho, Ho = e, Wo = t;
}
function Gc(e, t, n) {
  st[ut++] = $t, st[ut++] = Rt, st[ut++] = wn, wn = e;
  var r = $t;
  e = Rt;
  var o = 32 - vt(r) - 1;
  r &= ~(1 << o), n += 1;
  var l = 32 - vt(t) + o;
  if (30 < l) {
    var i = o - o % 5;
    l = (r & (1 << i) - 1).toString(32), r >>= i, o -= i, $t = 1 << 32 - vt(t) + o | n << o | r, Rt = l + e;
  } else $t = 1 << l | n << o | r, Rt = e;
}
function ws(e) {
  e.return !== null && (fn(e, 1), Gc(e, 1, 0));
}
function xs(e) {
  for (; e === Ho; ) Ho = Rn[--In], Rn[In] = null, Wo = Rn[--In], Rn[In] = null;
  for (; e === wn; ) wn = st[--ut], st[ut] = null, Rt = st[--ut], st[ut] = null, $t = st[--ut], st[ut] = null;
}
var nt = null, tt = null, oe = !1, yt = null;
function Qc(e, t) {
  var n = at(5, null, null, 0);
  n.elementType = "DELETED", n.stateNode = t, n.return = e, t = e.deletions, t === null ? (e.deletions = [n], e.flags |= 16) : t.push(n);
}
function Uu(e, t) {
  switch (e.tag) {
    case 5:
      var n = e.type;
      return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, nt = e, tt = bt(t.firstChild), !0) : !1;
    case 6:
      return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, nt = e, tt = null, !0) : !1;
    case 13:
      return t = t.nodeType !== 8 ? null : t, t !== null ? (n = wn !== null ? { id: $t, overflow: Rt } : null, e.memoizedState = { dehydrated: t, treeContext: n, retryLane: 1073741824 }, n = at(18, null, null, 0), n.stateNode = t, n.return = e, e.child = n, nt = e, tt = null, !0) : !1;
    default:
      return !1;
  }
}
function _i(e) {
  return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
}
function Ni(e) {
  if (oe) {
    var t = tt;
    if (t) {
      var n = t;
      if (!Uu(e, t)) {
        if (_i(e)) throw Error(M(418));
        t = bt(n.nextSibling);
        var r = nt;
        t && Uu(e, t) ? Qc(r, n) : (e.flags = e.flags & -4097 | 2, oe = !1, nt = e);
      }
    } else {
      if (_i(e)) throw Error(M(418));
      e.flags = e.flags & -4097 | 2, oe = !1, nt = e;
    }
  }
}
function Bu(e) {
  for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
  nt = e;
}
function co(e) {
  if (e !== nt) return !1;
  if (!oe) return Bu(e), oe = !0, !1;
  var t;
  if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !Ei(e.type, e.memoizedProps)), t && (t = tt)) {
    if (_i(e)) throw Kc(), Error(M(418));
    for (; t; ) Qc(e, t), t = bt(t.nextSibling);
  }
  if (Bu(e), e.tag === 13) {
    if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(M(317));
    e: {
      for (e = e.nextSibling, t = 0; e; ) {
        if (e.nodeType === 8) {
          var n = e.data;
          if (n === "/$") {
            if (t === 0) {
              tt = bt(e.nextSibling);
              break e;
            }
            t--;
          } else n !== "$" && n !== "$!" && n !== "$?" || t++;
        }
        e = e.nextSibling;
      }
      tt = null;
    }
  } else tt = nt ? bt(e.stateNode.nextSibling) : null;
  return !0;
}
function Kc() {
  for (var e = tt; e; ) e = bt(e.nextSibling);
}
function Yn() {
  tt = nt = null, oe = !1;
}
function ks(e) {
  yt === null ? yt = [e] : yt.push(e);
}
var Nh = Bt.ReactCurrentBatchConfig;
function sr(e, t, n) {
  if (e = n.ref, e !== null && typeof e != "function" && typeof e != "object") {
    if (n._owner) {
      if (n = n._owner, n) {
        if (n.tag !== 1) throw Error(M(309));
        var r = n.stateNode;
      }
      if (!r) throw Error(M(147, e));
      var o = r, l = "" + e;
      return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === l ? t.ref : (t = function(i) {
        var s = o.refs;
        i === null ? delete s[l] : s[l] = i;
      }, t._stringRef = l, t);
    }
    if (typeof e != "string") throw Error(M(284));
    if (!n._owner) throw Error(M(290, e));
  }
  return e;
}
function fo(e, t) {
  throw e = Object.prototype.toString.call(t), Error(M(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e));
}
function Vu(e) {
  var t = e._init;
  return t(e._payload);
}
function Yc(e) {
  function t(f, c) {
    if (e) {
      var m = f.deletions;
      m === null ? (f.deletions = [c], f.flags |= 16) : m.push(c);
    }
  }
  function n(f, c) {
    if (!e) return null;
    for (; c !== null; ) t(f, c), c = c.sibling;
    return null;
  }
  function r(f, c) {
    for (f = /* @__PURE__ */ new Map(); c !== null; ) c.key !== null ? f.set(c.key, c) : f.set(c.index, c), c = c.sibling;
    return f;
  }
  function o(f, c) {
    return f = rn(f, c), f.index = 0, f.sibling = null, f;
  }
  function l(f, c, m) {
    return f.index = m, e ? (m = f.alternate, m !== null ? (m = m.index, m < c ? (f.flags |= 2, c) : m) : (f.flags |= 2, c)) : (f.flags |= 1048576, c);
  }
  function i(f) {
    return e && f.alternate === null && (f.flags |= 2), f;
  }
  function s(f, c, m, w) {
    return c === null || c.tag !== 6 ? (c = Gl(m, f.mode, w), c.return = f, c) : (c = o(c, m), c.return = f, c);
  }
  function u(f, c, m, w) {
    var E = m.type;
    return E === Nn ? h(f, c, m.props.children, w, m.key) : c !== null && (c.elementType === E || typeof E == "object" && E !== null && E.$$typeof === Ht && Vu(E) === c.type) ? (w = o(c, m.props), w.ref = sr(f, c, m), w.return = f, w) : (w = Po(m.type, m.key, m.props, null, f.mode, w), w.ref = sr(f, c, m), w.return = f, w);
  }
  function a(f, c, m, w) {
    return c === null || c.tag !== 4 || c.stateNode.containerInfo !== m.containerInfo || c.stateNode.implementation !== m.implementation ? (c = Ql(m, f.mode, w), c.return = f, c) : (c = o(c, m.children || []), c.return = f, c);
  }
  function h(f, c, m, w, E) {
    return c === null || c.tag !== 7 ? (c = yn(m, f.mode, w, E), c.return = f, c) : (c = o(c, m), c.return = f, c);
  }
  function g(f, c, m) {
    if (typeof c == "string" && c !== "" || typeof c == "number") return c = Gl("" + c, f.mode, m), c.return = f, c;
    if (typeof c == "object" && c !== null) {
      switch (c.$$typeof) {
        case eo:
          return m = Po(c.type, c.key, c.props, null, f.mode, m), m.ref = sr(f, null, c), m.return = f, m;
        case _n:
          return c = Ql(c, f.mode, m), c.return = f, c;
        case Ht:
          var w = c._init;
          return g(f, w(c._payload), m);
      }
      if (dr(c) || nr(c)) return c = yn(c, f.mode, m, null), c.return = f, c;
      fo(f, c);
    }
    return null;
  }
  function y(f, c, m, w) {
    var E = c !== null ? c.key : null;
    if (typeof m == "string" && m !== "" || typeof m == "number") return E !== null ? null : s(f, c, "" + m, w);
    if (typeof m == "object" && m !== null) {
      switch (m.$$typeof) {
        case eo:
          return m.key === E ? u(f, c, m, w) : null;
        case _n:
          return m.key === E ? a(f, c, m, w) : null;
        case Ht:
          return E = m._init, y(
            f,
            c,
            E(m._payload),
            w
          );
      }
      if (dr(m) || nr(m)) return E !== null ? null : h(f, c, m, w, null);
      fo(f, m);
    }
    return null;
  }
  function k(f, c, m, w, E) {
    if (typeof w == "string" && w !== "" || typeof w == "number") return f = f.get(m) || null, s(c, f, "" + w, E);
    if (typeof w == "object" && w !== null) {
      switch (w.$$typeof) {
        case eo:
          return f = f.get(w.key === null ? m : w.key) || null, u(c, f, w, E);
        case _n:
          return f = f.get(w.key === null ? m : w.key) || null, a(c, f, w, E);
        case Ht:
          var _ = w._init;
          return k(f, c, m, _(w._payload), E);
      }
      if (dr(w) || nr(w)) return f = f.get(m) || null, h(c, f, w, E, null);
      fo(c, w);
    }
    return null;
  }
  function v(f, c, m, w) {
    for (var E = null, _ = null, z = c, L = c = 0, A = null; z !== null && L < m.length; L++) {
      z.index > L ? (A = z, z = null) : A = z.sibling;
      var T = y(f, z, m[L], w);
      if (T === null) {
        z === null && (z = A);
        break;
      }
      e && z && T.alternate === null && t(f, z), c = l(T, c, L), _ === null ? E = T : _.sibling = T, _ = T, z = A;
    }
    if (L === m.length) return n(f, z), oe && fn(f, L), E;
    if (z === null) {
      for (; L < m.length; L++) z = g(f, m[L], w), z !== null && (c = l(z, c, L), _ === null ? E = z : _.sibling = z, _ = z);
      return oe && fn(f, L), E;
    }
    for (z = r(f, z); L < m.length; L++) A = k(z, f, L, m[L], w), A !== null && (e && A.alternate !== null && z.delete(A.key === null ? L : A.key), c = l(A, c, L), _ === null ? E = A : _.sibling = A, _ = A);
    return e && z.forEach(function(q) {
      return t(f, q);
    }), oe && fn(f, L), E;
  }
  function p(f, c, m, w) {
    var E = nr(m);
    if (typeof E != "function") throw Error(M(150));
    if (m = E.call(m), m == null) throw Error(M(151));
    for (var _ = E = null, z = c, L = c = 0, A = null, T = m.next(); z !== null && !T.done; L++, T = m.next()) {
      z.index > L ? (A = z, z = null) : A = z.sibling;
      var q = y(f, z, T.value, w);
      if (q === null) {
        z === null && (z = A);
        break;
      }
      e && z && q.alternate === null && t(f, z), c = l(q, c, L), _ === null ? E = q : _.sibling = q, _ = q, z = A;
    }
    if (T.done) return n(
      f,
      z
    ), oe && fn(f, L), E;
    if (z === null) {
      for (; !T.done; L++, T = m.next()) T = g(f, T.value, w), T !== null && (c = l(T, c, L), _ === null ? E = T : _.sibling = T, _ = T);
      return oe && fn(f, L), E;
    }
    for (z = r(f, z); !T.done; L++, T = m.next()) T = k(z, f, L, T.value, w), T !== null && (e && T.alternate !== null && z.delete(T.key === null ? L : T.key), c = l(T, c, L), _ === null ? E = T : _.sibling = T, _ = T);
    return e && z.forEach(function(Ne) {
      return t(f, Ne);
    }), oe && fn(f, L), E;
  }
  function x(f, c, m, w) {
    if (typeof m == "object" && m !== null && m.type === Nn && m.key === null && (m = m.props.children), typeof m == "object" && m !== null) {
      switch (m.$$typeof) {
        case eo:
          e: {
            for (var E = m.key, _ = c; _ !== null; ) {
              if (_.key === E) {
                if (E = m.type, E === Nn) {
                  if (_.tag === 7) {
                    n(f, _.sibling), c = o(_, m.props.children), c.return = f, f = c;
                    break e;
                  }
                } else if (_.elementType === E || typeof E == "object" && E !== null && E.$$typeof === Ht && Vu(E) === _.type) {
                  n(f, _.sibling), c = o(_, m.props), c.ref = sr(f, _, m), c.return = f, f = c;
                  break e;
                }
                n(f, _);
                break;
              } else t(f, _);
              _ = _.sibling;
            }
            m.type === Nn ? (c = yn(m.props.children, f.mode, w, m.key), c.return = f, f = c) : (w = Po(m.type, m.key, m.props, null, f.mode, w), w.ref = sr(f, c, m), w.return = f, f = w);
          }
          return i(f);
        case _n:
          e: {
            for (_ = m.key; c !== null; ) {
              if (c.key === _) if (c.tag === 4 && c.stateNode.containerInfo === m.containerInfo && c.stateNode.implementation === m.implementation) {
                n(f, c.sibling), c = o(c, m.children || []), c.return = f, f = c;
                break e;
              } else {
                n(f, c);
                break;
              }
              else t(f, c);
              c = c.sibling;
            }
            c = Ql(m, f.mode, w), c.return = f, f = c;
          }
          return i(f);
        case Ht:
          return _ = m._init, x(f, c, _(m._payload), w);
      }
      if (dr(m)) return v(f, c, m, w);
      if (nr(m)) return p(f, c, m, w);
      fo(f, m);
    }
    return typeof m == "string" && m !== "" || typeof m == "number" ? (m = "" + m, c !== null && c.tag === 6 ? (n(f, c.sibling), c = o(c, m), c.return = f, f = c) : (n(f, c), c = Gl(m, f.mode, w), c.return = f, f = c), i(f)) : n(f, c);
  }
  return x;
}
var Xn = Yc(!0), Xc = Yc(!1), Go = un(null), Qo = null, On = null, Ss = null;
function Es() {
  Ss = On = Qo = null;
}
function Cs(e) {
  var t = Go.current;
  ne(Go), e._currentValue = t;
}
function zi(e, t, n) {
  for (; e !== null; ) {
    var r = e.alternate;
    if ((e.childLanes & t) !== t ? (e.childLanes |= t, r !== null && (r.childLanes |= t)) : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t), e === n) break;
    e = e.return;
  }
}
function Hn(e, t) {
  Qo = e, Ss = On = null, e = e.dependencies, e !== null && e.firstContext !== null && (e.lanes & t && (Qe = !0), e.firstContext = null);
}
function ft(e) {
  var t = e._currentValue;
  if (Ss !== e) if (e = { context: e, memoizedValue: t, next: null }, On === null) {
    if (Qo === null) throw Error(M(308));
    On = e, Qo.dependencies = { lanes: 0, firstContext: e };
  } else On = On.next = e;
  return t;
}
var hn = null;
function js(e) {
  hn === null ? hn = [e] : hn.push(e);
}
function Zc(e, t, n, r) {
  var o = t.interleaved;
  return o === null ? (n.next = n, js(t)) : (n.next = o.next, o.next = n), t.interleaved = n, At(e, r);
}
function At(e, t) {
  e.lanes |= t;
  var n = e.alternate;
  for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; ) e.childLanes |= t, n = e.alternate, n !== null && (n.childLanes |= t), n = e, e = e.return;
  return n.tag === 3 ? n.stateNode : null;
}
var Wt = !1;
function Ms(e) {
  e.updateQueue = { baseState: e.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
}
function Jc(e, t) {
  e = e.updateQueue, t.updateQueue === e && (t.updateQueue = { baseState: e.baseState, firstBaseUpdate: e.firstBaseUpdate, lastBaseUpdate: e.lastBaseUpdate, shared: e.shared, effects: e.effects });
}
function It(e, t) {
  return { eventTime: e, lane: t, tag: 0, payload: null, callback: null, next: null };
}
function en(e, t, n) {
  var r = e.updateQueue;
  if (r === null) return null;
  if (r = r.shared, Y & 2) {
    var o = r.pending;
    return o === null ? t.next = t : (t.next = o.next, o.next = t), r.pending = t, At(e, n);
  }
  return o = r.interleaved, o === null ? (t.next = t, js(r)) : (t.next = o.next, o.next = t), r.interleaved = t, At(e, n);
}
function Co(e, t, n) {
  if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194240) !== 0)) {
    var r = t.lanes;
    r &= e.pendingLanes, n |= r, t.lanes = n, fs(e, n);
  }
}
function Hu(e, t) {
  var n = e.updateQueue, r = e.alternate;
  if (r !== null && (r = r.updateQueue, n === r)) {
    var o = null, l = null;
    if (n = n.firstBaseUpdate, n !== null) {
      do {
        var i = { eventTime: n.eventTime, lane: n.lane, tag: n.tag, payload: n.payload, callback: n.callback, next: null };
        l === null ? o = l = i : l = l.next = i, n = n.next;
      } while (n !== null);
      l === null ? o = l = t : l = l.next = t;
    } else o = l = t;
    n = { baseState: r.baseState, firstBaseUpdate: o, lastBaseUpdate: l, shared: r.shared, effects: r.effects }, e.updateQueue = n;
    return;
  }
  e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
}
function Ko(e, t, n, r) {
  var o = e.updateQueue;
  Wt = !1;
  var l = o.firstBaseUpdate, i = o.lastBaseUpdate, s = o.shared.pending;
  if (s !== null) {
    o.shared.pending = null;
    var u = s, a = u.next;
    u.next = null, i === null ? l = a : i.next = a, i = u;
    var h = e.alternate;
    h !== null && (h = h.updateQueue, s = h.lastBaseUpdate, s !== i && (s === null ? h.firstBaseUpdate = a : s.next = a, h.lastBaseUpdate = u));
  }
  if (l !== null) {
    var g = o.baseState;
    i = 0, h = a = u = null, s = l;
    do {
      var y = s.lane, k = s.eventTime;
      if ((r & y) === y) {
        h !== null && (h = h.next = {
          eventTime: k,
          lane: 0,
          tag: s.tag,
          payload: s.payload,
          callback: s.callback,
          next: null
        });
        e: {
          var v = e, p = s;
          switch (y = t, k = n, p.tag) {
            case 1:
              if (v = p.payload, typeof v == "function") {
                g = v.call(k, g, y);
                break e;
              }
              g = v;
              break e;
            case 3:
              v.flags = v.flags & -65537 | 128;
            case 0:
              if (v = p.payload, y = typeof v == "function" ? v.call(k, g, y) : v, y == null) break e;
              g = se({}, g, y);
              break e;
            case 2:
              Wt = !0;
          }
        }
        s.callback !== null && s.lane !== 0 && (e.flags |= 64, y = o.effects, y === null ? o.effects = [s] : y.push(s));
      } else k = { eventTime: k, lane: y, tag: s.tag, payload: s.payload, callback: s.callback, next: null }, h === null ? (a = h = k, u = g) : h = h.next = k, i |= y;
      if (s = s.next, s === null) {
        if (s = o.shared.pending, s === null) break;
        y = s, s = y.next, y.next = null, o.lastBaseUpdate = y, o.shared.pending = null;
      }
    } while (!0);
    if (h === null && (u = g), o.baseState = u, o.firstBaseUpdate = a, o.lastBaseUpdate = h, t = o.shared.interleaved, t !== null) {
      o = t;
      do
        i |= o.lane, o = o.next;
      while (o !== t);
    } else l === null && (o.shared.lanes = 0);
    kn |= i, e.lanes = i, e.memoizedState = g;
  }
}
function Wu(e, t, n) {
  if (e = t.effects, t.effects = null, e !== null) for (t = 0; t < e.length; t++) {
    var r = e[t], o = r.callback;
    if (o !== null) {
      if (r.callback = null, r = n, typeof o != "function") throw Error(M(191, o));
      o.call(r);
    }
  }
}
var Jr = {}, Mt = un(Jr), Ur = un(Jr), Br = un(Jr);
function mn(e) {
  if (e === Jr) throw Error(M(174));
  return e;
}
function _s(e, t) {
  switch (b(Br, t), b(Ur, e), b(Mt, Jr), e = t.nodeType, e) {
    case 9:
    case 11:
      t = (t = t.documentElement) ? t.namespaceURI : ai(null, "");
      break;
    default:
      e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = ai(t, e);
  }
  ne(Mt), b(Mt, t);
}
function Zn() {
  ne(Mt), ne(Ur), ne(Br);
}
function qc(e) {
  mn(Br.current);
  var t = mn(Mt.current), n = ai(t, e.type);
  t !== n && (b(Ur, e), b(Mt, n));
}
function Ns(e) {
  Ur.current === e && (ne(Mt), ne(Ur));
}
var le = un(0);
function Yo(e) {
  for (var t = e; t !== null; ) {
    if (t.tag === 13) {
      var n = t.memoizedState;
      if (n !== null && (n = n.dehydrated, n === null || n.data === "$?" || n.data === "$!")) return t;
    } else if (t.tag === 19 && t.memoizedProps.revealOrder !== void 0) {
      if (t.flags & 128) return t;
    } else if (t.child !== null) {
      t.child.return = t, t = t.child;
      continue;
    }
    if (t === e) break;
    for (; t.sibling === null; ) {
      if (t.return === null || t.return === e) return null;
      t = t.return;
    }
    t.sibling.return = t.return, t = t.sibling;
  }
  return null;
}
var Al = [];
function zs() {
  for (var e = 0; e < Al.length; e++) Al[e]._workInProgressVersionPrimary = null;
  Al.length = 0;
}
var jo = Bt.ReactCurrentDispatcher, Ul = Bt.ReactCurrentBatchConfig, xn = 0, ie = null, we = null, Se = null, Xo = !1, kr = !1, Vr = 0, zh = 0;
function ze() {
  throw Error(M(321));
}
function Ps(e, t) {
  if (t === null) return !1;
  for (var n = 0; n < t.length && n < e.length; n++) if (!xt(e[n], t[n])) return !1;
  return !0;
}
function Ls(e, t, n, r, o, l) {
  if (xn = l, ie = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, jo.current = e === null || e.memoizedState === null ? $h : Rh, e = n(r, o), kr) {
    l = 0;
    do {
      if (kr = !1, Vr = 0, 25 <= l) throw Error(M(301));
      l += 1, Se = we = null, t.updateQueue = null, jo.current = Ih, e = n(r, o);
    } while (kr);
  }
  if (jo.current = Zo, t = we !== null && we.next !== null, xn = 0, Se = we = ie = null, Xo = !1, t) throw Error(M(300));
  return e;
}
function Ts() {
  var e = Vr !== 0;
  return Vr = 0, e;
}
function Et() {
  var e = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
  return Se === null ? ie.memoizedState = Se = e : Se = Se.next = e, Se;
}
function dt() {
  if (we === null) {
    var e = ie.alternate;
    e = e !== null ? e.memoizedState : null;
  } else e = we.next;
  var t = Se === null ? ie.memoizedState : Se.next;
  if (t !== null) Se = t, we = e;
  else {
    if (e === null) throw Error(M(310));
    we = e, e = { memoizedState: we.memoizedState, baseState: we.baseState, baseQueue: we.baseQueue, queue: we.queue, next: null }, Se === null ? ie.memoizedState = Se = e : Se = Se.next = e;
  }
  return Se;
}
function Hr(e, t) {
  return typeof t == "function" ? t(e) : t;
}
function Bl(e) {
  var t = dt(), n = t.queue;
  if (n === null) throw Error(M(311));
  n.lastRenderedReducer = e;
  var r = we, o = r.baseQueue, l = n.pending;
  if (l !== null) {
    if (o !== null) {
      var i = o.next;
      o.next = l.next, l.next = i;
    }
    r.baseQueue = o = l, n.pending = null;
  }
  if (o !== null) {
    l = o.next, r = r.baseState;
    var s = i = null, u = null, a = l;
    do {
      var h = a.lane;
      if ((xn & h) === h) u !== null && (u = u.next = { lane: 0, action: a.action, hasEagerState: a.hasEagerState, eagerState: a.eagerState, next: null }), r = a.hasEagerState ? a.eagerState : e(r, a.action);
      else {
        var g = {
          lane: h,
          action: a.action,
          hasEagerState: a.hasEagerState,
          eagerState: a.eagerState,
          next: null
        };
        u === null ? (s = u = g, i = r) : u = u.next = g, ie.lanes |= h, kn |= h;
      }
      a = a.next;
    } while (a !== null && a !== l);
    u === null ? i = r : u.next = s, xt(r, t.memoizedState) || (Qe = !0), t.memoizedState = r, t.baseState = i, t.baseQueue = u, n.lastRenderedState = r;
  }
  if (e = n.interleaved, e !== null) {
    o = e;
    do
      l = o.lane, ie.lanes |= l, kn |= l, o = o.next;
    while (o !== e);
  } else o === null && (n.lanes = 0);
  return [t.memoizedState, n.dispatch];
}
function Vl(e) {
  var t = dt(), n = t.queue;
  if (n === null) throw Error(M(311));
  n.lastRenderedReducer = e;
  var r = n.dispatch, o = n.pending, l = t.memoizedState;
  if (o !== null) {
    n.pending = null;
    var i = o = o.next;
    do
      l = e(l, i.action), i = i.next;
    while (i !== o);
    xt(l, t.memoizedState) || (Qe = !0), t.memoizedState = l, t.baseQueue === null && (t.baseState = l), n.lastRenderedState = l;
  }
  return [l, r];
}
function bc() {
}
function ef(e, t) {
  var n = ie, r = dt(), o = t(), l = !xt(r.memoizedState, o);
  if (l && (r.memoizedState = o, Qe = !0), r = r.queue, $s(rf.bind(null, n, r, e), [e]), r.getSnapshot !== t || l || Se !== null && Se.memoizedState.tag & 1) {
    if (n.flags |= 2048, Wr(9, nf.bind(null, n, r, o, t), void 0, null), Ee === null) throw Error(M(349));
    xn & 30 || tf(n, t, o);
  }
  return o;
}
function tf(e, t, n) {
  e.flags |= 16384, e = { getSnapshot: t, value: n }, t = ie.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, ie.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
}
function nf(e, t, n, r) {
  t.value = n, t.getSnapshot = r, of(t) && lf(e);
}
function rf(e, t, n) {
  return n(function() {
    of(t) && lf(e);
  });
}
function of(e) {
  var t = e.getSnapshot;
  e = e.value;
  try {
    var n = t();
    return !xt(e, n);
  } catch {
    return !0;
  }
}
function lf(e) {
  var t = At(e, 1);
  t !== null && wt(t, e, 1, -1);
}
function Gu(e) {
  var t = Et();
  return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: Hr, lastRenderedState: e }, t.queue = e, e = e.dispatch = Th.bind(null, ie, e), [t.memoizedState, e];
}
function Wr(e, t, n, r) {
  return e = { tag: e, create: t, destroy: n, deps: r, next: null }, t = ie.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, ie.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e)), e;
}
function sf() {
  return dt().memoizedState;
}
function Mo(e, t, n, r) {
  var o = Et();
  ie.flags |= e, o.memoizedState = Wr(1 | t, n, void 0, r === void 0 ? null : r);
}
function cl(e, t, n, r) {
  var o = dt();
  r = r === void 0 ? null : r;
  var l = void 0;
  if (we !== null) {
    var i = we.memoizedState;
    if (l = i.destroy, r !== null && Ps(r, i.deps)) {
      o.memoizedState = Wr(t, n, l, r);
      return;
    }
  }
  ie.flags |= e, o.memoizedState = Wr(1 | t, n, l, r);
}
function Qu(e, t) {
  return Mo(8390656, 8, e, t);
}
function $s(e, t) {
  return cl(2048, 8, e, t);
}
function uf(e, t) {
  return cl(4, 2, e, t);
}
function af(e, t) {
  return cl(4, 4, e, t);
}
function cf(e, t) {
  if (typeof t == "function") return e = e(), t(e), function() {
    t(null);
  };
  if (t != null) return e = e(), t.current = e, function() {
    t.current = null;
  };
}
function ff(e, t, n) {
  return n = n != null ? n.concat([e]) : null, cl(4, 4, cf.bind(null, t, e), n);
}
function Rs() {
}
function df(e, t) {
  var n = dt();
  t = t === void 0 ? null : t;
  var r = n.memoizedState;
  return r !== null && t !== null && Ps(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
}
function pf(e, t) {
  var n = dt();
  t = t === void 0 ? null : t;
  var r = n.memoizedState;
  return r !== null && t !== null && Ps(t, r[1]) ? r[0] : (e = e(), n.memoizedState = [e, t], e);
}
function hf(e, t, n) {
  return xn & 21 ? (xt(n, t) || (n = vc(), ie.lanes |= n, kn |= n, e.baseState = !0), t) : (e.baseState && (e.baseState = !1, Qe = !0), e.memoizedState = n);
}
function Ph(e, t) {
  var n = J;
  J = n !== 0 && 4 > n ? n : 4, e(!0);
  var r = Ul.transition;
  Ul.transition = {};
  try {
    e(!1), t();
  } finally {
    J = n, Ul.transition = r;
  }
}
function mf() {
  return dt().memoizedState;
}
function Lh(e, t, n) {
  var r = nn(e);
  if (n = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null }, gf(e)) yf(t, n);
  else if (n = Zc(e, t, n, r), n !== null) {
    var o = Ae();
    wt(n, e, r, o), vf(n, t, r);
  }
}
function Th(e, t, n) {
  var r = nn(e), o = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null };
  if (gf(e)) yf(t, o);
  else {
    var l = e.alternate;
    if (e.lanes === 0 && (l === null || l.lanes === 0) && (l = t.lastRenderedReducer, l !== null)) try {
      var i = t.lastRenderedState, s = l(i, n);
      if (o.hasEagerState = !0, o.eagerState = s, xt(s, i)) {
        var u = t.interleaved;
        u === null ? (o.next = o, js(t)) : (o.next = u.next, u.next = o), t.interleaved = o;
        return;
      }
    } catch {
    } finally {
    }
    n = Zc(e, t, o, r), n !== null && (o = Ae(), wt(n, e, r, o), vf(n, t, r));
  }
}
function gf(e) {
  var t = e.alternate;
  return e === ie || t !== null && t === ie;
}
function yf(e, t) {
  kr = Xo = !0;
  var n = e.pending;
  n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
}
function vf(e, t, n) {
  if (n & 4194240) {
    var r = t.lanes;
    r &= e.pendingLanes, n |= r, t.lanes = n, fs(e, n);
  }
}
var Zo = { readContext: ft, useCallback: ze, useContext: ze, useEffect: ze, useImperativeHandle: ze, useInsertionEffect: ze, useLayoutEffect: ze, useMemo: ze, useReducer: ze, useRef: ze, useState: ze, useDebugValue: ze, useDeferredValue: ze, useTransition: ze, useMutableSource: ze, useSyncExternalStore: ze, useId: ze, unstable_isNewReconciler: !1 }, $h = { readContext: ft, useCallback: function(e, t) {
  return Et().memoizedState = [e, t === void 0 ? null : t], e;
}, useContext: ft, useEffect: Qu, useImperativeHandle: function(e, t, n) {
  return n = n != null ? n.concat([e]) : null, Mo(
    4194308,
    4,
    cf.bind(null, t, e),
    n
  );
}, useLayoutEffect: function(e, t) {
  return Mo(4194308, 4, e, t);
}, useInsertionEffect: function(e, t) {
  return Mo(4, 2, e, t);
}, useMemo: function(e, t) {
  var n = Et();
  return t = t === void 0 ? null : t, e = e(), n.memoizedState = [e, t], e;
}, useReducer: function(e, t, n) {
  var r = Et();
  return t = n !== void 0 ? n(t) : t, r.memoizedState = r.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, r.queue = e, e = e.dispatch = Lh.bind(null, ie, e), [r.memoizedState, e];
}, useRef: function(e) {
  var t = Et();
  return e = { current: e }, t.memoizedState = e;
}, useState: Gu, useDebugValue: Rs, useDeferredValue: function(e) {
  return Et().memoizedState = e;
}, useTransition: function() {
  var e = Gu(!1), t = e[0];
  return e = Ph.bind(null, e[1]), Et().memoizedState = e, [t, e];
}, useMutableSource: function() {
}, useSyncExternalStore: function(e, t, n) {
  var r = ie, o = Et();
  if (oe) {
    if (n === void 0) throw Error(M(407));
    n = n();
  } else {
    if (n = t(), Ee === null) throw Error(M(349));
    xn & 30 || tf(r, t, n);
  }
  o.memoizedState = n;
  var l = { value: n, getSnapshot: t };
  return o.queue = l, Qu(rf.bind(
    null,
    r,
    l,
    e
  ), [e]), r.flags |= 2048, Wr(9, nf.bind(null, r, l, n, t), void 0, null), n;
}, useId: function() {
  var e = Et(), t = Ee.identifierPrefix;
  if (oe) {
    var n = Rt, r = $t;
    n = (r & ~(1 << 32 - vt(r) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = Vr++, 0 < n && (t += "H" + n.toString(32)), t += ":";
  } else n = zh++, t = ":" + t + "r" + n.toString(32) + ":";
  return e.memoizedState = t;
}, unstable_isNewReconciler: !1 }, Rh = {
  readContext: ft,
  useCallback: df,
  useContext: ft,
  useEffect: $s,
  useImperativeHandle: ff,
  useInsertionEffect: uf,
  useLayoutEffect: af,
  useMemo: pf,
  useReducer: Bl,
  useRef: sf,
  useState: function() {
    return Bl(Hr);
  },
  useDebugValue: Rs,
  useDeferredValue: function(e) {
    var t = dt();
    return hf(t, we.memoizedState, e);
  },
  useTransition: function() {
    var e = Bl(Hr)[0], t = dt().memoizedState;
    return [e, t];
  },
  useMutableSource: bc,
  useSyncExternalStore: ef,
  useId: mf,
  unstable_isNewReconciler: !1
}, Ih = { readContext: ft, useCallback: df, useContext: ft, useEffect: $s, useImperativeHandle: ff, useInsertionEffect: uf, useLayoutEffect: af, useMemo: pf, useReducer: Vl, useRef: sf, useState: function() {
  return Vl(Hr);
}, useDebugValue: Rs, useDeferredValue: function(e) {
  var t = dt();
  return we === null ? t.memoizedState = e : hf(t, we.memoizedState, e);
}, useTransition: function() {
  var e = Vl(Hr)[0], t = dt().memoizedState;
  return [e, t];
}, useMutableSource: bc, useSyncExternalStore: ef, useId: mf, unstable_isNewReconciler: !1 };
function mt(e, t) {
  if (e && e.defaultProps) {
    t = se({}, t), e = e.defaultProps;
    for (var n in e) t[n] === void 0 && (t[n] = e[n]);
    return t;
  }
  return t;
}
function Pi(e, t, n, r) {
  t = e.memoizedState, n = n(r, t), n = n == null ? t : se({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
}
var fl = { isMounted: function(e) {
  return (e = e._reactInternals) ? Cn(e) === e : !1;
}, enqueueSetState: function(e, t, n) {
  e = e._reactInternals;
  var r = Ae(), o = nn(e), l = It(r, o);
  l.payload = t, n != null && (l.callback = n), t = en(e, l, o), t !== null && (wt(t, e, o, r), Co(t, e, o));
}, enqueueReplaceState: function(e, t, n) {
  e = e._reactInternals;
  var r = Ae(), o = nn(e), l = It(r, o);
  l.tag = 1, l.payload = t, n != null && (l.callback = n), t = en(e, l, o), t !== null && (wt(t, e, o, r), Co(t, e, o));
}, enqueueForceUpdate: function(e, t) {
  e = e._reactInternals;
  var n = Ae(), r = nn(e), o = It(n, r);
  o.tag = 2, t != null && (o.callback = t), t = en(e, o, r), t !== null && (wt(t, e, r, n), Co(t, e, r));
} };
function Ku(e, t, n, r, o, l, i) {
  return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, l, i) : t.prototype && t.prototype.isPureReactComponent ? !Or(n, r) || !Or(o, l) : !0;
}
function wf(e, t, n) {
  var r = !1, o = ln, l = t.contextType;
  return typeof l == "object" && l !== null ? l = ft(l) : (o = Ye(t) ? vn : Ie.current, r = t.contextTypes, l = (r = r != null) ? Kn(e, o) : ln), t = new t(n, l), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = fl, e.stateNode = t, t._reactInternals = e, r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = o, e.__reactInternalMemoizedMaskedChildContext = l), t;
}
function Yu(e, t, n, r) {
  e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && fl.enqueueReplaceState(t, t.state, null);
}
function Li(e, t, n, r) {
  var o = e.stateNode;
  o.props = n, o.state = e.memoizedState, o.refs = {}, Ms(e);
  var l = t.contextType;
  typeof l == "object" && l !== null ? o.context = ft(l) : (l = Ye(t) ? vn : Ie.current, o.context = Kn(e, l)), o.state = e.memoizedState, l = t.getDerivedStateFromProps, typeof l == "function" && (Pi(e, t, l, n), o.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof o.getSnapshotBeforeUpdate == "function" || typeof o.UNSAFE_componentWillMount != "function" && typeof o.componentWillMount != "function" || (t = o.state, typeof o.componentWillMount == "function" && o.componentWillMount(), typeof o.UNSAFE_componentWillMount == "function" && o.UNSAFE_componentWillMount(), t !== o.state && fl.enqueueReplaceState(o, o.state, null), Ko(e, n, o, r), o.state = e.memoizedState), typeof o.componentDidMount == "function" && (e.flags |= 4194308);
}
function Jn(e, t) {
  try {
    var n = "", r = t;
    do
      n += ap(r), r = r.return;
    while (r);
    var o = n;
  } catch (l) {
    o = `
Error generating stack: ` + l.message + `
` + l.stack;
  }
  return { value: e, source: t, stack: o, digest: null };
}
function Hl(e, t, n) {
  return { value: e, source: null, stack: n ?? null, digest: t ?? null };
}
function Ti(e, t) {
  try {
    console.error(t.value);
  } catch (n) {
    setTimeout(function() {
      throw n;
    });
  }
}
var Oh = typeof WeakMap == "function" ? WeakMap : Map;
function xf(e, t, n) {
  n = It(-1, n), n.tag = 3, n.payload = { element: null };
  var r = t.value;
  return n.callback = function() {
    qo || (qo = !0, Vi = r), Ti(e, t);
  }, n;
}
function kf(e, t, n) {
  n = It(-1, n), n.tag = 3;
  var r = e.type.getDerivedStateFromError;
  if (typeof r == "function") {
    var o = t.value;
    n.payload = function() {
      return r(o);
    }, n.callback = function() {
      Ti(e, t);
    };
  }
  var l = e.stateNode;
  return l !== null && typeof l.componentDidCatch == "function" && (n.callback = function() {
    Ti(e, t), typeof r != "function" && (tn === null ? tn = /* @__PURE__ */ new Set([this]) : tn.add(this));
    var i = t.stack;
    this.componentDidCatch(t.value, { componentStack: i !== null ? i : "" });
  }), n;
}
function Xu(e, t, n) {
  var r = e.pingCache;
  if (r === null) {
    r = e.pingCache = new Oh();
    var o = /* @__PURE__ */ new Set();
    r.set(t, o);
  } else o = r.get(t), o === void 0 && (o = /* @__PURE__ */ new Set(), r.set(t, o));
  o.has(n) || (o.add(n), e = Zh.bind(null, e, t, n), t.then(e, e));
}
function Zu(e) {
  do {
    var t;
    if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
    e = e.return;
  } while (e !== null);
  return null;
}
function Ju(e, t, n, r, o) {
  return e.mode & 1 ? (e.flags |= 65536, e.lanes = o, e) : (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = It(-1, 1), t.tag = 2, en(n, t, 1))), n.lanes |= 1), e);
}
var Fh = Bt.ReactCurrentOwner, Qe = !1;
function De(e, t, n, r) {
  t.child = e === null ? Xc(t, null, n, r) : Xn(t, e.child, n, r);
}
function qu(e, t, n, r, o) {
  n = n.render;
  var l = t.ref;
  return Hn(t, o), r = Ls(e, t, n, r, l, o), n = Ts(), e !== null && !Qe ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~o, Ut(e, t, o)) : (oe && n && ws(t), t.flags |= 1, De(e, t, r, o), t.child);
}
function bu(e, t, n, r, o) {
  if (e === null) {
    var l = n.type;
    return typeof l == "function" && !Vs(l) && l.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = l, Sf(e, t, l, r, o)) : (e = Po(n.type, null, r, t, t.mode, o), e.ref = t.ref, e.return = t, t.child = e);
  }
  if (l = e.child, !(e.lanes & o)) {
    var i = l.memoizedProps;
    if (n = n.compare, n = n !== null ? n : Or, n(i, r) && e.ref === t.ref) return Ut(e, t, o);
  }
  return t.flags |= 1, e = rn(l, r), e.ref = t.ref, e.return = t, t.child = e;
}
function Sf(e, t, n, r, o) {
  if (e !== null) {
    var l = e.memoizedProps;
    if (Or(l, r) && e.ref === t.ref) if (Qe = !1, t.pendingProps = r = l, (e.lanes & o) !== 0) e.flags & 131072 && (Qe = !0);
    else return t.lanes = e.lanes, Ut(e, t, o);
  }
  return $i(e, t, n, r, o);
}
function Ef(e, t, n) {
  var r = t.pendingProps, o = r.children, l = e !== null ? e.memoizedState : null;
  if (r.mode === "hidden") if (!(t.mode & 1)) t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, b(Dn, qe), qe |= n;
  else {
    if (!(n & 1073741824)) return e = l !== null ? l.baseLanes | n : n, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, b(Dn, qe), qe |= e, null;
    t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, r = l !== null ? l.baseLanes : n, b(Dn, qe), qe |= r;
  }
  else l !== null ? (r = l.baseLanes | n, t.memoizedState = null) : r = n, b(Dn, qe), qe |= r;
  return De(e, t, o, n), t.child;
}
function Cf(e, t) {
  var n = t.ref;
  (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152);
}
function $i(e, t, n, r, o) {
  var l = Ye(n) ? vn : Ie.current;
  return l = Kn(t, l), Hn(t, o), n = Ls(e, t, n, r, l, o), r = Ts(), e !== null && !Qe ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~o, Ut(e, t, o)) : (oe && r && ws(t), t.flags |= 1, De(e, t, n, o), t.child);
}
function ea(e, t, n, r, o) {
  if (Ye(n)) {
    var l = !0;
    Vo(t);
  } else l = !1;
  if (Hn(t, o), t.stateNode === null) _o(e, t), wf(t, n, r), Li(t, n, r, o), r = !0;
  else if (e === null) {
    var i = t.stateNode, s = t.memoizedProps;
    i.props = s;
    var u = i.context, a = n.contextType;
    typeof a == "object" && a !== null ? a = ft(a) : (a = Ye(n) ? vn : Ie.current, a = Kn(t, a));
    var h = n.getDerivedStateFromProps, g = typeof h == "function" || typeof i.getSnapshotBeforeUpdate == "function";
    g || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (s !== r || u !== a) && Yu(t, i, r, a), Wt = !1;
    var y = t.memoizedState;
    i.state = y, Ko(t, r, i, o), u = t.memoizedState, s !== r || y !== u || Ke.current || Wt ? (typeof h == "function" && (Pi(t, n, h, r), u = t.memoizedState), (s = Wt || Ku(t, n, s, r, y, u, a)) ? (g || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount()), typeof i.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof i.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = u), i.props = r, i.state = u, i.context = a, r = s) : (typeof i.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
  } else {
    i = t.stateNode, Jc(e, t), s = t.memoizedProps, a = t.type === t.elementType ? s : mt(t.type, s), i.props = a, g = t.pendingProps, y = i.context, u = n.contextType, typeof u == "object" && u !== null ? u = ft(u) : (u = Ye(n) ? vn : Ie.current, u = Kn(t, u));
    var k = n.getDerivedStateFromProps;
    (h = typeof k == "function" || typeof i.getSnapshotBeforeUpdate == "function") || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (s !== g || y !== u) && Yu(t, i, r, u), Wt = !1, y = t.memoizedState, i.state = y, Ko(t, r, i, o);
    var v = t.memoizedState;
    s !== g || y !== v || Ke.current || Wt ? (typeof k == "function" && (Pi(t, n, k, r), v = t.memoizedState), (a = Wt || Ku(t, n, a, r, y, v, u) || !1) ? (h || typeof i.UNSAFE_componentWillUpdate != "function" && typeof i.componentWillUpdate != "function" || (typeof i.componentWillUpdate == "function" && i.componentWillUpdate(r, v, u), typeof i.UNSAFE_componentWillUpdate == "function" && i.UNSAFE_componentWillUpdate(r, v, u)), typeof i.componentDidUpdate == "function" && (t.flags |= 4), typeof i.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof i.componentDidUpdate != "function" || s === e.memoizedProps && y === e.memoizedState || (t.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || s === e.memoizedProps && y === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = v), i.props = r, i.state = v, i.context = u, r = a) : (typeof i.componentDidUpdate != "function" || s === e.memoizedProps && y === e.memoizedState || (t.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || s === e.memoizedProps && y === e.memoizedState || (t.flags |= 1024), r = !1);
  }
  return Ri(e, t, n, r, l, o);
}
function Ri(e, t, n, r, o, l) {
  Cf(e, t);
  var i = (t.flags & 128) !== 0;
  if (!r && !i) return o && Au(t, n, !1), Ut(e, t, l);
  r = t.stateNode, Fh.current = t;
  var s = i && typeof n.getDerivedStateFromError != "function" ? null : r.render();
  return t.flags |= 1, e !== null && i ? (t.child = Xn(t, e.child, null, l), t.child = Xn(t, null, s, l)) : De(e, t, s, l), t.memoizedState = r.state, o && Au(t, n, !0), t.child;
}
function jf(e) {
  var t = e.stateNode;
  t.pendingContext ? Du(e, t.pendingContext, t.pendingContext !== t.context) : t.context && Du(e, t.context, !1), _s(e, t.containerInfo);
}
function ta(e, t, n, r, o) {
  return Yn(), ks(o), t.flags |= 256, De(e, t, n, r), t.child;
}
var Ii = { dehydrated: null, treeContext: null, retryLane: 0 };
function Oi(e) {
  return { baseLanes: e, cachePool: null, transitions: null };
}
function Mf(e, t, n) {
  var r = t.pendingProps, o = le.current, l = !1, i = (t.flags & 128) !== 0, s;
  if ((s = i) || (s = e !== null && e.memoizedState === null ? !1 : (o & 2) !== 0), s ? (l = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (o |= 1), b(le, o & 1), e === null)
    return Ni(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? (t.mode & 1 ? e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824 : t.lanes = 1, null) : (i = r.children, e = r.fallback, l ? (r = t.mode, l = t.child, i = { mode: "hidden", children: i }, !(r & 1) && l !== null ? (l.childLanes = 0, l.pendingProps = i) : l = hl(i, r, 0, null), e = yn(e, r, n, null), l.return = t, e.return = t, l.sibling = e, t.child = l, t.child.memoizedState = Oi(n), t.memoizedState = Ii, e) : Is(t, i));
  if (o = e.memoizedState, o !== null && (s = o.dehydrated, s !== null)) return Dh(e, t, i, r, s, o, n);
  if (l) {
    l = r.fallback, i = t.mode, o = e.child, s = o.sibling;
    var u = { mode: "hidden", children: r.children };
    return !(i & 1) && t.child !== o ? (r = t.child, r.childLanes = 0, r.pendingProps = u, t.deletions = null) : (r = rn(o, u), r.subtreeFlags = o.subtreeFlags & 14680064), s !== null ? l = rn(s, l) : (l = yn(l, i, n, null), l.flags |= 2), l.return = t, r.return = t, r.sibling = l, t.child = r, r = l, l = t.child, i = e.child.memoizedState, i = i === null ? Oi(n) : { baseLanes: i.baseLanes | n, cachePool: null, transitions: i.transitions }, l.memoizedState = i, l.childLanes = e.childLanes & ~n, t.memoizedState = Ii, r;
  }
  return l = e.child, e = l.sibling, r = rn(l, { mode: "visible", children: r.children }), !(t.mode & 1) && (r.lanes = n), r.return = t, r.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = r, t.memoizedState = null, r;
}
function Is(e, t) {
  return t = hl({ mode: "visible", children: t }, e.mode, 0, null), t.return = e, e.child = t;
}
function po(e, t, n, r) {
  return r !== null && ks(r), Xn(t, e.child, null, n), e = Is(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
}
function Dh(e, t, n, r, o, l, i) {
  if (n)
    return t.flags & 256 ? (t.flags &= -257, r = Hl(Error(M(422))), po(e, t, i, r)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (l = r.fallback, o = t.mode, r = hl({ mode: "visible", children: r.children }, o, 0, null), l = yn(l, o, i, null), l.flags |= 2, r.return = t, l.return = t, r.sibling = l, t.child = r, t.mode & 1 && Xn(t, e.child, null, i), t.child.memoizedState = Oi(i), t.memoizedState = Ii, l);
  if (!(t.mode & 1)) return po(e, t, i, null);
  if (o.data === "$!") {
    if (r = o.nextSibling && o.nextSibling.dataset, r) var s = r.dgst;
    return r = s, l = Error(M(419)), r = Hl(l, r, void 0), po(e, t, i, r);
  }
  if (s = (i & e.childLanes) !== 0, Qe || s) {
    if (r = Ee, r !== null) {
      switch (i & -i) {
        case 4:
          o = 2;
          break;
        case 16:
          o = 8;
          break;
        case 64:
        case 128:
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
        case 67108864:
          o = 32;
          break;
        case 536870912:
          o = 268435456;
          break;
        default:
          o = 0;
      }
      o = o & (r.suspendedLanes | i) ? 0 : o, o !== 0 && o !== l.retryLane && (l.retryLane = o, At(e, o), wt(r, e, o, -1));
    }
    return Bs(), r = Hl(Error(M(421))), po(e, t, i, r);
  }
  return o.data === "$?" ? (t.flags |= 128, t.child = e.child, t = Jh.bind(null, e), o._reactRetry = t, null) : (e = l.treeContext, tt = bt(o.nextSibling), nt = t, oe = !0, yt = null, e !== null && (st[ut++] = $t, st[ut++] = Rt, st[ut++] = wn, $t = e.id, Rt = e.overflow, wn = t), t = Is(t, r.children), t.flags |= 4096, t);
}
function na(e, t, n) {
  e.lanes |= t;
  var r = e.alternate;
  r !== null && (r.lanes |= t), zi(e.return, t, n);
}
function Wl(e, t, n, r, o) {
  var l = e.memoizedState;
  l === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: r, tail: n, tailMode: o } : (l.isBackwards = t, l.rendering = null, l.renderingStartTime = 0, l.last = r, l.tail = n, l.tailMode = o);
}
function _f(e, t, n) {
  var r = t.pendingProps, o = r.revealOrder, l = r.tail;
  if (De(e, t, r.children, n), r = le.current, r & 2) r = r & 1 | 2, t.flags |= 128;
  else {
    if (e !== null && e.flags & 128) e: for (e = t.child; e !== null; ) {
      if (e.tag === 13) e.memoizedState !== null && na(e, n, t);
      else if (e.tag === 19) na(e, n, t);
      else if (e.child !== null) {
        e.child.return = e, e = e.child;
        continue;
      }
      if (e === t) break e;
      for (; e.sibling === null; ) {
        if (e.return === null || e.return === t) break e;
        e = e.return;
      }
      e.sibling.return = e.return, e = e.sibling;
    }
    r &= 1;
  }
  if (b(le, r), !(t.mode & 1)) t.memoizedState = null;
  else switch (o) {
    case "forwards":
      for (n = t.child, o = null; n !== null; ) e = n.alternate, e !== null && Yo(e) === null && (o = n), n = n.sibling;
      n = o, n === null ? (o = t.child, t.child = null) : (o = n.sibling, n.sibling = null), Wl(t, !1, o, n, l);
      break;
    case "backwards":
      for (n = null, o = t.child, t.child = null; o !== null; ) {
        if (e = o.alternate, e !== null && Yo(e) === null) {
          t.child = o;
          break;
        }
        e = o.sibling, o.sibling = n, n = o, o = e;
      }
      Wl(t, !0, n, null, l);
      break;
    case "together":
      Wl(t, !1, null, null, void 0);
      break;
    default:
      t.memoizedState = null;
  }
  return t.child;
}
function _o(e, t) {
  !(t.mode & 1) && e !== null && (e.alternate = null, t.alternate = null, t.flags |= 2);
}
function Ut(e, t, n) {
  if (e !== null && (t.dependencies = e.dependencies), kn |= t.lanes, !(n & t.childLanes)) return null;
  if (e !== null && t.child !== e.child) throw Error(M(153));
  if (t.child !== null) {
    for (e = t.child, n = rn(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; ) e = e.sibling, n = n.sibling = rn(e, e.pendingProps), n.return = t;
    n.sibling = null;
  }
  return t.child;
}
function Ah(e, t, n) {
  switch (t.tag) {
    case 3:
      jf(t), Yn();
      break;
    case 5:
      qc(t);
      break;
    case 1:
      Ye(t.type) && Vo(t);
      break;
    case 4:
      _s(t, t.stateNode.containerInfo);
      break;
    case 10:
      var r = t.type._context, o = t.memoizedProps.value;
      b(Go, r._currentValue), r._currentValue = o;
      break;
    case 13:
      if (r = t.memoizedState, r !== null)
        return r.dehydrated !== null ? (b(le, le.current & 1), t.flags |= 128, null) : n & t.child.childLanes ? Mf(e, t, n) : (b(le, le.current & 1), e = Ut(e, t, n), e !== null ? e.sibling : null);
      b(le, le.current & 1);
      break;
    case 19:
      if (r = (n & t.childLanes) !== 0, e.flags & 128) {
        if (r) return _f(e, t, n);
        t.flags |= 128;
      }
      if (o = t.memoizedState, o !== null && (o.rendering = null, o.tail = null, o.lastEffect = null), b(le, le.current), r) break;
      return null;
    case 22:
    case 23:
      return t.lanes = 0, Ef(e, t, n);
  }
  return Ut(e, t, n);
}
var Nf, Fi, zf, Pf;
Nf = function(e, t) {
  for (var n = t.child; n !== null; ) {
    if (n.tag === 5 || n.tag === 6) e.appendChild(n.stateNode);
    else if (n.tag !== 4 && n.child !== null) {
      n.child.return = n, n = n.child;
      continue;
    }
    if (n === t) break;
    for (; n.sibling === null; ) {
      if (n.return === null || n.return === t) return;
      n = n.return;
    }
    n.sibling.return = n.return, n = n.sibling;
  }
};
Fi = function() {
};
zf = function(e, t, n, r) {
  var o = e.memoizedProps;
  if (o !== r) {
    e = t.stateNode, mn(Mt.current);
    var l = null;
    switch (n) {
      case "input":
        o = li(e, o), r = li(e, r), l = [];
        break;
      case "select":
        o = se({}, o, { value: void 0 }), r = se({}, r, { value: void 0 }), l = [];
        break;
      case "textarea":
        o = ui(e, o), r = ui(e, r), l = [];
        break;
      default:
        typeof o.onClick != "function" && typeof r.onClick == "function" && (e.onclick = Uo);
    }
    ci(n, r);
    var i;
    n = null;
    for (a in o) if (!r.hasOwnProperty(a) && o.hasOwnProperty(a) && o[a] != null) if (a === "style") {
      var s = o[a];
      for (i in s) s.hasOwnProperty(i) && (n || (n = {}), n[i] = "");
    } else a !== "dangerouslySetInnerHTML" && a !== "children" && a !== "suppressContentEditableWarning" && a !== "suppressHydrationWarning" && a !== "autoFocus" && (zr.hasOwnProperty(a) ? l || (l = []) : (l = l || []).push(a, null));
    for (a in r) {
      var u = r[a];
      if (s = o != null ? o[a] : void 0, r.hasOwnProperty(a) && u !== s && (u != null || s != null)) if (a === "style") if (s) {
        for (i in s) !s.hasOwnProperty(i) || u && u.hasOwnProperty(i) || (n || (n = {}), n[i] = "");
        for (i in u) u.hasOwnProperty(i) && s[i] !== u[i] && (n || (n = {}), n[i] = u[i]);
      } else n || (l || (l = []), l.push(
        a,
        n
      )), n = u;
      else a === "dangerouslySetInnerHTML" ? (u = u ? u.__html : void 0, s = s ? s.__html : void 0, u != null && s !== u && (l = l || []).push(a, u)) : a === "children" ? typeof u != "string" && typeof u != "number" || (l = l || []).push(a, "" + u) : a !== "suppressContentEditableWarning" && a !== "suppressHydrationWarning" && (zr.hasOwnProperty(a) ? (u != null && a === "onScroll" && ee("scroll", e), l || s === u || (l = [])) : (l = l || []).push(a, u));
    }
    n && (l = l || []).push("style", n);
    var a = l;
    (t.updateQueue = a) && (t.flags |= 4);
  }
};
Pf = function(e, t, n, r) {
  n !== r && (t.flags |= 4);
};
function ur(e, t) {
  if (!oe) switch (e.tailMode) {
    case "hidden":
      t = e.tail;
      for (var n = null; t !== null; ) t.alternate !== null && (n = t), t = t.sibling;
      n === null ? e.tail = null : n.sibling = null;
      break;
    case "collapsed":
      n = e.tail;
      for (var r = null; n !== null; ) n.alternate !== null && (r = n), n = n.sibling;
      r === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : r.sibling = null;
  }
}
function Pe(e) {
  var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
  if (t) for (var o = e.child; o !== null; ) n |= o.lanes | o.childLanes, r |= o.subtreeFlags & 14680064, r |= o.flags & 14680064, o.return = e, o = o.sibling;
  else for (o = e.child; o !== null; ) n |= o.lanes | o.childLanes, r |= o.subtreeFlags, r |= o.flags, o.return = e, o = o.sibling;
  return e.subtreeFlags |= r, e.childLanes = n, t;
}
function Uh(e, t, n) {
  var r = t.pendingProps;
  switch (xs(t), t.tag) {
    case 2:
    case 16:
    case 15:
    case 0:
    case 11:
    case 7:
    case 8:
    case 12:
    case 9:
    case 14:
      return Pe(t), null;
    case 1:
      return Ye(t.type) && Bo(), Pe(t), null;
    case 3:
      return r = t.stateNode, Zn(), ne(Ke), ne(Ie), zs(), r.pendingContext && (r.context = r.pendingContext, r.pendingContext = null), (e === null || e.child === null) && (co(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, yt !== null && (Gi(yt), yt = null))), Fi(e, t), Pe(t), null;
    case 5:
      Ns(t);
      var o = mn(Br.current);
      if (n = t.type, e !== null && t.stateNode != null) zf(e, t, n, r, o), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
      else {
        if (!r) {
          if (t.stateNode === null) throw Error(M(166));
          return Pe(t), null;
        }
        if (e = mn(Mt.current), co(t)) {
          r = t.stateNode, n = t.type;
          var l = t.memoizedProps;
          switch (r[Ct] = t, r[Ar] = l, e = (t.mode & 1) !== 0, n) {
            case "dialog":
              ee("cancel", r), ee("close", r);
              break;
            case "iframe":
            case "object":
            case "embed":
              ee("load", r);
              break;
            case "video":
            case "audio":
              for (o = 0; o < hr.length; o++) ee(hr[o], r);
              break;
            case "source":
              ee("error", r);
              break;
            case "img":
            case "image":
            case "link":
              ee(
                "error",
                r
              ), ee("load", r);
              break;
            case "details":
              ee("toggle", r);
              break;
            case "input":
              fu(r, l), ee("invalid", r);
              break;
            case "select":
              r._wrapperState = { wasMultiple: !!l.multiple }, ee("invalid", r);
              break;
            case "textarea":
              pu(r, l), ee("invalid", r);
          }
          ci(n, l), o = null;
          for (var i in l) if (l.hasOwnProperty(i)) {
            var s = l[i];
            i === "children" ? typeof s == "string" ? r.textContent !== s && (l.suppressHydrationWarning !== !0 && ao(r.textContent, s, e), o = ["children", s]) : typeof s == "number" && r.textContent !== "" + s && (l.suppressHydrationWarning !== !0 && ao(
              r.textContent,
              s,
              e
            ), o = ["children", "" + s]) : zr.hasOwnProperty(i) && s != null && i === "onScroll" && ee("scroll", r);
          }
          switch (n) {
            case "input":
              to(r), du(r, l, !0);
              break;
            case "textarea":
              to(r), hu(r);
              break;
            case "select":
            case "option":
              break;
            default:
              typeof l.onClick == "function" && (r.onclick = Uo);
          }
          r = o, t.updateQueue = r, r !== null && (t.flags |= 4);
        } else {
          i = o.nodeType === 9 ? o : o.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = rc(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = i.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof r.is == "string" ? e = i.createElement(n, { is: r.is }) : (e = i.createElement(n), n === "select" && (i = e, r.multiple ? i.multiple = !0 : r.size && (i.size = r.size))) : e = i.createElementNS(e, n), e[Ct] = t, e[Ar] = r, Nf(e, t, !1, !1), t.stateNode = e;
          e: {
            switch (i = fi(n, r), n) {
              case "dialog":
                ee("cancel", e), ee("close", e), o = r;
                break;
              case "iframe":
              case "object":
              case "embed":
                ee("load", e), o = r;
                break;
              case "video":
              case "audio":
                for (o = 0; o < hr.length; o++) ee(hr[o], e);
                o = r;
                break;
              case "source":
                ee("error", e), o = r;
                break;
              case "img":
              case "image":
              case "link":
                ee(
                  "error",
                  e
                ), ee("load", e), o = r;
                break;
              case "details":
                ee("toggle", e), o = r;
                break;
              case "input":
                fu(e, r), o = li(e, r), ee("invalid", e);
                break;
              case "option":
                o = r;
                break;
              case "select":
                e._wrapperState = { wasMultiple: !!r.multiple }, o = se({}, r, { value: void 0 }), ee("invalid", e);
                break;
              case "textarea":
                pu(e, r), o = ui(e, r), ee("invalid", e);
                break;
              default:
                o = r;
            }
            ci(n, o), s = o;
            for (l in s) if (s.hasOwnProperty(l)) {
              var u = s[l];
              l === "style" ? ic(e, u) : l === "dangerouslySetInnerHTML" ? (u = u ? u.__html : void 0, u != null && oc(e, u)) : l === "children" ? typeof u == "string" ? (n !== "textarea" || u !== "") && Pr(e, u) : typeof u == "number" && Pr(e, "" + u) : l !== "suppressContentEditableWarning" && l !== "suppressHydrationWarning" && l !== "autoFocus" && (zr.hasOwnProperty(l) ? u != null && l === "onScroll" && ee("scroll", e) : u != null && ls(e, l, u, i));
            }
            switch (n) {
              case "input":
                to(e), du(e, r, !1);
                break;
              case "textarea":
                to(e), hu(e);
                break;
              case "option":
                r.value != null && e.setAttribute("value", "" + on(r.value));
                break;
              case "select":
                e.multiple = !!r.multiple, l = r.value, l != null ? An(e, !!r.multiple, l, !1) : r.defaultValue != null && An(
                  e,
                  !!r.multiple,
                  r.defaultValue,
                  !0
                );
                break;
              default:
                typeof o.onClick == "function" && (e.onclick = Uo);
            }
            switch (n) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                r = !!r.autoFocus;
                break e;
              case "img":
                r = !0;
                break e;
              default:
                r = !1;
            }
          }
          r && (t.flags |= 4);
        }
        t.ref !== null && (t.flags |= 512, t.flags |= 2097152);
      }
      return Pe(t), null;
    case 6:
      if (e && t.stateNode != null) Pf(e, t, e.memoizedProps, r);
      else {
        if (typeof r != "string" && t.stateNode === null) throw Error(M(166));
        if (n = mn(Br.current), mn(Mt.current), co(t)) {
          if (r = t.stateNode, n = t.memoizedProps, r[Ct] = t, (l = r.nodeValue !== n) && (e = nt, e !== null)) switch (e.tag) {
            case 3:
              ao(r.nodeValue, n, (e.mode & 1) !== 0);
              break;
            case 5:
              e.memoizedProps.suppressHydrationWarning !== !0 && ao(r.nodeValue, n, (e.mode & 1) !== 0);
          }
          l && (t.flags |= 4);
        } else r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r), r[Ct] = t, t.stateNode = r;
      }
      return Pe(t), null;
    case 13:
      if (ne(le), r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
        if (oe && tt !== null && t.mode & 1 && !(t.flags & 128)) Kc(), Yn(), t.flags |= 98560, l = !1;
        else if (l = co(t), r !== null && r.dehydrated !== null) {
          if (e === null) {
            if (!l) throw Error(M(318));
            if (l = t.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(M(317));
            l[Ct] = t;
          } else Yn(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
          Pe(t), l = !1;
        } else yt !== null && (Gi(yt), yt = null), l = !0;
        if (!l) return t.flags & 65536 ? t : null;
      }
      return t.flags & 128 ? (t.lanes = n, t) : (r = r !== null, r !== (e !== null && e.memoizedState !== null) && r && (t.child.flags |= 8192, t.mode & 1 && (e === null || le.current & 1 ? xe === 0 && (xe = 3) : Bs())), t.updateQueue !== null && (t.flags |= 4), Pe(t), null);
    case 4:
      return Zn(), Fi(e, t), e === null && Fr(t.stateNode.containerInfo), Pe(t), null;
    case 10:
      return Cs(t.type._context), Pe(t), null;
    case 17:
      return Ye(t.type) && Bo(), Pe(t), null;
    case 19:
      if (ne(le), l = t.memoizedState, l === null) return Pe(t), null;
      if (r = (t.flags & 128) !== 0, i = l.rendering, i === null) if (r) ur(l, !1);
      else {
        if (xe !== 0 || e !== null && e.flags & 128) for (e = t.child; e !== null; ) {
          if (i = Yo(e), i !== null) {
            for (t.flags |= 128, ur(l, !1), r = i.updateQueue, r !== null && (t.updateQueue = r, t.flags |= 4), t.subtreeFlags = 0, r = n, n = t.child; n !== null; ) l = n, e = r, l.flags &= 14680066, i = l.alternate, i === null ? (l.childLanes = 0, l.lanes = e, l.child = null, l.subtreeFlags = 0, l.memoizedProps = null, l.memoizedState = null, l.updateQueue = null, l.dependencies = null, l.stateNode = null) : (l.childLanes = i.childLanes, l.lanes = i.lanes, l.child = i.child, l.subtreeFlags = 0, l.deletions = null, l.memoizedProps = i.memoizedProps, l.memoizedState = i.memoizedState, l.updateQueue = i.updateQueue, l.type = i.type, e = i.dependencies, l.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), n = n.sibling;
            return b(le, le.current & 1 | 2), t.child;
          }
          e = e.sibling;
        }
        l.tail !== null && pe() > qn && (t.flags |= 128, r = !0, ur(l, !1), t.lanes = 4194304);
      }
      else {
        if (!r) if (e = Yo(i), e !== null) {
          if (t.flags |= 128, r = !0, n = e.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), ur(l, !0), l.tail === null && l.tailMode === "hidden" && !i.alternate && !oe) return Pe(t), null;
        } else 2 * pe() - l.renderingStartTime > qn && n !== 1073741824 && (t.flags |= 128, r = !0, ur(l, !1), t.lanes = 4194304);
        l.isBackwards ? (i.sibling = t.child, t.child = i) : (n = l.last, n !== null ? n.sibling = i : t.child = i, l.last = i);
      }
      return l.tail !== null ? (t = l.tail, l.rendering = t, l.tail = t.sibling, l.renderingStartTime = pe(), t.sibling = null, n = le.current, b(le, r ? n & 1 | 2 : n & 1), t) : (Pe(t), null);
    case 22:
    case 23:
      return Us(), r = t.memoizedState !== null, e !== null && e.memoizedState !== null !== r && (t.flags |= 8192), r && t.mode & 1 ? qe & 1073741824 && (Pe(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Pe(t), null;
    case 24:
      return null;
    case 25:
      return null;
  }
  throw Error(M(156, t.tag));
}
function Bh(e, t) {
  switch (xs(t), t.tag) {
    case 1:
      return Ye(t.type) && Bo(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
    case 3:
      return Zn(), ne(Ke), ne(Ie), zs(), e = t.flags, e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
    case 5:
      return Ns(t), null;
    case 13:
      if (ne(le), e = t.memoizedState, e !== null && e.dehydrated !== null) {
        if (t.alternate === null) throw Error(M(340));
        Yn();
      }
      return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
    case 19:
      return ne(le), null;
    case 4:
      return Zn(), null;
    case 10:
      return Cs(t.type._context), null;
    case 22:
    case 23:
      return Us(), null;
    case 24:
      return null;
    default:
      return null;
  }
}
var ho = !1, Te = !1, Vh = typeof WeakSet == "function" ? WeakSet : Set, $ = null;
function Fn(e, t) {
  var n = e.ref;
  if (n !== null) if (typeof n == "function") try {
    n(null);
  } catch (r) {
    ae(e, t, r);
  }
  else n.current = null;
}
function Di(e, t, n) {
  try {
    n();
  } catch (r) {
    ae(e, t, r);
  }
}
var ra = !1;
function Hh(e, t) {
  if (ki = Fo, e = Rc(), vs(e)) {
    if ("selectionStart" in e) var n = { start: e.selectionStart, end: e.selectionEnd };
    else e: {
      n = (n = e.ownerDocument) && n.defaultView || window;
      var r = n.getSelection && n.getSelection();
      if (r && r.rangeCount !== 0) {
        n = r.anchorNode;
        var o = r.anchorOffset, l = r.focusNode;
        r = r.focusOffset;
        try {
          n.nodeType, l.nodeType;
        } catch {
          n = null;
          break e;
        }
        var i = 0, s = -1, u = -1, a = 0, h = 0, g = e, y = null;
        t: for (; ; ) {
          for (var k; g !== n || o !== 0 && g.nodeType !== 3 || (s = i + o), g !== l || r !== 0 && g.nodeType !== 3 || (u = i + r), g.nodeType === 3 && (i += g.nodeValue.length), (k = g.firstChild) !== null; )
            y = g, g = k;
          for (; ; ) {
            if (g === e) break t;
            if (y === n && ++a === o && (s = i), y === l && ++h === r && (u = i), (k = g.nextSibling) !== null) break;
            g = y, y = g.parentNode;
          }
          g = k;
        }
        n = s === -1 || u === -1 ? null : { start: s, end: u };
      } else n = null;
    }
    n = n || { start: 0, end: 0 };
  } else n = null;
  for (Si = { focusedElem: e, selectionRange: n }, Fo = !1, $ = t; $ !== null; ) if (t = $, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, $ = e;
  else for (; $ !== null; ) {
    t = $;
    try {
      var v = t.alternate;
      if (t.flags & 1024) switch (t.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if (v !== null) {
            var p = v.memoizedProps, x = v.memoizedState, f = t.stateNode, c = f.getSnapshotBeforeUpdate(t.elementType === t.type ? p : mt(t.type, p), x);
            f.__reactInternalSnapshotBeforeUpdate = c;
          }
          break;
        case 3:
          var m = t.stateNode.containerInfo;
          m.nodeType === 1 ? m.textContent = "" : m.nodeType === 9 && m.documentElement && m.removeChild(m.documentElement);
          break;
        case 5:
        case 6:
        case 4:
        case 17:
          break;
        default:
          throw Error(M(163));
      }
    } catch (w) {
      ae(t, t.return, w);
    }
    if (e = t.sibling, e !== null) {
      e.return = t.return, $ = e;
      break;
    }
    $ = t.return;
  }
  return v = ra, ra = !1, v;
}
function Sr(e, t, n) {
  var r = t.updateQueue;
  if (r = r !== null ? r.lastEffect : null, r !== null) {
    var o = r = r.next;
    do {
      if ((o.tag & e) === e) {
        var l = o.destroy;
        o.destroy = void 0, l !== void 0 && Di(t, n, l);
      }
      o = o.next;
    } while (o !== r);
  }
}
function dl(e, t) {
  if (t = t.updateQueue, t = t !== null ? t.lastEffect : null, t !== null) {
    var n = t = t.next;
    do {
      if ((n.tag & e) === e) {
        var r = n.create;
        n.destroy = r();
      }
      n = n.next;
    } while (n !== t);
  }
}
function Ai(e) {
  var t = e.ref;
  if (t !== null) {
    var n = e.stateNode;
    switch (e.tag) {
      case 5:
        e = n;
        break;
      default:
        e = n;
    }
    typeof t == "function" ? t(e) : t.current = e;
  }
}
function Lf(e) {
  var t = e.alternate;
  t !== null && (e.alternate = null, Lf(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[Ct], delete t[Ar], delete t[ji], delete t[jh], delete t[Mh])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
}
function Tf(e) {
  return e.tag === 5 || e.tag === 3 || e.tag === 4;
}
function oa(e) {
  e: for (; ; ) {
    for (; e.sibling === null; ) {
      if (e.return === null || Tf(e.return)) return null;
      e = e.return;
    }
    for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
      if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
      e.child.return = e, e = e.child;
    }
    if (!(e.flags & 2)) return e.stateNode;
  }
}
function Ui(e, t, n) {
  var r = e.tag;
  if (r === 5 || r === 6) e = e.stateNode, t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode, t.insertBefore(e, n)) : (t = n, t.appendChild(e)), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = Uo));
  else if (r !== 4 && (e = e.child, e !== null)) for (Ui(e, t, n), e = e.sibling; e !== null; ) Ui(e, t, n), e = e.sibling;
}
function Bi(e, t, n) {
  var r = e.tag;
  if (r === 5 || r === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
  else if (r !== 4 && (e = e.child, e !== null)) for (Bi(e, t, n), e = e.sibling; e !== null; ) Bi(e, t, n), e = e.sibling;
}
var je = null, gt = !1;
function Vt(e, t, n) {
  for (n = n.child; n !== null; ) $f(e, t, n), n = n.sibling;
}
function $f(e, t, n) {
  if (jt && typeof jt.onCommitFiberUnmount == "function") try {
    jt.onCommitFiberUnmount(ol, n);
  } catch {
  }
  switch (n.tag) {
    case 5:
      Te || Fn(n, t);
    case 6:
      var r = je, o = gt;
      je = null, Vt(e, t, n), je = r, gt = o, je !== null && (gt ? (e = je, n = n.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : je.removeChild(n.stateNode));
      break;
    case 18:
      je !== null && (gt ? (e = je, n = n.stateNode, e.nodeType === 8 ? Fl(e.parentNode, n) : e.nodeType === 1 && Fl(e, n), Rr(e)) : Fl(je, n.stateNode));
      break;
    case 4:
      r = je, o = gt, je = n.stateNode.containerInfo, gt = !0, Vt(e, t, n), je = r, gt = o;
      break;
    case 0:
    case 11:
    case 14:
    case 15:
      if (!Te && (r = n.updateQueue, r !== null && (r = r.lastEffect, r !== null))) {
        o = r = r.next;
        do {
          var l = o, i = l.destroy;
          l = l.tag, i !== void 0 && (l & 2 || l & 4) && Di(n, t, i), o = o.next;
        } while (o !== r);
      }
      Vt(e, t, n);
      break;
    case 1:
      if (!Te && (Fn(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function")) try {
        r.props = n.memoizedProps, r.state = n.memoizedState, r.componentWillUnmount();
      } catch (s) {
        ae(n, t, s);
      }
      Vt(e, t, n);
      break;
    case 21:
      Vt(e, t, n);
      break;
    case 22:
      n.mode & 1 ? (Te = (r = Te) || n.memoizedState !== null, Vt(e, t, n), Te = r) : Vt(e, t, n);
      break;
    default:
      Vt(e, t, n);
  }
}
function la(e) {
  var t = e.updateQueue;
  if (t !== null) {
    e.updateQueue = null;
    var n = e.stateNode;
    n === null && (n = e.stateNode = new Vh()), t.forEach(function(r) {
      var o = qh.bind(null, e, r);
      n.has(r) || (n.add(r), r.then(o, o));
    });
  }
}
function ht(e, t) {
  var n = t.deletions;
  if (n !== null) for (var r = 0; r < n.length; r++) {
    var o = n[r];
    try {
      var l = e, i = t, s = i;
      e: for (; s !== null; ) {
        switch (s.tag) {
          case 5:
            je = s.stateNode, gt = !1;
            break e;
          case 3:
            je = s.stateNode.containerInfo, gt = !0;
            break e;
          case 4:
            je = s.stateNode.containerInfo, gt = !0;
            break e;
        }
        s = s.return;
      }
      if (je === null) throw Error(M(160));
      $f(l, i, o), je = null, gt = !1;
      var u = o.alternate;
      u !== null && (u.return = null), o.return = null;
    } catch (a) {
      ae(o, t, a);
    }
  }
  if (t.subtreeFlags & 12854) for (t = t.child; t !== null; ) Rf(t, e), t = t.sibling;
}
function Rf(e, t) {
  var n = e.alternate, r = e.flags;
  switch (e.tag) {
    case 0:
    case 11:
    case 14:
    case 15:
      if (ht(t, e), St(e), r & 4) {
        try {
          Sr(3, e, e.return), dl(3, e);
        } catch (p) {
          ae(e, e.return, p);
        }
        try {
          Sr(5, e, e.return);
        } catch (p) {
          ae(e, e.return, p);
        }
      }
      break;
    case 1:
      ht(t, e), St(e), r & 512 && n !== null && Fn(n, n.return);
      break;
    case 5:
      if (ht(t, e), St(e), r & 512 && n !== null && Fn(n, n.return), e.flags & 32) {
        var o = e.stateNode;
        try {
          Pr(o, "");
        } catch (p) {
          ae(e, e.return, p);
        }
      }
      if (r & 4 && (o = e.stateNode, o != null)) {
        var l = e.memoizedProps, i = n !== null ? n.memoizedProps : l, s = e.type, u = e.updateQueue;
        if (e.updateQueue = null, u !== null) try {
          s === "input" && l.type === "radio" && l.name != null && tc(o, l), fi(s, i);
          var a = fi(s, l);
          for (i = 0; i < u.length; i += 2) {
            var h = u[i], g = u[i + 1];
            h === "style" ? ic(o, g) : h === "dangerouslySetInnerHTML" ? oc(o, g) : h === "children" ? Pr(o, g) : ls(o, h, g, a);
          }
          switch (s) {
            case "input":
              ii(o, l);
              break;
            case "textarea":
              nc(o, l);
              break;
            case "select":
              var y = o._wrapperState.wasMultiple;
              o._wrapperState.wasMultiple = !!l.multiple;
              var k = l.value;
              k != null ? An(o, !!l.multiple, k, !1) : y !== !!l.multiple && (l.defaultValue != null ? An(
                o,
                !!l.multiple,
                l.defaultValue,
                !0
              ) : An(o, !!l.multiple, l.multiple ? [] : "", !1));
          }
          o[Ar] = l;
        } catch (p) {
          ae(e, e.return, p);
        }
      }
      break;
    case 6:
      if (ht(t, e), St(e), r & 4) {
        if (e.stateNode === null) throw Error(M(162));
        o = e.stateNode, l = e.memoizedProps;
        try {
          o.nodeValue = l;
        } catch (p) {
          ae(e, e.return, p);
        }
      }
      break;
    case 3:
      if (ht(t, e), St(e), r & 4 && n !== null && n.memoizedState.isDehydrated) try {
        Rr(t.containerInfo);
      } catch (p) {
        ae(e, e.return, p);
      }
      break;
    case 4:
      ht(t, e), St(e);
      break;
    case 13:
      ht(t, e), St(e), o = e.child, o.flags & 8192 && (l = o.memoizedState !== null, o.stateNode.isHidden = l, !l || o.alternate !== null && o.alternate.memoizedState !== null || (Ds = pe())), r & 4 && la(e);
      break;
    case 22:
      if (h = n !== null && n.memoizedState !== null, e.mode & 1 ? (Te = (a = Te) || h, ht(t, e), Te = a) : ht(t, e), St(e), r & 8192) {
        if (a = e.memoizedState !== null, (e.stateNode.isHidden = a) && !h && e.mode & 1) for ($ = e, h = e.child; h !== null; ) {
          for (g = $ = h; $ !== null; ) {
            switch (y = $, k = y.child, y.tag) {
              case 0:
              case 11:
              case 14:
              case 15:
                Sr(4, y, y.return);
                break;
              case 1:
                Fn(y, y.return);
                var v = y.stateNode;
                if (typeof v.componentWillUnmount == "function") {
                  r = y, n = y.return;
                  try {
                    t = r, v.props = t.memoizedProps, v.state = t.memoizedState, v.componentWillUnmount();
                  } catch (p) {
                    ae(r, n, p);
                  }
                }
                break;
              case 5:
                Fn(y, y.return);
                break;
              case 22:
                if (y.memoizedState !== null) {
                  sa(g);
                  continue;
                }
            }
            k !== null ? (k.return = y, $ = k) : sa(g);
          }
          h = h.sibling;
        }
        e: for (h = null, g = e; ; ) {
          if (g.tag === 5) {
            if (h === null) {
              h = g;
              try {
                o = g.stateNode, a ? (l = o.style, typeof l.setProperty == "function" ? l.setProperty("display", "none", "important") : l.display = "none") : (s = g.stateNode, u = g.memoizedProps.style, i = u != null && u.hasOwnProperty("display") ? u.display : null, s.style.display = lc("display", i));
              } catch (p) {
                ae(e, e.return, p);
              }
            }
          } else if (g.tag === 6) {
            if (h === null) try {
              g.stateNode.nodeValue = a ? "" : g.memoizedProps;
            } catch (p) {
              ae(e, e.return, p);
            }
          } else if ((g.tag !== 22 && g.tag !== 23 || g.memoizedState === null || g === e) && g.child !== null) {
            g.child.return = g, g = g.child;
            continue;
          }
          if (g === e) break e;
          for (; g.sibling === null; ) {
            if (g.return === null || g.return === e) break e;
            h === g && (h = null), g = g.return;
          }
          h === g && (h = null), g.sibling.return = g.return, g = g.sibling;
        }
      }
      break;
    case 19:
      ht(t, e), St(e), r & 4 && la(e);
      break;
    case 21:
      break;
    default:
      ht(
        t,
        e
      ), St(e);
  }
}
function St(e) {
  var t = e.flags;
  if (t & 2) {
    try {
      e: {
        for (var n = e.return; n !== null; ) {
          if (Tf(n)) {
            var r = n;
            break e;
          }
          n = n.return;
        }
        throw Error(M(160));
      }
      switch (r.tag) {
        case 5:
          var o = r.stateNode;
          r.flags & 32 && (Pr(o, ""), r.flags &= -33);
          var l = oa(e);
          Bi(e, l, o);
          break;
        case 3:
        case 4:
          var i = r.stateNode.containerInfo, s = oa(e);
          Ui(e, s, i);
          break;
        default:
          throw Error(M(161));
      }
    } catch (u) {
      ae(e, e.return, u);
    }
    e.flags &= -3;
  }
  t & 4096 && (e.flags &= -4097);
}
function Wh(e, t, n) {
  $ = e, If(e);
}
function If(e, t, n) {
  for (var r = (e.mode & 1) !== 0; $ !== null; ) {
    var o = $, l = o.child;
    if (o.tag === 22 && r) {
      var i = o.memoizedState !== null || ho;
      if (!i) {
        var s = o.alternate, u = s !== null && s.memoizedState !== null || Te;
        s = ho;
        var a = Te;
        if (ho = i, (Te = u) && !a) for ($ = o; $ !== null; ) i = $, u = i.child, i.tag === 22 && i.memoizedState !== null ? ua(o) : u !== null ? (u.return = i, $ = u) : ua(o);
        for (; l !== null; ) $ = l, If(l), l = l.sibling;
        $ = o, ho = s, Te = a;
      }
      ia(e);
    } else o.subtreeFlags & 8772 && l !== null ? (l.return = o, $ = l) : ia(e);
  }
}
function ia(e) {
  for (; $ !== null; ) {
    var t = $;
    if (t.flags & 8772) {
      var n = t.alternate;
      try {
        if (t.flags & 8772) switch (t.tag) {
          case 0:
          case 11:
          case 15:
            Te || dl(5, t);
            break;
          case 1:
            var r = t.stateNode;
            if (t.flags & 4 && !Te) if (n === null) r.componentDidMount();
            else {
              var o = t.elementType === t.type ? n.memoizedProps : mt(t.type, n.memoizedProps);
              r.componentDidUpdate(o, n.memoizedState, r.__reactInternalSnapshotBeforeUpdate);
            }
            var l = t.updateQueue;
            l !== null && Wu(t, l, r);
            break;
          case 3:
            var i = t.updateQueue;
            if (i !== null) {
              if (n = null, t.child !== null) switch (t.child.tag) {
                case 5:
                  n = t.child.stateNode;
                  break;
                case 1:
                  n = t.child.stateNode;
              }
              Wu(t, i, n);
            }
            break;
          case 5:
            var s = t.stateNode;
            if (n === null && t.flags & 4) {
              n = s;
              var u = t.memoizedProps;
              switch (t.type) {
                case "button":
                case "input":
                case "select":
                case "textarea":
                  u.autoFocus && n.focus();
                  break;
                case "img":
                  u.src && (n.src = u.src);
              }
            }
            break;
          case 6:
            break;
          case 4:
            break;
          case 12:
            break;
          case 13:
            if (t.memoizedState === null) {
              var a = t.alternate;
              if (a !== null) {
                var h = a.memoizedState;
                if (h !== null) {
                  var g = h.dehydrated;
                  g !== null && Rr(g);
                }
              }
            }
            break;
          case 19:
          case 17:
          case 21:
          case 22:
          case 23:
          case 25:
            break;
          default:
            throw Error(M(163));
        }
        Te || t.flags & 512 && Ai(t);
      } catch (y) {
        ae(t, t.return, y);
      }
    }
    if (t === e) {
      $ = null;
      break;
    }
    if (n = t.sibling, n !== null) {
      n.return = t.return, $ = n;
      break;
    }
    $ = t.return;
  }
}
function sa(e) {
  for (; $ !== null; ) {
    var t = $;
    if (t === e) {
      $ = null;
      break;
    }
    var n = t.sibling;
    if (n !== null) {
      n.return = t.return, $ = n;
      break;
    }
    $ = t.return;
  }
}
function ua(e) {
  for (; $ !== null; ) {
    var t = $;
    try {
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          var n = t.return;
          try {
            dl(4, t);
          } catch (u) {
            ae(t, n, u);
          }
          break;
        case 1:
          var r = t.stateNode;
          if (typeof r.componentDidMount == "function") {
            var o = t.return;
            try {
              r.componentDidMount();
            } catch (u) {
              ae(t, o, u);
            }
          }
          var l = t.return;
          try {
            Ai(t);
          } catch (u) {
            ae(t, l, u);
          }
          break;
        case 5:
          var i = t.return;
          try {
            Ai(t);
          } catch (u) {
            ae(t, i, u);
          }
      }
    } catch (u) {
      ae(t, t.return, u);
    }
    if (t === e) {
      $ = null;
      break;
    }
    var s = t.sibling;
    if (s !== null) {
      s.return = t.return, $ = s;
      break;
    }
    $ = t.return;
  }
}
var Gh = Math.ceil, Jo = Bt.ReactCurrentDispatcher, Os = Bt.ReactCurrentOwner, ct = Bt.ReactCurrentBatchConfig, Y = 0, Ee = null, me = null, Me = 0, qe = 0, Dn = un(0), xe = 0, Gr = null, kn = 0, pl = 0, Fs = 0, Er = null, Ge = null, Ds = 0, qn = 1 / 0, Lt = null, qo = !1, Vi = null, tn = null, mo = !1, Yt = null, bo = 0, Cr = 0, Hi = null, No = -1, zo = 0;
function Ae() {
  return Y & 6 ? pe() : No !== -1 ? No : No = pe();
}
function nn(e) {
  return e.mode & 1 ? Y & 2 && Me !== 0 ? Me & -Me : Nh.transition !== null ? (zo === 0 && (zo = vc()), zo) : (e = J, e !== 0 || (e = window.event, e = e === void 0 ? 16 : jc(e.type)), e) : 1;
}
function wt(e, t, n, r) {
  if (50 < Cr) throw Cr = 0, Hi = null, Error(M(185));
  Yr(e, n, r), (!(Y & 2) || e !== Ee) && (e === Ee && (!(Y & 2) && (pl |= n), xe === 4 && Qt(e, Me)), Xe(e, r), n === 1 && Y === 0 && !(t.mode & 1) && (qn = pe() + 500, al && an()));
}
function Xe(e, t) {
  var n = e.callbackNode;
  Np(e, t);
  var r = Oo(e, e === Ee ? Me : 0);
  if (r === 0) n !== null && yu(n), e.callbackNode = null, e.callbackPriority = 0;
  else if (t = r & -r, e.callbackPriority !== t) {
    if (n != null && yu(n), t === 1) e.tag === 0 ? _h(aa.bind(null, e)) : Wc(aa.bind(null, e)), Eh(function() {
      !(Y & 6) && an();
    }), n = null;
    else {
      switch (wc(r)) {
        case 1:
          n = cs;
          break;
        case 4:
          n = gc;
          break;
        case 16:
          n = Io;
          break;
        case 536870912:
          n = yc;
          break;
        default:
          n = Io;
      }
      n = Hf(n, Of.bind(null, e));
    }
    e.callbackPriority = t, e.callbackNode = n;
  }
}
function Of(e, t) {
  if (No = -1, zo = 0, Y & 6) throw Error(M(327));
  var n = e.callbackNode;
  if (Wn() && e.callbackNode !== n) return null;
  var r = Oo(e, e === Ee ? Me : 0);
  if (r === 0) return null;
  if (r & 30 || r & e.expiredLanes || t) t = el(e, r);
  else {
    t = r;
    var o = Y;
    Y |= 2;
    var l = Df();
    (Ee !== e || Me !== t) && (Lt = null, qn = pe() + 500, gn(e, t));
    do
      try {
        Yh();
        break;
      } catch (s) {
        Ff(e, s);
      }
    while (!0);
    Es(), Jo.current = l, Y = o, me !== null ? t = 0 : (Ee = null, Me = 0, t = xe);
  }
  if (t !== 0) {
    if (t === 2 && (o = gi(e), o !== 0 && (r = o, t = Wi(e, o))), t === 1) throw n = Gr, gn(e, 0), Qt(e, r), Xe(e, pe()), n;
    if (t === 6) Qt(e, r);
    else {
      if (o = e.current.alternate, !(r & 30) && !Qh(o) && (t = el(e, r), t === 2 && (l = gi(e), l !== 0 && (r = l, t = Wi(e, l))), t === 1)) throw n = Gr, gn(e, 0), Qt(e, r), Xe(e, pe()), n;
      switch (e.finishedWork = o, e.finishedLanes = r, t) {
        case 0:
        case 1:
          throw Error(M(345));
        case 2:
          dn(e, Ge, Lt);
          break;
        case 3:
          if (Qt(e, r), (r & 130023424) === r && (t = Ds + 500 - pe(), 10 < t)) {
            if (Oo(e, 0) !== 0) break;
            if (o = e.suspendedLanes, (o & r) !== r) {
              Ae(), e.pingedLanes |= e.suspendedLanes & o;
              break;
            }
            e.timeoutHandle = Ci(dn.bind(null, e, Ge, Lt), t);
            break;
          }
          dn(e, Ge, Lt);
          break;
        case 4:
          if (Qt(e, r), (r & 4194240) === r) break;
          for (t = e.eventTimes, o = -1; 0 < r; ) {
            var i = 31 - vt(r);
            l = 1 << i, i = t[i], i > o && (o = i), r &= ~l;
          }
          if (r = o, r = pe() - r, r = (120 > r ? 120 : 480 > r ? 480 : 1080 > r ? 1080 : 1920 > r ? 1920 : 3e3 > r ? 3e3 : 4320 > r ? 4320 : 1960 * Gh(r / 1960)) - r, 10 < r) {
            e.timeoutHandle = Ci(dn.bind(null, e, Ge, Lt), r);
            break;
          }
          dn(e, Ge, Lt);
          break;
        case 5:
          dn(e, Ge, Lt);
          break;
        default:
          throw Error(M(329));
      }
    }
  }
  return Xe(e, pe()), e.callbackNode === n ? Of.bind(null, e) : null;
}
function Wi(e, t) {
  var n = Er;
  return e.current.memoizedState.isDehydrated && (gn(e, t).flags |= 256), e = el(e, t), e !== 2 && (t = Ge, Ge = n, t !== null && Gi(t)), e;
}
function Gi(e) {
  Ge === null ? Ge = e : Ge.push.apply(Ge, e);
}
function Qh(e) {
  for (var t = e; ; ) {
    if (t.flags & 16384) {
      var n = t.updateQueue;
      if (n !== null && (n = n.stores, n !== null)) for (var r = 0; r < n.length; r++) {
        var o = n[r], l = o.getSnapshot;
        o = o.value;
        try {
          if (!xt(l(), o)) return !1;
        } catch {
          return !1;
        }
      }
    }
    if (n = t.child, t.subtreeFlags & 16384 && n !== null) n.return = t, t = n;
    else {
      if (t === e) break;
      for (; t.sibling === null; ) {
        if (t.return === null || t.return === e) return !0;
        t = t.return;
      }
      t.sibling.return = t.return, t = t.sibling;
    }
  }
  return !0;
}
function Qt(e, t) {
  for (t &= ~Fs, t &= ~pl, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t; ) {
    var n = 31 - vt(t), r = 1 << n;
    e[n] = -1, t &= ~r;
  }
}
function aa(e) {
  if (Y & 6) throw Error(M(327));
  Wn();
  var t = Oo(e, 0);
  if (!(t & 1)) return Xe(e, pe()), null;
  var n = el(e, t);
  if (e.tag !== 0 && n === 2) {
    var r = gi(e);
    r !== 0 && (t = r, n = Wi(e, r));
  }
  if (n === 1) throw n = Gr, gn(e, 0), Qt(e, t), Xe(e, pe()), n;
  if (n === 6) throw Error(M(345));
  return e.finishedWork = e.current.alternate, e.finishedLanes = t, dn(e, Ge, Lt), Xe(e, pe()), null;
}
function As(e, t) {
  var n = Y;
  Y |= 1;
  try {
    return e(t);
  } finally {
    Y = n, Y === 0 && (qn = pe() + 500, al && an());
  }
}
function Sn(e) {
  Yt !== null && Yt.tag === 0 && !(Y & 6) && Wn();
  var t = Y;
  Y |= 1;
  var n = ct.transition, r = J;
  try {
    if (ct.transition = null, J = 1, e) return e();
  } finally {
    J = r, ct.transition = n, Y = t, !(Y & 6) && an();
  }
}
function Us() {
  qe = Dn.current, ne(Dn);
}
function gn(e, t) {
  e.finishedWork = null, e.finishedLanes = 0;
  var n = e.timeoutHandle;
  if (n !== -1 && (e.timeoutHandle = -1, Sh(n)), me !== null) for (n = me.return; n !== null; ) {
    var r = n;
    switch (xs(r), r.tag) {
      case 1:
        r = r.type.childContextTypes, r != null && Bo();
        break;
      case 3:
        Zn(), ne(Ke), ne(Ie), zs();
        break;
      case 5:
        Ns(r);
        break;
      case 4:
        Zn();
        break;
      case 13:
        ne(le);
        break;
      case 19:
        ne(le);
        break;
      case 10:
        Cs(r.type._context);
        break;
      case 22:
      case 23:
        Us();
    }
    n = n.return;
  }
  if (Ee = e, me = e = rn(e.current, null), Me = qe = t, xe = 0, Gr = null, Fs = pl = kn = 0, Ge = Er = null, hn !== null) {
    for (t = 0; t < hn.length; t++) if (n = hn[t], r = n.interleaved, r !== null) {
      n.interleaved = null;
      var o = r.next, l = n.pending;
      if (l !== null) {
        var i = l.next;
        l.next = o, r.next = i;
      }
      n.pending = r;
    }
    hn = null;
  }
  return e;
}
function Ff(e, t) {
  do {
    var n = me;
    try {
      if (Es(), jo.current = Zo, Xo) {
        for (var r = ie.memoizedState; r !== null; ) {
          var o = r.queue;
          o !== null && (o.pending = null), r = r.next;
        }
        Xo = !1;
      }
      if (xn = 0, Se = we = ie = null, kr = !1, Vr = 0, Os.current = null, n === null || n.return === null) {
        xe = 1, Gr = t, me = null;
        break;
      }
      e: {
        var l = e, i = n.return, s = n, u = t;
        if (t = Me, s.flags |= 32768, u !== null && typeof u == "object" && typeof u.then == "function") {
          var a = u, h = s, g = h.tag;
          if (!(h.mode & 1) && (g === 0 || g === 11 || g === 15)) {
            var y = h.alternate;
            y ? (h.updateQueue = y.updateQueue, h.memoizedState = y.memoizedState, h.lanes = y.lanes) : (h.updateQueue = null, h.memoizedState = null);
          }
          var k = Zu(i);
          if (k !== null) {
            k.flags &= -257, Ju(k, i, s, l, t), k.mode & 1 && Xu(l, a, t), t = k, u = a;
            var v = t.updateQueue;
            if (v === null) {
              var p = /* @__PURE__ */ new Set();
              p.add(u), t.updateQueue = p;
            } else v.add(u);
            break e;
          } else {
            if (!(t & 1)) {
              Xu(l, a, t), Bs();
              break e;
            }
            u = Error(M(426));
          }
        } else if (oe && s.mode & 1) {
          var x = Zu(i);
          if (x !== null) {
            !(x.flags & 65536) && (x.flags |= 256), Ju(x, i, s, l, t), ks(Jn(u, s));
            break e;
          }
        }
        l = u = Jn(u, s), xe !== 4 && (xe = 2), Er === null ? Er = [l] : Er.push(l), l = i;
        do {
          switch (l.tag) {
            case 3:
              l.flags |= 65536, t &= -t, l.lanes |= t;
              var f = xf(l, u, t);
              Hu(l, f);
              break e;
            case 1:
              s = u;
              var c = l.type, m = l.stateNode;
              if (!(l.flags & 128) && (typeof c.getDerivedStateFromError == "function" || m !== null && typeof m.componentDidCatch == "function" && (tn === null || !tn.has(m)))) {
                l.flags |= 65536, t &= -t, l.lanes |= t;
                var w = kf(l, s, t);
                Hu(l, w);
                break e;
              }
          }
          l = l.return;
        } while (l !== null);
      }
      Uf(n);
    } catch (E) {
      t = E, me === n && n !== null && (me = n = n.return);
      continue;
    }
    break;
  } while (!0);
}
function Df() {
  var e = Jo.current;
  return Jo.current = Zo, e === null ? Zo : e;
}
function Bs() {
  (xe === 0 || xe === 3 || xe === 2) && (xe = 4), Ee === null || !(kn & 268435455) && !(pl & 268435455) || Qt(Ee, Me);
}
function el(e, t) {
  var n = Y;
  Y |= 2;
  var r = Df();
  (Ee !== e || Me !== t) && (Lt = null, gn(e, t));
  do
    try {
      Kh();
      break;
    } catch (o) {
      Ff(e, o);
    }
  while (!0);
  if (Es(), Y = n, Jo.current = r, me !== null) throw Error(M(261));
  return Ee = null, Me = 0, xe;
}
function Kh() {
  for (; me !== null; ) Af(me);
}
function Yh() {
  for (; me !== null && !wp(); ) Af(me);
}
function Af(e) {
  var t = Vf(e.alternate, e, qe);
  e.memoizedProps = e.pendingProps, t === null ? Uf(e) : me = t, Os.current = null;
}
function Uf(e) {
  var t = e;
  do {
    var n = t.alternate;
    if (e = t.return, t.flags & 32768) {
      if (n = Bh(n, t), n !== null) {
        n.flags &= 32767, me = n;
        return;
      }
      if (e !== null) e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null;
      else {
        xe = 6, me = null;
        return;
      }
    } else if (n = Uh(n, t, qe), n !== null) {
      me = n;
      return;
    }
    if (t = t.sibling, t !== null) {
      me = t;
      return;
    }
    me = t = e;
  } while (t !== null);
  xe === 0 && (xe = 5);
}
function dn(e, t, n) {
  var r = J, o = ct.transition;
  try {
    ct.transition = null, J = 1, Xh(e, t, n, r);
  } finally {
    ct.transition = o, J = r;
  }
  return null;
}
function Xh(e, t, n, r) {
  do
    Wn();
  while (Yt !== null);
  if (Y & 6) throw Error(M(327));
  n = e.finishedWork;
  var o = e.finishedLanes;
  if (n === null) return null;
  if (e.finishedWork = null, e.finishedLanes = 0, n === e.current) throw Error(M(177));
  e.callbackNode = null, e.callbackPriority = 0;
  var l = n.lanes | n.childLanes;
  if (zp(e, l), e === Ee && (me = Ee = null, Me = 0), !(n.subtreeFlags & 2064) && !(n.flags & 2064) || mo || (mo = !0, Hf(Io, function() {
    return Wn(), null;
  })), l = (n.flags & 15990) !== 0, n.subtreeFlags & 15990 || l) {
    l = ct.transition, ct.transition = null;
    var i = J;
    J = 1;
    var s = Y;
    Y |= 4, Os.current = null, Hh(e, n), Rf(n, e), mh(Si), Fo = !!ki, Si = ki = null, e.current = n, Wh(n), xp(), Y = s, J = i, ct.transition = l;
  } else e.current = n;
  if (mo && (mo = !1, Yt = e, bo = o), l = e.pendingLanes, l === 0 && (tn = null), Ep(n.stateNode), Xe(e, pe()), t !== null) for (r = e.onRecoverableError, n = 0; n < t.length; n++) o = t[n], r(o.value, { componentStack: o.stack, digest: o.digest });
  if (qo) throw qo = !1, e = Vi, Vi = null, e;
  return bo & 1 && e.tag !== 0 && Wn(), l = e.pendingLanes, l & 1 ? e === Hi ? Cr++ : (Cr = 0, Hi = e) : Cr = 0, an(), null;
}
function Wn() {
  if (Yt !== null) {
    var e = wc(bo), t = ct.transition, n = J;
    try {
      if (ct.transition = null, J = 16 > e ? 16 : e, Yt === null) var r = !1;
      else {
        if (e = Yt, Yt = null, bo = 0, Y & 6) throw Error(M(331));
        var o = Y;
        for (Y |= 4, $ = e.current; $ !== null; ) {
          var l = $, i = l.child;
          if ($.flags & 16) {
            var s = l.deletions;
            if (s !== null) {
              for (var u = 0; u < s.length; u++) {
                var a = s[u];
                for ($ = a; $ !== null; ) {
                  var h = $;
                  switch (h.tag) {
                    case 0:
                    case 11:
                    case 15:
                      Sr(8, h, l);
                  }
                  var g = h.child;
                  if (g !== null) g.return = h, $ = g;
                  else for (; $ !== null; ) {
                    h = $;
                    var y = h.sibling, k = h.return;
                    if (Lf(h), h === a) {
                      $ = null;
                      break;
                    }
                    if (y !== null) {
                      y.return = k, $ = y;
                      break;
                    }
                    $ = k;
                  }
                }
              }
              var v = l.alternate;
              if (v !== null) {
                var p = v.child;
                if (p !== null) {
                  v.child = null;
                  do {
                    var x = p.sibling;
                    p.sibling = null, p = x;
                  } while (p !== null);
                }
              }
              $ = l;
            }
          }
          if (l.subtreeFlags & 2064 && i !== null) i.return = l, $ = i;
          else e: for (; $ !== null; ) {
            if (l = $, l.flags & 2048) switch (l.tag) {
              case 0:
              case 11:
              case 15:
                Sr(9, l, l.return);
            }
            var f = l.sibling;
            if (f !== null) {
              f.return = l.return, $ = f;
              break e;
            }
            $ = l.return;
          }
        }
        var c = e.current;
        for ($ = c; $ !== null; ) {
          i = $;
          var m = i.child;
          if (i.subtreeFlags & 2064 && m !== null) m.return = i, $ = m;
          else e: for (i = c; $ !== null; ) {
            if (s = $, s.flags & 2048) try {
              switch (s.tag) {
                case 0:
                case 11:
                case 15:
                  dl(9, s);
              }
            } catch (E) {
              ae(s, s.return, E);
            }
            if (s === i) {
              $ = null;
              break e;
            }
            var w = s.sibling;
            if (w !== null) {
              w.return = s.return, $ = w;
              break e;
            }
            $ = s.return;
          }
        }
        if (Y = o, an(), jt && typeof jt.onPostCommitFiberRoot == "function") try {
          jt.onPostCommitFiberRoot(ol, e);
        } catch {
        }
        r = !0;
      }
      return r;
    } finally {
      J = n, ct.transition = t;
    }
  }
  return !1;
}
function ca(e, t, n) {
  t = Jn(n, t), t = xf(e, t, 1), e = en(e, t, 1), t = Ae(), e !== null && (Yr(e, 1, t), Xe(e, t));
}
function ae(e, t, n) {
  if (e.tag === 3) ca(e, e, n);
  else for (; t !== null; ) {
    if (t.tag === 3) {
      ca(t, e, n);
      break;
    } else if (t.tag === 1) {
      var r = t.stateNode;
      if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (tn === null || !tn.has(r))) {
        e = Jn(n, e), e = kf(t, e, 1), t = en(t, e, 1), e = Ae(), t !== null && (Yr(t, 1, e), Xe(t, e));
        break;
      }
    }
    t = t.return;
  }
}
function Zh(e, t, n) {
  var r = e.pingCache;
  r !== null && r.delete(t), t = Ae(), e.pingedLanes |= e.suspendedLanes & n, Ee === e && (Me & n) === n && (xe === 4 || xe === 3 && (Me & 130023424) === Me && 500 > pe() - Ds ? gn(e, 0) : Fs |= n), Xe(e, t);
}
function Bf(e, t) {
  t === 0 && (e.mode & 1 ? (t = oo, oo <<= 1, !(oo & 130023424) && (oo = 4194304)) : t = 1);
  var n = Ae();
  e = At(e, t), e !== null && (Yr(e, t, n), Xe(e, n));
}
function Jh(e) {
  var t = e.memoizedState, n = 0;
  t !== null && (n = t.retryLane), Bf(e, n);
}
function qh(e, t) {
  var n = 0;
  switch (e.tag) {
    case 13:
      var r = e.stateNode, o = e.memoizedState;
      o !== null && (n = o.retryLane);
      break;
    case 19:
      r = e.stateNode;
      break;
    default:
      throw Error(M(314));
  }
  r !== null && r.delete(t), Bf(e, n);
}
var Vf;
Vf = function(e, t, n) {
  if (e !== null) if (e.memoizedProps !== t.pendingProps || Ke.current) Qe = !0;
  else {
    if (!(e.lanes & n) && !(t.flags & 128)) return Qe = !1, Ah(e, t, n);
    Qe = !!(e.flags & 131072);
  }
  else Qe = !1, oe && t.flags & 1048576 && Gc(t, Wo, t.index);
  switch (t.lanes = 0, t.tag) {
    case 2:
      var r = t.type;
      _o(e, t), e = t.pendingProps;
      var o = Kn(t, Ie.current);
      Hn(t, n), o = Ls(null, t, r, e, o, n);
      var l = Ts();
      return t.flags |= 1, typeof o == "object" && o !== null && typeof o.render == "function" && o.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, Ye(r) ? (l = !0, Vo(t)) : l = !1, t.memoizedState = o.state !== null && o.state !== void 0 ? o.state : null, Ms(t), o.updater = fl, t.stateNode = o, o._reactInternals = t, Li(t, r, e, n), t = Ri(null, t, r, !0, l, n)) : (t.tag = 0, oe && l && ws(t), De(null, t, o, n), t = t.child), t;
    case 16:
      r = t.elementType;
      e: {
        switch (_o(e, t), e = t.pendingProps, o = r._init, r = o(r._payload), t.type = r, o = t.tag = em(r), e = mt(r, e), o) {
          case 0:
            t = $i(null, t, r, e, n);
            break e;
          case 1:
            t = ea(null, t, r, e, n);
            break e;
          case 11:
            t = qu(null, t, r, e, n);
            break e;
          case 14:
            t = bu(null, t, r, mt(r.type, e), n);
            break e;
        }
        throw Error(M(
          306,
          r,
          ""
        ));
      }
      return t;
    case 0:
      return r = t.type, o = t.pendingProps, o = t.elementType === r ? o : mt(r, o), $i(e, t, r, o, n);
    case 1:
      return r = t.type, o = t.pendingProps, o = t.elementType === r ? o : mt(r, o), ea(e, t, r, o, n);
    case 3:
      e: {
        if (jf(t), e === null) throw Error(M(387));
        r = t.pendingProps, l = t.memoizedState, o = l.element, Jc(e, t), Ko(t, r, null, n);
        var i = t.memoizedState;
        if (r = i.element, l.isDehydrated) if (l = { element: r, isDehydrated: !1, cache: i.cache, pendingSuspenseBoundaries: i.pendingSuspenseBoundaries, transitions: i.transitions }, t.updateQueue.baseState = l, t.memoizedState = l, t.flags & 256) {
          o = Jn(Error(M(423)), t), t = ta(e, t, r, n, o);
          break e;
        } else if (r !== o) {
          o = Jn(Error(M(424)), t), t = ta(e, t, r, n, o);
          break e;
        } else for (tt = bt(t.stateNode.containerInfo.firstChild), nt = t, oe = !0, yt = null, n = Xc(t, null, r, n), t.child = n; n; ) n.flags = n.flags & -3 | 4096, n = n.sibling;
        else {
          if (Yn(), r === o) {
            t = Ut(e, t, n);
            break e;
          }
          De(e, t, r, n);
        }
        t = t.child;
      }
      return t;
    case 5:
      return qc(t), e === null && Ni(t), r = t.type, o = t.pendingProps, l = e !== null ? e.memoizedProps : null, i = o.children, Ei(r, o) ? i = null : l !== null && Ei(r, l) && (t.flags |= 32), Cf(e, t), De(e, t, i, n), t.child;
    case 6:
      return e === null && Ni(t), null;
    case 13:
      return Mf(e, t, n);
    case 4:
      return _s(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = Xn(t, null, r, n) : De(e, t, r, n), t.child;
    case 11:
      return r = t.type, o = t.pendingProps, o = t.elementType === r ? o : mt(r, o), qu(e, t, r, o, n);
    case 7:
      return De(e, t, t.pendingProps, n), t.child;
    case 8:
      return De(e, t, t.pendingProps.children, n), t.child;
    case 12:
      return De(e, t, t.pendingProps.children, n), t.child;
    case 10:
      e: {
        if (r = t.type._context, o = t.pendingProps, l = t.memoizedProps, i = o.value, b(Go, r._currentValue), r._currentValue = i, l !== null) if (xt(l.value, i)) {
          if (l.children === o.children && !Ke.current) {
            t = Ut(e, t, n);
            break e;
          }
        } else for (l = t.child, l !== null && (l.return = t); l !== null; ) {
          var s = l.dependencies;
          if (s !== null) {
            i = l.child;
            for (var u = s.firstContext; u !== null; ) {
              if (u.context === r) {
                if (l.tag === 1) {
                  u = It(-1, n & -n), u.tag = 2;
                  var a = l.updateQueue;
                  if (a !== null) {
                    a = a.shared;
                    var h = a.pending;
                    h === null ? u.next = u : (u.next = h.next, h.next = u), a.pending = u;
                  }
                }
                l.lanes |= n, u = l.alternate, u !== null && (u.lanes |= n), zi(
                  l.return,
                  n,
                  t
                ), s.lanes |= n;
                break;
              }
              u = u.next;
            }
          } else if (l.tag === 10) i = l.type === t.type ? null : l.child;
          else if (l.tag === 18) {
            if (i = l.return, i === null) throw Error(M(341));
            i.lanes |= n, s = i.alternate, s !== null && (s.lanes |= n), zi(i, n, t), i = l.sibling;
          } else i = l.child;
          if (i !== null) i.return = l;
          else for (i = l; i !== null; ) {
            if (i === t) {
              i = null;
              break;
            }
            if (l = i.sibling, l !== null) {
              l.return = i.return, i = l;
              break;
            }
            i = i.return;
          }
          l = i;
        }
        De(e, t, o.children, n), t = t.child;
      }
      return t;
    case 9:
      return o = t.type, r = t.pendingProps.children, Hn(t, n), o = ft(o), r = r(o), t.flags |= 1, De(e, t, r, n), t.child;
    case 14:
      return r = t.type, o = mt(r, t.pendingProps), o = mt(r.type, o), bu(e, t, r, o, n);
    case 15:
      return Sf(e, t, t.type, t.pendingProps, n);
    case 17:
      return r = t.type, o = t.pendingProps, o = t.elementType === r ? o : mt(r, o), _o(e, t), t.tag = 1, Ye(r) ? (e = !0, Vo(t)) : e = !1, Hn(t, n), wf(t, r, o), Li(t, r, o, n), Ri(null, t, r, !0, e, n);
    case 19:
      return _f(e, t, n);
    case 22:
      return Ef(e, t, n);
  }
  throw Error(M(156, t.tag));
};
function Hf(e, t) {
  return mc(e, t);
}
function bh(e, t, n, r) {
  this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
}
function at(e, t, n, r) {
  return new bh(e, t, n, r);
}
function Vs(e) {
  return e = e.prototype, !(!e || !e.isReactComponent);
}
function em(e) {
  if (typeof e == "function") return Vs(e) ? 1 : 0;
  if (e != null) {
    if (e = e.$$typeof, e === ss) return 11;
    if (e === us) return 14;
  }
  return 2;
}
function rn(e, t) {
  var n = e.alternate;
  return n === null ? (n = at(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 14680064, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n;
}
function Po(e, t, n, r, o, l) {
  var i = 2;
  if (r = e, typeof e == "function") Vs(e) && (i = 1);
  else if (typeof e == "string") i = 5;
  else e: switch (e) {
    case Nn:
      return yn(n.children, o, l, t);
    case is:
      i = 8, o |= 8;
      break;
    case ti:
      return e = at(12, n, t, o | 2), e.elementType = ti, e.lanes = l, e;
    case ni:
      return e = at(13, n, t, o), e.elementType = ni, e.lanes = l, e;
    case ri:
      return e = at(19, n, t, o), e.elementType = ri, e.lanes = l, e;
    case qa:
      return hl(n, o, l, t);
    default:
      if (typeof e == "object" && e !== null) switch (e.$$typeof) {
        case Za:
          i = 10;
          break e;
        case Ja:
          i = 9;
          break e;
        case ss:
          i = 11;
          break e;
        case us:
          i = 14;
          break e;
        case Ht:
          i = 16, r = null;
          break e;
      }
      throw Error(M(130, e == null ? e : typeof e, ""));
  }
  return t = at(i, n, t, o), t.elementType = e, t.type = r, t.lanes = l, t;
}
function yn(e, t, n, r) {
  return e = at(7, e, r, t), e.lanes = n, e;
}
function hl(e, t, n, r) {
  return e = at(22, e, r, t), e.elementType = qa, e.lanes = n, e.stateNode = { isHidden: !1 }, e;
}
function Gl(e, t, n) {
  return e = at(6, e, null, t), e.lanes = n, e;
}
function Ql(e, t, n) {
  return t = at(4, e.children !== null ? e.children : [], e.key, t), t.lanes = n, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
}
function tm(e, t, n, r, o) {
  this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = Ml(0), this.expirationTimes = Ml(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Ml(0), this.identifierPrefix = r, this.onRecoverableError = o, this.mutableSourceEagerHydrationData = null;
}
function Hs(e, t, n, r, o, l, i, s, u) {
  return e = new tm(e, t, n, s, u), t === 1 ? (t = 1, l === !0 && (t |= 8)) : t = 0, l = at(3, null, null, t), e.current = l, l.stateNode = e, l.memoizedState = { element: r, isDehydrated: n, cache: null, transitions: null, pendingSuspenseBoundaries: null }, Ms(l), e;
}
function nm(e, t, n) {
  var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
  return { $$typeof: _n, key: r == null ? null : "" + r, children: e, containerInfo: t, implementation: n };
}
function Wf(e) {
  if (!e) return ln;
  e = e._reactInternals;
  e: {
    if (Cn(e) !== e || e.tag !== 1) throw Error(M(170));
    var t = e;
    do {
      switch (t.tag) {
        case 3:
          t = t.stateNode.context;
          break e;
        case 1:
          if (Ye(t.type)) {
            t = t.stateNode.__reactInternalMemoizedMergedChildContext;
            break e;
          }
      }
      t = t.return;
    } while (t !== null);
    throw Error(M(171));
  }
  if (e.tag === 1) {
    var n = e.type;
    if (Ye(n)) return Hc(e, n, t);
  }
  return t;
}
function Gf(e, t, n, r, o, l, i, s, u) {
  return e = Hs(n, r, !0, e, o, l, i, s, u), e.context = Wf(null), n = e.current, r = Ae(), o = nn(n), l = It(r, o), l.callback = t ?? null, en(n, l, o), e.current.lanes = o, Yr(e, o, r), Xe(e, r), e;
}
function ml(e, t, n, r) {
  var o = t.current, l = Ae(), i = nn(o);
  return n = Wf(n), t.context === null ? t.context = n : t.pendingContext = n, t = It(l, i), t.payload = { element: e }, r = r === void 0 ? null : r, r !== null && (t.callback = r), e = en(o, t, i), e !== null && (wt(e, o, i, l), Co(e, o, i)), i;
}
function tl(e) {
  if (e = e.current, !e.child) return null;
  switch (e.child.tag) {
    case 5:
      return e.child.stateNode;
    default:
      return e.child.stateNode;
  }
}
function fa(e, t) {
  if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
    var n = e.retryLane;
    e.retryLane = n !== 0 && n < t ? n : t;
  }
}
function Ws(e, t) {
  fa(e, t), (e = e.alternate) && fa(e, t);
}
function rm() {
  return null;
}
var Qf = typeof reportError == "function" ? reportError : function(e) {
  console.error(e);
};
function Gs(e) {
  this._internalRoot = e;
}
gl.prototype.render = Gs.prototype.render = function(e) {
  var t = this._internalRoot;
  if (t === null) throw Error(M(409));
  ml(e, t, null, null);
};
gl.prototype.unmount = Gs.prototype.unmount = function() {
  var e = this._internalRoot;
  if (e !== null) {
    this._internalRoot = null;
    var t = e.containerInfo;
    Sn(function() {
      ml(null, e, null, null);
    }), t[Dt] = null;
  }
};
function gl(e) {
  this._internalRoot = e;
}
gl.prototype.unstable_scheduleHydration = function(e) {
  if (e) {
    var t = Sc();
    e = { blockedOn: null, target: e, priority: t };
    for (var n = 0; n < Gt.length && t !== 0 && t < Gt[n].priority; n++) ;
    Gt.splice(n, 0, e), n === 0 && Cc(e);
  }
};
function Qs(e) {
  return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
}
function yl(e) {
  return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
}
function da() {
}
function om(e, t, n, r, o) {
  if (o) {
    if (typeof r == "function") {
      var l = r;
      r = function() {
        var a = tl(i);
        l.call(a);
      };
    }
    var i = Gf(t, r, e, 0, null, !1, !1, "", da);
    return e._reactRootContainer = i, e[Dt] = i.current, Fr(e.nodeType === 8 ? e.parentNode : e), Sn(), i;
  }
  for (; o = e.lastChild; ) e.removeChild(o);
  if (typeof r == "function") {
    var s = r;
    r = function() {
      var a = tl(u);
      s.call(a);
    };
  }
  var u = Hs(e, 0, !1, null, null, !1, !1, "", da);
  return e._reactRootContainer = u, e[Dt] = u.current, Fr(e.nodeType === 8 ? e.parentNode : e), Sn(function() {
    ml(t, u, n, r);
  }), u;
}
function vl(e, t, n, r, o) {
  var l = n._reactRootContainer;
  if (l) {
    var i = l;
    if (typeof o == "function") {
      var s = o;
      o = function() {
        var u = tl(i);
        s.call(u);
      };
    }
    ml(t, i, e, o);
  } else i = om(n, t, e, o, r);
  return tl(i);
}
xc = function(e) {
  switch (e.tag) {
    case 3:
      var t = e.stateNode;
      if (t.current.memoizedState.isDehydrated) {
        var n = pr(t.pendingLanes);
        n !== 0 && (fs(t, n | 1), Xe(t, pe()), !(Y & 6) && (qn = pe() + 500, an()));
      }
      break;
    case 13:
      Sn(function() {
        var r = At(e, 1);
        if (r !== null) {
          var o = Ae();
          wt(r, e, 1, o);
        }
      }), Ws(e, 1);
  }
};
ds = function(e) {
  if (e.tag === 13) {
    var t = At(e, 134217728);
    if (t !== null) {
      var n = Ae();
      wt(t, e, 134217728, n);
    }
    Ws(e, 134217728);
  }
};
kc = function(e) {
  if (e.tag === 13) {
    var t = nn(e), n = At(e, t);
    if (n !== null) {
      var r = Ae();
      wt(n, e, t, r);
    }
    Ws(e, t);
  }
};
Sc = function() {
  return J;
};
Ec = function(e, t) {
  var n = J;
  try {
    return J = e, t();
  } finally {
    J = n;
  }
};
pi = function(e, t, n) {
  switch (t) {
    case "input":
      if (ii(e, n), t = n.name, n.type === "radio" && t != null) {
        for (n = e; n.parentNode; ) n = n.parentNode;
        for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0; t < n.length; t++) {
          var r = n[t];
          if (r !== e && r.form === e.form) {
            var o = ul(r);
            if (!o) throw Error(M(90));
            ec(r), ii(r, o);
          }
        }
      }
      break;
    case "textarea":
      nc(e, n);
      break;
    case "select":
      t = n.value, t != null && An(e, !!n.multiple, t, !1);
  }
};
ac = As;
cc = Sn;
var lm = { usingClientEntryPoint: !1, Events: [Zr, Tn, ul, sc, uc, As] }, ar = { findFiberByHostInstance: pn, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, im = { bundleType: ar.bundleType, version: ar.version, rendererPackageName: ar.rendererPackageName, rendererConfig: ar.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: Bt.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
  return e = pc(e), e === null ? null : e.stateNode;
}, findFiberByHostInstance: ar.findFiberByHostInstance || rm, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
  var go = __REACT_DEVTOOLS_GLOBAL_HOOK__;
  if (!go.isDisabled && go.supportsFiber) try {
    ol = go.inject(im), jt = go;
  } catch {
  }
}
ot.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = lm;
ot.createPortal = function(e, t) {
  var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
  if (!Qs(t)) throw Error(M(200));
  return nm(e, t, null, n);
};
ot.createRoot = function(e, t) {
  if (!Qs(e)) throw Error(M(299));
  var n = !1, r = "", o = Qf;
  return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onRecoverableError !== void 0 && (o = t.onRecoverableError)), t = Hs(e, 1, !1, null, null, n, !1, r, o), e[Dt] = t.current, Fr(e.nodeType === 8 ? e.parentNode : e), new Gs(t);
};
ot.findDOMNode = function(e) {
  if (e == null) return null;
  if (e.nodeType === 1) return e;
  var t = e._reactInternals;
  if (t === void 0)
    throw typeof e.render == "function" ? Error(M(188)) : (e = Object.keys(e).join(","), Error(M(268, e)));
  return e = pc(t), e = e === null ? null : e.stateNode, e;
};
ot.flushSync = function(e) {
  return Sn(e);
};
ot.hydrate = function(e, t, n) {
  if (!yl(t)) throw Error(M(200));
  return vl(null, e, t, !0, n);
};
ot.hydrateRoot = function(e, t, n) {
  if (!Qs(e)) throw Error(M(405));
  var r = n != null && n.hydratedSources || null, o = !1, l = "", i = Qf;
  if (n != null && (n.unstable_strictMode === !0 && (o = !0), n.identifierPrefix !== void 0 && (l = n.identifierPrefix), n.onRecoverableError !== void 0 && (i = n.onRecoverableError)), t = Gf(t, null, e, 1, n ?? null, o, !1, l, i), e[Dt] = t.current, Fr(e), r) for (e = 0; e < r.length; e++) n = r[e], o = n._getVersion, o = o(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, o] : t.mutableSourceEagerHydrationData.push(
    n,
    o
  );
  return new gl(t);
};
ot.render = function(e, t, n) {
  if (!yl(t)) throw Error(M(200));
  return vl(null, e, t, !1, n);
};
ot.unmountComponentAtNode = function(e) {
  if (!yl(e)) throw Error(M(40));
  return e._reactRootContainer ? (Sn(function() {
    vl(null, null, e, !1, function() {
      e._reactRootContainer = null, e[Dt] = null;
    });
  }), !0) : !1;
};
ot.unstable_batchedUpdates = As;
ot.unstable_renderSubtreeIntoContainer = function(e, t, n, r) {
  if (!yl(n)) throw Error(M(200));
  if (e == null || e._reactInternals === void 0) throw Error(M(38));
  return vl(e, t, n, !1, r);
};
ot.version = "18.3.1-next-f1338f8080-20240426";
function Kf() {
  if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
    try {
      __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Kf);
    } catch (e) {
      console.error(e);
    }
}
Kf(), Qa.exports = ot;
var Yf = Qa.exports, Xf, pa = Yf;
Xf = pa.createRoot, pa.hydrateRoot;
let Qi = null;
function sm(e) {
  Qi = e;
}
function Mn() {
  if (!Qi) throw new Error("The visualization data isn’t loaded.");
  return Qi;
}
function um(e, t) {
  const n = e.split(/[\\/]/).pop() || "diagram", r = URL.createObjectURL(new Blob([t])), o = document.createElement("a");
  o.href = r, o.download = n, document.body.appendChild(o), o.click(), o.remove(), setTimeout(() => URL.revokeObjectURL(r), 1e3);
}
const be = {
  async getItem(e) {
    const t = Mn().getItem(e);
    return t ? { name: t.name, extra: "", oldName: "", favorite: !1, properties: new Array(t.propertyCount).fill(null), referencedBy: [] } : null;
  },
  async distinctKeys() {
    return Mn().keyNames();
  },
  async graphChildren(e, t, n = []) {
    return Mn().graphChildren(e, t, n);
  },
  async networkNode(e, t, n = []) {
    return Mn().networkNode(e, t, n);
  },
  async networkNeighbors(e, t, n = []) {
    return Mn().networkNeighbors(e, t, n);
  },
  /** Boothlets have no favorites. */
  async isFavoriteGraph() {
    return !1;
  },
  async setFavoriteGraph() {
  },
  async favoriteGraphs() {
    return [];
  },
  async renameFavoriteGraph() {
  },
  async saveFile(e, t) {
    um(e, t);
  }
};
function jr(e) {
  try {
    return decodeURIComponent(e);
  } catch {
    return e;
  }
}
function ha(e) {
  return (e ?? "").split(",").map((t) => jr(t).trim()).filter(Boolean);
}
function ma(e) {
  return (e ?? "").split(",").map((t) => jr(t).trim()).filter(Boolean).join(`
`);
}
function am(e) {
  const [, t, ...n] = e.replace(/^#/, "").split("/"), [r, o] = n.map(jr).concat("", "");
  if (t === "item") return r ? { page: "item", name: r } : { page: "home" };
  if (t === "key") return r ? { page: "key", key: r } : { page: "home" };
  if (t === "value") return r ? { page: "value", value: r } : { page: "home" };
  if (t === "graph") return { page: "graph", item: r, key: ma(n[1]), categories: ha(n[2]) };
  if (t === "network") {
    const l = jr(n[3] ?? "").trim(), i = n[4] === "3d" || n[4] === "2d" ? n[4] : void 0;
    return {
      page: "network",
      item: r,
      key: ma(n[1]),
      categories: ha(n[2]),
      ...l ? { layout: l } : {},
      ...i ? { dimension: i } : {}
    };
  }
  if (t === "admin")
    return r === "attachments" ? { page: "adminAttachments" } : r === "backups" ? { page: "adminBackups" } : r === "boothlet" ? { page: "adminBoothlet" } : r === "history" ? { page: "adminHistory" } : r === "icon" ? { page: "adminIcon" } : r === "lite" ? { page: "adminLite" } : { page: "admin" };
  if (t === "import") return r === "log" ? { page: "importLog" } : { page: "import" };
  if (t === "export") return { page: "export" };
  if (t === "same-value") return { page: "sameValue", a: r, b: o };
  if (t === "orphans") return { page: "orphans" };
  if (t === "random-images") return { page: "randomImages" };
  if (t === "conventions") return { page: "conventions" };
  if (t === "introductions") return { page: "introductions" };
  if (t === "check-conventions") return { page: "checkConventions" };
  if (t === "attachment-problems") return { page: "attachmentProblems" };
  if (t === "data-summary") return { page: "summary" };
  if (t === "data-dictionary") return { page: "dictionary", table: r, column: o };
  if (t === "help") return { page: "help", topic: r };
  if (t === "databases") return { page: "databases" };
  if (t === "acknowledgement") return { page: "acknowledgement" };
  if (t === "stylotron") {
    const [l, i] = n.map(jr).concat("", "");
    return l === "cutouts" && i ? { page: "cutouts", file: i } : { page: "stylotron" };
  }
  return t === "merge" ? r ? { page: "mergePair", primary: r, duplicate: o } : { page: "merge" } : t === "split" ? r ? { page: "split", name: r } : { page: "home" } : t === "keys" ? r ? { page: "keyPair", keep: r, old: o } : { page: "keys" } : { page: "home" };
}
const de = encodeURIComponent;
function Zf(e) {
  const t = e.map((n) => n.trim()).filter(Boolean);
  return t.length ? `/${t.map(de).join(",")}` : "";
}
function ga(e) {
  return e.split(`
`).map((t) => t.trim()).filter(Boolean).map(de).join(",") || de(e);
}
function cm(e, t) {
  var l;
  const n = (l = t == null ? void 0 : t.layout) == null ? void 0 : l.trim(), r = (t == null ? void 0 : t.dimension) === "3d" || (t == null ? void 0 : t.dimension) === "2d" ? t.dimension : "";
  return !n && !r ? Zf(e) : `/${e.map((i) => i.trim()).filter(Boolean).map(de).join(",")}/${n ? de(n) : ""}${r ? `/${r}` : ""}`;
}
const fm = {
  home: () => "#/",
  admin: () => "#/admin",
  adminAttachments: () => "#/admin/attachments",
  adminBackups: () => "#/admin/backups",
  adminBoothlet: () => "#/admin/boothlet",
  adminHistory: () => "#/admin/history",
  adminIcon: () => "#/admin/icon",
  adminLite: () => "#/admin/lite",
  import: () => "#/import",
  /** The log of previous imports. */
  importLog: () => "#/import/log",
  export: () => "#/export",
  item: (e) => `#/item/${de(e)}`,
  key: (e) => `#/key/${de(e)}`,
  value: (e) => `#/value/${de(e)}`,
  graph: (e, t, n = []) => `#/graph/${de(e)}/${ga(t)}${Zf(n)}`,
  network: (e, t, n = [], r) => `#/network/${de(e)}/${ga(t)}${cm(n, r)}`,
  merge: () => "#/merge",
  split: (e) => `#/split/${de(e)}`,
  mergePair: (e, t = "") => `#/merge/${de(e)}/${de(t)}`,
  keys: () => "#/keys",
  sameValue: (e = "", t = "") => e || t ? `#/same-value/${de(e)}/${de(t)}` : "#/same-value",
  orphans: () => "#/orphans",
  randomImages: () => "#/random-images",
  conventions: () => "#/conventions",
  introductions: () => "#/introductions",
  checkConventions: () => "#/check-conventions",
  attachmentProblems: () => "#/attachment-problems",
  summary: () => "#/data-summary",
  /** The Data dictionary, at `table`'s section if given (not a plain #anchor: that would be a route). */
  dictionary: (e = "", t = "") => e ? `#/data-dictionary/${de(e)}${t ? `/${de(t)}` : ""}` : "#/data-dictionary",
  keyPair: (e, t = "") => `#/keys/${de(e)}/${de(t)}`,
  /** The Help page, at `topic`'s section if given. */
  help: (e = "") => e ? `#/help/${de(e)}` : "#/help",
  databases: () => "#/databases",
  /** The full Acknowledgement of Country (linked from every page's footer). */
  acknowledgement: () => "#/acknowledgement",
  stylotron: () => "#/stylotron",
  /** One image's cut-outs (the Stylotron's Manage page). */
  cutouts: (e) => `#/stylotron/cutouts/${de(e)}`
}, Kl = (e) => e ?? "#";
function dm(e, t) {
  return {
    ...e,
    home: () => "index.html",
    item: (n) => Kl(t().itemPath(n)),
    key: (n) => Kl(t().keyPath(n)),
    value: (n) => Kl(t().valuePath(n))
  };
}
const $e = dm(fm, Mn), pm = (e) => {
  const t = e == null ? void 0 : e.boothbyIndex;
  return typeof t == "number" ? t : void 0;
};
let hm = -1;
function Jf(e) {
  const t = pm(window.history.state) ?? Math.max(hm, 0);
  window.history.replaceState({ boothbyIndex: t }, "", e), window.dispatchEvent(new HashChangeEvent("hashchange"));
}
const Mr = (e) => e.toLowerCase();
function Re(e) {
  const t = [];
  for (const n of e.split(`
`).map((r) => r.trim()))
    n && !t.some((r) => Mr(r) === Mr(n)) && t.push(n);
  return t;
}
function Ks(e) {
  return Re(e.join(`
`)).join(`
`);
}
function mm(e, t) {
  return Ks([...Re(e), t]);
}
function gm(e, t, n) {
  const r = Re(e);
  return r[t] = n, Ks(r);
}
function ym(e, t) {
  const n = Re(e);
  return n.length <= 1 ? e : Ks(n.filter((r, o) => o !== t));
}
function ya(e, t, n) {
  const r = new Set(t.map(Mr));
  return n && r.delete(Mr(n)), e.filter((o) => !r.has(Mr(o)));
}
function Le(e) {
  return Re(e).join(" + ");
}
const va = 0.05, vm = 0.5, _r = (e) => e.trim().toLowerCase();
function wm(e, t) {
  const n = /* @__PURE__ */ new Set(), r = [];
  for (const p of e) {
    const x = _r(p.from), f = _r(p.to);
    !x || !f || n.has(`${x}\0${f}`) || (n.add(`${x}\0${f}`), r.push([x, f]));
  }
  const o = /* @__PURE__ */ new Map();
  for (const [p, x] of r)
    o.has(p) || o.set(p, []), o.has(x) || o.set(x, []), o.get(p).push(x), o.get(x).push(p);
  const l = /* @__PURE__ */ new Set(), i = [_r(t)];
  for (; i.length; ) {
    const p = i.pop();
    l.has(p) || !o.has(p) || (l.add(p), i.push(...o.get(p)));
  }
  const s = r.filter(([p]) => l.has(p));
  if (s.length === 0) return "hierarchy";
  if (s.filter(([p, x]) => p !== x && n.has(`${x}\0${p}`)).length / s.length >= vm) return "network";
  const a = s.filter(([p, x]) => !(p !== x && n.has(`${x}\0${p}`)));
  if (a.length === 0) return "hierarchy";
  const h = /* @__PURE__ */ new Map(), g = /* @__PURE__ */ new Map();
  for (const [p, x] of a)
    h.set(p, (h.get(p) ?? 0) + 1), g.set(x, (g.get(x) ?? 0) + 1);
  const y = (p) => [...p.values()].filter((x) => x > 1).length / p.size, k = y(h) <= va, v = y(g) <= va;
  return !k && !v || xm(a) ? "network" : "hierarchy";
}
function xm(e) {
  const t = /* @__PURE__ */ new Map();
  for (const [r, o] of e)
    t.has(r) || t.set(r, []), t.get(r).push(o);
  const n = /* @__PURE__ */ new Map();
  for (const r of t.keys()) {
    if (n.has(r)) continue;
    const o = [[r, 0]];
    for (n.set(r, 1); o.length; ) {
      const l = o[o.length - 1], i = t.get(l[0]) ?? [];
      if (l[1] < i.length) {
        const s = i[l[1]++], u = n.get(s);
        if (u === 1) return !0;
        u || (n.set(s, 1), o.push([s, 0]));
      } else
        n.set(l[0], 2), o.pop();
    }
  }
  return !1;
}
const qf = "boothby.vizViews";
function bf() {
  try {
    const e = JSON.parse(localStorage.getItem(qf) ?? "{}");
    return e && typeof e == "object" ? e : {};
  } catch {
    return {};
  }
}
function km(e) {
  const t = bf()[_r(Re(e)[0] ?? e)];
  return t === "hierarchy" || t === "network" ? t : null;
}
function ed(e, t) {
  try {
    localStorage.setItem(qf, JSON.stringify({ ...bf(), [_r(Re(e)[0] ?? e)]: t }));
  } catch {
  }
}
const wa = [0.25, 0.33, 0.5, 0.67, 0.8, 0.9, 1, 1.1, 1.25, 1.5, 1.75, 2], Ys = 0.1, Xs = 2.5, td = 1, wl = (e) => Math.min(Xs, Math.max(Ys, e));
function nd(e, t) {
  return t > 0 ? wa.find((n) => n > e + 1e-3) ?? Xs : [...wa].reverse().find((n) => n < e - 1e-3) ?? Ys;
}
function Sm(e, t, n, r) {
  return e <= 0 || t <= 0 || n <= 0 || r <= 0 ? 1 : wl(Math.min(n / e, r / t, td));
}
const rd = (e) => Math.exp(-e * 2e-3);
function Em(e, t) {
  return e.length === t.length && e.every((n, r) => Object.is(n, t[r]));
}
function Zs(e, t, { keepWhileLoading: n = !1 } = {}) {
  const [r, o] = j.useState(), [l, i] = j.useState(), [s, u] = j.useState(0);
  j.useEffect(() => {
    let g = !0;
    return i(void 0), e().then((y) => g && o({ data: y, deps: t })).catch((y) => g && i(String(y))), () => {
      g = !1;
    };
  }, [...t, s]);
  const a = j.useCallback(() => u((g) => g + 1), []);
  return { data: r && (n || Em(r.deps, t)) ? r.data : void 0, error: l, reload: a };
}
function Cm({ error: e }) {
  if (!e) return null;
  const t = /^(An item named [“"])(.+)([”"] already exists)$/.exec(e);
  return t ? /* @__PURE__ */ d.jsxs("div", { className: "error", children: [
    t[1],
    /* @__PURE__ */ d.jsx("a", { href: $e.item(t[2]), children: t[2] }),
    t[3]
  ] }) : /* @__PURE__ */ d.jsx("div", { className: "error", children: e });
}
let xa = !1;
function od({ children: e }) {
  const [t, n] = j.useState(xa), r = j.useId();
  return /* @__PURE__ */ d.jsxs("div", { className: "viz-controls", children: [
    /* @__PURE__ */ d.jsxs(
      "button",
      {
        className: "viz-menu-btn",
        "aria-expanded": t,
        "aria-controls": r,
        onClick: () => {
          xa = !t, n(!t);
        },
        children: [
          /* @__PURE__ */ d.jsx("span", { "aria-hidden": "true", children: "☰" }),
          " Controls"
        ]
      }
    ),
    /* @__PURE__ */ d.jsx("div", { id: r, className: t ? "viz-controls-body open" : "viz-controls-body", children: e })
  ] });
}
function ld({
  item: e,
  keyName: t,
  active: n,
  categories: r = []
}) {
  const o = [
    { id: "hierarchy", label: "Hierarchy", href: $e.graph(e, t, r) },
    { id: "network", label: "Network", href: $e.network(e, t, r) }
  ];
  return /* @__PURE__ */ d.jsx("nav", { className: "viz-toggle", "aria-label": "Visualization", children: o.map((l) => /* @__PURE__ */ d.jsx("a", { href: l.href, onClick: () => ed(t, l.id), "aria-current": l.id === n ? "page" : void 0, className: l.id === n ? "active" : void 0, children: l.label }, l.id)) });
}
function id({
  item: e,
  keyName: t,
  categories: n,
  view: r
}) {
  const { data: o } = Zs(() => be.distinctKeys(), []), l = r === "network" ? $e.network : $e.graph, i = Re(t), s = (a) => Jf(l(e, a, n)), u = [...i, ...(o ?? []).filter((a) => !i.some((h) => h.toLowerCase() === a.toLowerCase()))];
  return /* @__PURE__ */ d.jsxs("span", { className: "key-selector", children: [
    i.map((a, h) => /* @__PURE__ */ d.jsxs("span", { className: "key-choice", children: [
      /* @__PURE__ */ d.jsx("select", { "aria-label": i.length > 1 ? `Key ${h + 1}` : "Key", value: a, onChange: (g) => s(gm(t, h, g.target.value)), children: ya(u, i, a).map((g) => /* @__PURE__ */ d.jsx("option", { value: g, children: g }, g)) }),
      /* @__PURE__ */ d.jsx("a", { className: "key-link small", href: $e.key(a), title: `Open the “${a}” key page`, "aria-label": `Open the “${a}” key page`, children: "↗" }),
      i.length > 1 && /* @__PURE__ */ d.jsx("button", { className: "small", onClick: () => s(ym(t, h)), title: `Stop showing “${a}”`, "aria-label": `Remove key ${a}`, children: "×" })
    ] }, `${h}\0${a}`)),
    /* @__PURE__ */ d.jsxs("select", { "aria-label": "Add a key", value: "", onChange: (a) => a.target.value && s(mm(t, a.target.value)), children: [
      /* @__PURE__ */ d.jsx("option", { value: "", children: "＋ add key" }),
      ya(u, i).map((a) => /* @__PURE__ */ d.jsx("option", { value: a, children: a }, a))
    ] })
  ] });
}
function sd({
  item: e,
  keyName: t,
  categories: n,
  view: r
}) {
  const o = r === "network" ? $e.network : $e.graph;
  return /* @__PURE__ */ d.jsxs("p", { className: "viz-params small", children: [
    /* @__PURE__ */ d.jsxs("span", { children: [
      "Category: ",
      n.length ? n.join(", ") : "any"
    ] }),
    n.length > 0 && /* @__PURE__ */ d.jsxs(d.Fragment, { children: [
      " ",
      /* @__PURE__ */ d.jsx("button", { className: "small", onClick: () => Jf(o(e, t, [])), children: "Clear Category" })
    ] })
  ] });
}
function ud({
  zoom: e,
  onStep: t,
  onActualSize: n,
  onFit: r
}) {
  return /* @__PURE__ */ d.jsxs("div", { className: "zoom-controls", role: "group", "aria-label": "Zoom", children: [
    /* @__PURE__ */ d.jsx("button", { onClick: () => t(-1), disabled: e <= Ys + 1e-9, title: "Zoom out", "aria-label": "Zoom out", children: /* @__PURE__ */ d.jsx(ka, { minus: !0 }) }),
    /* @__PURE__ */ d.jsxs("button", { className: "zoom-level", onClick: n, title: "Actual size (100%)", children: [
      Math.round(e * 100),
      "%"
    ] }),
    /* @__PURE__ */ d.jsx("button", { onClick: () => t(1), disabled: e >= Xs - 1e-9, title: "Zoom in", "aria-label": "Zoom in", children: /* @__PURE__ */ d.jsx(ka, {}) }),
    /* @__PURE__ */ d.jsx("span", { className: "zoom-sep" }),
    /* @__PURE__ */ d.jsx("button", { onClick: r, title: "Zoom to fit", "aria-label": "Zoom to fit", children: /* @__PURE__ */ d.jsx(jm, {}) })
  ] });
}
function ka({ minus: e = !1 }) {
  return /* @__PURE__ */ d.jsxs("svg", { width: "14", height: "14", viewBox: "0 0 16 16", fill: "none", stroke: "currentColor", strokeWidth: "1.6", strokeLinecap: "round", "aria-hidden": "true", children: [
    /* @__PURE__ */ d.jsx("path", { d: "M3 8h10" }),
    !e && /* @__PURE__ */ d.jsx("path", { d: "M8 3v10" })
  ] });
}
function jm() {
  return /* @__PURE__ */ d.jsx("svg", { width: "14", height: "14", viewBox: "0 0 16 16", fill: "none", stroke: "currentColor", strokeWidth: "1.6", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: /* @__PURE__ */ d.jsx("path", { d: "M2 6V2h4M10 2h4v4M14 10v4h-4M6 14H2v-4" }) });
}
const Mm = "Scroll to move around, Ctrl + scroll to zoom around the pointer.", _m = 300;
function ad() {
  const [e, t] = j.useState(!1);
  return j.useEffect(() => {
    const n = setTimeout(() => t(!0), _m);
    return () => clearTimeout(n);
  }, []), e ? /* @__PURE__ */ d.jsx("p", { className: "muted loading", role: "status", children: "Loading…" }) : null;
}
function cd(e) {
  return null;
}
function fd(e) {
  return null;
}
const et = 160, Ot = 58, Sa = 16, Nm = 56, yo = 24, zm = 3, vo = 44, Pm = 24, Xt = (e) => e.toLowerCase(), dd = "\0";
function Lm(e, t, n, r) {
  const o = /* @__PURE__ */ new Set(), l = (s, u, a) => {
    const h = u ? `${u}${dd}${Xt(s.name)}` : Xt(s.name), g = {
      id: h,
      name: s.name,
      kind: "item",
      childCount: s.childCount,
      propertyCount: s.propertyCount,
      expanded: !1,
      children: [],
      ladder: !1,
      x: 0,
      y: 0
    }, y = Xt(s.name);
    if (s.isItem ? a.has(y) ? g.kind = "loop" : o.has(y) && (g.kind = "repeat") : g.kind = "text", g.kind !== "item") return g;
    o.add(y);
    const k = n.get(y);
    if (r.has(h) && k) {
      g.expanded = !0;
      const v = new Set(a).add(y);
      g.children = k.map((p) => l(p, h, v));
    }
    return g;
  }, i = n.get(Xt(e)) ?? [];
  return l(
    { name: e, isItem: !0, childCount: i.length, propertyCount: t },
    "",
    /* @__PURE__ */ new Set()
  );
}
function pd(e, t, n) {
  e.y = n;
  const r = e.children, o = n + Ot + Nm;
  if (e.ladder = r.length >= zm && r.every((s) => s.children.length === 0), r.length === 0)
    return e.x = t + et / 2, et;
  if (e.ladder)
    return e.x = t + et + vo / 2, r.forEach((s, u) => {
      const a = u % 2;
      s.y = o + Math.floor(u / 2) * (Ot + Pm), s.x = a === 0 ? e.x - vo / 2 - et / 2 : e.x + vo / 2 + et / 2, s.ladder = !1;
    }), et * 2 + vo;
  let l = t;
  for (const s of r) l += pd(s, l, o) + Sa;
  const i = l - Sa - t;
  return e.x = (r[0].x + r[r.length - 1].x) / 2, i;
}
function hd(e, t) {
  const n = e.y + Ot + 12;
  if (e.ladder) {
    const l = t.y + Ot / 2, i = t.x < e.x ? t.x + et / 2 + 2 : t.x - et / 2 - 2;
    return `M${e.x},${n} V${l} H${i}`;
  }
  const r = t.y - 2, o = (n + r) / 2;
  return `M${e.x},${n} C${e.x},${o} ${t.x},${o} ${t.x},${r}`;
}
function md(e, t = []) {
  return t.push(e), e.children.forEach((n) => md(n, t)), t;
}
const Ea = (e) => e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"), Tm = (e, t) => e.length > t ? `${e.slice(0, t - 1)}…` : e;
function $m(e, t, n) {
  const r = e.flatMap((l) => l.children.map((i) => `<path d="${hd(l, i)}" marker-end="url(#arrow)"/>`)), o = e.map((l) => {
    const i = l.x - et / 2, s = l.kind === "text" ? ' stroke-dasharray="5 3"' : "", u = l.kind === "text" ? "" : `<text x="${i + et - 8}" y="${l.y + Ot - 8}" text-anchor="end" font-size="11" fill="#777">${l.propertyCount.toLocaleString()}</text>`;
    return `<g><title>${Ea(l.name)}</title><rect x="${i}" y="${l.y}" width="${et}" height="${Ot}" rx="8" fill="#fff" stroke="#888"${s}/><text x="${l.x}" y="${l.y + Ot / 2 + 5}" text-anchor="middle" font-size="13" fill="#222">${Ea(Tm(l.name, 22))}</text>` + u + "</g>";
  });
  return [
    `<svg xmlns="http://www.w3.org/2000/svg" width="${t}" height="${n}" viewBox="0 0 ${t} ${n}" font-family="system-ui, sans-serif">`,
    '<rect width="100%" height="100%" fill="#fff"/>',
    '<defs><marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#888"/></marker></defs>',
    `<g fill="none" stroke="#888" stroke-width="1.5">${r.join("")}</g>`,
    ...o,
    "</svg>"
  ].join(`
`);
}
const Ca = "http://www.w3.org/2000/svg", Rm = [
  "fill",
  "stroke",
  "stroke-width",
  "stroke-dasharray",
  "opacity",
  "fill-opacity",
  "stroke-opacity",
  "font-family",
  "font-size",
  "font-weight",
  "font-style",
  "text-decoration"
];
function Ki(e, t, n, r = "network") {
  return `${e} - ${t} ${r}.${n}`.replace(/[\\/:*?"<>|]/g, "_");
}
const Im = (e) => !e || e === "transparent" || /rgba\(.*,\s*0\)$/.test(e);
function Om(e, t) {
  const n = e.querySelector(".net-diagram"), r = n.cloneNode(!0), o = [n, ...n.querySelectorAll("*")], l = [r, ...r.querySelectorAll("*")];
  o.forEach((h, g) => {
    const y = getComputedStyle(h), k = Rm.map((v) => [v, y.getPropertyValue(v)]).filter(([, v]) => v).map(([v, p]) => `${v}:${p}`).join(";");
    k && l[g].setAttribute("style", k);
  }), r.removeAttribute("transform"), r.querySelectorAll(".net-toggle").forEach((h) => h.remove());
  for (const h of r.querySelectorAll("*"))
    for (const g of ["href", "role", "tabindex", "aria-label", "aria-disabled", "aria-expanded"]) h.removeAttribute(g);
  const i = Math.ceil(t.w), s = Math.ceil(t.h), u = document.createElementNS(Ca, "svg");
  u.setAttribute("width", String(i)), u.setAttribute("height", String(s)), u.setAttribute("viewBox", `${t.x} ${t.y} ${t.w} ${t.h}`);
  const a = [getComputedStyle(e).backgroundColor, getComputedStyle(document.body).backgroundColor].find(
    (h) => !Im(h)
  );
  if (a) {
    const h = document.createElementNS(Ca, "rect");
    for (const [g, y] of [["x", t.x], ["y", t.y], ["width", t.w], ["height", t.h]]) h.setAttribute(g, String(y));
    h.setAttribute("fill", a), u.append(h);
  }
  return u.append(r), { svg: new XMLSerializer().serializeToString(u), width: i, height: s };
}
async function gd(e, t, n) {
  const r = Math.min(2, 16e3 / Math.max(t, 1), 16e3 / Math.max(n, 1)), o = new Image(), l = new Promise((a, h) => {
    o.onload = () => a(), o.onerror = () => h(new Error("Could not draw the diagram as a PNG."));
  });
  o.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(e), await l;
  const i = document.createElement("canvas");
  i.width = Math.max(1, Math.round(t * r)), i.height = Math.max(1, Math.round(n * r));
  const s = i.getContext("2d");
  if (!s) throw new Error("Could not draw the diagram as a PNG.");
  s.scale(r, r), s.drawImage(o, 0, 0, t, n);
  const u = await new Promise((a) => i.toBlob(a, "image/png"));
  if (!u) throw new Error("Could not draw the diagram as a PNG.");
  return new Uint8Array(await u.arrayBuffer());
}
const Fm = (e, t, n = `${t}s`) => `${e.toLocaleString()} ${e === 1 ? t : n}`;
function Js(e, t, n) {
  return n ? `Downloaded ${e} as ${t}.` : `Exported ${e} to ${t}.`;
}
const qs = () => !0;
async function bs(e) {
  return e;
}
function Dm(e) {
  return null;
}
function yd({ children: e }) {
  return /* @__PURE__ */ d.jsx(d.Fragment, { children: e });
}
function Am({ item: e, keyName: t, categories: n = [] }) {
  const r = n.join("\0"), o = j.useMemo(() => n, [r]), [l, i] = j.useState(), [s, u] = j.useState(0), [a, h] = j.useState(/* @__PURE__ */ new Map()), [g, y] = j.useState(/* @__PURE__ */ new Set()), [k, v] = j.useState(/* @__PURE__ */ new Set()), [p, x] = j.useState(), [f, c] = j.useState(), { canvasRef: m, zoom: w, zoomTo: E, zoomBy: _, setZoomNow: z } = Um(l), { data: L } = Zs(() => be.isFavoriteGraph(), [e, t]), [A, T] = j.useState(), [q, Ne] = j.useState(0);
  j.useEffect(() => T(void 0), [e, t]);
  const [ue, kt] = j.useState(!1), [Ve, Oe] = j.useState();
  j.useEffect(() => {
    let O = !0;
    return i(void 0), x(void 0), c(void 0), Oe(void 0), z(1), Promise.all([be.getItem(e), be.graphChildren(e, t, o)]).then(([X, N]) => {
      if (O) {
        if (!X) return i(null);
        h(/* @__PURE__ */ new Map([[Xt(X.name), N]])), y(/* @__PURE__ */ new Set([Xt(X.name)])), v(/* @__PURE__ */ new Set()), u(X.properties.length), i(X.name);
      }
    }).catch((X) => O && x(String(X))), () => {
      O = !1;
    };
  }, [e, t, o]);
  const ce = async (O) => {
    if (c(void 0), Oe(void 0), O.expanded) {
      y((N) => {
        const R = new Set(N);
        return R.delete(O.id), R;
      });
      return;
    }
    const X = Xt(O.name);
    if (!a.has(X)) {
      v((N) => new Set(N).add(O.id));
      try {
        const N = await be.graphChildren(O.name, t, o);
        h((R) => new Map(R).set(X, N));
      } catch (N) {
        c(String(N));
        return;
      } finally {
        v((N) => {
          const R = new Set(N);
          return R.delete(O.id), R;
        });
      }
    }
    y((N) => new Set(N).add(O.id));
  }, P = /* @__PURE__ */ d.jsxs("header", { className: "graph-header", children: [
    l && L !== void 0 && /* @__PURE__ */ d.jsx(
      cd,
      {
        favorite: L,
        save: (O) => be.setFavoriteGraph(),
        onError: T,
        onSaved: () => Ne((O) => O + 1)
      },
      `${e}\0${t}`
    ),
    /* @__PURE__ */ d.jsx("p", { className: "muted small", children: "Visualization" }),
    /* @__PURE__ */ d.jsxs("h1", { className: "graph-title", children: [
      "Item ",
      /* @__PURE__ */ d.jsx("a", { href: $e.item(l ?? e), children: l ?? e }),
      ", ",
      Re(t).length > 1 ? "keys" : "key",
      " ",
      Le(t)
    ] }),
    /* @__PURE__ */ d.jsxs(od, { children: [
      /* @__PURE__ */ d.jsx(yd, { topic: "visualizations", children: /* @__PURE__ */ d.jsx(ld, { item: e, keyName: t, active: "hierarchy", categories: o }) }),
      /* @__PURE__ */ d.jsxs("p", { className: "viz-key-row small", children: [
        Re(t).length > 1 ? "Keys" : "Key",
        " ",
        /* @__PURE__ */ d.jsx(id, { item: e, keyName: t, categories: o, view: "hierarchy" })
      ] }),
      /* @__PURE__ */ d.jsx(sd, { item: e, keyName: t, categories: o, view: "hierarchy" })
    ] }),
    A && /* @__PURE__ */ d.jsx("div", { className: "error", children: A }),
    /* @__PURE__ */ d.jsx(fd, { item: l ?? e, keyName: t, version: q })
  ] });
  if (p) return /* @__PURE__ */ d.jsxs(d.Fragment, { children: [
    P,
    /* @__PURE__ */ d.jsx("div", { className: "error", children: p })
  ] });
  if (l === void 0) return /* @__PURE__ */ d.jsxs(d.Fragment, { children: [
    P,
    /* @__PURE__ */ d.jsx(ad, {})
  ] });
  if (l === null) return /* @__PURE__ */ d.jsxs(d.Fragment, { children: [
    P,
    /* @__PURE__ */ d.jsxs("p", { className: "empty", children: [
      "There is no item named “",
      e,
      "”."
    ] })
  ] });
  const F = Lm(l, s, a, g), D = pd(F, yo, yo) + yo * 2, H = md(F), G = Math.max(...H.map((O) => O.y)) + Ot + yo, He = [...g].some((O) => O.includes(dd)), ye = () => {
    const O = m.current;
    O && (z(Sm(D, G, O.clientWidth - 8, O.clientHeight - 8)), O.scrollTo(0, 0));
  }, Ze = async (O) => {
    c(void 0), Oe(void 0), kt(!0);
    try {
      const X = await bs(Ki(l, Le(t), O, "hierarchy"), [
        O === "svg" ? { name: "SVG image", extensions: ["svg"] } : { name: "PNG image", extensions: ["png"] }
      ]);
      if (!X) return;
      const N = $m(H, D, G), R = O === "svg" ? new TextEncoder().encode(N) : await gd(N, D, G);
      await be.saveFile(X, R), Oe(Js("the diagram", X, qs()));
    } catch (X) {
      c(String(X));
    } finally {
      kt(!1);
    }
  };
  return /* @__PURE__ */ d.jsxs(d.Fragment, { children: [
    P,
    /* @__PURE__ */ d.jsxs("div", { className: "net-toolbar", children: [
      /* @__PURE__ */ d.jsx("span", { children: He && /* @__PURE__ */ d.jsx("button", { className: "link-button", onClick: () => y(/* @__PURE__ */ new Set([Xt(l)])), children: "Collapse all" }) }),
      /* @__PURE__ */ d.jsxs("span", { className: "net-actions", children: [
        /* @__PURE__ */ d.jsx("button", { onClick: () => Ze("svg"), disabled: ue, children: "Export SVG" }),
        /* @__PURE__ */ d.jsx("button", { onClick: () => Ze("png"), disabled: ue, children: "Export PNG" })
      ] })
    ] }),
    f && /* @__PURE__ */ d.jsx("div", { className: "error", children: f }),
    Ve && /* @__PURE__ */ d.jsx("p", { className: "notice", children: Ve }),
    F.children.length === 0 && (o.length > 0 && s > 0 ? /* @__PURE__ */ d.jsxs("p", { className: "empty", children: [
      "None of “",
      l,
      "”’s “",
      Le(t),
      "” values are items in Category: ",
      o.join(", "),
      ". Use Clear Category to show them all."
    ] }) : /* @__PURE__ */ d.jsxs("p", { className: "empty", children: [
      "“",
      l,
      "” has no “",
      Le(t),
      "” properties."
    ] })),
    /* @__PURE__ */ d.jsxs("div", { className: "graph-frame", children: [
      /* @__PURE__ */ d.jsx("div", { className: "graph-canvas", ref: m, children: /* @__PURE__ */ d.jsx("div", { className: "graph-sizer", style: { width: D * w, height: G * w }, children: /* @__PURE__ */ d.jsxs("div", { className: "graph-inner", style: { width: D, height: G, transform: `scale(${w})` }, children: [
        /* @__PURE__ */ d.jsxs("svg", { className: "graph-edges", width: D, height: G, "aria-hidden": "true", children: [
          /* @__PURE__ */ d.jsx("defs", { children: /* @__PURE__ */ d.jsx(
            "marker",
            {
              id: "arrow",
              viewBox: "0 0 10 10",
              refX: "9",
              refY: "5",
              markerWidth: "7",
              markerHeight: "7",
              orient: "auto",
              children: /* @__PURE__ */ d.jsx("path", { d: "M0,0 L10,5 L0,10 z", fill: "currentColor" })
            }
          ) }),
          H.flatMap(
            (O) => O.children.map((X) => /* @__PURE__ */ d.jsx("path", { d: hd(O, X), markerEnd: "url(#arrow)" }, X.id))
          )
        ] }),
        H.map((O) => /* @__PURE__ */ d.jsx(
          Bm,
          {
            node: O,
            keyName: t,
            isRoot: O === F,
            loading: k.has(O.id),
            onToggle: () => ce(O)
          },
          O.id
        ))
      ] }) }) }),
      /* @__PURE__ */ d.jsx(ud, { zoom: w, onStep: _, onActualSize: () => E(1), onFit: ye })
    ] }),
    /* @__PURE__ */ d.jsxs("p", { className: "muted small graph-hint", children: [
      "Each box’s “",
      Le(t),
      "” values are drawn below it. Click ",
      /* @__PURE__ */ d.jsx("b", { children: "+" }),
      " to show a box’s values, ",
      /* @__PURE__ */ d.jsx("b", { children: "−" }),
      " to hide them. Item names link to the item; other values to every property with that value. ",
      Mm
    ] })
  ] });
}
function Um(e) {
  const t = j.useRef(null), [n, r] = j.useState(1), o = j.useRef(1);
  o.current = n;
  const l = j.useRef(null), i = (a, h, g) => {
    const y = t.current, k = wl(a);
    if (y) {
      const v = h ?? y.clientWidth / 2, p = g ?? y.clientHeight / 2, x = o.current;
      l.current = { cx: (y.scrollLeft + v) / x, cy: (y.scrollTop + p) / x, vx: v, vy: p };
    }
    o.current = k, r(k);
  }, s = (a) => i(nd(o.current, a)), u = (a) => {
    l.current = null, o.current = a, r(a);
  };
  return j.useLayoutEffect(() => {
    const a = t.current, h = l.current;
    !a || !h || (a.scrollLeft = h.cx * n - h.vx, a.scrollTop = h.cy * n - h.vy, l.current = null);
  }, [n]), j.useEffect(() => {
    const a = t.current;
    if (!a) return;
    const h = (g) => {
      if (!g.ctrlKey) return;
      g.preventDefault();
      const y = a.getBoundingClientRect();
      i(o.current * rd(g.deltaY), g.clientX - y.left, g.clientY - y.top);
    };
    return a.addEventListener("wheel", h, { passive: !1 }), () => a.removeEventListener("wheel", h);
  }, [e]), { canvasRef: t, zoom: n, zoomTo: i, zoomBy: s, setZoomNow: u };
}
function Bm({
  node: e,
  keyName: t,
  isRoot: n,
  loading: r,
  onToggle: o
}) {
  const l = ["gnode", `gnode-${e.kind}`, n ? "gnode-root" : ""].join(" ").trim(), i = e.kind === "text" ? $e.value(e.name) : $e.item(e.name), s = e.kind === "item" && e.childCount > 0 && !n;
  return /* @__PURE__ */ d.jsxs(
    "div",
    {
      className: l,
      style: { left: e.x - et / 2, top: e.y, width: et, height: Ot },
      title: e.name,
      children: [
        /* @__PURE__ */ d.jsx("a", { href: i, children: e.name }),
        e.kind !== "text" && /* @__PURE__ */ d.jsx(
          "span",
          {
            className: e.propertyCount === 0 ? "gnode-props gnode-props-empty" : "gnode-props",
            title: Fm(e.propertyCount, "property", "properties"),
            children: e.propertyCount.toLocaleString()
          }
        ),
        e.kind === "loop" && /* @__PURE__ */ d.jsx(
          "span",
          {
            className: "gnode-mark",
            role: "img",
            "aria-label": "Loops back to an item above it",
            title: "Loops back to an item above it, so it isn’t expanded again",
            children: "↺"
          }
        ),
        e.kind === "repeat" && /* @__PURE__ */ d.jsx(
          "span",
          {
            className: "gnode-mark",
            role: "img",
            "aria-label": "Already shown elsewhere",
            title: "Already shown elsewhere in this hierarchy, so it isn’t expanded again",
            children: "⧉"
          }
        ),
        s && /* @__PURE__ */ d.jsx(
          "button",
          {
            className: "gnode-toggle",
            onClick: o,
            disabled: r,
            "aria-label": e.expanded ? `Collapse ${e.name}` : `Expand ${e.name}`,
            title: e.expanded ? "Remove the boxes this added" : `Add its ${e.childCount.toLocaleString()} “${Le(t)}” values`,
            "aria-expanded": e.expanded,
            children: r ? "…" : e.expanded ? "−" : `+${e.childCount.toLocaleString()}`
          }
        )
      ]
    }
  );
}
const ge = (e) => e.toLowerCase();
function Vm(e) {
  const t = ge(e.name);
  return { start: t, nodes: /* @__PURE__ */ new Map([[t, e]]), open: /* @__PURE__ */ new Map(), visible: [t] };
}
function Hm(e, t) {
  const n = /* @__PURE__ */ new Set([e]), r = [e];
  for (let o = 0; o < r.length; o++)
    for (const l of t.get(r[o]) ?? [])
      n.has(l) || (n.add(l), r.push(l));
  return r;
}
function vd(e, t) {
  const n = Hm(e.start, t), r = new Set(n), o = e.visible.filter((u) => r.has(u)), l = new Set(o), i = [...o, ...n.filter((u) => !l.has(u))], s = new Map([...t].filter(([u]) => r.has(u)));
  return { ...e, open: s, visible: i };
}
function Wm(e, t, n) {
  const r = ge(t), o = new Map(e.nodes);
  for (const s of n) o.set(ge(s.name), s);
  const l = n.map((s) => ge(s.name)).filter((s) => s !== r), i = new Map(e.open).set(r, l);
  return vd({ ...e, nodes: o }, i);
}
function Gm(e, t) {
  const n = new Map(e.open);
  return n.delete(ge(t)), vd(e, n);
}
const Yi = (e, t) => e.open.has(ge(t));
function Yl(e, t) {
  const n = e.nodes.get(ge(t));
  if (!n || Yi(e, t)) return !1;
  const r = new Set(e.visible);
  return n.neighbors.some((o) => !r.has(ge(o)));
}
function Xi(e) {
  const t = e.visible.map((l) => e.nodes.get(l)), n = t.length, r = /* @__PURE__ */ new Map();
  t.forEach((l, i) => {
    for (const { value: s } of l.values) {
      const u = ge(s), a = r.get(u);
      a ? a[a.length - 1] !== i && a.push(i) : r.set(u, [i]);
    }
  });
  const o = /* @__PURE__ */ new Map();
  for (const [l, i] of r)
    for (let s = 0; s < i.length; s++)
      for (let u = s + 1; u < i.length; u++) {
        const a = i[s] * n + i[u], h = o.get(a);
        h ? h.add(l) : o.set(a, /* @__PURE__ */ new Set([l]));
      }
  return [...o.keys()].sort((l, i) => l - i).map((l) => {
    const i = Math.floor(l / n), s = l % n, u = o.get(l), a = /* @__PURE__ */ new Set(), h = t[i].values.map((g) => g.value).filter((g) => u.has(ge(g)) && !a.has(ge(g)) && a.add(ge(g)));
    return { a: e.visible[i], b: e.visible[s], shared: h };
  });
}
const Qm = (e) => e.shared.length > 1 ? String(e.shared.length) : null;
function wd(e, t) {
  const n = e.findIndex((r) => ge(r) === ge(t ?? ""));
  return Math.min(n < 0 ? 0 : n, 2);
}
function Km(e, t, n) {
  var l;
  if (n.length < 2) return 0;
  const r = new Set(t.shared.map(ge));
  let o = 2;
  for (const i of [t.a, t.b])
    for (const s of ((l = e.nodes.get(i)) == null ? void 0 : l.values) ?? [])
      r.has(ge(s.value)) && (o = Math.min(o, wd(n, s.key)));
  return o;
}
const Xl = ["#4e79a7", "#f28e2b", "#59a14f", "#e15759", "#b07aa1", "#76b7b2", "#c9a227", "#9c755f"], xd = "#9a9a9a", kd = "#5f6b7a";
function Ym(e) {
  const t = /* @__PURE__ */ new Map();
  let n = 0;
  for (const i of e.visible) {
    const s = e.nodes.get(i).category;
    if (!s) {
      n++;
      continue;
    }
    const u = s.toLowerCase(), a = t.get(u) ?? { label: s, count: 0 };
    a.count++, t.set(u, a);
  }
  const r = [...t.values()].sort((i, s) => s.count - i.count || i.label.localeCompare(s.label)), o = r.slice(0, Xl.length).map((i, s) => ({ label: i.label, count: i.count, colour: Xl[s] })), l = r.slice(Xl.length).reduce((i, s) => i + s.count, 0);
  return l > 0 && o.push({ label: "Other categories", count: l, colour: kd }), n > 0 && o.push({ label: "No category", count: n, colour: xd }), o;
}
function Xm(e, t, n = Xi(e)) {
  const r = Ym(e), o = (i) => {
    var s;
    return i ? ((s = r.find((u) => u.label.toLowerCase() === i.toLowerCase())) == null ? void 0 : s.colour) ?? kd : xd;
  };
  return { nodes: e.visible.map((i) => {
    const s = e.nodes.get(i);
    return {
      id: i,
      name: s.name,
      category: s.category,
      colour: o(s.category),
      expanded: e.open.has(i),
      expandable: t(i),
      isStart: i === e.start,
      values: s.values.map((u) => u.value).filter((u) => u.trim() !== "")
    };
  }), links: n.map((i) => ({ source: i.a, target: i.b, shared: i.shared })), legend: r };
}
function Zm(e, t) {
  const n = /* @__PURE__ */ new Map();
  for (const { source: l, target: i } of t)
    n.set(l, [...n.get(l) ?? [], i]), n.set(i, [...n.get(i) ?? [], l]);
  const r = /* @__PURE__ */ new Map([[e, 0]]), o = [e];
  for (let l = 0; l < o.length; l++)
    for (const i of n.get(o[l]) ?? [])
      r.has(i) || (r.set(i, r.get(o[l]) + 1), o.push(i));
  return r;
}
function Jm(e, t) {
  if (!e) return /* @__PURE__ */ new Set();
  const n = /* @__PURE__ */ new Set([e]);
  for (const { source: r, target: o } of t)
    r === e && n.add(o), o === e && n.add(r);
  return n;
}
const qm = 8;
function bm(e, t = qm) {
  return { shown: e.slice(0, t), more: Math.max(0, e.length - t) };
}
const eg = 60, tg = 0.08;
function ng(e) {
  const { nodes: t, camera: n, hovered: r, neighbours: o, detail: l, cap: i = eg } = e;
  if (t.length === 0) return { labels: [], nearest: 0, radius: 0 };
  const s = { x: 0, y: 0, z: 0 };
  for (const x of t)
    s.x += x.x / t.length, s.y += x.y / t.length, s.z += x.z / t.length;
  let u = 0, a = 1 / 0;
  const h = t.map((x) => {
    u = Math.max(u, Math.hypot(x.x - s.x, x.y - s.y, x.z - s.z));
    const f = Math.hypot(x.x - n.x, x.y - n.y, x.z - n.z);
    return a = Math.min(a, f), f;
  }), g = Math.max(1.5 * u, 1), y = (x) => Math.max(0, Math.min(1, 1 - (x - a) / g)), k = (x) => x.id === r || l.has(x.id) ? 0 : o.has(x.id) ? 1 : 2, v = t.map((x, f) => ({ n: x, d: h[f], r: k(x) })).sort((x, f) => x.r - f.r || x.d - f.d), p = [];
  for (const { n: x, d: f, r: c } of v) {
    if (p.length >= i) break;
    const m = c === 0 ? 1 : y(f);
    if (c === 2 && m < tg) break;
    p.push({ id: x.id, opacity: c === 1 ? Math.max(m, 0.5) : m, detail: x.id === r || l.has(x.id) });
  }
  return { labels: p, nearest: a, radius: u };
}
function rg(e, t) {
  return { near: Math.max(e, 1), far: Math.max(e, 1) + Math.max(2.5 * t, 50) };
}
function og(e, t, n, r) {
  let o = Math.atan2(r - t, n - e) * 180 / Math.PI;
  return o > 90 && (o -= 180), o < -90 && (o += 180), o;
}
function lg(e, t) {
  const n = e.trim().toLowerCase();
  if (!n) return;
  const r = (o) => o.name.toLowerCase();
  return t.find((o) => r(o) === n) ?? t.find((o) => r(o).startsWith(n)) ?? t.find((o) => r(o).includes(n));
}
const ig = 0, sg = 2;
function ug(e) {
  const t = e;
  t.enableZoom = !0, t.zoomToCursor = !0, t.zoomSpeed = 1.2, t.touches = { ONE: ig, TWO: sg };
}
function Zl(e, t, n) {
  if (!t) return !1;
  const r = t.get(e);
  return r === void 0 || r > n;
}
const ag = [1, 2, 3, 4], cg = 2, Sd = "boothby.networkDimension";
function fg(e = globalThis.localStorage) {
  try {
    return (e == null ? void 0 : e.getItem(Sd)) === "3d" ? "3d" : "2d";
  } catch {
    return "2d";
  }
}
function dg(e, t = globalThis.localStorage) {
  try {
    t == null || t.setItem(Sd, e);
  } catch {
  }
}
function pg(e = globalThis.document) {
  if (typeof globalThis.WebGLRenderingContext > "u") return !1;
  try {
    const t = e == null ? void 0 : e.createElement("canvas");
    return !!(t != null && t.getContext("webgl2") || t != null && t.getContext("webgl"));
  } catch {
    return !1;
  }
}
const hg = 280, mg = 1500, gg = 5, ja = () => getComputedStyle(document.documentElement).getPropertyValue("--bg").trim() || "#ffffff", yg = (e, t) => {
  const n = parseInt(e.slice(1), 16);
  return `rgba(${n >> 16 & 255},${n >> 8 & 255},${n & 255},${t})`;
};
function vg({
  state: e,
  keyName: t,
  canExpand: n,
  busy: r,
  exportName: o,
  onToggle: l,
  onMessage: i
}) {
  const s = j.useRef(null), u = j.useRef(null), a = j.useRef(), h = j.useRef(/* @__PURE__ */ new Map()), [g, y] = j.useState(!1), [k, v] = j.useState(), [p, x] = j.useState(null), [f, c] = j.useState(null), [m, w] = j.useState(null), [E, _] = j.useState(null), [z, L] = j.useState(""), [A, T] = j.useState(!1), q = j.useRef(null), Ne = j.useRef(), [ue, kt] = j.useState(cg), Ve = j.useRef(), Oe = j.useRef({ onToggle: l, busy: r });
  Oe.current = { onToggle: l, busy: r };
  const ce = j.useMemo(() => Xm(e, n), [e, n]), P = j.useMemo(() => f ? Zm(f, ce.links) : null, [f, ce]), F = j.useMemo(() => Jm(p, ce.links), [p, ce]), D = j.useMemo(() => new Set([f, E].filter((N) => !!N)), [f, E]), H = j.useRef({ hovered: p, neighbours: F, detail: D, hoverLink: m });
  H.current = { hovered: p, neighbours: F, detail: D, hoverLink: m };
  const G = (N) => {
    const R = a.current;
    if (!R || N.x === void 0) return;
    const W = 1 + 120 / (Math.hypot(N.x, N.y ?? 0, N.z ?? 0) || 1);
    R.cameraPosition({ x: N.x * W, y: (N.y ?? 0) * W, z: (N.z ?? 0) * W }, { x: N.x, y: N.y ?? 0, z: N.z ?? 0 }, 900);
  }, He = (N) => {
    c(N);
    const R = h.current.get(N);
    R && G(R);
  };
  j.useEffect(() => {
    let N = !0, R;
    return import("./3d-force-graph-DlZeB9JW.js").then(({ default: V }) => {
      !N || !s.current || (R = new V(s.current, {
        controlType: "orbit",
        // Kept, so Export PNG can read the picture back.
        rendererConfig: { preserveDrawingBuffer: !0, antialias: !0, alpha: !0 }
      }), ug(R.controls()), import("./three.module-UXXxHMEP.js").then((W) => W.dl).then(({ Fog: W }) => {
        if (!N || !R) return;
        const he = new W(ja(), 1, 2e3);
        Ne.current = he, R.scene().fog = he;
      }), R.backgroundColor("rgba(0,0,0,0)").width(s.current.clientWidth || 800).height(s.current.clientHeight || 500).nodeId("id").nodeLabel(() => "").linkLabel(() => "").linkOpacity(0.35).linkHoverPrecision(4).onLinkHover((W) => w(W ?? null)).onNodeHover((W) => x(W ? W.id : null)).onNodeClick((W) => {
        const he = W;
        if (Ve.current) {
          clearTimeout(Ve.current), Ve.current = void 0, He(he.id);
          return;
        }
        Ve.current = setTimeout(() => {
          Ve.current = void 0, window.location.assign($e.item(he.name));
        }, hg);
      }).onNodeRightClick((W) => {
        Oe.current.busy || Oe.current.onToggle(W.name);
      }), a.current = R, y(!0));
    }).catch((V) => N && v(`The 3D view couldn’t load: ${V}`)), () => {
      N = !1, clearTimeout(Ve.current), R == null || R._destructor(), a.current = void 0;
    };
  }, []), j.useEffect(() => {
    const N = s.current;
    if (!g || !N || typeof ResizeObserver > "u") return;
    const R = new ResizeObserver(() => {
      var V;
      return (V = a.current) == null ? void 0 : V.width(N.clientWidth).height(N.clientHeight);
    });
    return R.observe(N), () => R.disconnect();
  }, [g]), j.useEffect(() => {
    const N = a.current;
    if (!g || !N) return;
    const R = h.current, V = /* @__PURE__ */ new Map(), W = (Z) => {
      var _t;
      for (const ke of ce.links) {
        const ve = ke.source === Z ? ke.target : ke.target === Z ? ke.source : null;
        if (ve && ((_t = R.get(ve)) == null ? void 0 : _t.x) !== void 0) return R.get(ve);
      }
    };
    for (const Z of ce.nodes) {
      const _t = R.get(Z.id);
      if (_t)
        V.set(Z.id, Object.assign(_t, Z));
      else {
        const ke = W(Z.id), ve = () => (Math.random() - 0.5) * 20;
        V.set(Z.id, ke ? { ...Z, x: ke.x + ve(), y: (ke.y ?? 0) + ve(), z: (ke.z ?? 0) + ve() } : { ...Z });
      }
    }
    h.current = V;
    const he = ce.nodes.length > 1e3;
    N.nodeResolution(he ? 6 : 12).nodeVal((Z) => Z.isStart ? 4 : Z.expandable ? 2 : 1).graphData({ nodes: [...V.values()], links: ce.links.map((Z) => ({ ...Z })) });
  }, [g, ce]), j.useEffect(() => {
    const N = a.current;
    !g || !N || N.nodeColor((R) => {
      const V = R;
      return Zl(V.id, P, ue) ? yg(V.colour, 0.12) : V.colour;
    }).linkColor((R) => {
      const V = R, W = (Z) => typeof Z == "string" ? Z : Z.id;
      return Zl(W(V.source), P, ue) || Zl(W(V.target), P, ue) ? "rgba(140,140,140,0.08)" : V === m ? "#d99a00" : "#8a8a8a";
    }).linkWidth((R) => R === m ? 2 : 0.5);
  }, [g, P, ue, ce, m]), j.useEffect(() => {
    if (!f) return;
    const N = (R) => R.key === "Escape" && c(null);
    return window.addEventListener("keydown", N), () => window.removeEventListener("keydown", N);
  }, [f]), j.useEffect(() => {
    if (!E) return;
    const N = (R) => R.key === "Escape" && _(null);
    return window.addEventListener("keydown", N), () => window.removeEventListener("keydown", N);
  }, [E]), j.useEffect(() => {
    const N = a.current, R = u.current;
    if (!g || !N || !R) return;
    const V = /* @__PURE__ */ new Map();
    let W = 0, he = 0, Z = [];
    const _t = (ve, Nt) => {
      const Fe = h.current.get(ve), pt = document.createElement("div");
      pt.className = "net3d-label", pt.dataset.id = ve;
      const cn = document.createElement("strong");
      if (cn.className = "net3d-name", cn.textContent = (Fe == null ? void 0 : Fe.name) ?? ve, pt.append(cn), Nt && Fe && Fe.values.length > 0) {
        const { shown: zt, more: We } = bm(Fe.values), re = document.createElement("ul");
        re.className = "net3d-bullets";
        for (const fe of zt) re.append(Object.assign(document.createElement("li"), { textContent: fe }));
        We > 0 && re.append(Object.assign(document.createElement("li"), { textContent: `+${We.toLocaleString()} more`, className: "muted" })), pt.append(re);
      }
      return pt.dataset.detail = Nt ? "true" : "false", pt;
    }, ke = () => {
      const ve = H.current, Nt = [...h.current.values()].filter((re) => re.x !== void 0), Fe = N.camera().position, pt = { x: Number(Fe.x) || 0, y: Number(Fe.y) || 0, z: Number(Fe.z) || 0 }, cn = Nt.length > mg ? gg : 1;
      if (he++ % cn === 0) {
        const re = ng({
          nodes: Nt.map((K) => ({ id: K.id, x: K.x, y: K.y ?? 0, z: K.z ?? 0 })),
          camera: pt,
          hovered: ve.hovered,
          neighbours: ve.neighbours,
          detail: ve.detail
        });
        if (Z = re.labels, Ne.current) {
          const { near: K, far: Ce } = rg(re.nearest, re.radius);
          Ne.current.near = K, Ne.current.far = Ce;
        }
        const fe = new Map(Z.map((K) => [K.id, K]));
        for (const [K, Ce] of V)
          (!fe.has(K) || Ce.dataset.detail === "true" !== fe.get(K).detail) && (Ce.remove(), V.delete(K));
        for (const K of Z)
          if (!V.has(K.id)) {
            const Ce = _t(K.id, K.detail);
            V.set(K.id, Ce), R.append(Ce);
          }
      }
      for (const re of Z) {
        const fe = h.current.get(re.id), K = V.get(re.id);
        if (!K || (fe == null ? void 0 : fe.x) === void 0) continue;
        const Ce = N.graph2ScreenCoords(fe.x, fe.y ?? 0, fe.z ?? 0);
        K.style.transform = `translate(${Math.round(Ce.x)}px, ${Math.round(Ce.y)}px)`, K.style.opacity = String(Math.round(re.opacity * 100) / 100), K.style.zIndex = re.detail ? "2" : "1";
      }
      const zt = q.current, We = ve.hoverLink;
      if (zt) {
        const re = We && h.current.get(typeof We.source == "string" ? We.source : We.source.id), fe = We && h.current.get(typeof We.target == "string" ? We.target : We.target.id);
        if ((re == null ? void 0 : re.x) !== void 0 && (fe == null ? void 0 : fe.x) !== void 0) {
          const K = N.graph2ScreenCoords(re.x, re.y ?? 0, re.z ?? 0), Ce = N.graph2ScreenCoords(fe.x, fe.y ?? 0, fe.z ?? 0);
          zt.hidden = !1, zt.style.transform = `translate(${Math.round((K.x + Ce.x) / 2)}px, ${Math.round((K.y + Ce.y) / 2)}px) translate(-50%, -50%) rotate(${og(K.x, K.y, Ce.x, Ce.y).toFixed(1)}deg)`;
        } else
          zt.hidden = !0;
      }
      W = requestAnimationFrame(ke);
    };
    return ke(), () => {
      cancelAnimationFrame(W), R.replaceChildren();
    };
  }, [g]), j.useEffect(() => {
    var W;
    if (!g) return;
    const N = () => {
      var he;
      return (he = Ne.current) == null ? void 0 : he.color.set(ja());
    }, R = new MutationObserver(N);
    R.observe(document.documentElement, { attributes: !0, attributeFilter: ["data-theme", "class"] });
    const V = typeof matchMedia == "function" ? matchMedia("(prefers-color-scheme: dark)") : void 0;
    return (W = V == null ? void 0 : V.addEventListener) == null || W.call(V, "change", N), () => {
      var he;
      R.disconnect(), (he = V == null ? void 0 : V.removeEventListener) == null || he.call(V, "change", N);
    };
  }, [g]);
  const ye = (N) => {
    N.preventDefault();
    const R = lg(z, [...h.current.values()]);
    T(!R && z.trim() !== ""), R && (_(R.id), G(R));
  }, Ze = () => {
    var N;
    c(null), _(null), (N = a.current) == null || N.zoomToFit(600, 40);
  }, O = async () => {
    var N;
    v(void 0);
    try {
      const R = await bs(o, [{ name: "PNG image", extensions: ["png"] }]), V = (N = a.current) == null ? void 0 : N.renderer().domElement;
      if (!R || !V) return;
      const W = await new Promise((he) => V.toBlob(he, "image/png"));
      if (!W) throw new Error("The picture couldn’t be made");
      await be.saveFile(R, new Uint8Array(await W.arrayBuffer())), i(Js("the current view", R, qs()));
    } catch (R) {
      v(String(R));
    }
  }, X = f ?? p ?? e.start;
  return /* @__PURE__ */ d.jsxs(d.Fragment, { children: [
    /* @__PURE__ */ d.jsxs("div", { className: "net3d-toolbar", children: [
      /* @__PURE__ */ d.jsx("button", { onClick: Ze, disabled: !g, children: "Reset view" }),
      /* @__PURE__ */ d.jsx("button", { onClick: () => He(X), disabled: !g, title: "Fly to a node and dim what is far from it (or double-click a node)", children: "Focus" }),
      /* @__PURE__ */ d.jsxs("label", { children: [
        "Focus depth",
        " ",
        /* @__PURE__ */ d.jsx("select", { value: ue, onChange: (N) => kt(Number(N.target.value)), children: ag.map((N) => /* @__PURE__ */ d.jsx("option", { value: N, children: N }, N)) })
      ] }),
      /* @__PURE__ */ d.jsxs("form", { onSubmit: ye, className: "net3d-find", role: "search", children: [
        /* @__PURE__ */ d.jsx(
          "input",
          {
            type: "search",
            "aria-label": "Find a node",
            placeholder: "Find a node…",
            value: z,
            onChange: (N) => {
              L(N.target.value), T(!1);
            }
          }
        ),
        /* @__PURE__ */ d.jsx("button", { type: "submit", disabled: !g, children: "Find" }),
        A && /* @__PURE__ */ d.jsx("span", { className: "muted small", role: "status", children: "Not on screen" })
      ] }),
      f && /* @__PURE__ */ d.jsx("button", { onClick: () => c(null), title: "Or press Escape", children: "Leave focus" }),
      /* @__PURE__ */ d.jsx("span", { className: "net-actions", children: /* @__PURE__ */ d.jsx("button", { onClick: O, disabled: !g, children: "Export PNG" }) })
    ] }),
    /* @__PURE__ */ d.jsx(Cm, { error: k }),
    /* @__PURE__ */ d.jsxs("div", { className: "graph-frame net3d-frame", children: [
      /* @__PURE__ */ d.jsx("div", { ref: s, className: "net3d-canvas", role: "group", "aria-label": `3D network of “${Le(t)}”` }),
      /* @__PURE__ */ d.jsx("div", { ref: u, className: "net3d-labels", "aria-hidden": "true" }),
      /* @__PURE__ */ d.jsx("div", { ref: q, className: "net3d-linklabel", hidden: !0, children: m && /* @__PURE__ */ d.jsxs(d.Fragment, { children: [
        /* @__PURE__ */ d.jsx("strong", { children: Le(t) }),
        /* @__PURE__ */ d.jsxs("span", { className: "muted small", children: [
          " ",
          m.shared.join(", ")
        ] })
      ] }) }),
      !g && !k && /* @__PURE__ */ d.jsx("p", { className: "net3d-loading muted", children: "Loading the 3D view…" }),
      ce.legend.length > 0 && /* @__PURE__ */ d.jsx("ul", { className: "net3d-legend small", "aria-label": "Categories", children: ce.legend.map((N) => /* @__PURE__ */ d.jsxs("li", { children: [
        /* @__PURE__ */ d.jsx("span", { className: "net3d-swatch", style: { background: N.colour } }),
        " ",
        N.label,
        " ",
        /* @__PURE__ */ d.jsx("span", { className: "muted", children: N.count.toLocaleString() })
      ] }, N.label)) })
    ] })
  ] });
}
const Zi = 12, Gn = 8, eu = 22, Ed = 18, wg = 7.2, xg = 8, tu = 110, kg = 34, Sg = 22, Qr = (e, t = kg) => e.length > t ? e.slice(0, t - 1) + "…" : e;
function Ma(e) {
  const t = Qr(e.name).length * xg + Sg, n = Math.max(t, ...e.values.map((r) => Qr(r.value).length * wg));
  return {
    w: Math.round(Math.max(tu, n + Zi * 2)),
    h: Gn * 2 + eu + e.values.length * Ed
  };
}
function nl(e, t, n) {
  const r = 180 + n * 6, o = 2 * Math.PI * t / Math.max(n, 1) + 0.3;
  return { x: e.x + r * Math.cos(o), y: e.y + r * Math.sin(o) };
}
function _a(e, t, n, r) {
  const o = Math.max(Math.abs(e) - (n.w + r.w) / 2, 0), l = Math.max(Math.abs(t) - (n.h + r.h) / 2, 0);
  return Math.hypot(o, l);
}
function Nr(e, t, n, r = /* @__PURE__ */ new Set(), o = e.size > 150 ? 80 : 250, l = 110) {
  const i = [...e.keys()], s = i.map((p) => ({ ...e.get(p) })), u = i.map((p) => t.get(p) ?? { w: tu, h: Gn * 2 + eu }), a = new Map(i.map((p, x) => [p, x])), h = i.map((p) => r.has(p)), g = n.map(([p, x, f = 1]) => [a.get(p), a.get(x), f]).filter((p) => p[0] !== void 0 && p[1] !== void 0), y = i.length, k = new Array(y).fill(0);
  for (const [p, x] of g)
    k[p]++, k[x]++;
  const v = {
    x: s.reduce((p, x) => p + x.x, 0) / Math.max(y, 1),
    y: s.reduce((p, x) => p + x.y, 0) / Math.max(y, 1)
  };
  for (let p = 0; p < o; p++) {
    const x = 40 * (1 - p / o) + 1, f = new Array(y).fill(0), c = new Array(y).fill(0);
    for (let m = 0; m < y; m++)
      for (let w = m + 1; w < y; w++) {
        let E = s[m].x - s[w].x, _ = s[m].y - s[w].y, z = Math.hypot(E, _);
        z < 0.01 && (E = Math.cos(m + w), _ = Math.sin(m + w), z = 1);
        const L = _a(E, _, u[m], u[w]), A = 3 * l, T = l * l / Math.max(L, 6) * (L > A ? A / L : 1) + (L === 0 ? l : 0);
        f[m] += E / z * T, c[m] += _ / z * T, f[w] -= E / z * T, c[w] -= _ / z * T;
      }
    for (const [m, w, E] of g) {
      const _ = s[m].x - s[w].x, z = s[m].y - s[w].y, L = Math.max(Math.hypot(_, z), 0.01), A = _a(_, z, u[m], u[w]), T = A * A / l * Math.sqrt(E) / Math.sqrt((k[m] + k[w]) / 2);
      f[m] -= _ / L * T, c[m] -= z / L * T, f[w] += _ / L * T, c[w] += z / L * T;
    }
    for (let m = 0; m < y; m++) {
      if (h[m]) continue;
      f[m] += (v.x - s[m].x) * 0.15, c[m] += (v.y - s[m].y) * 0.15;
      const w = Math.hypot(f[m], c[m]);
      if (w > 0) {
        const E = Math.min(w, x);
        s[m].x += f[m] / w * E, s[m].y += c[m] / w * E;
      }
    }
  }
  return Cd(s, u, h), new Map(i.map((p, x) => [p, s[x]]));
}
function Eg(e, t, n = /* @__PURE__ */ new Set(), r = 16) {
  const o = [...e.keys()], l = o.map((i) => ({ ...e.get(i) }));
  return Cd(l, o.map((i) => t.get(i) ?? { w: tu, h: Gn * 2 + eu }), o.map((i) => n.has(i)), r), new Map(o.map((i, s) => [i, l[s]]));
}
function Cd(e, t, n, r = 16) {
  for (let o = 0; o < 300; o++) {
    let l = !1;
    for (let i = 0; i < e.length; i++)
      for (let s = i + 1; s < e.length; s++) {
        if (n[i] && n[s]) continue;
        const u = (t[i].w + t[s].w) / 2 + r - Math.abs(e[i].x - e[s].x), a = (t[i].h + t[s].h) / 2 + r - Math.abs(e[i].y - e[s].y);
        if (u <= 0 || a <= 0) continue;
        l = !0;
        const h = u < a, g = h ? u : a, y = h ? Math.sign(e[i].x - e[s].x) || 1 : Math.sign(e[i].y - e[s].y) || 1, k = n[i] ? 0 : n[s] ? 1 : 0.5, v = 1 - k;
        h ? (e[i].x += y * g * k, e[s].x -= y * g * v) : (e[i].y += y * g * k, e[s].y -= y * g * v);
      }
    if (!l) return;
  }
}
function cr(e, t, n = 0) {
  let r = 1 / 0, o = 1 / 0, l = -1 / 0, i = -1 / 0;
  for (const [s, u] of e) {
    const a = t.get(s);
    a && (r = Math.min(r, u.x - a.w / 2), o = Math.min(o, u.y - a.h / 2), l = Math.max(l, u.x + a.w / 2), i = Math.max(i, u.y + a.h / 2));
  }
  return r === 1 / 0 ? { x: 0, y: 0, w: 0, h: 0 } : { x: r - n, y: o - n, w: l - r + n * 2, h: i - o + n * 2 };
}
function Na(e, t, n, r) {
  const o = wl(e.k * t), l = o / e.k;
  return { k: o, x: n - (n - e.x) * l, y: r - (r - e.y) * l };
}
function Jl(e, t, n) {
  if (e.w <= 0 || e.h <= 0 || t <= 0 || n <= 0) return { x: t / 2, y: n / 2, k: 1 };
  const r = wl(Math.min(t / e.w, n / e.h, td));
  return { k: r, x: t / 2 - (e.x + e.w / 2) * r, y: n / 2 - (e.y + e.h / 2) * r };
}
function Cg(e) {
  const t = Math.max(0, Math.min(1, e));
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}
function jg(e, t, n, r) {
  const o = /* @__PURE__ */ new Map();
  for (const [l, i] of t) {
    const s = e.get(l) ?? r ?? i;
    o.set(l, { x: s.x + (i.x - s.x) * n, y: s.y + (i.y - s.y) * n });
  }
  return o;
}
const jd = [
  {
    name: "organic",
    label: "Organic",
    description: "Force-directed: linked boxes pull together and every box pushes the others away. Drag boxes to adjust."
  },
  {
    name: "layers",
    label: "Layers",
    description: "Rows by how many steps each box is from the starting item, ordered to keep lines from crossing."
  },
  {
    name: "radial",
    label: "Radial",
    description: "The starting item in the middle, with rings outwards by distance; each branch gets room for its size."
  },
  {
    name: "circle",
    label: "Circle",
    description: "Every box on one circle, ordered so that linked boxes sit next to each other."
  },
  {
    name: "groups",
    label: "Groups",
    description: "Finds clusters of closely linked boxes, lays each out together and labels it with the values its boxes share."
  },
  {
    name: "grid",
    label: "Grid",
    description: "A compact grid, with linked boxes next to each other where possible."
  }
], Md = (e) => jd.some((t) => t.name === e);
function Mg(e, t) {
  if (t.ids.length === 0) return { positions: /* @__PURE__ */ new Map(), groups: [] };
  const n = new Ng(t);
  let r = [], o;
  switch (e) {
    case "organic":
      o = Tg(t, n);
      break;
    case "layers":
      o = Lg(t, n);
      break;
    case "radial":
      o = Nd(t, n);
      break;
    case "circle":
      o = Rg(t, n);
      break;
    case "grid":
      o = Ig(t, n);
      break;
    case "groups":
      ({ positions: o, groups: r } = Dg(t, n));
      break;
  }
  return { positions: _g(o, t), groups: r };
}
function _g(e, t) {
  const { anchor: n, current: r, pinned: o } = t, l = n ? r.get(n) : void 0, i = n ? e.get(n) : void 0;
  if (l && i && !o.has(n)) {
    const u = l.x - i.x, a = l.y - i.y;
    for (const [h, g] of e) e.set(h, { x: g.x + u, y: g.y + a });
  }
  const s = new Set(l && i ? [n] : []);
  for (const u of o) {
    const a = r.get(u);
    a && e.has(u) && (e.set(u, a), s.add(u));
  }
  return Eg(e, t.sizes, s);
}
class Ng {
  constructor(t) {
    Pt(this, "ids");
    Pt(this, "start");
    Pt(this, "sizes");
    /** Each box's neighbours, strongest link first (then in order of appearance). */
    Pt(this, "adj", /* @__PURE__ */ new Map());
    Pt(this, "order", /* @__PURE__ */ new Map());
    Pt(this, "weighted");
    this.ids = t.ids, this.start = t.ids.includes(t.start) ? t.start : t.ids[0], this.sizes = t.sizes, t.ids.forEach((r, o) => {
      this.order.set(r, o), this.adj.set(r, []);
    });
    const n = t.edges.filter((r) => this.adj.has(r.a) && this.adj.has(r.b) && r.a !== r.b);
    for (const r of n) {
      const o = Math.max(1, r.shared.length);
      this.adj.get(r.a).push({ id: r.b, w: o }), this.adj.get(r.b).push({ id: r.a, w: o });
    }
    for (const r of this.adj.values()) r.sort((o, l) => l.w - o.w || this.order.get(o.id) - this.order.get(l.id));
    this.weighted = n.map((r) => [r.a, r.b, Math.max(1, r.shared.length)]);
  }
  size(t) {
    return this.sizes.get(t) ?? { w: 120, h: 40 };
  }
  weight(t, n) {
    var r, o;
    return ((o = (r = this.adj.get(t)) == null ? void 0 : r.find((l) => l.id === n)) == null ? void 0 : o.w) ?? 0;
  }
  /**
   * Breadth-first rows from the start: row n holds the boxes n links away.
   * Boxes not connected to the start (rare) follow in rows of their own.
   */
  bfsLayers() {
    const t = [], n = /* @__PURE__ */ new Set();
    for (const r of [this.start, ...this.ids]) {
      if (n.has(r)) continue;
      n.add(r);
      let o = [r];
      for (; o.length > 0; ) {
        t.push(o);
        const l = [];
        for (const i of o)
          for (const s of this.adj.get(i))
            n.has(s.id) || (n.add(s.id), l.push(s.id));
        o = l;
      }
    }
    return t;
  }
  /**
   * A depth-first walk from the start that follows the strongest link first and,
   * between equal links, visits boxes with fewer onward links first (so leaves
   * are placed beside their neighbour before the walk wanders off).
   */
  walk() {
    const t = [], n = /* @__PURE__ */ new Set(), r = (o) => this.adj.get(o).filter((l) => !n.has(l.id)).length;
    for (const o of [this.start, ...this.ids]) {
      if (n.has(o)) continue;
      const l = [o];
      for (n.add(o), t.push(o); l.length > 0; ) {
        const i = l[l.length - 1], s = this.adj.get(i).filter((a) => !n.has(a.id));
        if (s.length === 0) {
          l.pop();
          continue;
        }
        s.sort((a, h) => h.w - a.w || r(a.id) - r(h.id) || this.order.get(a.id) - this.order.get(h.id));
        const u = s[0].id;
        n.add(u), t.push(u), l.push(u);
      }
    }
    return t;
  }
}
const zg = 80, Pg = 26, ql = 28;
function za(e, t) {
  let n = 0;
  for (let r = 0; r + 1 < e.length; r++) {
    const o = new Map(e[r + 1].map((i, s) => [i, s])), l = [];
    if (e[r].forEach((i, s) => {
      for (const u of t.adj.get(i)) {
        const a = o.get(u.id);
        a !== void 0 && l.push([s, a, u.w]);
      }
    }), !(l.length > 3e3))
      for (let i = 0; i < l.length; i++)
        for (let s = i + 1; s < l.length; s++)
          (l[i][0] - l[s][0]) * (l[i][1] - l[s][1]) < 0 && (n += l[i][2] * l[s][2]);
  }
  return n;
}
function Pa(e, t, n) {
  const r = new Map(t.map((s, u) => [s, u])), o = [], l = [];
  e.forEach((s, u) => {
    let a = 0, h = 0;
    for (const g of n.adj.get(s)) {
      const y = r.get(g.id);
      y !== void 0 && (a += y * g.w, h += g.w);
    }
    h > 0 && (o.push({ id: s, key: a / h + u * 1e-6 }), l.push(u));
  }), o.sort((s, u) => s.key - u.key);
  const i = [...e];
  return l.forEach((s, u) => i[s] = o[u].id), i;
}
function _d(e) {
  let t = e.bfsLayers(), n = t.map((o) => [...o]), r = za(n, e);
  for (let o = 0; o < 12 && r > 0; o++) {
    for (let i = 1; i < t.length; i++) t[i] = Pa(t[i], t[i - 1], e);
    for (let i = t.length - 2; i >= 0; i--) t[i] = Pa(t[i], t[i + 1], e);
    const l = za(t, e);
    l < r && (n = t.map((i) => [...i]), r = l);
  }
  return n;
}
function Ji(e, t, n) {
  const r = e.length, o = (u) => (e[u - 1] + e[u]) / 2 + n, l = [...t];
  for (let u = 1; u < r; u++) l[u] = Math.max(t[u], l[u - 1] + o(u));
  const i = [...t];
  for (let u = r - 2; u >= 0; u--) i[u] = Math.min(t[u], i[u + 1] - o(u + 1));
  const s = l.map((u, a) => (u + i[a]) / 2);
  for (let u = 1; u < r; u++) s[u] = Math.max(s[u], s[u - 1] + o(u));
  return s;
}
function Lg(e, t) {
  const n = _d(t), r = Math.max(5, Math.ceil(Math.sqrt(t.ids.length) * 1.6)), o = [];
  n.forEach((u, a) => {
    const h = Math.ceil(u.length / r);
    for (let g = 0; g < h; g++) {
      const y = u.map((k, v) => v).filter((k) => k % h === g);
      o.push({ ids: y.map((k) => u[k]), layer: a, order: y.map((k) => k / h) });
    }
  });
  const l = /* @__PURE__ */ new Map();
  let i = 0;
  o.forEach((u, a) => {
    const h = Math.max(...u.ids.map((p) => t.size(p).h));
    a > 0 && (i += o[a - 1].layer === u.layer ? Pg : zg);
    const g = u.ids.map((p) => t.size(p).w), y = g.reduce((p, x) => p + x, 0) / g.length + ql, k = n[u.layer].length / Math.ceil(n[u.layer].length / r), v = Ji(g, u.order.map((p) => (p - (k - 1) / 2) * y), ql);
    u.ids.forEach((p, x) => l.set(p, { x: v[x], y: i + h / 2 })), i += h;
  });
  const s = /* @__PURE__ */ new Map();
  n.forEach((u, a) => u.forEach((h) => s.set(h, a)));
  for (let u = 0; u < 4; u++) {
    const a = u % 2 === 0 ? o : [...o].reverse();
    for (const h of a) {
      const g = u % 2 === 0 ? h.layer - 1 : h.layer + 1, y = h.ids.map((v) => {
        let p = 0, x = 0;
        for (const f of t.adj.get(v))
          s.get(f.id) === g && (p += l.get(f.id).x * f.w, x += f.w);
        return x > 0 ? p / x : l.get(v).x;
      }), k = Ji(h.ids.map((v) => t.size(v).w), y, ql);
      h.ids.forEach((v, p) => l.set(v, { x: k[p], y: l.get(v).y }));
    }
  }
  return l;
}
const Lo = (e) => 0.65 * e.w + 0.35 * e.h + 26, La = (e) => Math.hypot(e.w, e.h) / 2 * 0.8;
function Nd(e, t) {
  const n = _d(t), r = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map();
  n.forEach((p, x) => p.forEach((f, c) => (r.set(f, x), o.set(f, c))));
  const l = new Map(t.ids.map((p) => [p, []])), i = [];
  for (const p of n)
    for (const x of p) {
      const f = t.adj.get(x).filter((c) => r.get(c.id) === r.get(x) - 1);
      f.sort((c, m) => m.w - c.w || o.get(c.id) - o.get(m.id)), f.length > 0 ? l.get(f[0].id).push(x) : i.push(x);
    }
  for (const p of l.values()) p.sort((x, f) => o.get(x) - o.get(f));
  const s = [];
  n.forEach((p, x) => {
    if (x === 0 && p.length === 1) return void s.push(0);
    const f = Math.max(...p.map((w) => La(t.size(w)))), c = x === 0 ? 0 : Math.max(...n[x - 1].map((w) => La(t.size(w)))), m = p.reduce((w, E) => w + Lo(t.size(E)), 0) / (2 * Math.PI);
    s.push(Math.max((s[x - 1] ?? 0) + c + f + 30, m));
  });
  const u = /* @__PURE__ */ new Map(), a = (p) => {
    const x = r.get(p), f = [];
    f[x] = s[x] > 0 ? Lo(t.size(p)) / s[x] : 0;
    for (const c of l.get(p))
      a(c).forEach((m, w) => f[w] = (f[w] ?? 0) + (m ?? 0));
    return u.set(p, Math.max(1e-6, ...f.filter((c) => c !== void 0))), f;
  };
  i.forEach(a);
  const h = /* @__PURE__ */ new Map(), g = (p, x, f) => {
    h.set(p, (x + f) / 2);
    const c = l.get(p), m = c.reduce((E, _) => E + u.get(_), 0);
    let w = x;
    for (const E of c) {
      const _ = (f - x) * u.get(E) / m;
      g(E, w, w + _), w += _;
    }
  }, y = i.reduce((p, x) => p + u.get(x), 0);
  let k = -Math.PI / 2;
  for (const p of i) {
    const x = 2 * Math.PI * u.get(p) / y;
    g(p, k, k + x), k += x;
  }
  const v = /* @__PURE__ */ new Map();
  return n.forEach((p, x) => {
    const f = s[x];
    if (f === 0) return void v.set(p[0], { x: 0, y: 0 });
    const c = [...p].sort((A, T) => h.get(A) - h.get(T)), m = c.map((A) => h.get(A));
    let w = 0, E = -1;
    m.forEach((A, T) => {
      const q = T + 1 < m.length ? m[T + 1] : m[0] + 2 * Math.PI;
      q - A > E && (E = q - A, w = (T + 1) % m.length);
    });
    const _ = [...c.slice(w), ...c.slice(0, w)], z = _.map((A, T) => h.get(A) + (T >= c.length - w ? 2 * Math.PI : 0)), L = Ji(_.map((A) => Lo(t.size(A)) / f), z, 0);
    _.forEach((A, T) => v.set(A, { x: f * Math.cos(L[T]), y: f * Math.sin(L[T]) }));
  }), v;
}
function Tg(e, t) {
  const { current: n, anchor: r, pinned: o } = e, l = r ? n.get(r) : void 0;
  if (l && t.ids.some((s) => s !== r && n.has(s))) {
    const s = t.ids.filter((a) => !n.has(a)), u = new Map(t.ids.map((a) => [a, n.get(a) ?? nl(l, s.indexOf(a), s.length)]));
    return Nr(u, t.sizes, t.weighted, /* @__PURE__ */ new Set([...o, r]));
  }
  if (l && t.ids.length > 1) {
    const s = new Map(t.ids.map((u, a) => [u, u === r ? l : nl(l, a - 1, t.ids.length - 1)]));
    return Nr(s, t.sizes, t.weighted, /* @__PURE__ */ new Set([...o, r]));
  }
  const i = Nd(e, t);
  for (const s of o) n.has(s) && i.set(s, n.get(s));
  return Nr(i, t.sizes, t.weighted, o, t.ids.length > 150 ? 100 : 300);
}
const bl = (e, t, n) => Math.min(Math.abs(e - t), n - Math.abs(e - t));
function $g(e) {
  const t = e.walk(), n = t.length;
  if (n < 4) return t;
  const r = new Map(t.map((l, i) => [l, i])), o = (l) => e.adj.get(l).reduce((i, s) => i + s.w * bl(r.get(l), r.get(s.id), n) ** 2, 0);
  for (let l = 0; l < 40; l++) {
    let i = !1;
    for (let s = 1; s < n; s++) {
      const u = (s + 1) % n;
      if (u === 0) continue;
      const a = t[s], h = t[u], g = o(a) + o(h) - 2 * e.weight(a, h) * bl(s, u, n) ** 2;
      r.set(a, u), r.set(h, s), o(a) + o(h) - 2 * e.weight(a, h) * bl(s, u, n) ** 2 < g - 1e-9 ? (t[s] = h, t[u] = a, i = !0) : (r.set(a, s), r.set(h, u));
    }
    if (!i) break;
  }
  return t;
}
function Rg(e, t) {
  const n = $g(t);
  if (n.length === 1) return /* @__PURE__ */ new Map([[n[0], { x: 0, y: 0 }]]);
  const r = n.map((u) => Lo(t.size(u))), o = r.reduce((u, a) => u + a, 0), l = Math.max(140, o / (2 * Math.PI)), i = /* @__PURE__ */ new Map();
  let s = 0;
  return n.forEach((u, a) => {
    const h = -Math.PI / 2 + (s + r[a] / 2 - r[0] / 2) / o * 2 * Math.PI;
    i.set(u, { x: l * Math.cos(h), y: l * Math.sin(h) }), s += r[a];
  }), i;
}
const Ta = 36, $a = 40;
function Ig(e, t) {
  const n = t.walk(), r = n.length, o = n.reduce((k, v) => k + t.size(v).w, 0) / r + Ta, l = n.reduce((k, v) => k + t.size(v).h, 0) / r + $a, i = Math.min(r, Math.max(1, Math.round(Math.sqrt(r * 1.6 * l / o)))), s = Math.ceil(r / i), u = n.map((k, v) => {
    const p = Math.floor(v / i), x = p % 2 === 0 ? v % i : i - 1 - v % i;
    return { id: k, r: p, c: x };
  }), a = new Array(i).fill(0), h = new Array(s).fill(0);
  for (const { id: k, r: v, c: p } of u)
    a[p] = Math.max(a[p], t.size(k).w), h[v] = Math.max(h[v], t.size(k).h);
  const g = [];
  a.reduce((k, v, p) => (g[p] = k + v / 2, k + v + Ta), 0);
  const y = [];
  return h.reduce((k, v, p) => (y[p] = k + v / 2, k + v + $a), 0), new Map(u.map(({ id: k, r: v, c: p }) => [k, { x: g[p], y: y[v] }]));
}
function Og(e, t) {
  const n = new Map(e.map((s, u) => [s, u])), r = e.map(() => /* @__PURE__ */ new Map());
  let o = 0;
  for (const s of t) {
    const u = n.get(s.a), a = n.get(s.b);
    if (u === void 0 || a === void 0 || u === a) continue;
    const h = Math.max(1, s.shared.length);
    r[u].set(a, (r[u].get(a) ?? 0) + h), r[a].set(u, (r[a].get(u) ?? 0) + h), o += h;
  }
  const l = e.map((s, u) => u);
  if (o > 0) {
    const s = 2 * o, u = r.map((h) => [...h.values()].reduce((g, y) => g + y, 0)), a = [...u];
    for (let h = 0; h < 30; h++) {
      let g = !1;
      for (let y = 0; y < e.length; y++) {
        const k = l[y];
        a[k] -= u[y];
        const v = /* @__PURE__ */ new Map();
        for (const [f, c] of r[y]) v.set(l[f], (v.get(l[f]) ?? 0) + c);
        let p = k, x = (v.get(k) ?? 0) - a[k] * u[y] / s;
        for (const [f, c] of v) {
          const m = c - a[f] * u[y] / s;
          m > x + 1e-9 && (p = f, x = m);
        }
        a[p] += u[y], p !== k && (l[y] = p, g = !0);
      }
      if (!g) break;
    }
  }
  const i = /* @__PURE__ */ new Map();
  return e.forEach((s, u) => {
    i.has(l[u]) || i.set(l[u], []), i.get(l[u]).push(s);
  }), [...i.values()];
}
function Fg(e, t) {
  const n = new Set(e), r = /* @__PURE__ */ new Map();
  for (const o of t)
    if (!(!n.has(o.a) || !n.has(o.b)))
      for (const l of o.shared) {
        const i = l.toLowerCase(), s = r.get(i) ?? { value: l, n: 0 };
        s.n++, r.set(i, s);
      }
  return [...r.values()].sort((o, l) => l.n - o.n || o.value.localeCompare(l.value)).slice(0, 2).map((o) => o.value).join(" · ");
}
const qi = 16, mr = 18;
function Dg(e, t) {
  const n = Og(t.ids, e.edges);
  n.sort((v, p) => Number(p.includes(t.start)) - Number(v.includes(t.start)));
  const r = /* @__PURE__ */ new Map();
  n.forEach((v, p) => v.forEach((x) => r.set(x, p)));
  const o = n.map((v) => {
    if (v.length === 1) return /* @__PURE__ */ new Map([[v[0], { x: 0, y: 0 }]]);
    const p = new Set(v), x = new Map(v.map((c, m) => [c, nl({ x: 0, y: 0 }, m, v.length)])), f = t.weighted.filter(([c, m]) => p.has(c) && p.has(m));
    return Nr(x, t.sizes, f, /* @__PURE__ */ new Set(), 200, 60);
  }), l = o.map((v) => {
    let p = 1 / 0, x = 1 / 0, f = -1 / 0, c = -1 / 0;
    for (const [m, w] of v) {
      const E = t.size(m);
      p = Math.min(p, w.x - E.w / 2), x = Math.min(x, w.y - E.h / 2), f = Math.max(f, w.x + E.w / 2), c = Math.max(c, w.y + E.h / 2);
    }
    return { cx: (p + f) / 2, cy: (x + c) / 2, w: f - p + qi * 2 + 24, h: c - x + qi * 2 + mr + 24 };
  }), i = /* @__PURE__ */ new Map();
  for (const [v, p, x = 1] of t.weighted) {
    const f = r.get(v), c = r.get(p);
    if (f === c) continue;
    const m = f < c ? `${f} ${c}` : `${c} ${f}`;
    i.set(m, (i.get(m) ?? 0) + x);
  }
  const s = n.map((v, p) => String(p)), u = new Map(s.map((v, p) => [v, p === 0 ? { x: 0, y: 0 } : nl({ x: 0, y: 0 }, p - 1, s.length - 1)])), a = new Map(s.map((v, p) => [v, { w: l[p].w, h: l[p].h }])), h = [...i].map(([v, p]) => {
    const [x, f] = v.split(" ");
    return [x, f, p];
  }), g = Nr(u, a, h, /* @__PURE__ */ new Set(["0"]), 200, 90), y = /* @__PURE__ */ new Map();
  o.forEach((v, p) => {
    const x = g.get(String(p));
    for (const [f, c] of v) y.set(f, { x: x.x + c.x - l[p].cx, y: x.y + c.y - l[p].cy });
  });
  const k = n.filter((v) => v.length > 1).map((v) => ({ ids: v, label: Fg(v, e.edges) }));
  return { positions: y, groups: k };
}
const Ag = "Scroll to zoom around the pointer, Shift + scroll to move sideways.", Ug = 3, Bg = 550, Ra = ["#4e79a7", "#f28e2b", "#59a14f", "#e15759", "#b07aa1", "#76b7b2", "#c9a227", "#9c755f"], zd = "boothby.networkLayout";
function Vg() {
  try {
    const e = localStorage.getItem(zd);
    return Md(e) ? e : "organic";
  } catch {
    return "organic";
  }
}
function Hg(e) {
  try {
    localStorage.setItem(zd, e);
  } catch {
  }
}
const Wg = () => typeof window.matchMedia == "function" && typeof window.requestAnimationFrame == "function" && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
function Gg({
  item: e,
  keyName: t,
  categories: n = [],
  layout: r,
  dimension: o
}) {
  const l = n.join("\0"), i = j.useMemo(() => n, [l]), [s, u] = j.useState(), [a, h] = j.useState(/* @__PURE__ */ new Map()), [g, y] = j.useState(/* @__PURE__ */ new Map()), k = j.useRef(g);
  k.current = g;
  const v = j.useRef(), [p, x] = j.useState(() => Md(r) ? r : Vg()), [f, c] = j.useState(() => o ?? fg()), m = j.useMemo(() => pg(), []), w = m && f === "3d", [E, _] = j.useState([]), z = j.useRef(/* @__PURE__ */ new Set()), [L, A] = j.useState(), [T, q] = j.useState(), [Ne, ue] = j.useState(), [kt, Ve] = j.useState(!1), { data: Oe } = Zs(() => be.isFavoriteGraph(), [e, t]), [ce, P] = j.useState(), [F, D] = j.useState(0);
  j.useEffect(() => P(void 0), [e, t]);
  const [H, G] = j.useState({ x: 0, y: 0, k: 1 }), He = j.useRef(H);
  He.current = H;
  const ye = j.useRef(null), Ze = j.useRef(null), O = j.useRef(!1), X = () => {
    v.current !== void 0 && cancelAnimationFrame(v.current), v.current = void 0;
  };
  j.useEffect(() => X, []);
  const N = (S, C) => {
    X(), h(S);
    const I = k.current;
    if (!Wg()) return y(S);
    const U = performance.now(), B = () => {
      const Je = Math.max(0, Math.min(1, (performance.now() - U) / Bg));
      y(jg(I, S, Cg(Je), C)), v.current = Je < 1 ? requestAnimationFrame(B) : void 0;
    };
    v.current = requestAnimationFrame(B);
  }, R = (S) => {
    X(), h(S), y(S);
  };
  j.useEffect(() => {
    let S = !0;
    return u(void 0), q(void 0), ue(void 0), z.current = /* @__PURE__ */ new Set(), _([]), be.networkNode(e, t, i).then((C) => {
      if (S) {
        if (!C) return u(null);
        u(Vm(C)), R(/* @__PURE__ */ new Map([[ge(C.name), { x: 0, y: 0 }]]));
      }
    }).catch((C) => S && q(String(C))), () => {
      S = !1;
    };
  }, [e, t, i]);
  const V = s == null ? void 0 : s.start;
  j.useLayoutEffect(() => {
    const S = ye.current;
    S && V && G({ x: (S.clientWidth || 800) / 2, y: (S.clientHeight || 500) / 2, k: 1 });
  }, [V]), j.useEffect(() => {
    const S = ye.current;
    if (!S) return;
    const C = (I) => {
      if (I.preventDefault(), I.shiftKey) {
        const B = He.current;
        G({ ...B, x: B.x - (I.deltaX || I.deltaY), y: B.y });
        return;
      }
      const U = S.getBoundingClientRect();
      G(Na(He.current, rd(I.deltaY), I.clientX - U.left, I.clientY - U.top));
    };
    return S.addEventListener("wheel", C, { passive: !1 }), () => S.removeEventListener("wheel", C);
  }, [V]);
  const W = j.useMemo(() => {
    const S = /* @__PURE__ */ new Map();
    if (s) for (const C of s.visible) S.set(C, Ma(s.nodes.get(C)));
    return S;
  }, [s]), he = j.useMemo(() => s ? Xi(s) : [], [s]), Z = j.useMemo(() => Re(t), [t]), _t = j.useCallback((S) => s ? Yl(s, S) : !1, [s]), ke = s == null ? void 0 : s.nodes.get(s.start), ve = (S) => {
    var C, I;
    return /* @__PURE__ */ d.jsxs("header", { className: "graph-header", children: [
      ke && Oe !== void 0 && /* @__PURE__ */ d.jsx(
        cd,
        {
          favorite: Oe,
          save: (U) => be.setFavoriteGraph(ke.name),
          onError: P,
          onSaved: () => D((U) => U + 1)
        },
        `${e}\0${t}`
      ),
      /* @__PURE__ */ d.jsx("p", { className: "muted small", children: "Visualization" }),
      /* @__PURE__ */ d.jsxs("h1", { className: "graph-title", children: [
        "Item ",
        /* @__PURE__ */ d.jsx("a", { href: $e.item(((C = s == null ? void 0 : s.nodes.get(s.start)) == null ? void 0 : C.name) ?? e), children: ((I = s == null ? void 0 : s.nodes.get(s.start)) == null ? void 0 : I.name) ?? e }),
        ", ",
        Re(t).length > 1 ? "keys" : "key",
        " ",
        Le(t)
      ] }),
      /* @__PURE__ */ d.jsxs(od, { children: [
        /* @__PURE__ */ d.jsx(yd, { topic: "visualizations", children: /* @__PURE__ */ d.jsx(ld, { item: e, keyName: t, active: "network", categories: i }) }),
        /* @__PURE__ */ d.jsxs("p", { className: "viz-key-row small", children: [
          Re(t).length > 1 ? "Keys" : "Key",
          " ",
          /* @__PURE__ */ d.jsx(id, { item: e, keyName: t, categories: i, view: "network" })
        ] }),
        /* @__PURE__ */ d.jsx(sd, { item: e, keyName: t, categories: i, view: "network" }),
        !w && Z.length > 1 && /* @__PURE__ */ d.jsx("ul", { className: "net-key-legend", "aria-label": "How important each key is", children: Z.map((U, B) => /* @__PURE__ */ d.jsxs("li", { className: `net-rank-${Math.min(B, 2)}`, children: [
          /* @__PURE__ */ d.jsx("svg", { width: "30", height: "8", "aria-hidden": "true", children: /* @__PURE__ */ d.jsx("line", { x1: "1", y1: "4", x2: "29", y2: "4" }) }),
          /* @__PURE__ */ d.jsx("span", { className: "net-legend-name", children: U }),
          /* @__PURE__ */ d.jsx("span", { className: "muted small", children: B === 0 ? "main" : B === 1 ? "second" : "third" })
        ] }, U)) }),
        S
      ] }),
      ce && /* @__PURE__ */ d.jsx("div", { className: "error", children: ce }),
      /* @__PURE__ */ d.jsx(fd, { item: (ke == null ? void 0 : ke.name) ?? e, keyName: t, version: F })
    ] });
  }, Nt = ve();
  if (T && !s) return /* @__PURE__ */ d.jsxs(d.Fragment, { children: [
    Nt,
    /* @__PURE__ */ d.jsx("div", { className: "error", children: T })
  ] });
  if (s === void 0) return /* @__PURE__ */ d.jsxs(d.Fragment, { children: [
    Nt,
    /* @__PURE__ */ d.jsx(ad, {})
  ] });
  if (s === null) return /* @__PURE__ */ d.jsxs(d.Fragment, { children: [
    Nt,
    /* @__PURE__ */ d.jsxs("p", { className: "empty", children: [
      "There is no item named “",
      e,
      "”."
    ] })
  ] });
  const Fe = (S, C, I) => {
    const U = new Set(S.visible);
    return Mg(C, {
      ids: S.visible,
      start: S.start,
      sizes: new Map(S.visible.map((B) => [B, Ma(S.nodes.get(B))])),
      edges: Xi(S).map((B) => ({ a: B.a, b: B.b, shared: B.shared })),
      current: new Map([...a].filter(([B]) => U.has(B))),
      pinned: z.current,
      anchor: I
    });
  }, pt = async (S) => {
    const C = ge(S.name);
    if (q(void 0), ue(void 0), Yi(s, C)) {
      const I = Gm(s, C), U = new Set(I.visible);
      for (const B of z.current) U.has(B) || z.current.delete(B);
      if (u(I), w) return;
      if (p === "organic")
        R(new Map([...a].filter(([B]) => U.has(B))));
      else {
        const B = Fe(I, p, C);
        _(B.groups), N(B.positions);
      }
      return;
    }
    if (!(!Yl(s, C) || L)) {
      A(C);
      try {
        const I = await be.networkNeighbors(S.name, t, i), U = Wm(s, S.name, I);
        if (w) {
          u(U);
          return;
        }
        const B = Fe(U, p, C);
        _(B.groups), N(B.positions, k.current.get(C)), u(U);
      } catch (I) {
        q(String(I));
      } finally {
        A(void 0);
      }
    }
  }, cn = (S) => {
    ue(void 0), x(S), Hg(S), z.current = /* @__PURE__ */ new Set();
    const C = Fe(s, S);
    _(C.groups), N(C.positions);
    const { w: I, h: U } = K();
    G(Jl(cr(C.positions, W, 40), I, U));
  }, zt = (S) => {
    if (c(S), dg(S), ue(void 0), S === "2d" && w) {
      z.current = /* @__PURE__ */ new Set();
      const C = Fe(s, p);
      _(C.groups), R(C.positions), requestAnimationFrame(() => {
        const { w: I, h: U } = K();
        G(Jl(cr(C.positions, W, 40), I, U));
      });
    }
  }, We = (S, C, I) => {
    if (S.button !== 0) return;
    O.current = !1, C === "node" && v.current !== void 0 && R(a);
    const U = C === "node" ? a.get(I) : { x: H.x, y: H.y };
    Ze.current = { kind: C, id: I, pointerId: S.pointerId, startX: S.clientX, startY: S.clientY, origin: U, moved: !1 };
  }, re = (S) => {
    var B;
    const C = Ze.current;
    if (!C || C.pointerId !== S.pointerId) return;
    const I = S.clientX - C.startX, U = S.clientY - C.startY;
    if (!C.moved) {
      if (Math.hypot(I, U) < Ug) return;
      C.moved = !0;
      try {
        (B = ye.current) == null || B.setPointerCapture(S.pointerId);
      } catch {
      }
    }
    if (C.kind === "pan")
      G((Je) => ({ ...Je, x: C.origin.x + I, y: C.origin.y + U }));
    else {
      z.current.add(C.id);
      const Je = He.current.k, it = { x: C.origin.x + I / Je, y: C.origin.y + U / Je };
      h((xl) => new Map(xl).set(C.id, it)), y((xl) => new Map(xl).set(C.id, it));
    }
  }, fe = (S) => {
    const C = Ze.current;
    !C || C.pointerId !== S.pointerId || (C.moved && (O.current = !0, setTimeout(() => {
      O.current = !1;
    }, 0)), Ze.current = null);
  }, K = () => {
    var S, C;
    return { w: ((S = ye.current) == null ? void 0 : S.clientWidth) || 800, h: ((C = ye.current) == null ? void 0 : C.clientHeight) || 500 };
  }, Ce = () => {
    const { w: S, h: C } = K();
    G(Jl(cr(a, W, 30), S, C));
  }, nu = (S) => {
    const { w: C, h: I } = K();
    G((U) => Na(U, S / U.k, C / 2, I / 2));
  }, qr = s.nodes.get(s.start).name, ru = async (S) => {
    q(void 0), ue(void 0), Ve(!0);
    try {
      const C = await bs(Ki(qr, Le(t), S), [
        S === "svg" ? { name: "SVG image", extensions: ["svg"] } : { name: "PNG image", extensions: ["png"] }
      ]);
      if (!C) return;
      v.current !== void 0 && (X(), Yf.flushSync(() => y(a)));
      const { svg: I, width: U, height: B } = Om(ye.current, Td(a)), Je = S === "svg" ? new TextEncoder().encode(I) : await gd(I, U, B);
      await be.saveFile(C, Je), ue(Js("the diagram", C, qs()));
    } catch (C) {
      q(String(C));
    } finally {
      Ve(!1);
    }
  }, Pd = s.visible.map((S) => s.nodes.get(S)), ou = (S) => E.flatMap((C, I) => {
    const U = C.ids.filter((it) => S.has(it) && W.has(it));
    if (U.length < 2) return [];
    const B = cr(new Map(U.map((it) => [it, S.get(it)])), W, qi), Je = U.map((it) => s.nodes.get(it).name);
    return [{ key: U.join(`
`), colour: Ra[I % Ra.length], label: C.label, names: Je, b: B }];
  }), Ld = ou(g);
  function Td(S) {
    const C = cr(S, W, 24);
    for (const I of ou(S)) {
      const U = Math.min(C.x, I.b.x - 8), B = Math.min(C.y, I.b.y - mr - 8), Je = Math.max(C.x + C.w, I.b.x + I.b.w + 8), it = Math.max(C.y + C.h, I.b.y + I.b.h + 8);
      Object.assign(C, { x: U, y: B, w: Je - U, h: it - B });
    }
    return C;
  }
  const $d = /* @__PURE__ */ d.jsxs("div", { className: "net-toolbar", children: [
    /* @__PURE__ */ d.jsxs("div", { className: "net-dimension", role: "group", "aria-label": "View", children: [
      /* @__PURE__ */ d.jsx("button", { "aria-pressed": !w, onClick: () => zt("2d"), children: "2D" }),
      /* @__PURE__ */ d.jsx(
        "button",
        {
          "aria-pressed": w,
          disabled: !m,
          title: m ? "Show the network in three dimensions" : "3D needs WebGL, which isn’t available here",
          onClick: () => zt("3d"),
          children: "3D"
        }
      )
    ] }),
    !w && /* @__PURE__ */ d.jsx("div", { className: "net-layouts", role: "group", "aria-label": "Layout", children: jd.map((S) => /* @__PURE__ */ d.jsxs(
      "button",
      {
        "aria-pressed": p === S.name,
        title: `${S.description}${p === S.name ? " Click again to re-arrange." : ""}`,
        onClick: () => cn(S.name),
        children: [
          /* @__PURE__ */ d.jsx(Kg, { name: S.name }),
          S.label
        ]
      },
      S.name
    )) }),
    /* @__PURE__ */ d.jsx(Dm, { topic: "visualizations" }),
    !w && /* @__PURE__ */ d.jsxs("span", { className: "net-actions", children: [
      /* @__PURE__ */ d.jsx("button", { onClick: () => ru("svg"), disabled: kt, children: "Export SVG" }),
      /* @__PURE__ */ d.jsx("button", { onClick: () => ru("png"), disabled: kt, children: "Export PNG" })
    ] })
  ] });
  return /* @__PURE__ */ d.jsxs(d.Fragment, { children: [
    ve($d),
    T && /* @__PURE__ */ d.jsx("div", { className: "error", children: T }),
    Ne && /* @__PURE__ */ d.jsx("p", { className: "notice", children: Ne }),
    s.nodes.get(s.start).values.length === 0 && /* @__PURE__ */ d.jsxs("p", { className: "empty", children: [
      "“",
      qr,
      "” has no “",
      Le(t),
      "” properties."
    ] }),
    w && /* @__PURE__ */ d.jsx(
      vg,
      {
        state: s,
        keyName: t,
        canExpand: _t,
        busy: L !== void 0,
        exportName: Ki(qr, Le(t), "png"),
        onToggle: (S) => pt(s.nodes.get(ge(S))),
        onMessage: ue
      }
    ),
    w && /* @__PURE__ */ d.jsxs("p", { className: "muted small graph-hint", children: [
      "Nodes are joined where they share a “",
      Le(t),
      "” value; hover a join to see which. Drag to turn the scene, scroll or pinch to zoom, right-drag to pan. Nearby nodes are named; hover one to list its “",
      Le(t),
      "” values, and a join to see its key. Use Find a node to fly to one by name. Click a node to open its item; right-click it to add the items it shares values with (or remove them again); double-click it, or use Focus, to fly to it and dim what is further than the focus depth (Escape leaves focus). Colours are the items’ Category."
    ] }),
    !w && /* @__PURE__ */ d.jsxs("div", { className: "graph-frame", children: [
      /* @__PURE__ */ d.jsx(
        "svg",
        {
          ref: ye,
          className: "net-canvas",
          role: "group",
          "aria-label": `Network of “${Le(t)}” from ${qr}`,
          onPointerDown: (S) => We(S, "pan"),
          onPointerMove: re,
          onPointerUp: fe,
          onPointerCancel: fe,
          children: /* @__PURE__ */ d.jsxs("g", { className: "net-diagram", transform: `translate(${H.x},${H.y}) scale(${H.k})`, children: [
            Ld.map((S) => /* @__PURE__ */ d.jsxs("g", { className: "net-group", children: [
              /* @__PURE__ */ d.jsx("title", { children: S.label ? `${S.label}: ${S.names.join(", ")}` : S.names.join(", ") }),
              /* @__PURE__ */ d.jsx(
                "rect",
                {
                  x: S.b.x,
                  y: S.b.y - mr,
                  width: S.b.w,
                  height: S.b.h + mr,
                  rx: 14,
                  ry: 14,
                  fill: S.colour,
                  fillOpacity: 0.09,
                  stroke: S.colour,
                  strokeOpacity: 0.55,
                  strokeDasharray: "6 4"
                }
              ),
              S.label && /* @__PURE__ */ d.jsx("text", { className: "net-group-label", x: S.b.x + 12, y: S.b.y - mr + 15, fill: S.colour, children: Qr(S.label, 48) })
            ] }, S.key)),
            he.map((S) => {
              const C = g.get(S.a), I = g.get(S.b);
              if (!C || !I) return null;
              const U = Qm(S), B = `${s.nodes.get(S.a).name} and ${s.nodes.get(S.b).name}`;
              return /* @__PURE__ */ d.jsxs("g", { className: Z.length > 1 ? `net-edge net-rank-${Km(s, S, Z)}` : "net-edge", children: [
                /* @__PURE__ */ d.jsx("title", { children: `${B} share ${S.shared.join(", ")}` }),
                /* @__PURE__ */ d.jsx("line", { x1: C.x, y1: C.y, x2: I.x, y2: I.y }),
                U && /* @__PURE__ */ d.jsxs("g", { className: "net-edge-label", transform: `translate(${(C.x + I.x) / 2},${(C.y + I.y) / 2})`, children: [
                  /* @__PURE__ */ d.jsx("circle", { r: 10 }),
                  /* @__PURE__ */ d.jsx("text", { textAnchor: "middle", dy: "0.35em", children: U })
                ] })
              ] }, `${S.a}
${S.b}`);
            }),
            Pd.map((S) => {
              const C = ge(S.name), I = g.get(C), U = W.get(C);
              return !I || !U ? null : /* @__PURE__ */ d.jsx(
                Qg,
                {
                  node: S,
                  keys: Z,
                  at: I,
                  size: U,
                  isStart: C === s.start,
                  expanded: Yi(s, C),
                  expandable: Yl(s, C),
                  loading: L === C,
                  busy: L !== void 0,
                  onToggle: () => pt(S),
                  onPointerDown: (B) => {
                    B.stopPropagation(), We(B, "node", C);
                  },
                  onClickCapture: (B) => {
                    O.current && (O.current = !1, B.preventDefault(), B.stopPropagation());
                  }
                },
                C
              );
            })
          ] })
        }
      ),
      /* @__PURE__ */ d.jsx(
        ud,
        {
          zoom: H.k,
          onStep: (S) => nu(nd(H.k, S)),
          onActualSize: () => nu(1),
          onFit: Ce
        }
      )
    ] }),
    !w && /* @__PURE__ */ d.jsxs("p", { className: "muted small graph-hint", children: [
      "Boxes are joined where they share a “",
      Le(t),
      "” value. Click ",
      /* @__PURE__ */ d.jsx("b", { children: "+" }),
      " to add the items a box shares values with, ",
      /* @__PURE__ */ d.jsx("b", { children: "−" }),
      " to remove them. Item names link to the item; other values to every property with that value. Drag boxes to move them, or the background to pan. ",
      Ag,
      " Choosing a layout re-arranges every box (click it again to re-arrange after dragging)."
    ] })
  ] });
}
function Qg({
  node: e,
  keys: t,
  at: n,
  size: r,
  isStart: o,
  expanded: l,
  expandable: i,
  loading: s,
  busy: u,
  onToggle: a,
  onPointerDown: h,
  onClickCapture: g
}) {
  const y = (l || i) && !u, k = (p) => {
    (p.key === "Enter" || p.key === " ") && (p.preventDefault(), y && a());
  }, v = Qr(e.name);
  return /* @__PURE__ */ d.jsxs(
    "g",
    {
      className: o ? "net-node net-start" : "net-node",
      role: "group",
      "aria-label": e.name,
      transform: `translate(${n.x - r.w / 2},${n.y - r.h / 2})`,
      onPointerDown: h,
      onClickCapture: g,
      children: [
        /* @__PURE__ */ d.jsx("rect", { className: "net-box", width: r.w, height: r.h, rx: 8, ry: 8 }),
        /* @__PURE__ */ d.jsxs("a", { href: $e.item(e.name), className: "net-title", children: [
          v !== e.name && /* @__PURE__ */ d.jsx("title", { children: e.name }),
          /* @__PURE__ */ d.jsx("text", { x: Zi, y: Gn + 15, children: v })
        ] }),
        e.values.map((p, x) => {
          const f = Qr(p.value), c = new Set(e.values.map((m) => (m.key ?? "").toLowerCase())).size > 1;
          return /* @__PURE__ */ d.jsxs(
            "a",
            {
              href: p.isItem ? $e.item(p.value) : $e.value(p.value),
              className: t.length > 1 ? `net-value-link net-rank-${wd(t, p.key)}` : "net-value-link",
              children: [
                (f !== p.value || p.key && c) && /* @__PURE__ */ d.jsx("title", { children: p.key && c ? `${p.key}: ${p.value}` : p.value }),
                /* @__PURE__ */ d.jsx("text", { className: "net-value", x: Zi, y: Gn + 22 + Ed * x + 13, children: f })
              ]
            },
            x
          );
        }),
        /* @__PURE__ */ d.jsxs(
          "g",
          {
            className: y ? "net-toggle" : "net-toggle net-toggle-disabled",
            role: "button",
            tabIndex: 0,
            "aria-label": l ? `Collapse ${e.name}` : `Expand ${e.name}`,
            "aria-disabled": !y,
            "aria-expanded": l,
            transform: `translate(${r.w - 14},${Gn + 10})`,
            onPointerDown: (p) => p.stopPropagation(),
            onClick: () => y && a(),
            onKeyDown: k,
            children: [
              /* @__PURE__ */ d.jsx("title", { children: u && !s ? "Wait for the other box to finish loading" : l ? "Remove the boxes this added" : i ? "Add the items sharing a value with this one" : "Nothing new to add: every item sharing a value is already shown" }),
              /* @__PURE__ */ d.jsx("circle", { r: 9 }),
              /* @__PURE__ */ d.jsx("text", { textAnchor: "middle", dy: "0.35em", children: s ? "…" : l ? "−" : "+" })
            ]
          }
        )
      ]
    }
  );
}
function Kg({ name: e }) {
  const t = {
    organic: /* @__PURE__ */ d.jsxs(d.Fragment, { children: [
      /* @__PURE__ */ d.jsx("path", { d: "M4 5l5 2M9 7l3 5M9 7l-4 6" }),
      /* @__PURE__ */ d.jsx("circle", { cx: "3.5", cy: "4.5", r: "1.8" }),
      /* @__PURE__ */ d.jsx("circle", { cx: "9.5", cy: "7", r: "1.8" }),
      /* @__PURE__ */ d.jsx("circle", { cx: "12.5", cy: "12.5", r: "1.8" }),
      /* @__PURE__ */ d.jsx("circle", { cx: "4.5", cy: "13", r: "1.8" })
    ] }),
    layers: /* @__PURE__ */ d.jsxs(d.Fragment, { children: [
      /* @__PURE__ */ d.jsx("path", { d: "M8 4v3M8 7L3.5 11M8 7l4.5 4M8 7v4" }),
      /* @__PURE__ */ d.jsx("rect", { x: "6", y: "1.5", width: "4", height: "3", rx: "0.8" }),
      /* @__PURE__ */ d.jsx("rect", { x: "1", y: "11", width: "4", height: "3", rx: "0.8" }),
      /* @__PURE__ */ d.jsx("rect", { x: "6", y: "11", width: "4", height: "3", rx: "0.8" }),
      /* @__PURE__ */ d.jsx("rect", { x: "11", y: "11", width: "4", height: "3", rx: "0.8" })
    ] }),
    radial: /* @__PURE__ */ d.jsxs(d.Fragment, { children: [
      /* @__PURE__ */ d.jsx("circle", { cx: "8", cy: "8", r: "5.5", strokeDasharray: "2 2" }),
      /* @__PURE__ */ d.jsx("circle", { cx: "8", cy: "8", r: "1.8" }),
      /* @__PURE__ */ d.jsx("circle", { cx: "8", cy: "2.5", r: "1.4" }),
      /* @__PURE__ */ d.jsx("circle", { cx: "13", cy: "10.5", r: "1.4" }),
      /* @__PURE__ */ d.jsx("circle", { cx: "3", cy: "10.5", r: "1.4" })
    ] }),
    circle: /* @__PURE__ */ d.jsxs(d.Fragment, { children: [
      /* @__PURE__ */ d.jsx("path", { d: "M8 2.5L13.2 6.3M2.8 6.3L13.2 6.3M4.8 12.8L11.2 12.8M8 2.5L4.8 12.8" }),
      /* @__PURE__ */ d.jsx("circle", { cx: "8", cy: "2.5", r: "1.5" }),
      /* @__PURE__ */ d.jsx("circle", { cx: "13.2", cy: "6.3", r: "1.5" }),
      /* @__PURE__ */ d.jsx("circle", { cx: "11.2", cy: "12.8", r: "1.5" }),
      /* @__PURE__ */ d.jsx("circle", { cx: "4.8", cy: "12.8", r: "1.5" }),
      /* @__PURE__ */ d.jsx("circle", { cx: "2.8", cy: "6.3", r: "1.5" })
    ] }),
    groups: /* @__PURE__ */ d.jsxs(d.Fragment, { children: [
      /* @__PURE__ */ d.jsx("rect", { x: "0.8", y: "1.5", width: "7.4", height: "7.4", rx: "2.5", strokeDasharray: "2 1.5" }),
      /* @__PURE__ */ d.jsx("rect", { x: "8.2", y: "7.2", width: "7", height: "7.3", rx: "2.5", strokeDasharray: "2 1.5" }),
      /* @__PURE__ */ d.jsx("circle", { cx: "3.5", cy: "4.5", r: "1.2" }),
      /* @__PURE__ */ d.jsx("circle", { cx: "5.5", cy: "6.5", r: "1.2" }),
      /* @__PURE__ */ d.jsx("circle", { cx: "11", cy: "10", r: "1.2" }),
      /* @__PURE__ */ d.jsx("circle", { cx: "12.5", cy: "12", r: "1.2" })
    ] }),
    grid: /* @__PURE__ */ d.jsxs(d.Fragment, { children: [
      /* @__PURE__ */ d.jsx("rect", { x: "1", y: "1.5", width: "4", height: "3", rx: "0.8" }),
      /* @__PURE__ */ d.jsx("rect", { x: "6", y: "1.5", width: "4", height: "3", rx: "0.8" }),
      /* @__PURE__ */ d.jsx("rect", { x: "11", y: "1.5", width: "4", height: "3", rx: "0.8" }),
      /* @__PURE__ */ d.jsx("rect", { x: "1", y: "6.5", width: "4", height: "3", rx: "0.8" }),
      /* @__PURE__ */ d.jsx("rect", { x: "6", y: "6.5", width: "4", height: "3", rx: "0.8" }),
      /* @__PURE__ */ d.jsx("rect", { x: "11", y: "6.5", width: "4", height: "3", rx: "0.8" }),
      /* @__PURE__ */ d.jsx("rect", { x: "1", y: "11.5", width: "4", height: "3", rx: "0.8" }),
      /* @__PURE__ */ d.jsx("rect", { x: "6", y: "11.5", width: "4", height: "3", rx: "0.8" })
    ] })
  };
  return /* @__PURE__ */ d.jsx("svg", { width: "16", height: "16", viewBox: "0 0 16 16", fill: "none", stroke: "currentColor", strokeWidth: "1.2", "aria-hidden": "true", children: t[e] });
}
function Yg(e, t, n) {
  const r = /^#?\/auto\//.test(e), o = am(r ? e.replace(/^#?\/auto\//, "#/graph/") : e);
  if (o.page !== "graph" && o.page !== "network") return { kind: "none" };
  if (!o.item || !o.key) return { kind: "none" };
  if (!r) {
    const s = o.page === "network" ? { layout: o.layout, dimension: o.dimension } : {};
    return { kind: "page", view: o.page === "network" ? "network" : "hierarchy", item: o.item, key: o.key, categories: o.categories, ...s };
  }
  const l = n(o.key) ?? wm(t.edges(o.key), o.item), i = e.replace(/^#?\/auto\//, "");
  return { kind: "redirect", hash: `#/${l === "network" ? "network" : "graph"}/${i}`, view: l, key: o.key };
}
function Xg(e) {
  return `${e.item} › ${e.key.split(`
`).join(" + ")} (${e.view === "network" ? "network" : "hierarchy"})`;
}
function Zg({ data: e }) {
  const [t, n] = j.useState(window.location.hash);
  j.useEffect(() => {
    const l = () => n(window.location.hash);
    return window.addEventListener("hashchange", l), () => window.removeEventListener("hashchange", l);
  }, []);
  const r = Yg(t, e, km);
  if (j.useEffect(() => {
    r.kind === "redirect" && (ed(r.key, r.view), window.location.replace(r.hash)), r.kind === "page" && (document.title = Xg(r));
  }, [t]), r.kind === "none")
    return /* @__PURE__ */ d.jsxs(d.Fragment, { children: [
      /* @__PURE__ */ d.jsx("h1", { children: "Visualization" }),
      /* @__PURE__ */ d.jsx("p", { className: "empty", children: "Choose a key with the chart icon on an item’s page to see its links." })
    ] });
  if (r.kind === "redirect") return null;
  const o = e.keyName(r.key);
  return r.view === "network" ? /* @__PURE__ */ d.jsx(
    Gg,
    {
      item: r.item,
      keyName: o,
      categories: r.categories,
      layout: r.layout,
      dimension: r.dimension
    },
    `n${r.item}\0${o}\0${r.layout ?? ""}\0${r.dimension ?? ""}`
  ) : /* @__PURE__ */ d.jsx(Am, { item: r.item, keyName: o, categories: r.categories }, `g${r.item}\0${o}`);
}
const te = (e) => e.toLowerCase(), Jg = (e, t) => te(e) < te(t) ? -1 : te(e) > te(t) ? 1 : 0;
class qg {
  constructor(t) {
    Pt(this, "names", /* @__PURE__ */ new Map());
    Pt(this, "keys", /* @__PURE__ */ new Map());
    this.index = t, t.items.forEach(([n], r) => this.names.set(te(n), r));
    for (const n of t.keys) {
      const r = { name: n.name, path: n.path, values: /* @__PURE__ */ new Map(), holders: /* @__PURE__ */ new Map() };
      for (const [o, l] of n.rows) {
        r.values.set(o, l);
        for (const i of new Set(l.map(te)))
          r.holders.has(i) || r.holders.set(i, []), r.holders.get(i).push(o);
      }
      this.keys.set(te(n.name), r);
    }
  }
  // ----- pages -----
  /** The item's page, below the site root (null for a name that isn't an item). */
  itemPath(t) {
    const n = this.names.get(te(t.trim()));
    return n === void 0 ? null : this.index.items[n][1];
  }
  /** The key's listing page (null when the key isn't in the index). */
  keyPath(t) {
    var n;
    return ((n = this.keys.get(te(t.trim()))) == null ? void 0 : n.path) || null;
  }
  /** The value's listing page (null when it has none in the index). */
  valuePath(t) {
    return this.index.values[te(t.trim())] ?? null;
  }
  /** Whether the key is one the visualizations can draw. */
  hasKey(t) {
    const n = Re(t);
    return n.length > 0 && n.every((r) => this.keys.has(te(r)));
  }
  /** Every key the visualizations can draw, as the pages spell them, by name (what the key selector offers). */
  keyNames() {
    return [...this.keys.values()].map((t) => t.name).sort((t, n) => t.localeCompare(n, "en", { sensitivity: "base" }));
  }
  /** The key as the pages spell it (as given when it isn't in the index). */
  keyName(t) {
    const n = Re(t);
    return n.length ? n.map((r) => {
      var o;
      return ((o = this.keys.get(te(r))) == null ? void 0 : o.name) ?? r;
    }).join(`
`) : t;
  }
  /** The index's data for each key of `key` (one key, or several joined by newlines), in order; keys not in the index are left out. */
  keysOf(t) {
    return Re(t).flatMap((n) => this.keys.get(te(n)) ?? []);
  }
  // ----- the app's queries -----
  /** The item's stored name and how many properties it has (the Hierarchy page's root). */
  getItem(t) {
    const n = this.names.get(te(t.trim()));
    return n === void 0 ? null : { name: this.index.items[n][0], propertyCount: this.index.items[n][2] };
  }
  /** Whether the item has a Category among `categories` (none given: any item does). */
  allowed(t, n) {
    const r = new Set(n.map((o) => te(o.trim())).filter(Boolean));
    return r.size === 0 || this.index.items[t][3].some((o) => r.has(te(o)));
  }
  /**
   * `graph_children_in`: each value of the item's key (display order), as a child. With categories
   * only values that are items in them stay, and a child counts only such grandchildren.
   */
  graphChildren(t, n, r = []) {
    const o = this.names.get(te(t.trim())), l = this.keysOf(n);
    if (o === void 0 || l.length === 0) return [];
    const i = r.some((a) => a.trim()), s = [], u = /* @__PURE__ */ new Set();
    for (const a of l.flatMap((h) => h.values.get(o) ?? [])) {
      const h = this.names.get(te(a));
      if (i && (h === void 0 || !this.allowed(h, r))) continue;
      if (h === void 0) {
        u.add(te(a)) && s.push({ name: a, isItem: !1, childCount: 0, propertyCount: 0 });
        continue;
      }
      if (!u.add(te(this.index.items[h][0]))) continue;
      const g = l.flatMap((y) => y.values.get(h) ?? []).filter((y) => {
        if (!i) return !0;
        const k = this.names.get(te(y));
        return k !== void 0 && this.allowed(k, r);
      });
      s.push({ name: this.index.items[h][0], isItem: !0, childCount: g.length, propertyCount: this.index.items[h][2] });
    }
    return s;
  }
  /** The other items sharing a value of `key` with item `n`, by name (limited to the categories). */
  neighborIndexes(t, n, r) {
    const o = /* @__PURE__ */ new Set();
    for (const l of n)
      for (const i of l.values.get(t) ?? [])
        for (const s of n)
          for (const u of s.holders.get(te(i)) ?? [])
            u !== t && this.allowed(u, r) && o.add(u);
    return [...o].sort((l, i) => Jg(this.index.items[l][0], this.index.items[i][0]));
  }
  node(t, n, r) {
    return {
      name: this.index.items[t][0],
      values: n.flatMap(
        (o) => (o.values.get(t) ?? []).map((l) => ({ value: l, ...n.length > 1 ? { key: o.name } : {}, isItem: this.names.has(te(l)) }))
      ),
      neighbors: n.length ? this.neighborIndexes(t, n, r).map((o) => this.index.items[o][0]) : [],
      category: this.index.items[t][3][0] ?? null
    };
  }
  /** `network_node_in`: the item as a node of `key`, or null when there is no such item. */
  networkNode(t, n, r = []) {
    const o = this.names.get(te(t.trim()));
    return o === void 0 ? null : this.node(o, this.keysOf(n), r);
  }
  /** `network_neighbors_in`: the items sharing a value with `item`, by name, each as a node. */
  networkNeighbors(t, n, r = []) {
    const o = this.names.get(te(t.trim())), l = this.keysOf(n);
    return o === void 0 || l.length === 0 ? [] : this.neighborIndexes(o, l, r).map((i) => this.node(i, l, r));
  }
  /** Every link of the key (item → value), what `chooseView` judges the key's shape by. */
  edges(t) {
    const n = [];
    for (const r of this.keysOf(t))
      for (const [o, l] of r.values) for (const i of l) n.push({ from: this.index.items[o][0], to: i });
    return n;
  }
}
const bg = "../graph-data.js";
async function ey() {
  const e = document.getElementById("viz-root");
  if (e)
    try {
      const t = await import(
        /* @vite-ignore */
        new URL(bg, import.meta.url).href
      ), n = new qg(t.default);
      sm(n), e.textContent = "", Xf(e).render(/* @__PURE__ */ d.jsx(Zg, { data: n }));
    } catch (t) {
      e.textContent = `The visualization couldn’t be loaded: ${t}. (A boothlet has to be opened through a web server, not from a file.)`;
    }
}
ey();
