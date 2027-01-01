var Ad = Object.defineProperty;
var Ud = (e, t, n) => t in e ? Ad(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n;
var Tt = (e, t, n) => Ud(e, typeof t != "symbol" ? t + "" : t, n);
var Aa = { exports: {} }, il = {}, Ua = { exports: {} }, Q = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Zr = Symbol.for("react.element"), Bd = Symbol.for("react.portal"), Vd = Symbol.for("react.fragment"), Hd = Symbol.for("react.strict_mode"), Wd = Symbol.for("react.profiler"), Gd = Symbol.for("react.provider"), Qd = Symbol.for("react.context"), Kd = Symbol.for("react.forward_ref"), Yd = Symbol.for("react.suspense"), Xd = Symbol.for("react.memo"), Zd = Symbol.for("react.lazy"), cu = Symbol.iterator;
function Jd(e) {
  return e === null || typeof e != "object" ? null : (e = cu && e[cu] || e["@@iterator"], typeof e == "function" ? e : null);
}
var Ba = { isMounted: function() {
  return !1;
}, enqueueForceUpdate: function() {
}, enqueueReplaceState: function() {
}, enqueueSetState: function() {
} }, Va = Object.assign, Ha = {};
function nr(e, t, n) {
  this.props = e, this.context = t, this.refs = Ha, this.updater = n || Ba;
}
nr.prototype.isReactComponent = {};
nr.prototype.setState = function(e, t) {
  if (typeof e != "object" && typeof e != "function" && e != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
  this.updater.enqueueSetState(this, e, t, "setState");
};
nr.prototype.forceUpdate = function(e) {
  this.updater.enqueueForceUpdate(this, e, "forceUpdate");
};
function Wa() {
}
Wa.prototype = nr.prototype;
function rs(e, t, n) {
  this.props = e, this.context = t, this.refs = Ha, this.updater = n || Ba;
}
var os = rs.prototype = new Wa();
os.constructor = rs;
Va(os, nr.prototype);
os.isPureReactComponent = !0;
var fu = Array.isArray, Ga = Object.prototype.hasOwnProperty, ls = { current: null }, Qa = { key: !0, ref: !0, __self: !0, __source: !0 };
function Ka(e, t, n) {
  var r, o = {}, l = null, i = null;
  if (t != null) for (r in t.ref !== void 0 && (i = t.ref), t.key !== void 0 && (l = "" + t.key), t) Ga.call(t, r) && !Qa.hasOwnProperty(r) && (o[r] = t[r]);
  var s = arguments.length - 2;
  if (s === 1) o.children = n;
  else if (1 < s) {
    for (var u = Array(s), a = 0; a < s; a++) u[a] = arguments[a + 2];
    o.children = u;
  }
  if (e && e.defaultProps) for (r in s = e.defaultProps, s) o[r] === void 0 && (o[r] = s[r]);
  return { $$typeof: Zr, type: e, key: l, ref: i, props: o, _owner: ls.current };
}
function qd(e, t) {
  return { $$typeof: Zr, type: e.type, key: t, ref: e.ref, props: e.props, _owner: e._owner };
}
function is(e) {
  return typeof e == "object" && e !== null && e.$$typeof === Zr;
}
function bd(e) {
  var t = { "=": "=0", ":": "=2" };
  return "$" + e.replace(/[=:]/g, function(n) {
    return t[n];
  });
}
var du = /\/+/g;
function Cl(e, t) {
  return typeof e == "object" && e !== null && e.key != null ? bd("" + e.key) : t.toString(36);
}
function So(e, t, n, r, o) {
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
        case Zr:
        case Bd:
          i = !0;
      }
  }
  if (i) return i = e, o = o(i), e = r === "" ? "." + Cl(i, 0) : r, fu(o) ? (n = "", e != null && (n = e.replace(du, "$&/") + "/"), So(o, t, n, "", function(a) {
    return a;
  })) : o != null && (is(o) && (o = qd(o, n + (!o.key || i && i.key === o.key ? "" : ("" + o.key).replace(du, "$&/") + "/") + e)), t.push(o)), 1;
  if (i = 0, r = r === "" ? "." : r + ":", fu(e)) for (var s = 0; s < e.length; s++) {
    l = e[s];
    var u = r + Cl(l, s);
    i += So(l, t, n, u, o);
  }
  else if (u = Jd(e), typeof u == "function") for (e = u.call(e), s = 0; !(l = e.next()).done; ) l = l.value, u = r + Cl(l, s++), i += So(l, t, n, u, o);
  else if (l === "object") throw t = String(e), Error("Objects are not valid as a React child (found: " + (t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t) + "). If you meant to render a collection of children, use an array instead.");
  return i;
}
function no(e, t, n) {
  if (e == null) return e;
  var r = [], o = 0;
  return So(e, r, "", "", function(l) {
    return t.call(n, l, o++);
  }), r;
}
function ep(e) {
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
var We = { current: null }, Eo = { transition: null }, tp = { ReactCurrentDispatcher: We, ReactCurrentBatchConfig: Eo, ReactCurrentOwner: ls };
function Ya() {
  throw Error("act(...) is not supported in production builds of React.");
}
Q.Children = { map: no, forEach: function(e, t, n) {
  no(e, function() {
    t.apply(this, arguments);
  }, n);
}, count: function(e) {
  var t = 0;
  return no(e, function() {
    t++;
  }), t;
}, toArray: function(e) {
  return no(e, function(t) {
    return t;
  }) || [];
}, only: function(e) {
  if (!is(e)) throw Error("React.Children.only expected to receive a single React element child.");
  return e;
} };
Q.Component = nr;
Q.Fragment = Vd;
Q.Profiler = Wd;
Q.PureComponent = rs;
Q.StrictMode = Hd;
Q.Suspense = Yd;
Q.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = tp;
Q.act = Ya;
Q.cloneElement = function(e, t, n) {
  if (e == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + e + ".");
  var r = Va({}, e.props), o = e.key, l = e.ref, i = e._owner;
  if (t != null) {
    if (t.ref !== void 0 && (l = t.ref, i = ls.current), t.key !== void 0 && (o = "" + t.key), e.type && e.type.defaultProps) var s = e.type.defaultProps;
    for (u in t) Ga.call(t, u) && !Qa.hasOwnProperty(u) && (r[u] = t[u] === void 0 && s !== void 0 ? s[u] : t[u]);
  }
  var u = arguments.length - 2;
  if (u === 1) r.children = n;
  else if (1 < u) {
    s = Array(u);
    for (var a = 0; a < u; a++) s[a] = arguments[a + 2];
    r.children = s;
  }
  return { $$typeof: Zr, type: e.type, key: o, ref: l, props: r, _owner: i };
};
Q.createContext = function(e) {
  return e = { $$typeof: Qd, _currentValue: e, _currentValue2: e, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, e.Provider = { $$typeof: Gd, _context: e }, e.Consumer = e;
};
Q.createElement = Ka;
Q.createFactory = function(e) {
  var t = Ka.bind(null, e);
  return t.type = e, t;
};
Q.createRef = function() {
  return { current: null };
};
Q.forwardRef = function(e) {
  return { $$typeof: Kd, render: e };
};
Q.isValidElement = is;
Q.lazy = function(e) {
  return { $$typeof: Zd, _payload: { _status: -1, _result: e }, _init: ep };
};
Q.memo = function(e, t) {
  return { $$typeof: Xd, type: e, compare: t === void 0 ? null : t };
};
Q.startTransition = function(e) {
  var t = Eo.transition;
  Eo.transition = {};
  try {
    e();
  } finally {
    Eo.transition = t;
  }
};
Q.unstable_act = Ya;
Q.useCallback = function(e, t) {
  return We.current.useCallback(e, t);
};
Q.useContext = function(e) {
  return We.current.useContext(e);
};
Q.useDebugValue = function() {
};
Q.useDeferredValue = function(e) {
  return We.current.useDeferredValue(e);
};
Q.useEffect = function(e, t) {
  return We.current.useEffect(e, t);
};
Q.useId = function() {
  return We.current.useId();
};
Q.useImperativeHandle = function(e, t, n) {
  return We.current.useImperativeHandle(e, t, n);
};
Q.useInsertionEffect = function(e, t) {
  return We.current.useInsertionEffect(e, t);
};
Q.useLayoutEffect = function(e, t) {
  return We.current.useLayoutEffect(e, t);
};
Q.useMemo = function(e, t) {
  return We.current.useMemo(e, t);
};
Q.useReducer = function(e, t, n) {
  return We.current.useReducer(e, t, n);
};
Q.useRef = function(e) {
  return We.current.useRef(e);
};
Q.useState = function(e) {
  return We.current.useState(e);
};
Q.useSyncExternalStore = function(e, t, n) {
  return We.current.useSyncExternalStore(e, t, n);
};
Q.useTransition = function() {
  return We.current.useTransition();
};
Q.version = "18.3.1";
Ua.exports = Q;
var j = Ua.exports;
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var np = j, rp = Symbol.for("react.element"), op = Symbol.for("react.fragment"), lp = Object.prototype.hasOwnProperty, ip = np.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, sp = { key: !0, ref: !0, __self: !0, __source: !0 };
function Xa(e, t, n) {
  var r, o = {}, l = null, i = null;
  n !== void 0 && (l = "" + n), t.key !== void 0 && (l = "" + t.key), t.ref !== void 0 && (i = t.ref);
  for (r in t) lp.call(t, r) && !sp.hasOwnProperty(r) && (o[r] = t[r]);
  if (e && e.defaultProps) for (r in t = e.defaultProps, t) o[r] === void 0 && (o[r] = t[r]);
  return { $$typeof: rp, type: e, key: l, ref: i, props: o, _owner: ip.current };
}
il.Fragment = op;
il.jsx = Xa;
il.jsxs = Xa;
Aa.exports = il;
var d = Aa.exports, Za = { exports: {} }, it = {}, Ja = { exports: {} }, qa = {};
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
  function t(L, D) {
    var U = L.length;
    L.push(D);
    e: for (; 0 < U; ) {
      var H = U - 1 >>> 1, W = L[H];
      if (0 < o(W, D)) L[H] = D, L[U] = W, U = H;
      else break e;
    }
  }
  function n(L) {
    return L.length === 0 ? null : L[0];
  }
  function r(L) {
    if (L.length === 0) return null;
    var D = L[0], U = L.pop();
    if (U !== D) {
      L[0] = U;
      e: for (var H = 0, W = L.length, Ae = W >>> 1; H < Ae; ) {
        var he = 2 * (H + 1) - 1, Ke = L[he], O = he + 1, X = L[O];
        if (0 > o(Ke, U)) O < W && 0 > o(X, Ke) ? (L[H] = X, L[O] = U, H = O) : (L[H] = Ke, L[he] = U, H = he);
        else if (O < W && 0 > o(X, U)) L[H] = X, L[O] = U, H = O;
        else break e;
      }
    }
    return D;
  }
  function o(L, D) {
    var U = L.sortIndex - D.sortIndex;
    return U !== 0 ? U : L.id - D.id;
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
  function m(L) {
    for (var D = n(a); D !== null; ) {
      if (D.callback === null) r(a);
      else if (D.startTime <= L) r(a), D.sortIndex = D.expirationTime, t(u, D);
      else break;
      D = n(a);
    }
  }
  function w(L) {
    if (p = !1, m(L), !v) if (n(u) !== null) v = !0, De(C);
    else {
      var D = n(a);
      D !== null && fe(w, D.startTime - L);
    }
  }
  function C(L, D) {
    v = !1, p && (p = !1, f(P), P = -1), k = !0;
    var U = y;
    try {
      for (m(D), g = n(u); g !== null && (!(g.expirationTime > D) || L && !q()); ) {
        var H = g.callback;
        if (typeof H == "function") {
          g.callback = null, y = g.priorityLevel;
          var W = H(g.expirationTime <= D);
          D = e.unstable_now(), typeof W == "function" ? g.callback = W : g === n(u) && r(u), m(D);
        } else r(u);
        g = n(u);
      }
      if (g !== null) var Ae = !0;
      else {
        var he = n(a);
        he !== null && fe(w, he.startTime - D), Ae = !1;
      }
      return Ae;
    } finally {
      g = null, y = U, k = !1;
    }
  }
  var _ = !1, z = null, P = -1, B = 5, $ = -1;
  function q() {
    return !(e.unstable_now() - $ < B);
  }
  function ze() {
    if (z !== null) {
      var L = e.unstable_now();
      $ = L;
      var D = !0;
      try {
        D = z(!0, L);
      } finally {
        D ? ae() : (_ = !1, z = null);
      }
    } else _ = !1;
  }
  var ae;
  if (typeof c == "function") ae = function() {
    c(ze);
  };
  else if (typeof MessageChannel < "u") {
    var Et = new MessageChannel(), Qe = Et.port2;
    Et.port1.onmessage = ze, ae = function() {
      Qe.postMessage(null);
    };
  } else ae = function() {
    x(ze, 0);
  };
  function De(L) {
    z = L, _ || (_ = !0, ae());
  }
  function fe(L, D) {
    P = x(function() {
      L(e.unstable_now());
    }, D);
  }
  e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(L) {
    L.callback = null;
  }, e.unstable_continueExecution = function() {
    v || k || (v = !0, De(C));
  }, e.unstable_forceFrameRate = function(L) {
    0 > L || 125 < L ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : B = 0 < L ? Math.floor(1e3 / L) : 5;
  }, e.unstable_getCurrentPriorityLevel = function() {
    return y;
  }, e.unstable_getFirstCallbackNode = function() {
    return n(u);
  }, e.unstable_next = function(L) {
    switch (y) {
      case 1:
      case 2:
      case 3:
        var D = 3;
        break;
      default:
        D = y;
    }
    var U = y;
    y = D;
    try {
      return L();
    } finally {
      y = U;
    }
  }, e.unstable_pauseExecution = function() {
  }, e.unstable_requestPaint = function() {
  }, e.unstable_runWithPriority = function(L, D) {
    switch (L) {
      case 1:
      case 2:
      case 3:
      case 4:
      case 5:
        break;
      default:
        L = 3;
    }
    var U = y;
    y = L;
    try {
      return D();
    } finally {
      y = U;
    }
  }, e.unstable_scheduleCallback = function(L, D, U) {
    var H = e.unstable_now();
    switch (typeof U == "object" && U !== null ? (U = U.delay, U = typeof U == "number" && 0 < U ? H + U : H) : U = H, L) {
      case 1:
        var W = -1;
        break;
      case 2:
        W = 250;
        break;
      case 5:
        W = 1073741823;
        break;
      case 4:
        W = 1e4;
        break;
      default:
        W = 5e3;
    }
    return W = U + W, L = { id: h++, callback: D, priorityLevel: L, startTime: U, expirationTime: W, sortIndex: -1 }, U > H ? (L.sortIndex = U, t(a, L), n(u) === null && L === n(a) && (p ? (f(P), P = -1) : p = !0, fe(w, U - H))) : (L.sortIndex = W, t(u, L), v || k || (v = !0, De(C))), L;
  }, e.unstable_shouldYield = q, e.unstable_wrapCallback = function(L) {
    var D = y;
    return function() {
      var U = y;
      y = D;
      try {
        return L.apply(this, arguments);
      } finally {
        y = U;
      }
    };
  };
})(qa);
Ja.exports = qa;
var up = Ja.exports;
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var ap = j, lt = up;
function M(e) {
  for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
  return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
}
var ba = /* @__PURE__ */ new Set(), Tr = {};
function Mn(e, t) {
  Xn(e, t), Xn(e + "Capture", t);
}
function Xn(e, t) {
  for (Tr[e] = t, e = 0; e < t.length; e++) ba.add(t[e]);
}
var At = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), oi = Object.prototype.hasOwnProperty, cp = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, pu = {}, hu = {};
function fp(e) {
  return oi.call(hu, e) ? !0 : oi.call(pu, e) ? !1 : cp.test(e) ? hu[e] = !0 : (pu[e] = !0, !1);
}
function dp(e, t, n, r) {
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
function pp(e, t, n, r) {
  if (t === null || typeof t > "u" || dp(e, t, n, r)) return !0;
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
function Ge(e, t, n, r, o, l, i) {
  this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = r, this.attributeNamespace = o, this.mustUseProperty = n, this.propertyName = e, this.type = t, this.sanitizeURL = l, this.removeEmptyString = i;
}
var Ne = {};
"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
  Ne[e] = new Ge(e, 0, !1, e, null, !1, !1);
});
[["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(e) {
  var t = e[0];
  Ne[t] = new Ge(t, 1, !1, e[1], null, !1, !1);
});
["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
  Ne[e] = new Ge(e, 2, !1, e.toLowerCase(), null, !1, !1);
});
["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
  Ne[e] = new Ge(e, 2, !1, e, null, !1, !1);
});
"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
  Ne[e] = new Ge(e, 3, !1, e.toLowerCase(), null, !1, !1);
});
["checked", "multiple", "muted", "selected"].forEach(function(e) {
  Ne[e] = new Ge(e, 3, !0, e, null, !1, !1);
});
["capture", "download"].forEach(function(e) {
  Ne[e] = new Ge(e, 4, !1, e, null, !1, !1);
});
["cols", "rows", "size", "span"].forEach(function(e) {
  Ne[e] = new Ge(e, 6, !1, e, null, !1, !1);
});
["rowSpan", "start"].forEach(function(e) {
  Ne[e] = new Ge(e, 5, !1, e.toLowerCase(), null, !1, !1);
});
var ss = /[\-:]([a-z])/g;
function us(e) {
  return e[1].toUpperCase();
}
"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
  var t = e.replace(
    ss,
    us
  );
  Ne[t] = new Ge(t, 1, !1, e, null, !1, !1);
});
"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
  var t = e.replace(ss, us);
  Ne[t] = new Ge(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
});
["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
  var t = e.replace(ss, us);
  Ne[t] = new Ge(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
});
["tabIndex", "crossOrigin"].forEach(function(e) {
  Ne[e] = new Ge(e, 1, !1, e.toLowerCase(), null, !1, !1);
});
Ne.xlinkHref = new Ge("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1);
["src", "href", "action", "formAction"].forEach(function(e) {
  Ne[e] = new Ge(e, 1, !1, e.toLowerCase(), null, !0, !0);
});
function as(e, t, n, r) {
  var o = Ne.hasOwnProperty(t) ? Ne[t] : null;
  (o !== null ? o.type !== 0 : r || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (pp(t, n, o, r) && (n = null), r || o === null ? fp(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : o.mustUseProperty ? e[o.propertyName] = n === null ? o.type === 3 ? !1 : "" : n : (t = o.attributeName, r = o.attributeNamespace, n === null ? e.removeAttribute(t) : (o = o.type, n = o === 3 || o === 4 && n === !0 ? "" : "" + n, r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))));
}
var Ht = ap.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, ro = Symbol.for("react.element"), Ln = Symbol.for("react.portal"), Pn = Symbol.for("react.fragment"), cs = Symbol.for("react.strict_mode"), li = Symbol.for("react.profiler"), ec = Symbol.for("react.provider"), tc = Symbol.for("react.context"), fs = Symbol.for("react.forward_ref"), ii = Symbol.for("react.suspense"), si = Symbol.for("react.suspense_list"), ds = Symbol.for("react.memo"), Qt = Symbol.for("react.lazy"), nc = Symbol.for("react.offscreen"), mu = Symbol.iterator;
function lr(e) {
  return e === null || typeof e != "object" ? null : (e = mu && e[mu] || e["@@iterator"], typeof e == "function" ? e : null);
}
var ue = Object.assign, jl;
function hr(e) {
  if (jl === void 0) try {
    throw Error();
  } catch (n) {
    var t = n.stack.trim().match(/\n( *(at )?)/);
    jl = t && t[1] || "";
  }
  return `
` + jl + e;
}
var Ml = !1;
function _l(e, t) {
  if (!e || Ml) return "";
  Ml = !0;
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
    Ml = !1, Error.prepareStackTrace = n;
  }
  return (e = e ? e.displayName || e.name : "") ? hr(e) : "";
}
function hp(e) {
  switch (e.tag) {
    case 5:
      return hr(e.type);
    case 16:
      return hr("Lazy");
    case 13:
      return hr("Suspense");
    case 19:
      return hr("SuspenseList");
    case 0:
    case 2:
    case 15:
      return e = _l(e.type, !1), e;
    case 11:
      return e = _l(e.type.render, !1), e;
    case 1:
      return e = _l(e.type, !0), e;
    default:
      return "";
  }
}
function ui(e) {
  if (e == null) return null;
  if (typeof e == "function") return e.displayName || e.name || null;
  if (typeof e == "string") return e;
  switch (e) {
    case Pn:
      return "Fragment";
    case Ln:
      return "Portal";
    case li:
      return "Profiler";
    case cs:
      return "StrictMode";
    case ii:
      return "Suspense";
    case si:
      return "SuspenseList";
  }
  if (typeof e == "object") switch (e.$$typeof) {
    case tc:
      return (e.displayName || "Context") + ".Consumer";
    case ec:
      return (e._context.displayName || "Context") + ".Provider";
    case fs:
      var t = e.render;
      return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
    case ds:
      return t = e.displayName || null, t !== null ? t : ui(e.type) || "Memo";
    case Qt:
      t = e._payload, e = e._init;
      try {
        return ui(e(t));
      } catch {
      }
  }
  return null;
}
function mp(e) {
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
      return ui(t);
    case 8:
      return t === cs ? "StrictMode" : "Mode";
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
function un(e) {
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
function rc(e) {
  var t = e.type;
  return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
}
function gp(e) {
  var t = rc(e) ? "checked" : "value", n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t), r = "" + e[t];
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
function oo(e) {
  e._valueTracker || (e._valueTracker = gp(e));
}
function oc(e) {
  if (!e) return !1;
  var t = e._valueTracker;
  if (!t) return !0;
  var n = t.getValue(), r = "";
  return e && (r = rc(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== n ? (t.setValue(e), !0) : !1;
}
function Io(e) {
  if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
  try {
    return e.activeElement || e.body;
  } catch {
    return e.body;
  }
}
function ai(e, t) {
  var n = t.checked;
  return ue({}, t, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: n ?? e._wrapperState.initialChecked });
}
function gu(e, t) {
  var n = t.defaultValue == null ? "" : t.defaultValue, r = t.checked != null ? t.checked : t.defaultChecked;
  n = un(t.value != null ? t.value : n), e._wrapperState = { initialChecked: r, initialValue: n, controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null };
}
function lc(e, t) {
  t = t.checked, t != null && as(e, "checked", t, !1);
}
function ci(e, t) {
  lc(e, t);
  var n = un(t.value), r = t.type;
  if (n != null) r === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
  else if (r === "submit" || r === "reset") {
    e.removeAttribute("value");
    return;
  }
  t.hasOwnProperty("value") ? fi(e, t.type, n) : t.hasOwnProperty("defaultValue") && fi(e, t.type, un(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked);
}
function yu(e, t, n) {
  if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
    var r = t.type;
    if (!(r !== "submit" && r !== "reset" || t.value !== void 0 && t.value !== null)) return;
    t = "" + e._wrapperState.initialValue, n || t === e.value || (e.value = t), e.defaultValue = t;
  }
  n = e.name, n !== "" && (e.name = ""), e.defaultChecked = !!e._wrapperState.initialChecked, n !== "" && (e.name = n);
}
function fi(e, t, n) {
  (t !== "number" || Io(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
}
var mr = Array.isArray;
function Vn(e, t, n, r) {
  if (e = e.options, t) {
    t = {};
    for (var o = 0; o < n.length; o++) t["$" + n[o]] = !0;
    for (n = 0; n < e.length; n++) o = t.hasOwnProperty("$" + e[n].value), e[n].selected !== o && (e[n].selected = o), o && r && (e[n].defaultSelected = !0);
  } else {
    for (n = "" + un(n), t = null, o = 0; o < e.length; o++) {
      if (e[o].value === n) {
        e[o].selected = !0, r && (e[o].defaultSelected = !0);
        return;
      }
      t !== null || e[o].disabled || (t = e[o]);
    }
    t !== null && (t.selected = !0);
  }
}
function di(e, t) {
  if (t.dangerouslySetInnerHTML != null) throw Error(M(91));
  return ue({}, t, { value: void 0, defaultValue: void 0, children: "" + e._wrapperState.initialValue });
}
function vu(e, t) {
  var n = t.value;
  if (n == null) {
    if (n = t.children, t = t.defaultValue, n != null) {
      if (t != null) throw Error(M(92));
      if (mr(n)) {
        if (1 < n.length) throw Error(M(93));
        n = n[0];
      }
      t = n;
    }
    t == null && (t = ""), n = t;
  }
  e._wrapperState = { initialValue: un(n) };
}
function ic(e, t) {
  var n = un(t.value), r = un(t.defaultValue);
  n != null && (n = "" + n, n !== e.value && (e.value = n), t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)), r != null && (e.defaultValue = "" + r);
}
function wu(e) {
  var t = e.textContent;
  t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t);
}
function sc(e) {
  switch (e) {
    case "svg":
      return "http://www.w3.org/2000/svg";
    case "math":
      return "http://www.w3.org/1998/Math/MathML";
    default:
      return "http://www.w3.org/1999/xhtml";
  }
}
function pi(e, t) {
  return e == null || e === "http://www.w3.org/1999/xhtml" ? sc(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e;
}
var lo, uc = function(e) {
  return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, n, r, o) {
    MSApp.execUnsafeLocalFunction(function() {
      return e(t, n, r, o);
    });
  } : e;
}(function(e, t) {
  if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e) e.innerHTML = t;
  else {
    for (lo = lo || document.createElement("div"), lo.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>", t = lo.firstChild; e.firstChild; ) e.removeChild(e.firstChild);
    for (; t.firstChild; ) e.appendChild(t.firstChild);
  }
});
function $r(e, t) {
  if (t) {
    var n = e.firstChild;
    if (n && n === e.lastChild && n.nodeType === 3) {
      n.nodeValue = t;
      return;
    }
  }
  e.textContent = t;
}
var wr = {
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
}, yp = ["Webkit", "ms", "Moz", "O"];
Object.keys(wr).forEach(function(e) {
  yp.forEach(function(t) {
    t = t + e.charAt(0).toUpperCase() + e.substring(1), wr[t] = wr[e];
  });
});
function ac(e, t, n) {
  return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || wr.hasOwnProperty(e) && wr[e] ? ("" + t).trim() : t + "px";
}
function cc(e, t) {
  e = e.style;
  for (var n in t) if (t.hasOwnProperty(n)) {
    var r = n.indexOf("--") === 0, o = ac(n, t[n], r);
    n === "float" && (n = "cssFloat"), r ? e.setProperty(n, o) : e[n] = o;
  }
}
var vp = ue({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
function hi(e, t) {
  if (t) {
    if (vp[e] && (t.children != null || t.dangerouslySetInnerHTML != null)) throw Error(M(137, e));
    if (t.dangerouslySetInnerHTML != null) {
      if (t.children != null) throw Error(M(60));
      if (typeof t.dangerouslySetInnerHTML != "object" || !("__html" in t.dangerouslySetInnerHTML)) throw Error(M(61));
    }
    if (t.style != null && typeof t.style != "object") throw Error(M(62));
  }
}
function mi(e, t) {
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
var gi = null;
function ps(e) {
  return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
}
var yi = null, Hn = null, Wn = null;
function xu(e) {
  if (e = br(e)) {
    if (typeof yi != "function") throw Error(M(280));
    var t = e.stateNode;
    t && (t = fl(t), yi(e.stateNode, e.type, t));
  }
}
function fc(e) {
  Hn ? Wn ? Wn.push(e) : Wn = [e] : Hn = e;
}
function dc() {
  if (Hn) {
    var e = Hn, t = Wn;
    if (Wn = Hn = null, xu(e), t) for (e = 0; e < t.length; e++) xu(t[e]);
  }
}
function pc(e, t) {
  return e(t);
}
function hc() {
}
var Nl = !1;
function mc(e, t, n) {
  if (Nl) return e(t, n);
  Nl = !0;
  try {
    return pc(e, t, n);
  } finally {
    Nl = !1, (Hn !== null || Wn !== null) && (hc(), dc());
  }
}
function Rr(e, t) {
  var n = e.stateNode;
  if (n === null) return null;
  var r = fl(n);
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
var vi = !1;
if (At) try {
  var ir = {};
  Object.defineProperty(ir, "passive", { get: function() {
    vi = !0;
  } }), window.addEventListener("test", ir, ir), window.removeEventListener("test", ir, ir);
} catch {
  vi = !1;
}
function wp(e, t, n, r, o, l, i, s, u) {
  var a = Array.prototype.slice.call(arguments, 3);
  try {
    t.apply(n, a);
  } catch (h) {
    this.onError(h);
  }
}
var xr = !1, Oo = null, Fo = !1, wi = null, xp = { onError: function(e) {
  xr = !0, Oo = e;
} };
function kp(e, t, n, r, o, l, i, s, u) {
  xr = !1, Oo = null, wp.apply(xp, arguments);
}
function Sp(e, t, n, r, o, l, i, s, u) {
  if (kp.apply(this, arguments), xr) {
    if (xr) {
      var a = Oo;
      xr = !1, Oo = null;
    } else throw Error(M(198));
    Fo || (Fo = !0, wi = a);
  }
}
function _n(e) {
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
function gc(e) {
  if (e.tag === 13) {
    var t = e.memoizedState;
    if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
  }
  return null;
}
function ku(e) {
  if (_n(e) !== e) throw Error(M(188));
}
function Ep(e) {
  var t = e.alternate;
  if (!t) {
    if (t = _n(e), t === null) throw Error(M(188));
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
        if (l === n) return ku(o), e;
        if (l === r) return ku(o), t;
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
function yc(e) {
  return e = Ep(e), e !== null ? vc(e) : null;
}
function vc(e) {
  if (e.tag === 5 || e.tag === 6) return e;
  for (e = e.child; e !== null; ) {
    var t = vc(e);
    if (t !== null) return t;
    e = e.sibling;
  }
  return null;
}
var wc = lt.unstable_scheduleCallback, Su = lt.unstable_cancelCallback, Cp = lt.unstable_shouldYield, jp = lt.unstable_requestPaint, pe = lt.unstable_now, Mp = lt.unstable_getCurrentPriorityLevel, hs = lt.unstable_ImmediatePriority, xc = lt.unstable_UserBlockingPriority, Do = lt.unstable_NormalPriority, _p = lt.unstable_LowPriority, kc = lt.unstable_IdlePriority, sl = null, _t = null;
function Np(e) {
  if (_t && typeof _t.onCommitFiberRoot == "function") try {
    _t.onCommitFiberRoot(sl, e, void 0, (e.current.flags & 128) === 128);
  } catch {
  }
}
var xt = Math.clz32 ? Math.clz32 : Pp, zp = Math.log, Lp = Math.LN2;
function Pp(e) {
  return e >>>= 0, e === 0 ? 32 : 31 - (zp(e) / Lp | 0) | 0;
}
var io = 64, so = 4194304;
function gr(e) {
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
function Ao(e, t) {
  var n = e.pendingLanes;
  if (n === 0) return 0;
  var r = 0, o = e.suspendedLanes, l = e.pingedLanes, i = n & 268435455;
  if (i !== 0) {
    var s = i & ~o;
    s !== 0 ? r = gr(s) : (l &= i, l !== 0 && (r = gr(l)));
  } else i = n & ~o, i !== 0 ? r = gr(i) : l !== 0 && (r = gr(l));
  if (r === 0) return 0;
  if (t !== 0 && t !== r && !(t & o) && (o = r & -r, l = t & -t, o >= l || o === 16 && (l & 4194240) !== 0)) return t;
  if (r & 4 && (r |= n & 16), t = e.entangledLanes, t !== 0) for (e = e.entanglements, t &= r; 0 < t; ) n = 31 - xt(t), o = 1 << n, r |= e[n], t &= ~o;
  return r;
}
function Tp(e, t) {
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
function $p(e, t) {
  for (var n = e.suspendedLanes, r = e.pingedLanes, o = e.expirationTimes, l = e.pendingLanes; 0 < l; ) {
    var i = 31 - xt(l), s = 1 << i, u = o[i];
    u === -1 ? (!(s & n) || s & r) && (o[i] = Tp(s, t)) : u <= t && (e.expiredLanes |= s), l &= ~s;
  }
}
function xi(e) {
  return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
}
function Sc() {
  var e = io;
  return io <<= 1, !(io & 4194240) && (io = 64), e;
}
function zl(e) {
  for (var t = [], n = 0; 31 > n; n++) t.push(e);
  return t;
}
function Jr(e, t, n) {
  e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - xt(t), e[t] = n;
}
function Rp(e, t) {
  var n = e.pendingLanes & ~t;
  e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
  var r = e.eventTimes;
  for (e = e.expirationTimes; 0 < n; ) {
    var o = 31 - xt(n), l = 1 << o;
    t[o] = 0, r[o] = -1, e[o] = -1, n &= ~l;
  }
}
function ms(e, t) {
  var n = e.entangledLanes |= t;
  for (e = e.entanglements; n; ) {
    var r = 31 - xt(n), o = 1 << r;
    o & t | e[r] & t && (e[r] |= t), n &= ~o;
  }
}
var J = 0;
function Ec(e) {
  return e &= -e, 1 < e ? 4 < e ? e & 268435455 ? 16 : 536870912 : 4 : 1;
}
var Cc, gs, jc, Mc, _c, ki = !1, uo = [], bt = null, en = null, tn = null, Ir = /* @__PURE__ */ new Map(), Or = /* @__PURE__ */ new Map(), Yt = [], Ip = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
function Eu(e, t) {
  switch (e) {
    case "focusin":
    case "focusout":
      bt = null;
      break;
    case "dragenter":
    case "dragleave":
      en = null;
      break;
    case "mouseover":
    case "mouseout":
      tn = null;
      break;
    case "pointerover":
    case "pointerout":
      Ir.delete(t.pointerId);
      break;
    case "gotpointercapture":
    case "lostpointercapture":
      Or.delete(t.pointerId);
  }
}
function sr(e, t, n, r, o, l) {
  return e === null || e.nativeEvent !== l ? (e = { blockedOn: t, domEventName: n, eventSystemFlags: r, nativeEvent: l, targetContainers: [o] }, t !== null && (t = br(t), t !== null && gs(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, o !== null && t.indexOf(o) === -1 && t.push(o), e);
}
function Op(e, t, n, r, o) {
  switch (t) {
    case "focusin":
      return bt = sr(bt, e, t, n, r, o), !0;
    case "dragenter":
      return en = sr(en, e, t, n, r, o), !0;
    case "mouseover":
      return tn = sr(tn, e, t, n, r, o), !0;
    case "pointerover":
      var l = o.pointerId;
      return Ir.set(l, sr(Ir.get(l) || null, e, t, n, r, o)), !0;
    case "gotpointercapture":
      return l = o.pointerId, Or.set(l, sr(Or.get(l) || null, e, t, n, r, o)), !0;
  }
  return !1;
}
function Nc(e) {
  var t = gn(e.target);
  if (t !== null) {
    var n = _n(t);
    if (n !== null) {
      if (t = n.tag, t === 13) {
        if (t = gc(n), t !== null) {
          e.blockedOn = t, _c(e.priority, function() {
            jc(n);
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
function Co(e) {
  if (e.blockedOn !== null) return !1;
  for (var t = e.targetContainers; 0 < t.length; ) {
    var n = Si(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
    if (n === null) {
      n = e.nativeEvent;
      var r = new n.constructor(n.type, n);
      gi = r, n.target.dispatchEvent(r), gi = null;
    } else return t = br(n), t !== null && gs(t), e.blockedOn = n, !1;
    t.shift();
  }
  return !0;
}
function Cu(e, t, n) {
  Co(e) && n.delete(t);
}
function Fp() {
  ki = !1, bt !== null && Co(bt) && (bt = null), en !== null && Co(en) && (en = null), tn !== null && Co(tn) && (tn = null), Ir.forEach(Cu), Or.forEach(Cu);
}
function ur(e, t) {
  e.blockedOn === t && (e.blockedOn = null, ki || (ki = !0, lt.unstable_scheduleCallback(lt.unstable_NormalPriority, Fp)));
}
function Fr(e) {
  function t(o) {
    return ur(o, e);
  }
  if (0 < uo.length) {
    ur(uo[0], e);
    for (var n = 1; n < uo.length; n++) {
      var r = uo[n];
      r.blockedOn === e && (r.blockedOn = null);
    }
  }
  for (bt !== null && ur(bt, e), en !== null && ur(en, e), tn !== null && ur(tn, e), Ir.forEach(t), Or.forEach(t), n = 0; n < Yt.length; n++) r = Yt[n], r.blockedOn === e && (r.blockedOn = null);
  for (; 0 < Yt.length && (n = Yt[0], n.blockedOn === null); ) Nc(n), n.blockedOn === null && Yt.shift();
}
var Gn = Ht.ReactCurrentBatchConfig, Uo = !0;
function Dp(e, t, n, r) {
  var o = J, l = Gn.transition;
  Gn.transition = null;
  try {
    J = 1, ys(e, t, n, r);
  } finally {
    J = o, Gn.transition = l;
  }
}
function Ap(e, t, n, r) {
  var o = J, l = Gn.transition;
  Gn.transition = null;
  try {
    J = 4, ys(e, t, n, r);
  } finally {
    J = o, Gn.transition = l;
  }
}
function ys(e, t, n, r) {
  if (Uo) {
    var o = Si(e, t, n, r);
    if (o === null) Al(e, t, r, Bo, n), Eu(e, r);
    else if (Op(o, e, t, n, r)) r.stopPropagation();
    else if (Eu(e, r), t & 4 && -1 < Ip.indexOf(e)) {
      for (; o !== null; ) {
        var l = br(o);
        if (l !== null && Cc(l), l = Si(e, t, n, r), l === null && Al(e, t, r, Bo, n), l === o) break;
        o = l;
      }
      o !== null && r.stopPropagation();
    } else Al(e, t, r, null, n);
  }
}
var Bo = null;
function Si(e, t, n, r) {
  if (Bo = null, e = ps(r), e = gn(e), e !== null) if (t = _n(e), t === null) e = null;
  else if (n = t.tag, n === 13) {
    if (e = gc(t), e !== null) return e;
    e = null;
  } else if (n === 3) {
    if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
    e = null;
  } else t !== e && (e = null);
  return Bo = e, null;
}
function zc(e) {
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
      switch (Mp()) {
        case hs:
          return 1;
        case xc:
          return 4;
        case Do:
        case _p:
          return 16;
        case kc:
          return 536870912;
        default:
          return 16;
      }
    default:
      return 16;
  }
}
var Zt = null, vs = null, jo = null;
function Lc() {
  if (jo) return jo;
  var e, t = vs, n = t.length, r, o = "value" in Zt ? Zt.value : Zt.textContent, l = o.length;
  for (e = 0; e < n && t[e] === o[e]; e++) ;
  var i = n - e;
  for (r = 1; r <= i && t[n - r] === o[l - r]; r++) ;
  return jo = o.slice(e, 1 < r ? 1 - r : void 0);
}
function Mo(e) {
  var t = e.keyCode;
  return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
}
function ao() {
  return !0;
}
function ju() {
  return !1;
}
function st(e) {
  function t(n, r, o, l, i) {
    this._reactName = n, this._targetInst = o, this.type = r, this.nativeEvent = l, this.target = i, this.currentTarget = null;
    for (var s in e) e.hasOwnProperty(s) && (n = e[s], this[s] = n ? n(l) : l[s]);
    return this.isDefaultPrevented = (l.defaultPrevented != null ? l.defaultPrevented : l.returnValue === !1) ? ao : ju, this.isPropagationStopped = ju, this;
  }
  return ue(t.prototype, { preventDefault: function() {
    this.defaultPrevented = !0;
    var n = this.nativeEvent;
    n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = ao);
  }, stopPropagation: function() {
    var n = this.nativeEvent;
    n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = ao);
  }, persist: function() {
  }, isPersistent: ao }), t;
}
var rr = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e) {
  return e.timeStamp || Date.now();
}, defaultPrevented: 0, isTrusted: 0 }, ws = st(rr), qr = ue({}, rr, { view: 0, detail: 0 }), Up = st(qr), Ll, Pl, ar, ul = ue({}, qr, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: xs, button: 0, buttons: 0, relatedTarget: function(e) {
  return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
}, movementX: function(e) {
  return "movementX" in e ? e.movementX : (e !== ar && (ar && e.type === "mousemove" ? (Ll = e.screenX - ar.screenX, Pl = e.screenY - ar.screenY) : Pl = Ll = 0, ar = e), Ll);
}, movementY: function(e) {
  return "movementY" in e ? e.movementY : Pl;
} }), Mu = st(ul), Bp = ue({}, ul, { dataTransfer: 0 }), Vp = st(Bp), Hp = ue({}, qr, { relatedTarget: 0 }), Tl = st(Hp), Wp = ue({}, rr, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), Gp = st(Wp), Qp = ue({}, rr, { clipboardData: function(e) {
  return "clipboardData" in e ? e.clipboardData : window.clipboardData;
} }), Kp = st(Qp), Yp = ue({}, rr, { data: 0 }), _u = st(Yp), Xp = {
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
}, Zp = {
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
}, Jp = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
function qp(e) {
  var t = this.nativeEvent;
  return t.getModifierState ? t.getModifierState(e) : (e = Jp[e]) ? !!t[e] : !1;
}
function xs() {
  return qp;
}
var bp = ue({}, qr, { key: function(e) {
  if (e.key) {
    var t = Xp[e.key] || e.key;
    if (t !== "Unidentified") return t;
  }
  return e.type === "keypress" ? (e = Mo(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Zp[e.keyCode] || "Unidentified" : "";
}, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: xs, charCode: function(e) {
  return e.type === "keypress" ? Mo(e) : 0;
}, keyCode: function(e) {
  return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
}, which: function(e) {
  return e.type === "keypress" ? Mo(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
} }), eh = st(bp), th = ue({}, ul, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), Nu = st(th), nh = ue({}, qr, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: xs }), rh = st(nh), oh = ue({}, rr, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), lh = st(oh), ih = ue({}, ul, {
  deltaX: function(e) {
    return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
  },
  deltaY: function(e) {
    return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
  },
  deltaZ: 0,
  deltaMode: 0
}), sh = st(ih), uh = [9, 13, 27, 32], ks = At && "CompositionEvent" in window, kr = null;
At && "documentMode" in document && (kr = document.documentMode);
var ah = At && "TextEvent" in window && !kr, Pc = At && (!ks || kr && 8 < kr && 11 >= kr), zu = " ", Lu = !1;
function Tc(e, t) {
  switch (e) {
    case "keyup":
      return uh.indexOf(t.keyCode) !== -1;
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
function $c(e) {
  return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
}
var Tn = !1;
function ch(e, t) {
  switch (e) {
    case "compositionend":
      return $c(t);
    case "keypress":
      return t.which !== 32 ? null : (Lu = !0, zu);
    case "textInput":
      return e = t.data, e === zu && Lu ? null : e;
    default:
      return null;
  }
}
function fh(e, t) {
  if (Tn) return e === "compositionend" || !ks && Tc(e, t) ? (e = Lc(), jo = vs = Zt = null, Tn = !1, e) : null;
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
      return Pc && t.locale !== "ko" ? null : t.data;
    default:
      return null;
  }
}
var dh = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
function Pu(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return t === "input" ? !!dh[e.type] : t === "textarea";
}
function Rc(e, t, n, r) {
  fc(r), t = Vo(t, "onChange"), 0 < t.length && (n = new ws("onChange", "change", null, n, r), e.push({ event: n, listeners: t }));
}
var Sr = null, Dr = null;
function ph(e) {
  Gc(e, 0);
}
function al(e) {
  var t = In(e);
  if (oc(t)) return e;
}
function hh(e, t) {
  if (e === "change") return t;
}
var Ic = !1;
if (At) {
  var $l;
  if (At) {
    var Rl = "oninput" in document;
    if (!Rl) {
      var Tu = document.createElement("div");
      Tu.setAttribute("oninput", "return;"), Rl = typeof Tu.oninput == "function";
    }
    $l = Rl;
  } else $l = !1;
  Ic = $l && (!document.documentMode || 9 < document.documentMode);
}
function $u() {
  Sr && (Sr.detachEvent("onpropertychange", Oc), Dr = Sr = null);
}
function Oc(e) {
  if (e.propertyName === "value" && al(Dr)) {
    var t = [];
    Rc(t, Dr, e, ps(e)), mc(ph, t);
  }
}
function mh(e, t, n) {
  e === "focusin" ? ($u(), Sr = t, Dr = n, Sr.attachEvent("onpropertychange", Oc)) : e === "focusout" && $u();
}
function gh(e) {
  if (e === "selectionchange" || e === "keyup" || e === "keydown") return al(Dr);
}
function yh(e, t) {
  if (e === "click") return al(t);
}
function vh(e, t) {
  if (e === "input" || e === "change") return al(t);
}
function wh(e, t) {
  return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
}
var St = typeof Object.is == "function" ? Object.is : wh;
function Ar(e, t) {
  if (St(e, t)) return !0;
  if (typeof e != "object" || e === null || typeof t != "object" || t === null) return !1;
  var n = Object.keys(e), r = Object.keys(t);
  if (n.length !== r.length) return !1;
  for (r = 0; r < n.length; r++) {
    var o = n[r];
    if (!oi.call(t, o) || !St(e[o], t[o])) return !1;
  }
  return !0;
}
function Ru(e) {
  for (; e && e.firstChild; ) e = e.firstChild;
  return e;
}
function Iu(e, t) {
  var n = Ru(e);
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
    n = Ru(n);
  }
}
function Fc(e, t) {
  return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Fc(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
}
function Dc() {
  for (var e = window, t = Io(); t instanceof e.HTMLIFrameElement; ) {
    try {
      var n = typeof t.contentWindow.location.href == "string";
    } catch {
      n = !1;
    }
    if (n) e = t.contentWindow;
    else break;
    t = Io(e.document);
  }
  return t;
}
function Ss(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
}
function xh(e) {
  var t = Dc(), n = e.focusedElem, r = e.selectionRange;
  if (t !== n && n && n.ownerDocument && Fc(n.ownerDocument.documentElement, n)) {
    if (r !== null && Ss(n)) {
      if (t = r.start, e = r.end, e === void 0 && (e = t), "selectionStart" in n) n.selectionStart = t, n.selectionEnd = Math.min(e, n.value.length);
      else if (e = (t = n.ownerDocument || document) && t.defaultView || window, e.getSelection) {
        e = e.getSelection();
        var o = n.textContent.length, l = Math.min(r.start, o);
        r = r.end === void 0 ? l : Math.min(r.end, o), !e.extend && l > r && (o = r, r = l, l = o), o = Iu(n, l);
        var i = Iu(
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
var kh = At && "documentMode" in document && 11 >= document.documentMode, $n = null, Ei = null, Er = null, Ci = !1;
function Ou(e, t, n) {
  var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
  Ci || $n == null || $n !== Io(r) || (r = $n, "selectionStart" in r && Ss(r) ? r = { start: r.selectionStart, end: r.selectionEnd } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = { anchorNode: r.anchorNode, anchorOffset: r.anchorOffset, focusNode: r.focusNode, focusOffset: r.focusOffset }), Er && Ar(Er, r) || (Er = r, r = Vo(Ei, "onSelect"), 0 < r.length && (t = new ws("onSelect", "select", null, t, n), e.push({ event: t, listeners: r }), t.target = $n)));
}
function co(e, t) {
  var n = {};
  return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
}
var Rn = { animationend: co("Animation", "AnimationEnd"), animationiteration: co("Animation", "AnimationIteration"), animationstart: co("Animation", "AnimationStart"), transitionend: co("Transition", "TransitionEnd") }, Il = {}, Ac = {};
At && (Ac = document.createElement("div").style, "AnimationEvent" in window || (delete Rn.animationend.animation, delete Rn.animationiteration.animation, delete Rn.animationstart.animation), "TransitionEvent" in window || delete Rn.transitionend.transition);
function cl(e) {
  if (Il[e]) return Il[e];
  if (!Rn[e]) return e;
  var t = Rn[e], n;
  for (n in t) if (t.hasOwnProperty(n) && n in Ac) return Il[e] = t[n];
  return e;
}
var Uc = cl("animationend"), Bc = cl("animationiteration"), Vc = cl("animationstart"), Hc = cl("transitionend"), Wc = /* @__PURE__ */ new Map(), Fu = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
function cn(e, t) {
  Wc.set(e, t), Mn(t, [e]);
}
for (var Ol = 0; Ol < Fu.length; Ol++) {
  var Fl = Fu[Ol], Sh = Fl.toLowerCase(), Eh = Fl[0].toUpperCase() + Fl.slice(1);
  cn(Sh, "on" + Eh);
}
cn(Uc, "onAnimationEnd");
cn(Bc, "onAnimationIteration");
cn(Vc, "onAnimationStart");
cn("dblclick", "onDoubleClick");
cn("focusin", "onFocus");
cn("focusout", "onBlur");
cn(Hc, "onTransitionEnd");
Xn("onMouseEnter", ["mouseout", "mouseover"]);
Xn("onMouseLeave", ["mouseout", "mouseover"]);
Xn("onPointerEnter", ["pointerout", "pointerover"]);
Xn("onPointerLeave", ["pointerout", "pointerover"]);
Mn("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" "));
Mn("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));
Mn("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
Mn("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" "));
Mn("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" "));
Mn("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
var yr = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), Ch = new Set("cancel close invalid load scroll toggle".split(" ").concat(yr));
function Du(e, t, n) {
  var r = e.type || "unknown-event";
  e.currentTarget = n, Sp(r, t, void 0, e), e.currentTarget = null;
}
function Gc(e, t) {
  t = (t & 4) !== 0;
  for (var n = 0; n < e.length; n++) {
    var r = e[n], o = r.event;
    r = r.listeners;
    e: {
      var l = void 0;
      if (t) for (var i = r.length - 1; 0 <= i; i--) {
        var s = r[i], u = s.instance, a = s.currentTarget;
        if (s = s.listener, u !== l && o.isPropagationStopped()) break e;
        Du(o, s, a), l = u;
      }
      else for (i = 0; i < r.length; i++) {
        if (s = r[i], u = s.instance, a = s.currentTarget, s = s.listener, u !== l && o.isPropagationStopped()) break e;
        Du(o, s, a), l = u;
      }
    }
  }
  if (Fo) throw e = wi, Fo = !1, wi = null, e;
}
function ee(e, t) {
  var n = t[zi];
  n === void 0 && (n = t[zi] = /* @__PURE__ */ new Set());
  var r = e + "__bubble";
  n.has(r) || (Qc(t, e, 2, !1), n.add(r));
}
function Dl(e, t, n) {
  var r = 0;
  t && (r |= 4), Qc(n, e, r, t);
}
var fo = "_reactListening" + Math.random().toString(36).slice(2);
function Ur(e) {
  if (!e[fo]) {
    e[fo] = !0, ba.forEach(function(n) {
      n !== "selectionchange" && (Ch.has(n) || Dl(n, !1, e), Dl(n, !0, e));
    });
    var t = e.nodeType === 9 ? e : e.ownerDocument;
    t === null || t[fo] || (t[fo] = !0, Dl("selectionchange", !1, t));
  }
}
function Qc(e, t, n, r) {
  switch (zc(t)) {
    case 1:
      var o = Dp;
      break;
    case 4:
      o = Ap;
      break;
    default:
      o = ys;
  }
  n = o.bind(null, t, n, e), o = void 0, !vi || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (o = !0), r ? o !== void 0 ? e.addEventListener(t, n, { capture: !0, passive: o }) : e.addEventListener(t, n, !0) : o !== void 0 ? e.addEventListener(t, n, { passive: o }) : e.addEventListener(t, n, !1);
}
function Al(e, t, n, r, o) {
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
        if (i = gn(s), i === null) return;
        if (u = i.tag, u === 5 || u === 6) {
          r = l = i;
          continue e;
        }
        s = s.parentNode;
      }
    }
    r = r.return;
  }
  mc(function() {
    var a = l, h = ps(n), g = [];
    e: {
      var y = Wc.get(e);
      if (y !== void 0) {
        var k = ws, v = e;
        switch (e) {
          case "keypress":
            if (Mo(n) === 0) break e;
          case "keydown":
          case "keyup":
            k = eh;
            break;
          case "focusin":
            v = "focus", k = Tl;
            break;
          case "focusout":
            v = "blur", k = Tl;
            break;
          case "beforeblur":
          case "afterblur":
            k = Tl;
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
            k = Mu;
            break;
          case "drag":
          case "dragend":
          case "dragenter":
          case "dragexit":
          case "dragleave":
          case "dragover":
          case "dragstart":
          case "drop":
            k = Vp;
            break;
          case "touchcancel":
          case "touchend":
          case "touchmove":
          case "touchstart":
            k = rh;
            break;
          case Uc:
          case Bc:
          case Vc:
            k = Gp;
            break;
          case Hc:
            k = lh;
            break;
          case "scroll":
            k = Up;
            break;
          case "wheel":
            k = sh;
            break;
          case "copy":
          case "cut":
          case "paste":
            k = Kp;
            break;
          case "gotpointercapture":
          case "lostpointercapture":
          case "pointercancel":
          case "pointerdown":
          case "pointermove":
          case "pointerout":
          case "pointerover":
          case "pointerup":
            k = Nu;
        }
        var p = (t & 4) !== 0, x = !p && e === "scroll", f = p ? y !== null ? y + "Capture" : null : y;
        p = [];
        for (var c = a, m; c !== null; ) {
          m = c;
          var w = m.stateNode;
          if (m.tag === 5 && w !== null && (m = w, f !== null && (w = Rr(c, f), w != null && p.push(Br(c, w, m)))), x) break;
          c = c.return;
        }
        0 < p.length && (y = new k(y, v, null, n, h), g.push({ event: y, listeners: p }));
      }
    }
    if (!(t & 7)) {
      e: {
        if (y = e === "mouseover" || e === "pointerover", k = e === "mouseout" || e === "pointerout", y && n !== gi && (v = n.relatedTarget || n.fromElement) && (gn(v) || v[Ut])) break e;
        if ((k || y) && (y = h.window === h ? h : (y = h.ownerDocument) ? y.defaultView || y.parentWindow : window, k ? (v = n.relatedTarget || n.toElement, k = a, v = v ? gn(v) : null, v !== null && (x = _n(v), v !== x || v.tag !== 5 && v.tag !== 6) && (v = null)) : (k = null, v = a), k !== v)) {
          if (p = Mu, w = "onMouseLeave", f = "onMouseEnter", c = "mouse", (e === "pointerout" || e === "pointerover") && (p = Nu, w = "onPointerLeave", f = "onPointerEnter", c = "pointer"), x = k == null ? y : In(k), m = v == null ? y : In(v), y = new p(w, c + "leave", k, n, h), y.target = x, y.relatedTarget = m, w = null, gn(h) === a && (p = new p(f, c + "enter", v, n, h), p.target = m, p.relatedTarget = x, w = p), x = w, k && v) t: {
            for (p = k, f = v, c = 0, m = p; m; m = Nn(m)) c++;
            for (m = 0, w = f; w; w = Nn(w)) m++;
            for (; 0 < c - m; ) p = Nn(p), c--;
            for (; 0 < m - c; ) f = Nn(f), m--;
            for (; c--; ) {
              if (p === f || f !== null && p === f.alternate) break t;
              p = Nn(p), f = Nn(f);
            }
            p = null;
          }
          else p = null;
          k !== null && Au(g, y, k, p, !1), v !== null && x !== null && Au(g, x, v, p, !0);
        }
      }
      e: {
        if (y = a ? In(a) : window, k = y.nodeName && y.nodeName.toLowerCase(), k === "select" || k === "input" && y.type === "file") var C = hh;
        else if (Pu(y)) if (Ic) C = vh;
        else {
          C = gh;
          var _ = mh;
        }
        else (k = y.nodeName) && k.toLowerCase() === "input" && (y.type === "checkbox" || y.type === "radio") && (C = yh);
        if (C && (C = C(e, a))) {
          Rc(g, C, n, h);
          break e;
        }
        _ && _(e, y, a), e === "focusout" && (_ = y._wrapperState) && _.controlled && y.type === "number" && fi(y, "number", y.value);
      }
      switch (_ = a ? In(a) : window, e) {
        case "focusin":
          (Pu(_) || _.contentEditable === "true") && ($n = _, Ei = a, Er = null);
          break;
        case "focusout":
          Er = Ei = $n = null;
          break;
        case "mousedown":
          Ci = !0;
          break;
        case "contextmenu":
        case "mouseup":
        case "dragend":
          Ci = !1, Ou(g, n, h);
          break;
        case "selectionchange":
          if (kh) break;
        case "keydown":
        case "keyup":
          Ou(g, n, h);
      }
      var z;
      if (ks) e: {
        switch (e) {
          case "compositionstart":
            var P = "onCompositionStart";
            break e;
          case "compositionend":
            P = "onCompositionEnd";
            break e;
          case "compositionupdate":
            P = "onCompositionUpdate";
            break e;
        }
        P = void 0;
      }
      else Tn ? Tc(e, n) && (P = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (P = "onCompositionStart");
      P && (Pc && n.locale !== "ko" && (Tn || P !== "onCompositionStart" ? P === "onCompositionEnd" && Tn && (z = Lc()) : (Zt = h, vs = "value" in Zt ? Zt.value : Zt.textContent, Tn = !0)), _ = Vo(a, P), 0 < _.length && (P = new _u(P, e, null, n, h), g.push({ event: P, listeners: _ }), z ? P.data = z : (z = $c(n), z !== null && (P.data = z)))), (z = ah ? ch(e, n) : fh(e, n)) && (a = Vo(a, "onBeforeInput"), 0 < a.length && (h = new _u("onBeforeInput", "beforeinput", null, n, h), g.push({ event: h, listeners: a }), h.data = z));
    }
    Gc(g, t);
  });
}
function Br(e, t, n) {
  return { instance: e, listener: t, currentTarget: n };
}
function Vo(e, t) {
  for (var n = t + "Capture", r = []; e !== null; ) {
    var o = e, l = o.stateNode;
    o.tag === 5 && l !== null && (o = l, l = Rr(e, n), l != null && r.unshift(Br(e, l, o)), l = Rr(e, t), l != null && r.push(Br(e, l, o))), e = e.return;
  }
  return r;
}
function Nn(e) {
  if (e === null) return null;
  do
    e = e.return;
  while (e && e.tag !== 5);
  return e || null;
}
function Au(e, t, n, r, o) {
  for (var l = t._reactName, i = []; n !== null && n !== r; ) {
    var s = n, u = s.alternate, a = s.stateNode;
    if (u !== null && u === r) break;
    s.tag === 5 && a !== null && (s = a, o ? (u = Rr(n, l), u != null && i.unshift(Br(n, u, s))) : o || (u = Rr(n, l), u != null && i.push(Br(n, u, s)))), n = n.return;
  }
  i.length !== 0 && e.push({ event: t, listeners: i });
}
var jh = /\r\n?/g, Mh = /\u0000|\uFFFD/g;
function Uu(e) {
  return (typeof e == "string" ? e : "" + e).replace(jh, `
`).replace(Mh, "");
}
function po(e, t, n) {
  if (t = Uu(t), Uu(e) !== t && n) throw Error(M(425));
}
function Ho() {
}
var ji = null, Mi = null;
function _i(e, t) {
  return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
}
var Ni = typeof setTimeout == "function" ? setTimeout : void 0, _h = typeof clearTimeout == "function" ? clearTimeout : void 0, Bu = typeof Promise == "function" ? Promise : void 0, Nh = typeof queueMicrotask == "function" ? queueMicrotask : typeof Bu < "u" ? function(e) {
  return Bu.resolve(null).then(e).catch(zh);
} : Ni;
function zh(e) {
  setTimeout(function() {
    throw e;
  });
}
function Ul(e, t) {
  var n = t, r = 0;
  do {
    var o = n.nextSibling;
    if (e.removeChild(n), o && o.nodeType === 8) if (n = o.data, n === "/$") {
      if (r === 0) {
        e.removeChild(o), Fr(t);
        return;
      }
      r--;
    } else n !== "$" && n !== "$?" && n !== "$!" || r++;
    n = o;
  } while (n);
  Fr(t);
}
function nn(e) {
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
function Vu(e) {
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
var or = Math.random().toString(36).slice(2), Mt = "__reactFiber$" + or, Vr = "__reactProps$" + or, Ut = "__reactContainer$" + or, zi = "__reactEvents$" + or, Lh = "__reactListeners$" + or, Ph = "__reactHandles$" + or;
function gn(e) {
  var t = e[Mt];
  if (t) return t;
  for (var n = e.parentNode; n; ) {
    if (t = n[Ut] || n[Mt]) {
      if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = Vu(e); e !== null; ) {
        if (n = e[Mt]) return n;
        e = Vu(e);
      }
      return t;
    }
    e = n, n = e.parentNode;
  }
  return null;
}
function br(e) {
  return e = e[Mt] || e[Ut], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e;
}
function In(e) {
  if (e.tag === 5 || e.tag === 6) return e.stateNode;
  throw Error(M(33));
}
function fl(e) {
  return e[Vr] || null;
}
var Li = [], On = -1;
function fn(e) {
  return { current: e };
}
function ne(e) {
  0 > On || (e.current = Li[On], Li[On] = null, On--);
}
function b(e, t) {
  On++, Li[On] = e.current, e.current = t;
}
var an = {}, Fe = fn(an), Je = fn(!1), kn = an;
function Zn(e, t) {
  var n = e.type.contextTypes;
  if (!n) return an;
  var r = e.stateNode;
  if (r && r.__reactInternalMemoizedUnmaskedChildContext === t) return r.__reactInternalMemoizedMaskedChildContext;
  var o = {}, l;
  for (l in n) o[l] = t[l];
  return r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = o), o;
}
function qe(e) {
  return e = e.childContextTypes, e != null;
}
function Wo() {
  ne(Je), ne(Fe);
}
function Hu(e, t, n) {
  if (Fe.current !== an) throw Error(M(168));
  b(Fe, t), b(Je, n);
}
function Kc(e, t, n) {
  var r = e.stateNode;
  if (t = t.childContextTypes, typeof r.getChildContext != "function") return n;
  r = r.getChildContext();
  for (var o in r) if (!(o in t)) throw Error(M(108, mp(e) || "Unknown", o));
  return ue({}, n, r);
}
function Go(e) {
  return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || an, kn = Fe.current, b(Fe, e), b(Je, Je.current), !0;
}
function Wu(e, t, n) {
  var r = e.stateNode;
  if (!r) throw Error(M(169));
  n ? (e = Kc(e, t, kn), r.__reactInternalMemoizedMergedChildContext = e, ne(Je), ne(Fe), b(Fe, e)) : ne(Je), b(Je, n);
}
var Rt = null, dl = !1, Bl = !1;
function Yc(e) {
  Rt === null ? Rt = [e] : Rt.push(e);
}
function Th(e) {
  dl = !0, Yc(e);
}
function dn() {
  if (!Bl && Rt !== null) {
    Bl = !0;
    var e = 0, t = J;
    try {
      var n = Rt;
      for (J = 1; e < n.length; e++) {
        var r = n[e];
        do
          r = r(!0);
        while (r !== null);
      }
      Rt = null, dl = !1;
    } catch (o) {
      throw Rt !== null && (Rt = Rt.slice(e + 1)), wc(hs, dn), o;
    } finally {
      J = t, Bl = !1;
    }
  }
  return null;
}
var Fn = [], Dn = 0, Qo = null, Ko = 0, ut = [], at = 0, Sn = null, It = 1, Ot = "";
function hn(e, t) {
  Fn[Dn++] = Ko, Fn[Dn++] = Qo, Qo = e, Ko = t;
}
function Xc(e, t, n) {
  ut[at++] = It, ut[at++] = Ot, ut[at++] = Sn, Sn = e;
  var r = It;
  e = Ot;
  var o = 32 - xt(r) - 1;
  r &= ~(1 << o), n += 1;
  var l = 32 - xt(t) + o;
  if (30 < l) {
    var i = o - o % 5;
    l = (r & (1 << i) - 1).toString(32), r >>= i, o -= i, It = 1 << 32 - xt(t) + o | n << o | r, Ot = l + e;
  } else It = 1 << l | n << o | r, Ot = e;
}
function Es(e) {
  e.return !== null && (hn(e, 1), Xc(e, 1, 0));
}
function Cs(e) {
  for (; e === Qo; ) Qo = Fn[--Dn], Fn[Dn] = null, Ko = Fn[--Dn], Fn[Dn] = null;
  for (; e === Sn; ) Sn = ut[--at], ut[at] = null, Ot = ut[--at], ut[at] = null, It = ut[--at], ut[at] = null;
}
var ot = null, rt = null, oe = !1, wt = null;
function Zc(e, t) {
  var n = ct(5, null, null, 0);
  n.elementType = "DELETED", n.stateNode = t, n.return = e, t = e.deletions, t === null ? (e.deletions = [n], e.flags |= 16) : t.push(n);
}
function Gu(e, t) {
  switch (e.tag) {
    case 5:
      var n = e.type;
      return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, ot = e, rt = nn(t.firstChild), !0) : !1;
    case 6:
      return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, ot = e, rt = null, !0) : !1;
    case 13:
      return t = t.nodeType !== 8 ? null : t, t !== null ? (n = Sn !== null ? { id: It, overflow: Ot } : null, e.memoizedState = { dehydrated: t, treeContext: n, retryLane: 1073741824 }, n = ct(18, null, null, 0), n.stateNode = t, n.return = e, e.child = n, ot = e, rt = null, !0) : !1;
    default:
      return !1;
  }
}
function Pi(e) {
  return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
}
function Ti(e) {
  if (oe) {
    var t = rt;
    if (t) {
      var n = t;
      if (!Gu(e, t)) {
        if (Pi(e)) throw Error(M(418));
        t = nn(n.nextSibling);
        var r = ot;
        t && Gu(e, t) ? Zc(r, n) : (e.flags = e.flags & -4097 | 2, oe = !1, ot = e);
      }
    } else {
      if (Pi(e)) throw Error(M(418));
      e.flags = e.flags & -4097 | 2, oe = !1, ot = e;
    }
  }
}
function Qu(e) {
  for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
  ot = e;
}
function ho(e) {
  if (e !== ot) return !1;
  if (!oe) return Qu(e), oe = !0, !1;
  var t;
  if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !_i(e.type, e.memoizedProps)), t && (t = rt)) {
    if (Pi(e)) throw Jc(), Error(M(418));
    for (; t; ) Zc(e, t), t = nn(t.nextSibling);
  }
  if (Qu(e), e.tag === 13) {
    if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(M(317));
    e: {
      for (e = e.nextSibling, t = 0; e; ) {
        if (e.nodeType === 8) {
          var n = e.data;
          if (n === "/$") {
            if (t === 0) {
              rt = nn(e.nextSibling);
              break e;
            }
            t--;
          } else n !== "$" && n !== "$!" && n !== "$?" || t++;
        }
        e = e.nextSibling;
      }
      rt = null;
    }
  } else rt = ot ? nn(e.stateNode.nextSibling) : null;
  return !0;
}
function Jc() {
  for (var e = rt; e; ) e = nn(e.nextSibling);
}
function Jn() {
  rt = ot = null, oe = !1;
}
function js(e) {
  wt === null ? wt = [e] : wt.push(e);
}
var $h = Ht.ReactCurrentBatchConfig;
function cr(e, t, n) {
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
function mo(e, t) {
  throw e = Object.prototype.toString.call(t), Error(M(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e));
}
function Ku(e) {
  var t = e._init;
  return t(e._payload);
}
function qc(e) {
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
    return f = sn(f, c), f.index = 0, f.sibling = null, f;
  }
  function l(f, c, m) {
    return f.index = m, e ? (m = f.alternate, m !== null ? (m = m.index, m < c ? (f.flags |= 2, c) : m) : (f.flags |= 2, c)) : (f.flags |= 1048576, c);
  }
  function i(f) {
    return e && f.alternate === null && (f.flags |= 2), f;
  }
  function s(f, c, m, w) {
    return c === null || c.tag !== 6 ? (c = Yl(m, f.mode, w), c.return = f, c) : (c = o(c, m), c.return = f, c);
  }
  function u(f, c, m, w) {
    var C = m.type;
    return C === Pn ? h(f, c, m.props.children, w, m.key) : c !== null && (c.elementType === C || typeof C == "object" && C !== null && C.$$typeof === Qt && Ku(C) === c.type) ? (w = o(c, m.props), w.ref = cr(f, c, m), w.return = f, w) : (w = $o(m.type, m.key, m.props, null, f.mode, w), w.ref = cr(f, c, m), w.return = f, w);
  }
  function a(f, c, m, w) {
    return c === null || c.tag !== 4 || c.stateNode.containerInfo !== m.containerInfo || c.stateNode.implementation !== m.implementation ? (c = Xl(m, f.mode, w), c.return = f, c) : (c = o(c, m.children || []), c.return = f, c);
  }
  function h(f, c, m, w, C) {
    return c === null || c.tag !== 7 ? (c = xn(m, f.mode, w, C), c.return = f, c) : (c = o(c, m), c.return = f, c);
  }
  function g(f, c, m) {
    if (typeof c == "string" && c !== "" || typeof c == "number") return c = Yl("" + c, f.mode, m), c.return = f, c;
    if (typeof c == "object" && c !== null) {
      switch (c.$$typeof) {
        case ro:
          return m = $o(c.type, c.key, c.props, null, f.mode, m), m.ref = cr(f, null, c), m.return = f, m;
        case Ln:
          return c = Xl(c, f.mode, m), c.return = f, c;
        case Qt:
          var w = c._init;
          return g(f, w(c._payload), m);
      }
      if (mr(c) || lr(c)) return c = xn(c, f.mode, m, null), c.return = f, c;
      mo(f, c);
    }
    return null;
  }
  function y(f, c, m, w) {
    var C = c !== null ? c.key : null;
    if (typeof m == "string" && m !== "" || typeof m == "number") return C !== null ? null : s(f, c, "" + m, w);
    if (typeof m == "object" && m !== null) {
      switch (m.$$typeof) {
        case ro:
          return m.key === C ? u(f, c, m, w) : null;
        case Ln:
          return m.key === C ? a(f, c, m, w) : null;
        case Qt:
          return C = m._init, y(
            f,
            c,
            C(m._payload),
            w
          );
      }
      if (mr(m) || lr(m)) return C !== null ? null : h(f, c, m, w, null);
      mo(f, m);
    }
    return null;
  }
  function k(f, c, m, w, C) {
    if (typeof w == "string" && w !== "" || typeof w == "number") return f = f.get(m) || null, s(c, f, "" + w, C);
    if (typeof w == "object" && w !== null) {
      switch (w.$$typeof) {
        case ro:
          return f = f.get(w.key === null ? m : w.key) || null, u(c, f, w, C);
        case Ln:
          return f = f.get(w.key === null ? m : w.key) || null, a(c, f, w, C);
        case Qt:
          var _ = w._init;
          return k(f, c, m, _(w._payload), C);
      }
      if (mr(w) || lr(w)) return f = f.get(m) || null, h(c, f, w, C, null);
      mo(c, w);
    }
    return null;
  }
  function v(f, c, m, w) {
    for (var C = null, _ = null, z = c, P = c = 0, B = null; z !== null && P < m.length; P++) {
      z.index > P ? (B = z, z = null) : B = z.sibling;
      var $ = y(f, z, m[P], w);
      if ($ === null) {
        z === null && (z = B);
        break;
      }
      e && z && $.alternate === null && t(f, z), c = l($, c, P), _ === null ? C = $ : _.sibling = $, _ = $, z = B;
    }
    if (P === m.length) return n(f, z), oe && hn(f, P), C;
    if (z === null) {
      for (; P < m.length; P++) z = g(f, m[P], w), z !== null && (c = l(z, c, P), _ === null ? C = z : _.sibling = z, _ = z);
      return oe && hn(f, P), C;
    }
    for (z = r(f, z); P < m.length; P++) B = k(z, f, P, m[P], w), B !== null && (e && B.alternate !== null && z.delete(B.key === null ? P : B.key), c = l(B, c, P), _ === null ? C = B : _.sibling = B, _ = B);
    return e && z.forEach(function(q) {
      return t(f, q);
    }), oe && hn(f, P), C;
  }
  function p(f, c, m, w) {
    var C = lr(m);
    if (typeof C != "function") throw Error(M(150));
    if (m = C.call(m), m == null) throw Error(M(151));
    for (var _ = C = null, z = c, P = c = 0, B = null, $ = m.next(); z !== null && !$.done; P++, $ = m.next()) {
      z.index > P ? (B = z, z = null) : B = z.sibling;
      var q = y(f, z, $.value, w);
      if (q === null) {
        z === null && (z = B);
        break;
      }
      e && z && q.alternate === null && t(f, z), c = l(q, c, P), _ === null ? C = q : _.sibling = q, _ = q, z = B;
    }
    if ($.done) return n(
      f,
      z
    ), oe && hn(f, P), C;
    if (z === null) {
      for (; !$.done; P++, $ = m.next()) $ = g(f, $.value, w), $ !== null && (c = l($, c, P), _ === null ? C = $ : _.sibling = $, _ = $);
      return oe && hn(f, P), C;
    }
    for (z = r(f, z); !$.done; P++, $ = m.next()) $ = k(z, f, P, $.value, w), $ !== null && (e && $.alternate !== null && z.delete($.key === null ? P : $.key), c = l($, c, P), _ === null ? C = $ : _.sibling = $, _ = $);
    return e && z.forEach(function(ze) {
      return t(f, ze);
    }), oe && hn(f, P), C;
  }
  function x(f, c, m, w) {
    if (typeof m == "object" && m !== null && m.type === Pn && m.key === null && (m = m.props.children), typeof m == "object" && m !== null) {
      switch (m.$$typeof) {
        case ro:
          e: {
            for (var C = m.key, _ = c; _ !== null; ) {
              if (_.key === C) {
                if (C = m.type, C === Pn) {
                  if (_.tag === 7) {
                    n(f, _.sibling), c = o(_, m.props.children), c.return = f, f = c;
                    break e;
                  }
                } else if (_.elementType === C || typeof C == "object" && C !== null && C.$$typeof === Qt && Ku(C) === _.type) {
                  n(f, _.sibling), c = o(_, m.props), c.ref = cr(f, _, m), c.return = f, f = c;
                  break e;
                }
                n(f, _);
                break;
              } else t(f, _);
              _ = _.sibling;
            }
            m.type === Pn ? (c = xn(m.props.children, f.mode, w, m.key), c.return = f, f = c) : (w = $o(m.type, m.key, m.props, null, f.mode, w), w.ref = cr(f, c, m), w.return = f, f = w);
          }
          return i(f);
        case Ln:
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
            c = Xl(m, f.mode, w), c.return = f, f = c;
          }
          return i(f);
        case Qt:
          return _ = m._init, x(f, c, _(m._payload), w);
      }
      if (mr(m)) return v(f, c, m, w);
      if (lr(m)) return p(f, c, m, w);
      mo(f, m);
    }
    return typeof m == "string" && m !== "" || typeof m == "number" ? (m = "" + m, c !== null && c.tag === 6 ? (n(f, c.sibling), c = o(c, m), c.return = f, f = c) : (n(f, c), c = Yl(m, f.mode, w), c.return = f, f = c), i(f)) : n(f, c);
  }
  return x;
}
var qn = qc(!0), bc = qc(!1), Yo = fn(null), Xo = null, An = null, Ms = null;
function _s() {
  Ms = An = Xo = null;
}
function Ns(e) {
  var t = Yo.current;
  ne(Yo), e._currentValue = t;
}
function $i(e, t, n) {
  for (; e !== null; ) {
    var r = e.alternate;
    if ((e.childLanes & t) !== t ? (e.childLanes |= t, r !== null && (r.childLanes |= t)) : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t), e === n) break;
    e = e.return;
  }
}
function Qn(e, t) {
  Xo = e, Ms = An = null, e = e.dependencies, e !== null && e.firstContext !== null && (e.lanes & t && (Ze = !0), e.firstContext = null);
}
function dt(e) {
  var t = e._currentValue;
  if (Ms !== e) if (e = { context: e, memoizedValue: t, next: null }, An === null) {
    if (Xo === null) throw Error(M(308));
    An = e, Xo.dependencies = { lanes: 0, firstContext: e };
  } else An = An.next = e;
  return t;
}
var yn = null;
function zs(e) {
  yn === null ? yn = [e] : yn.push(e);
}
function ef(e, t, n, r) {
  var o = t.interleaved;
  return o === null ? (n.next = n, zs(t)) : (n.next = o.next, o.next = n), t.interleaved = n, Bt(e, r);
}
function Bt(e, t) {
  e.lanes |= t;
  var n = e.alternate;
  for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; ) e.childLanes |= t, n = e.alternate, n !== null && (n.childLanes |= t), n = e, e = e.return;
  return n.tag === 3 ? n.stateNode : null;
}
var Kt = !1;
function Ls(e) {
  e.updateQueue = { baseState: e.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
}
function tf(e, t) {
  e = e.updateQueue, t.updateQueue === e && (t.updateQueue = { baseState: e.baseState, firstBaseUpdate: e.firstBaseUpdate, lastBaseUpdate: e.lastBaseUpdate, shared: e.shared, effects: e.effects });
}
function Ft(e, t) {
  return { eventTime: e, lane: t, tag: 0, payload: null, callback: null, next: null };
}
function rn(e, t, n) {
  var r = e.updateQueue;
  if (r === null) return null;
  if (r = r.shared, Y & 2) {
    var o = r.pending;
    return o === null ? t.next = t : (t.next = o.next, o.next = t), r.pending = t, Bt(e, n);
  }
  return o = r.interleaved, o === null ? (t.next = t, zs(r)) : (t.next = o.next, o.next = t), r.interleaved = t, Bt(e, n);
}
function _o(e, t, n) {
  if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194240) !== 0)) {
    var r = t.lanes;
    r &= e.pendingLanes, n |= r, t.lanes = n, ms(e, n);
  }
}
function Yu(e, t) {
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
function Zo(e, t, n, r) {
  var o = e.updateQueue;
  Kt = !1;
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
              g = ue({}, g, y);
              break e;
            case 2:
              Kt = !0;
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
    Cn |= i, e.lanes = i, e.memoizedState = g;
  }
}
function Xu(e, t, n) {
  if (e = t.effects, t.effects = null, e !== null) for (t = 0; t < e.length; t++) {
    var r = e[t], o = r.callback;
    if (o !== null) {
      if (r.callback = null, r = n, typeof o != "function") throw Error(M(191, o));
      o.call(r);
    }
  }
}
var eo = {}, Nt = fn(eo), Hr = fn(eo), Wr = fn(eo);
function vn(e) {
  if (e === eo) throw Error(M(174));
  return e;
}
function Ps(e, t) {
  switch (b(Wr, t), b(Hr, e), b(Nt, eo), e = t.nodeType, e) {
    case 9:
    case 11:
      t = (t = t.documentElement) ? t.namespaceURI : pi(null, "");
      break;
    default:
      e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = pi(t, e);
  }
  ne(Nt), b(Nt, t);
}
function bn() {
  ne(Nt), ne(Hr), ne(Wr);
}
function nf(e) {
  vn(Wr.current);
  var t = vn(Nt.current), n = pi(t, e.type);
  t !== n && (b(Hr, e), b(Nt, n));
}
function Ts(e) {
  Hr.current === e && (ne(Nt), ne(Hr));
}
var ie = fn(0);
function Jo(e) {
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
var Vl = [];
function $s() {
  for (var e = 0; e < Vl.length; e++) Vl[e]._workInProgressVersionPrimary = null;
  Vl.length = 0;
}
var No = Ht.ReactCurrentDispatcher, Hl = Ht.ReactCurrentBatchConfig, En = 0, se = null, xe = null, Ee = null, qo = !1, Cr = !1, Gr = 0, Rh = 0;
function Pe() {
  throw Error(M(321));
}
function Rs(e, t) {
  if (t === null) return !1;
  for (var n = 0; n < t.length && n < e.length; n++) if (!St(e[n], t[n])) return !1;
  return !0;
}
function Is(e, t, n, r, o, l) {
  if (En = l, se = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, No.current = e === null || e.memoizedState === null ? Dh : Ah, e = n(r, o), Cr) {
    l = 0;
    do {
      if (Cr = !1, Gr = 0, 25 <= l) throw Error(M(301));
      l += 1, Ee = xe = null, t.updateQueue = null, No.current = Uh, e = n(r, o);
    } while (Cr);
  }
  if (No.current = bo, t = xe !== null && xe.next !== null, En = 0, Ee = xe = se = null, qo = !1, t) throw Error(M(300));
  return e;
}
function Os() {
  var e = Gr !== 0;
  return Gr = 0, e;
}
function jt() {
  var e = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
  return Ee === null ? se.memoizedState = Ee = e : Ee = Ee.next = e, Ee;
}
function pt() {
  if (xe === null) {
    var e = se.alternate;
    e = e !== null ? e.memoizedState : null;
  } else e = xe.next;
  var t = Ee === null ? se.memoizedState : Ee.next;
  if (t !== null) Ee = t, xe = e;
  else {
    if (e === null) throw Error(M(310));
    xe = e, e = { memoizedState: xe.memoizedState, baseState: xe.baseState, baseQueue: xe.baseQueue, queue: xe.queue, next: null }, Ee === null ? se.memoizedState = Ee = e : Ee = Ee.next = e;
  }
  return Ee;
}
function Qr(e, t) {
  return typeof t == "function" ? t(e) : t;
}
function Wl(e) {
  var t = pt(), n = t.queue;
  if (n === null) throw Error(M(311));
  n.lastRenderedReducer = e;
  var r = xe, o = r.baseQueue, l = n.pending;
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
      if ((En & h) === h) u !== null && (u = u.next = { lane: 0, action: a.action, hasEagerState: a.hasEagerState, eagerState: a.eagerState, next: null }), r = a.hasEagerState ? a.eagerState : e(r, a.action);
      else {
        var g = {
          lane: h,
          action: a.action,
          hasEagerState: a.hasEagerState,
          eagerState: a.eagerState,
          next: null
        };
        u === null ? (s = u = g, i = r) : u = u.next = g, se.lanes |= h, Cn |= h;
      }
      a = a.next;
    } while (a !== null && a !== l);
    u === null ? i = r : u.next = s, St(r, t.memoizedState) || (Ze = !0), t.memoizedState = r, t.baseState = i, t.baseQueue = u, n.lastRenderedState = r;
  }
  if (e = n.interleaved, e !== null) {
    o = e;
    do
      l = o.lane, se.lanes |= l, Cn |= l, o = o.next;
    while (o !== e);
  } else o === null && (n.lanes = 0);
  return [t.memoizedState, n.dispatch];
}
function Gl(e) {
  var t = pt(), n = t.queue;
  if (n === null) throw Error(M(311));
  n.lastRenderedReducer = e;
  var r = n.dispatch, o = n.pending, l = t.memoizedState;
  if (o !== null) {
    n.pending = null;
    var i = o = o.next;
    do
      l = e(l, i.action), i = i.next;
    while (i !== o);
    St(l, t.memoizedState) || (Ze = !0), t.memoizedState = l, t.baseQueue === null && (t.baseState = l), n.lastRenderedState = l;
  }
  return [l, r];
}
function rf() {
}
function of(e, t) {
  var n = se, r = pt(), o = t(), l = !St(r.memoizedState, o);
  if (l && (r.memoizedState = o, Ze = !0), r = r.queue, Fs(uf.bind(null, n, r, e), [e]), r.getSnapshot !== t || l || Ee !== null && Ee.memoizedState.tag & 1) {
    if (n.flags |= 2048, Kr(9, sf.bind(null, n, r, o, t), void 0, null), Ce === null) throw Error(M(349));
    En & 30 || lf(n, t, o);
  }
  return o;
}
function lf(e, t, n) {
  e.flags |= 16384, e = { getSnapshot: t, value: n }, t = se.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, se.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
}
function sf(e, t, n, r) {
  t.value = n, t.getSnapshot = r, af(t) && cf(e);
}
function uf(e, t, n) {
  return n(function() {
    af(t) && cf(e);
  });
}
function af(e) {
  var t = e.getSnapshot;
  e = e.value;
  try {
    var n = t();
    return !St(e, n);
  } catch {
    return !0;
  }
}
function cf(e) {
  var t = Bt(e, 1);
  t !== null && kt(t, e, 1, -1);
}
function Zu(e) {
  var t = jt();
  return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: Qr, lastRenderedState: e }, t.queue = e, e = e.dispatch = Fh.bind(null, se, e), [t.memoizedState, e];
}
function Kr(e, t, n, r) {
  return e = { tag: e, create: t, destroy: n, deps: r, next: null }, t = se.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, se.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e)), e;
}
function ff() {
  return pt().memoizedState;
}
function zo(e, t, n, r) {
  var o = jt();
  se.flags |= e, o.memoizedState = Kr(1 | t, n, void 0, r === void 0 ? null : r);
}
function pl(e, t, n, r) {
  var o = pt();
  r = r === void 0 ? null : r;
  var l = void 0;
  if (xe !== null) {
    var i = xe.memoizedState;
    if (l = i.destroy, r !== null && Rs(r, i.deps)) {
      o.memoizedState = Kr(t, n, l, r);
      return;
    }
  }
  se.flags |= e, o.memoizedState = Kr(1 | t, n, l, r);
}
function Ju(e, t) {
  return zo(8390656, 8, e, t);
}
function Fs(e, t) {
  return pl(2048, 8, e, t);
}
function df(e, t) {
  return pl(4, 2, e, t);
}
function pf(e, t) {
  return pl(4, 4, e, t);
}
function hf(e, t) {
  if (typeof t == "function") return e = e(), t(e), function() {
    t(null);
  };
  if (t != null) return e = e(), t.current = e, function() {
    t.current = null;
  };
}
function mf(e, t, n) {
  return n = n != null ? n.concat([e]) : null, pl(4, 4, hf.bind(null, t, e), n);
}
function Ds() {
}
function gf(e, t) {
  var n = pt();
  t = t === void 0 ? null : t;
  var r = n.memoizedState;
  return r !== null && t !== null && Rs(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
}
function yf(e, t) {
  var n = pt();
  t = t === void 0 ? null : t;
  var r = n.memoizedState;
  return r !== null && t !== null && Rs(t, r[1]) ? r[0] : (e = e(), n.memoizedState = [e, t], e);
}
function vf(e, t, n) {
  return En & 21 ? (St(n, t) || (n = Sc(), se.lanes |= n, Cn |= n, e.baseState = !0), t) : (e.baseState && (e.baseState = !1, Ze = !0), e.memoizedState = n);
}
function Ih(e, t) {
  var n = J;
  J = n !== 0 && 4 > n ? n : 4, e(!0);
  var r = Hl.transition;
  Hl.transition = {};
  try {
    e(!1), t();
  } finally {
    J = n, Hl.transition = r;
  }
}
function wf() {
  return pt().memoizedState;
}
function Oh(e, t, n) {
  var r = ln(e);
  if (n = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null }, xf(e)) kf(t, n);
  else if (n = ef(e, t, n, r), n !== null) {
    var o = He();
    kt(n, e, r, o), Sf(n, t, r);
  }
}
function Fh(e, t, n) {
  var r = ln(e), o = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null };
  if (xf(e)) kf(t, o);
  else {
    var l = e.alternate;
    if (e.lanes === 0 && (l === null || l.lanes === 0) && (l = t.lastRenderedReducer, l !== null)) try {
      var i = t.lastRenderedState, s = l(i, n);
      if (o.hasEagerState = !0, o.eagerState = s, St(s, i)) {
        var u = t.interleaved;
        u === null ? (o.next = o, zs(t)) : (o.next = u.next, u.next = o), t.interleaved = o;
        return;
      }
    } catch {
    } finally {
    }
    n = ef(e, t, o, r), n !== null && (o = He(), kt(n, e, r, o), Sf(n, t, r));
  }
}
function xf(e) {
  var t = e.alternate;
  return e === se || t !== null && t === se;
}
function kf(e, t) {
  Cr = qo = !0;
  var n = e.pending;
  n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
}
function Sf(e, t, n) {
  if (n & 4194240) {
    var r = t.lanes;
    r &= e.pendingLanes, n |= r, t.lanes = n, ms(e, n);
  }
}
var bo = { readContext: dt, useCallback: Pe, useContext: Pe, useEffect: Pe, useImperativeHandle: Pe, useInsertionEffect: Pe, useLayoutEffect: Pe, useMemo: Pe, useReducer: Pe, useRef: Pe, useState: Pe, useDebugValue: Pe, useDeferredValue: Pe, useTransition: Pe, useMutableSource: Pe, useSyncExternalStore: Pe, useId: Pe, unstable_isNewReconciler: !1 }, Dh = { readContext: dt, useCallback: function(e, t) {
  return jt().memoizedState = [e, t === void 0 ? null : t], e;
}, useContext: dt, useEffect: Ju, useImperativeHandle: function(e, t, n) {
  return n = n != null ? n.concat([e]) : null, zo(
    4194308,
    4,
    hf.bind(null, t, e),
    n
  );
}, useLayoutEffect: function(e, t) {
  return zo(4194308, 4, e, t);
}, useInsertionEffect: function(e, t) {
  return zo(4, 2, e, t);
}, useMemo: function(e, t) {
  var n = jt();
  return t = t === void 0 ? null : t, e = e(), n.memoizedState = [e, t], e;
}, useReducer: function(e, t, n) {
  var r = jt();
  return t = n !== void 0 ? n(t) : t, r.memoizedState = r.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, r.queue = e, e = e.dispatch = Oh.bind(null, se, e), [r.memoizedState, e];
}, useRef: function(e) {
  var t = jt();
  return e = { current: e }, t.memoizedState = e;
}, useState: Zu, useDebugValue: Ds, useDeferredValue: function(e) {
  return jt().memoizedState = e;
}, useTransition: function() {
  var e = Zu(!1), t = e[0];
  return e = Ih.bind(null, e[1]), jt().memoizedState = e, [t, e];
}, useMutableSource: function() {
}, useSyncExternalStore: function(e, t, n) {
  var r = se, o = jt();
  if (oe) {
    if (n === void 0) throw Error(M(407));
    n = n();
  } else {
    if (n = t(), Ce === null) throw Error(M(349));
    En & 30 || lf(r, t, n);
  }
  o.memoizedState = n;
  var l = { value: n, getSnapshot: t };
  return o.queue = l, Ju(uf.bind(
    null,
    r,
    l,
    e
  ), [e]), r.flags |= 2048, Kr(9, sf.bind(null, r, l, n, t), void 0, null), n;
}, useId: function() {
  var e = jt(), t = Ce.identifierPrefix;
  if (oe) {
    var n = Ot, r = It;
    n = (r & ~(1 << 32 - xt(r) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = Gr++, 0 < n && (t += "H" + n.toString(32)), t += ":";
  } else n = Rh++, t = ":" + t + "r" + n.toString(32) + ":";
  return e.memoizedState = t;
}, unstable_isNewReconciler: !1 }, Ah = {
  readContext: dt,
  useCallback: gf,
  useContext: dt,
  useEffect: Fs,
  useImperativeHandle: mf,
  useInsertionEffect: df,
  useLayoutEffect: pf,
  useMemo: yf,
  useReducer: Wl,
  useRef: ff,
  useState: function() {
    return Wl(Qr);
  },
  useDebugValue: Ds,
  useDeferredValue: function(e) {
    var t = pt();
    return vf(t, xe.memoizedState, e);
  },
  useTransition: function() {
    var e = Wl(Qr)[0], t = pt().memoizedState;
    return [e, t];
  },
  useMutableSource: rf,
  useSyncExternalStore: of,
  useId: wf,
  unstable_isNewReconciler: !1
}, Uh = { readContext: dt, useCallback: gf, useContext: dt, useEffect: Fs, useImperativeHandle: mf, useInsertionEffect: df, useLayoutEffect: pf, useMemo: yf, useReducer: Gl, useRef: ff, useState: function() {
  return Gl(Qr);
}, useDebugValue: Ds, useDeferredValue: function(e) {
  var t = pt();
  return xe === null ? t.memoizedState = e : vf(t, xe.memoizedState, e);
}, useTransition: function() {
  var e = Gl(Qr)[0], t = pt().memoizedState;
  return [e, t];
}, useMutableSource: rf, useSyncExternalStore: of, useId: wf, unstable_isNewReconciler: !1 };
function yt(e, t) {
  if (e && e.defaultProps) {
    t = ue({}, t), e = e.defaultProps;
    for (var n in e) t[n] === void 0 && (t[n] = e[n]);
    return t;
  }
  return t;
}
function Ri(e, t, n, r) {
  t = e.memoizedState, n = n(r, t), n = n == null ? t : ue({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
}
var hl = { isMounted: function(e) {
  return (e = e._reactInternals) ? _n(e) === e : !1;
}, enqueueSetState: function(e, t, n) {
  e = e._reactInternals;
  var r = He(), o = ln(e), l = Ft(r, o);
  l.payload = t, n != null && (l.callback = n), t = rn(e, l, o), t !== null && (kt(t, e, o, r), _o(t, e, o));
}, enqueueReplaceState: function(e, t, n) {
  e = e._reactInternals;
  var r = He(), o = ln(e), l = Ft(r, o);
  l.tag = 1, l.payload = t, n != null && (l.callback = n), t = rn(e, l, o), t !== null && (kt(t, e, o, r), _o(t, e, o));
}, enqueueForceUpdate: function(e, t) {
  e = e._reactInternals;
  var n = He(), r = ln(e), o = Ft(n, r);
  o.tag = 2, t != null && (o.callback = t), t = rn(e, o, r), t !== null && (kt(t, e, r, n), _o(t, e, r));
} };
function qu(e, t, n, r, o, l, i) {
  return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, l, i) : t.prototype && t.prototype.isPureReactComponent ? !Ar(n, r) || !Ar(o, l) : !0;
}
function Ef(e, t, n) {
  var r = !1, o = an, l = t.contextType;
  return typeof l == "object" && l !== null ? l = dt(l) : (o = qe(t) ? kn : Fe.current, r = t.contextTypes, l = (r = r != null) ? Zn(e, o) : an), t = new t(n, l), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = hl, e.stateNode = t, t._reactInternals = e, r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = o, e.__reactInternalMemoizedMaskedChildContext = l), t;
}
function bu(e, t, n, r) {
  e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && hl.enqueueReplaceState(t, t.state, null);
}
function Ii(e, t, n, r) {
  var o = e.stateNode;
  o.props = n, o.state = e.memoizedState, o.refs = {}, Ls(e);
  var l = t.contextType;
  typeof l == "object" && l !== null ? o.context = dt(l) : (l = qe(t) ? kn : Fe.current, o.context = Zn(e, l)), o.state = e.memoizedState, l = t.getDerivedStateFromProps, typeof l == "function" && (Ri(e, t, l, n), o.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof o.getSnapshotBeforeUpdate == "function" || typeof o.UNSAFE_componentWillMount != "function" && typeof o.componentWillMount != "function" || (t = o.state, typeof o.componentWillMount == "function" && o.componentWillMount(), typeof o.UNSAFE_componentWillMount == "function" && o.UNSAFE_componentWillMount(), t !== o.state && hl.enqueueReplaceState(o, o.state, null), Zo(e, n, o, r), o.state = e.memoizedState), typeof o.componentDidMount == "function" && (e.flags |= 4194308);
}
function er(e, t) {
  try {
    var n = "", r = t;
    do
      n += hp(r), r = r.return;
    while (r);
    var o = n;
  } catch (l) {
    o = `
Error generating stack: ` + l.message + `
` + l.stack;
  }
  return { value: e, source: t, stack: o, digest: null };
}
function Ql(e, t, n) {
  return { value: e, source: null, stack: n ?? null, digest: t ?? null };
}
function Oi(e, t) {
  try {
    console.error(t.value);
  } catch (n) {
    setTimeout(function() {
      throw n;
    });
  }
}
var Bh = typeof WeakMap == "function" ? WeakMap : Map;
function Cf(e, t, n) {
  n = Ft(-1, n), n.tag = 3, n.payload = { element: null };
  var r = t.value;
  return n.callback = function() {
    tl || (tl = !0, Qi = r), Oi(e, t);
  }, n;
}
function jf(e, t, n) {
  n = Ft(-1, n), n.tag = 3;
  var r = e.type.getDerivedStateFromError;
  if (typeof r == "function") {
    var o = t.value;
    n.payload = function() {
      return r(o);
    }, n.callback = function() {
      Oi(e, t);
    };
  }
  var l = e.stateNode;
  return l !== null && typeof l.componentDidCatch == "function" && (n.callback = function() {
    Oi(e, t), typeof r != "function" && (on === null ? on = /* @__PURE__ */ new Set([this]) : on.add(this));
    var i = t.stack;
    this.componentDidCatch(t.value, { componentStack: i !== null ? i : "" });
  }), n;
}
function ea(e, t, n) {
  var r = e.pingCache;
  if (r === null) {
    r = e.pingCache = new Bh();
    var o = /* @__PURE__ */ new Set();
    r.set(t, o);
  } else o = r.get(t), o === void 0 && (o = /* @__PURE__ */ new Set(), r.set(t, o));
  o.has(n) || (o.add(n), e = tm.bind(null, e, t, n), t.then(e, e));
}
function ta(e) {
  do {
    var t;
    if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
    e = e.return;
  } while (e !== null);
  return null;
}
function na(e, t, n, r, o) {
  return e.mode & 1 ? (e.flags |= 65536, e.lanes = o, e) : (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = Ft(-1, 1), t.tag = 2, rn(n, t, 1))), n.lanes |= 1), e);
}
var Vh = Ht.ReactCurrentOwner, Ze = !1;
function Ve(e, t, n, r) {
  t.child = e === null ? bc(t, null, n, r) : qn(t, e.child, n, r);
}
function ra(e, t, n, r, o) {
  n = n.render;
  var l = t.ref;
  return Qn(t, o), r = Is(e, t, n, r, l, o), n = Os(), e !== null && !Ze ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~o, Vt(e, t, o)) : (oe && n && Es(t), t.flags |= 1, Ve(e, t, r, o), t.child);
}
function oa(e, t, n, r, o) {
  if (e === null) {
    var l = n.type;
    return typeof l == "function" && !Qs(l) && l.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = l, Mf(e, t, l, r, o)) : (e = $o(n.type, null, r, t, t.mode, o), e.ref = t.ref, e.return = t, t.child = e);
  }
  if (l = e.child, !(e.lanes & o)) {
    var i = l.memoizedProps;
    if (n = n.compare, n = n !== null ? n : Ar, n(i, r) && e.ref === t.ref) return Vt(e, t, o);
  }
  return t.flags |= 1, e = sn(l, r), e.ref = t.ref, e.return = t, t.child = e;
}
function Mf(e, t, n, r, o) {
  if (e !== null) {
    var l = e.memoizedProps;
    if (Ar(l, r) && e.ref === t.ref) if (Ze = !1, t.pendingProps = r = l, (e.lanes & o) !== 0) e.flags & 131072 && (Ze = !0);
    else return t.lanes = e.lanes, Vt(e, t, o);
  }
  return Fi(e, t, n, r, o);
}
function _f(e, t, n) {
  var r = t.pendingProps, o = r.children, l = e !== null ? e.memoizedState : null;
  if (r.mode === "hidden") if (!(t.mode & 1)) t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, b(Bn, et), et |= n;
  else {
    if (!(n & 1073741824)) return e = l !== null ? l.baseLanes | n : n, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, b(Bn, et), et |= e, null;
    t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, r = l !== null ? l.baseLanes : n, b(Bn, et), et |= r;
  }
  else l !== null ? (r = l.baseLanes | n, t.memoizedState = null) : r = n, b(Bn, et), et |= r;
  return Ve(e, t, o, n), t.child;
}
function Nf(e, t) {
  var n = t.ref;
  (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152);
}
function Fi(e, t, n, r, o) {
  var l = qe(n) ? kn : Fe.current;
  return l = Zn(t, l), Qn(t, o), n = Is(e, t, n, r, l, o), r = Os(), e !== null && !Ze ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~o, Vt(e, t, o)) : (oe && r && Es(t), t.flags |= 1, Ve(e, t, n, o), t.child);
}
function la(e, t, n, r, o) {
  if (qe(n)) {
    var l = !0;
    Go(t);
  } else l = !1;
  if (Qn(t, o), t.stateNode === null) Lo(e, t), Ef(t, n, r), Ii(t, n, r, o), r = !0;
  else if (e === null) {
    var i = t.stateNode, s = t.memoizedProps;
    i.props = s;
    var u = i.context, a = n.contextType;
    typeof a == "object" && a !== null ? a = dt(a) : (a = qe(n) ? kn : Fe.current, a = Zn(t, a));
    var h = n.getDerivedStateFromProps, g = typeof h == "function" || typeof i.getSnapshotBeforeUpdate == "function";
    g || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (s !== r || u !== a) && bu(t, i, r, a), Kt = !1;
    var y = t.memoizedState;
    i.state = y, Zo(t, r, i, o), u = t.memoizedState, s !== r || y !== u || Je.current || Kt ? (typeof h == "function" && (Ri(t, n, h, r), u = t.memoizedState), (s = Kt || qu(t, n, s, r, y, u, a)) ? (g || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount()), typeof i.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof i.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = u), i.props = r, i.state = u, i.context = a, r = s) : (typeof i.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
  } else {
    i = t.stateNode, tf(e, t), s = t.memoizedProps, a = t.type === t.elementType ? s : yt(t.type, s), i.props = a, g = t.pendingProps, y = i.context, u = n.contextType, typeof u == "object" && u !== null ? u = dt(u) : (u = qe(n) ? kn : Fe.current, u = Zn(t, u));
    var k = n.getDerivedStateFromProps;
    (h = typeof k == "function" || typeof i.getSnapshotBeforeUpdate == "function") || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (s !== g || y !== u) && bu(t, i, r, u), Kt = !1, y = t.memoizedState, i.state = y, Zo(t, r, i, o);
    var v = t.memoizedState;
    s !== g || y !== v || Je.current || Kt ? (typeof k == "function" && (Ri(t, n, k, r), v = t.memoizedState), (a = Kt || qu(t, n, a, r, y, v, u) || !1) ? (h || typeof i.UNSAFE_componentWillUpdate != "function" && typeof i.componentWillUpdate != "function" || (typeof i.componentWillUpdate == "function" && i.componentWillUpdate(r, v, u), typeof i.UNSAFE_componentWillUpdate == "function" && i.UNSAFE_componentWillUpdate(r, v, u)), typeof i.componentDidUpdate == "function" && (t.flags |= 4), typeof i.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof i.componentDidUpdate != "function" || s === e.memoizedProps && y === e.memoizedState || (t.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || s === e.memoizedProps && y === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = v), i.props = r, i.state = v, i.context = u, r = a) : (typeof i.componentDidUpdate != "function" || s === e.memoizedProps && y === e.memoizedState || (t.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || s === e.memoizedProps && y === e.memoizedState || (t.flags |= 1024), r = !1);
  }
  return Di(e, t, n, r, l, o);
}
function Di(e, t, n, r, o, l) {
  Nf(e, t);
  var i = (t.flags & 128) !== 0;
  if (!r && !i) return o && Wu(t, n, !1), Vt(e, t, l);
  r = t.stateNode, Vh.current = t;
  var s = i && typeof n.getDerivedStateFromError != "function" ? null : r.render();
  return t.flags |= 1, e !== null && i ? (t.child = qn(t, e.child, null, l), t.child = qn(t, null, s, l)) : Ve(e, t, s, l), t.memoizedState = r.state, o && Wu(t, n, !0), t.child;
}
function zf(e) {
  var t = e.stateNode;
  t.pendingContext ? Hu(e, t.pendingContext, t.pendingContext !== t.context) : t.context && Hu(e, t.context, !1), Ps(e, t.containerInfo);
}
function ia(e, t, n, r, o) {
  return Jn(), js(o), t.flags |= 256, Ve(e, t, n, r), t.child;
}
var Ai = { dehydrated: null, treeContext: null, retryLane: 0 };
function Ui(e) {
  return { baseLanes: e, cachePool: null, transitions: null };
}
function Lf(e, t, n) {
  var r = t.pendingProps, o = ie.current, l = !1, i = (t.flags & 128) !== 0, s;
  if ((s = i) || (s = e !== null && e.memoizedState === null ? !1 : (o & 2) !== 0), s ? (l = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (o |= 1), b(ie, o & 1), e === null)
    return Ti(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? (t.mode & 1 ? e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824 : t.lanes = 1, null) : (i = r.children, e = r.fallback, l ? (r = t.mode, l = t.child, i = { mode: "hidden", children: i }, !(r & 1) && l !== null ? (l.childLanes = 0, l.pendingProps = i) : l = yl(i, r, 0, null), e = xn(e, r, n, null), l.return = t, e.return = t, l.sibling = e, t.child = l, t.child.memoizedState = Ui(n), t.memoizedState = Ai, e) : As(t, i));
  if (o = e.memoizedState, o !== null && (s = o.dehydrated, s !== null)) return Hh(e, t, i, r, s, o, n);
  if (l) {
    l = r.fallback, i = t.mode, o = e.child, s = o.sibling;
    var u = { mode: "hidden", children: r.children };
    return !(i & 1) && t.child !== o ? (r = t.child, r.childLanes = 0, r.pendingProps = u, t.deletions = null) : (r = sn(o, u), r.subtreeFlags = o.subtreeFlags & 14680064), s !== null ? l = sn(s, l) : (l = xn(l, i, n, null), l.flags |= 2), l.return = t, r.return = t, r.sibling = l, t.child = r, r = l, l = t.child, i = e.child.memoizedState, i = i === null ? Ui(n) : { baseLanes: i.baseLanes | n, cachePool: null, transitions: i.transitions }, l.memoizedState = i, l.childLanes = e.childLanes & ~n, t.memoizedState = Ai, r;
  }
  return l = e.child, e = l.sibling, r = sn(l, { mode: "visible", children: r.children }), !(t.mode & 1) && (r.lanes = n), r.return = t, r.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = r, t.memoizedState = null, r;
}
function As(e, t) {
  return t = yl({ mode: "visible", children: t }, e.mode, 0, null), t.return = e, e.child = t;
}
function go(e, t, n, r) {
  return r !== null && js(r), qn(t, e.child, null, n), e = As(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
}
function Hh(e, t, n, r, o, l, i) {
  if (n)
    return t.flags & 256 ? (t.flags &= -257, r = Ql(Error(M(422))), go(e, t, i, r)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (l = r.fallback, o = t.mode, r = yl({ mode: "visible", children: r.children }, o, 0, null), l = xn(l, o, i, null), l.flags |= 2, r.return = t, l.return = t, r.sibling = l, t.child = r, t.mode & 1 && qn(t, e.child, null, i), t.child.memoizedState = Ui(i), t.memoizedState = Ai, l);
  if (!(t.mode & 1)) return go(e, t, i, null);
  if (o.data === "$!") {
    if (r = o.nextSibling && o.nextSibling.dataset, r) var s = r.dgst;
    return r = s, l = Error(M(419)), r = Ql(l, r, void 0), go(e, t, i, r);
  }
  if (s = (i & e.childLanes) !== 0, Ze || s) {
    if (r = Ce, r !== null) {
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
      o = o & (r.suspendedLanes | i) ? 0 : o, o !== 0 && o !== l.retryLane && (l.retryLane = o, Bt(e, o), kt(r, e, o, -1));
    }
    return Gs(), r = Ql(Error(M(421))), go(e, t, i, r);
  }
  return o.data === "$?" ? (t.flags |= 128, t.child = e.child, t = nm.bind(null, e), o._reactRetry = t, null) : (e = l.treeContext, rt = nn(o.nextSibling), ot = t, oe = !0, wt = null, e !== null && (ut[at++] = It, ut[at++] = Ot, ut[at++] = Sn, It = e.id, Ot = e.overflow, Sn = t), t = As(t, r.children), t.flags |= 4096, t);
}
function sa(e, t, n) {
  e.lanes |= t;
  var r = e.alternate;
  r !== null && (r.lanes |= t), $i(e.return, t, n);
}
function Kl(e, t, n, r, o) {
  var l = e.memoizedState;
  l === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: r, tail: n, tailMode: o } : (l.isBackwards = t, l.rendering = null, l.renderingStartTime = 0, l.last = r, l.tail = n, l.tailMode = o);
}
function Pf(e, t, n) {
  var r = t.pendingProps, o = r.revealOrder, l = r.tail;
  if (Ve(e, t, r.children, n), r = ie.current, r & 2) r = r & 1 | 2, t.flags |= 128;
  else {
    if (e !== null && e.flags & 128) e: for (e = t.child; e !== null; ) {
      if (e.tag === 13) e.memoizedState !== null && sa(e, n, t);
      else if (e.tag === 19) sa(e, n, t);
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
  if (b(ie, r), !(t.mode & 1)) t.memoizedState = null;
  else switch (o) {
    case "forwards":
      for (n = t.child, o = null; n !== null; ) e = n.alternate, e !== null && Jo(e) === null && (o = n), n = n.sibling;
      n = o, n === null ? (o = t.child, t.child = null) : (o = n.sibling, n.sibling = null), Kl(t, !1, o, n, l);
      break;
    case "backwards":
      for (n = null, o = t.child, t.child = null; o !== null; ) {
        if (e = o.alternate, e !== null && Jo(e) === null) {
          t.child = o;
          break;
        }
        e = o.sibling, o.sibling = n, n = o, o = e;
      }
      Kl(t, !0, n, null, l);
      break;
    case "together":
      Kl(t, !1, null, null, void 0);
      break;
    default:
      t.memoizedState = null;
  }
  return t.child;
}
function Lo(e, t) {
  !(t.mode & 1) && e !== null && (e.alternate = null, t.alternate = null, t.flags |= 2);
}
function Vt(e, t, n) {
  if (e !== null && (t.dependencies = e.dependencies), Cn |= t.lanes, !(n & t.childLanes)) return null;
  if (e !== null && t.child !== e.child) throw Error(M(153));
  if (t.child !== null) {
    for (e = t.child, n = sn(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; ) e = e.sibling, n = n.sibling = sn(e, e.pendingProps), n.return = t;
    n.sibling = null;
  }
  return t.child;
}
function Wh(e, t, n) {
  switch (t.tag) {
    case 3:
      zf(t), Jn();
      break;
    case 5:
      nf(t);
      break;
    case 1:
      qe(t.type) && Go(t);
      break;
    case 4:
      Ps(t, t.stateNode.containerInfo);
      break;
    case 10:
      var r = t.type._context, o = t.memoizedProps.value;
      b(Yo, r._currentValue), r._currentValue = o;
      break;
    case 13:
      if (r = t.memoizedState, r !== null)
        return r.dehydrated !== null ? (b(ie, ie.current & 1), t.flags |= 128, null) : n & t.child.childLanes ? Lf(e, t, n) : (b(ie, ie.current & 1), e = Vt(e, t, n), e !== null ? e.sibling : null);
      b(ie, ie.current & 1);
      break;
    case 19:
      if (r = (n & t.childLanes) !== 0, e.flags & 128) {
        if (r) return Pf(e, t, n);
        t.flags |= 128;
      }
      if (o = t.memoizedState, o !== null && (o.rendering = null, o.tail = null, o.lastEffect = null), b(ie, ie.current), r) break;
      return null;
    case 22:
    case 23:
      return t.lanes = 0, _f(e, t, n);
  }
  return Vt(e, t, n);
}
var Tf, Bi, $f, Rf;
Tf = function(e, t) {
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
Bi = function() {
};
$f = function(e, t, n, r) {
  var o = e.memoizedProps;
  if (o !== r) {
    e = t.stateNode, vn(Nt.current);
    var l = null;
    switch (n) {
      case "input":
        o = ai(e, o), r = ai(e, r), l = [];
        break;
      case "select":
        o = ue({}, o, { value: void 0 }), r = ue({}, r, { value: void 0 }), l = [];
        break;
      case "textarea":
        o = di(e, o), r = di(e, r), l = [];
        break;
      default:
        typeof o.onClick != "function" && typeof r.onClick == "function" && (e.onclick = Ho);
    }
    hi(n, r);
    var i;
    n = null;
    for (a in o) if (!r.hasOwnProperty(a) && o.hasOwnProperty(a) && o[a] != null) if (a === "style") {
      var s = o[a];
      for (i in s) s.hasOwnProperty(i) && (n || (n = {}), n[i] = "");
    } else a !== "dangerouslySetInnerHTML" && a !== "children" && a !== "suppressContentEditableWarning" && a !== "suppressHydrationWarning" && a !== "autoFocus" && (Tr.hasOwnProperty(a) ? l || (l = []) : (l = l || []).push(a, null));
    for (a in r) {
      var u = r[a];
      if (s = o != null ? o[a] : void 0, r.hasOwnProperty(a) && u !== s && (u != null || s != null)) if (a === "style") if (s) {
        for (i in s) !s.hasOwnProperty(i) || u && u.hasOwnProperty(i) || (n || (n = {}), n[i] = "");
        for (i in u) u.hasOwnProperty(i) && s[i] !== u[i] && (n || (n = {}), n[i] = u[i]);
      } else n || (l || (l = []), l.push(
        a,
        n
      )), n = u;
      else a === "dangerouslySetInnerHTML" ? (u = u ? u.__html : void 0, s = s ? s.__html : void 0, u != null && s !== u && (l = l || []).push(a, u)) : a === "children" ? typeof u != "string" && typeof u != "number" || (l = l || []).push(a, "" + u) : a !== "suppressContentEditableWarning" && a !== "suppressHydrationWarning" && (Tr.hasOwnProperty(a) ? (u != null && a === "onScroll" && ee("scroll", e), l || s === u || (l = [])) : (l = l || []).push(a, u));
    }
    n && (l = l || []).push("style", n);
    var a = l;
    (t.updateQueue = a) && (t.flags |= 4);
  }
};
Rf = function(e, t, n, r) {
  n !== r && (t.flags |= 4);
};
function fr(e, t) {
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
function Te(e) {
  var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
  if (t) for (var o = e.child; o !== null; ) n |= o.lanes | o.childLanes, r |= o.subtreeFlags & 14680064, r |= o.flags & 14680064, o.return = e, o = o.sibling;
  else for (o = e.child; o !== null; ) n |= o.lanes | o.childLanes, r |= o.subtreeFlags, r |= o.flags, o.return = e, o = o.sibling;
  return e.subtreeFlags |= r, e.childLanes = n, t;
}
function Gh(e, t, n) {
  var r = t.pendingProps;
  switch (Cs(t), t.tag) {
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
      return Te(t), null;
    case 1:
      return qe(t.type) && Wo(), Te(t), null;
    case 3:
      return r = t.stateNode, bn(), ne(Je), ne(Fe), $s(), r.pendingContext && (r.context = r.pendingContext, r.pendingContext = null), (e === null || e.child === null) && (ho(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, wt !== null && (Xi(wt), wt = null))), Bi(e, t), Te(t), null;
    case 5:
      Ts(t);
      var o = vn(Wr.current);
      if (n = t.type, e !== null && t.stateNode != null) $f(e, t, n, r, o), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
      else {
        if (!r) {
          if (t.stateNode === null) throw Error(M(166));
          return Te(t), null;
        }
        if (e = vn(Nt.current), ho(t)) {
          r = t.stateNode, n = t.type;
          var l = t.memoizedProps;
          switch (r[Mt] = t, r[Vr] = l, e = (t.mode & 1) !== 0, n) {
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
              for (o = 0; o < yr.length; o++) ee(yr[o], r);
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
              gu(r, l), ee("invalid", r);
              break;
            case "select":
              r._wrapperState = { wasMultiple: !!l.multiple }, ee("invalid", r);
              break;
            case "textarea":
              vu(r, l), ee("invalid", r);
          }
          hi(n, l), o = null;
          for (var i in l) if (l.hasOwnProperty(i)) {
            var s = l[i];
            i === "children" ? typeof s == "string" ? r.textContent !== s && (l.suppressHydrationWarning !== !0 && po(r.textContent, s, e), o = ["children", s]) : typeof s == "number" && r.textContent !== "" + s && (l.suppressHydrationWarning !== !0 && po(
              r.textContent,
              s,
              e
            ), o = ["children", "" + s]) : Tr.hasOwnProperty(i) && s != null && i === "onScroll" && ee("scroll", r);
          }
          switch (n) {
            case "input":
              oo(r), yu(r, l, !0);
              break;
            case "textarea":
              oo(r), wu(r);
              break;
            case "select":
            case "option":
              break;
            default:
              typeof l.onClick == "function" && (r.onclick = Ho);
          }
          r = o, t.updateQueue = r, r !== null && (t.flags |= 4);
        } else {
          i = o.nodeType === 9 ? o : o.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = sc(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = i.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof r.is == "string" ? e = i.createElement(n, { is: r.is }) : (e = i.createElement(n), n === "select" && (i = e, r.multiple ? i.multiple = !0 : r.size && (i.size = r.size))) : e = i.createElementNS(e, n), e[Mt] = t, e[Vr] = r, Tf(e, t, !1, !1), t.stateNode = e;
          e: {
            switch (i = mi(n, r), n) {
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
                for (o = 0; o < yr.length; o++) ee(yr[o], e);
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
                gu(e, r), o = ai(e, r), ee("invalid", e);
                break;
              case "option":
                o = r;
                break;
              case "select":
                e._wrapperState = { wasMultiple: !!r.multiple }, o = ue({}, r, { value: void 0 }), ee("invalid", e);
                break;
              case "textarea":
                vu(e, r), o = di(e, r), ee("invalid", e);
                break;
              default:
                o = r;
            }
            hi(n, o), s = o;
            for (l in s) if (s.hasOwnProperty(l)) {
              var u = s[l];
              l === "style" ? cc(e, u) : l === "dangerouslySetInnerHTML" ? (u = u ? u.__html : void 0, u != null && uc(e, u)) : l === "children" ? typeof u == "string" ? (n !== "textarea" || u !== "") && $r(e, u) : typeof u == "number" && $r(e, "" + u) : l !== "suppressContentEditableWarning" && l !== "suppressHydrationWarning" && l !== "autoFocus" && (Tr.hasOwnProperty(l) ? u != null && l === "onScroll" && ee("scroll", e) : u != null && as(e, l, u, i));
            }
            switch (n) {
              case "input":
                oo(e), yu(e, r, !1);
                break;
              case "textarea":
                oo(e), wu(e);
                break;
              case "option":
                r.value != null && e.setAttribute("value", "" + un(r.value));
                break;
              case "select":
                e.multiple = !!r.multiple, l = r.value, l != null ? Vn(e, !!r.multiple, l, !1) : r.defaultValue != null && Vn(
                  e,
                  !!r.multiple,
                  r.defaultValue,
                  !0
                );
                break;
              default:
                typeof o.onClick == "function" && (e.onclick = Ho);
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
      return Te(t), null;
    case 6:
      if (e && t.stateNode != null) Rf(e, t, e.memoizedProps, r);
      else {
        if (typeof r != "string" && t.stateNode === null) throw Error(M(166));
        if (n = vn(Wr.current), vn(Nt.current), ho(t)) {
          if (r = t.stateNode, n = t.memoizedProps, r[Mt] = t, (l = r.nodeValue !== n) && (e = ot, e !== null)) switch (e.tag) {
            case 3:
              po(r.nodeValue, n, (e.mode & 1) !== 0);
              break;
            case 5:
              e.memoizedProps.suppressHydrationWarning !== !0 && po(r.nodeValue, n, (e.mode & 1) !== 0);
          }
          l && (t.flags |= 4);
        } else r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r), r[Mt] = t, t.stateNode = r;
      }
      return Te(t), null;
    case 13:
      if (ne(ie), r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
        if (oe && rt !== null && t.mode & 1 && !(t.flags & 128)) Jc(), Jn(), t.flags |= 98560, l = !1;
        else if (l = ho(t), r !== null && r.dehydrated !== null) {
          if (e === null) {
            if (!l) throw Error(M(318));
            if (l = t.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(M(317));
            l[Mt] = t;
          } else Jn(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
          Te(t), l = !1;
        } else wt !== null && (Xi(wt), wt = null), l = !0;
        if (!l) return t.flags & 65536 ? t : null;
      }
      return t.flags & 128 ? (t.lanes = n, t) : (r = r !== null, r !== (e !== null && e.memoizedState !== null) && r && (t.child.flags |= 8192, t.mode & 1 && (e === null || ie.current & 1 ? ke === 0 && (ke = 3) : Gs())), t.updateQueue !== null && (t.flags |= 4), Te(t), null);
    case 4:
      return bn(), Bi(e, t), e === null && Ur(t.stateNode.containerInfo), Te(t), null;
    case 10:
      return Ns(t.type._context), Te(t), null;
    case 17:
      return qe(t.type) && Wo(), Te(t), null;
    case 19:
      if (ne(ie), l = t.memoizedState, l === null) return Te(t), null;
      if (r = (t.flags & 128) !== 0, i = l.rendering, i === null) if (r) fr(l, !1);
      else {
        if (ke !== 0 || e !== null && e.flags & 128) for (e = t.child; e !== null; ) {
          if (i = Jo(e), i !== null) {
            for (t.flags |= 128, fr(l, !1), r = i.updateQueue, r !== null && (t.updateQueue = r, t.flags |= 4), t.subtreeFlags = 0, r = n, n = t.child; n !== null; ) l = n, e = r, l.flags &= 14680066, i = l.alternate, i === null ? (l.childLanes = 0, l.lanes = e, l.child = null, l.subtreeFlags = 0, l.memoizedProps = null, l.memoizedState = null, l.updateQueue = null, l.dependencies = null, l.stateNode = null) : (l.childLanes = i.childLanes, l.lanes = i.lanes, l.child = i.child, l.subtreeFlags = 0, l.deletions = null, l.memoizedProps = i.memoizedProps, l.memoizedState = i.memoizedState, l.updateQueue = i.updateQueue, l.type = i.type, e = i.dependencies, l.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), n = n.sibling;
            return b(ie, ie.current & 1 | 2), t.child;
          }
          e = e.sibling;
        }
        l.tail !== null && pe() > tr && (t.flags |= 128, r = !0, fr(l, !1), t.lanes = 4194304);
      }
      else {
        if (!r) if (e = Jo(i), e !== null) {
          if (t.flags |= 128, r = !0, n = e.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), fr(l, !0), l.tail === null && l.tailMode === "hidden" && !i.alternate && !oe) return Te(t), null;
        } else 2 * pe() - l.renderingStartTime > tr && n !== 1073741824 && (t.flags |= 128, r = !0, fr(l, !1), t.lanes = 4194304);
        l.isBackwards ? (i.sibling = t.child, t.child = i) : (n = l.last, n !== null ? n.sibling = i : t.child = i, l.last = i);
      }
      return l.tail !== null ? (t = l.tail, l.rendering = t, l.tail = t.sibling, l.renderingStartTime = pe(), t.sibling = null, n = ie.current, b(ie, r ? n & 1 | 2 : n & 1), t) : (Te(t), null);
    case 22:
    case 23:
      return Ws(), r = t.memoizedState !== null, e !== null && e.memoizedState !== null !== r && (t.flags |= 8192), r && t.mode & 1 ? et & 1073741824 && (Te(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Te(t), null;
    case 24:
      return null;
    case 25:
      return null;
  }
  throw Error(M(156, t.tag));
}
function Qh(e, t) {
  switch (Cs(t), t.tag) {
    case 1:
      return qe(t.type) && Wo(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
    case 3:
      return bn(), ne(Je), ne(Fe), $s(), e = t.flags, e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
    case 5:
      return Ts(t), null;
    case 13:
      if (ne(ie), e = t.memoizedState, e !== null && e.dehydrated !== null) {
        if (t.alternate === null) throw Error(M(340));
        Jn();
      }
      return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
    case 19:
      return ne(ie), null;
    case 4:
      return bn(), null;
    case 10:
      return Ns(t.type._context), null;
    case 22:
    case 23:
      return Ws(), null;
    case 24:
      return null;
    default:
      return null;
  }
}
var yo = !1, Re = !1, Kh = typeof WeakSet == "function" ? WeakSet : Set, R = null;
function Un(e, t) {
  var n = e.ref;
  if (n !== null) if (typeof n == "function") try {
    n(null);
  } catch (r) {
    ce(e, t, r);
  }
  else n.current = null;
}
function Vi(e, t, n) {
  try {
    n();
  } catch (r) {
    ce(e, t, r);
  }
}
var ua = !1;
function Yh(e, t) {
  if (ji = Uo, e = Dc(), Ss(e)) {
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
  for (Mi = { focusedElem: e, selectionRange: n }, Uo = !1, R = t; R !== null; ) if (t = R, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, R = e;
  else for (; R !== null; ) {
    t = R;
    try {
      var v = t.alternate;
      if (t.flags & 1024) switch (t.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if (v !== null) {
            var p = v.memoizedProps, x = v.memoizedState, f = t.stateNode, c = f.getSnapshotBeforeUpdate(t.elementType === t.type ? p : yt(t.type, p), x);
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
      ce(t, t.return, w);
    }
    if (e = t.sibling, e !== null) {
      e.return = t.return, R = e;
      break;
    }
    R = t.return;
  }
  return v = ua, ua = !1, v;
}
function jr(e, t, n) {
  var r = t.updateQueue;
  if (r = r !== null ? r.lastEffect : null, r !== null) {
    var o = r = r.next;
    do {
      if ((o.tag & e) === e) {
        var l = o.destroy;
        o.destroy = void 0, l !== void 0 && Vi(t, n, l);
      }
      o = o.next;
    } while (o !== r);
  }
}
function ml(e, t) {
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
function Hi(e) {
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
function If(e) {
  var t = e.alternate;
  t !== null && (e.alternate = null, If(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[Mt], delete t[Vr], delete t[zi], delete t[Lh], delete t[Ph])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
}
function Of(e) {
  return e.tag === 5 || e.tag === 3 || e.tag === 4;
}
function aa(e) {
  e: for (; ; ) {
    for (; e.sibling === null; ) {
      if (e.return === null || Of(e.return)) return null;
      e = e.return;
    }
    for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
      if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
      e.child.return = e, e = e.child;
    }
    if (!(e.flags & 2)) return e.stateNode;
  }
}
function Wi(e, t, n) {
  var r = e.tag;
  if (r === 5 || r === 6) e = e.stateNode, t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode, t.insertBefore(e, n)) : (t = n, t.appendChild(e)), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = Ho));
  else if (r !== 4 && (e = e.child, e !== null)) for (Wi(e, t, n), e = e.sibling; e !== null; ) Wi(e, t, n), e = e.sibling;
}
function Gi(e, t, n) {
  var r = e.tag;
  if (r === 5 || r === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
  else if (r !== 4 && (e = e.child, e !== null)) for (Gi(e, t, n), e = e.sibling; e !== null; ) Gi(e, t, n), e = e.sibling;
}
var Me = null, vt = !1;
function Gt(e, t, n) {
  for (n = n.child; n !== null; ) Ff(e, t, n), n = n.sibling;
}
function Ff(e, t, n) {
  if (_t && typeof _t.onCommitFiberUnmount == "function") try {
    _t.onCommitFiberUnmount(sl, n);
  } catch {
  }
  switch (n.tag) {
    case 5:
      Re || Un(n, t);
    case 6:
      var r = Me, o = vt;
      Me = null, Gt(e, t, n), Me = r, vt = o, Me !== null && (vt ? (e = Me, n = n.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : Me.removeChild(n.stateNode));
      break;
    case 18:
      Me !== null && (vt ? (e = Me, n = n.stateNode, e.nodeType === 8 ? Ul(e.parentNode, n) : e.nodeType === 1 && Ul(e, n), Fr(e)) : Ul(Me, n.stateNode));
      break;
    case 4:
      r = Me, o = vt, Me = n.stateNode.containerInfo, vt = !0, Gt(e, t, n), Me = r, vt = o;
      break;
    case 0:
    case 11:
    case 14:
    case 15:
      if (!Re && (r = n.updateQueue, r !== null && (r = r.lastEffect, r !== null))) {
        o = r = r.next;
        do {
          var l = o, i = l.destroy;
          l = l.tag, i !== void 0 && (l & 2 || l & 4) && Vi(n, t, i), o = o.next;
        } while (o !== r);
      }
      Gt(e, t, n);
      break;
    case 1:
      if (!Re && (Un(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function")) try {
        r.props = n.memoizedProps, r.state = n.memoizedState, r.componentWillUnmount();
      } catch (s) {
        ce(n, t, s);
      }
      Gt(e, t, n);
      break;
    case 21:
      Gt(e, t, n);
      break;
    case 22:
      n.mode & 1 ? (Re = (r = Re) || n.memoizedState !== null, Gt(e, t, n), Re = r) : Gt(e, t, n);
      break;
    default:
      Gt(e, t, n);
  }
}
function ca(e) {
  var t = e.updateQueue;
  if (t !== null) {
    e.updateQueue = null;
    var n = e.stateNode;
    n === null && (n = e.stateNode = new Kh()), t.forEach(function(r) {
      var o = rm.bind(null, e, r);
      n.has(r) || (n.add(r), r.then(o, o));
    });
  }
}
function gt(e, t) {
  var n = t.deletions;
  if (n !== null) for (var r = 0; r < n.length; r++) {
    var o = n[r];
    try {
      var l = e, i = t, s = i;
      e: for (; s !== null; ) {
        switch (s.tag) {
          case 5:
            Me = s.stateNode, vt = !1;
            break e;
          case 3:
            Me = s.stateNode.containerInfo, vt = !0;
            break e;
          case 4:
            Me = s.stateNode.containerInfo, vt = !0;
            break e;
        }
        s = s.return;
      }
      if (Me === null) throw Error(M(160));
      Ff(l, i, o), Me = null, vt = !1;
      var u = o.alternate;
      u !== null && (u.return = null), o.return = null;
    } catch (a) {
      ce(o, t, a);
    }
  }
  if (t.subtreeFlags & 12854) for (t = t.child; t !== null; ) Df(t, e), t = t.sibling;
}
function Df(e, t) {
  var n = e.alternate, r = e.flags;
  switch (e.tag) {
    case 0:
    case 11:
    case 14:
    case 15:
      if (gt(t, e), Ct(e), r & 4) {
        try {
          jr(3, e, e.return), ml(3, e);
        } catch (p) {
          ce(e, e.return, p);
        }
        try {
          jr(5, e, e.return);
        } catch (p) {
          ce(e, e.return, p);
        }
      }
      break;
    case 1:
      gt(t, e), Ct(e), r & 512 && n !== null && Un(n, n.return);
      break;
    case 5:
      if (gt(t, e), Ct(e), r & 512 && n !== null && Un(n, n.return), e.flags & 32) {
        var o = e.stateNode;
        try {
          $r(o, "");
        } catch (p) {
          ce(e, e.return, p);
        }
      }
      if (r & 4 && (o = e.stateNode, o != null)) {
        var l = e.memoizedProps, i = n !== null ? n.memoizedProps : l, s = e.type, u = e.updateQueue;
        if (e.updateQueue = null, u !== null) try {
          s === "input" && l.type === "radio" && l.name != null && lc(o, l), mi(s, i);
          var a = mi(s, l);
          for (i = 0; i < u.length; i += 2) {
            var h = u[i], g = u[i + 1];
            h === "style" ? cc(o, g) : h === "dangerouslySetInnerHTML" ? uc(o, g) : h === "children" ? $r(o, g) : as(o, h, g, a);
          }
          switch (s) {
            case "input":
              ci(o, l);
              break;
            case "textarea":
              ic(o, l);
              break;
            case "select":
              var y = o._wrapperState.wasMultiple;
              o._wrapperState.wasMultiple = !!l.multiple;
              var k = l.value;
              k != null ? Vn(o, !!l.multiple, k, !1) : y !== !!l.multiple && (l.defaultValue != null ? Vn(
                o,
                !!l.multiple,
                l.defaultValue,
                !0
              ) : Vn(o, !!l.multiple, l.multiple ? [] : "", !1));
          }
          o[Vr] = l;
        } catch (p) {
          ce(e, e.return, p);
        }
      }
      break;
    case 6:
      if (gt(t, e), Ct(e), r & 4) {
        if (e.stateNode === null) throw Error(M(162));
        o = e.stateNode, l = e.memoizedProps;
        try {
          o.nodeValue = l;
        } catch (p) {
          ce(e, e.return, p);
        }
      }
      break;
    case 3:
      if (gt(t, e), Ct(e), r & 4 && n !== null && n.memoizedState.isDehydrated) try {
        Fr(t.containerInfo);
      } catch (p) {
        ce(e, e.return, p);
      }
      break;
    case 4:
      gt(t, e), Ct(e);
      break;
    case 13:
      gt(t, e), Ct(e), o = e.child, o.flags & 8192 && (l = o.memoizedState !== null, o.stateNode.isHidden = l, !l || o.alternate !== null && o.alternate.memoizedState !== null || (Vs = pe())), r & 4 && ca(e);
      break;
    case 22:
      if (h = n !== null && n.memoizedState !== null, e.mode & 1 ? (Re = (a = Re) || h, gt(t, e), Re = a) : gt(t, e), Ct(e), r & 8192) {
        if (a = e.memoizedState !== null, (e.stateNode.isHidden = a) && !h && e.mode & 1) for (R = e, h = e.child; h !== null; ) {
          for (g = R = h; R !== null; ) {
            switch (y = R, k = y.child, y.tag) {
              case 0:
              case 11:
              case 14:
              case 15:
                jr(4, y, y.return);
                break;
              case 1:
                Un(y, y.return);
                var v = y.stateNode;
                if (typeof v.componentWillUnmount == "function") {
                  r = y, n = y.return;
                  try {
                    t = r, v.props = t.memoizedProps, v.state = t.memoizedState, v.componentWillUnmount();
                  } catch (p) {
                    ce(r, n, p);
                  }
                }
                break;
              case 5:
                Un(y, y.return);
                break;
              case 22:
                if (y.memoizedState !== null) {
                  da(g);
                  continue;
                }
            }
            k !== null ? (k.return = y, R = k) : da(g);
          }
          h = h.sibling;
        }
        e: for (h = null, g = e; ; ) {
          if (g.tag === 5) {
            if (h === null) {
              h = g;
              try {
                o = g.stateNode, a ? (l = o.style, typeof l.setProperty == "function" ? l.setProperty("display", "none", "important") : l.display = "none") : (s = g.stateNode, u = g.memoizedProps.style, i = u != null && u.hasOwnProperty("display") ? u.display : null, s.style.display = ac("display", i));
              } catch (p) {
                ce(e, e.return, p);
              }
            }
          } else if (g.tag === 6) {
            if (h === null) try {
              g.stateNode.nodeValue = a ? "" : g.memoizedProps;
            } catch (p) {
              ce(e, e.return, p);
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
      gt(t, e), Ct(e), r & 4 && ca(e);
      break;
    case 21:
      break;
    default:
      gt(
        t,
        e
      ), Ct(e);
  }
}
function Ct(e) {
  var t = e.flags;
  if (t & 2) {
    try {
      e: {
        for (var n = e.return; n !== null; ) {
          if (Of(n)) {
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
          r.flags & 32 && ($r(o, ""), r.flags &= -33);
          var l = aa(e);
          Gi(e, l, o);
          break;
        case 3:
        case 4:
          var i = r.stateNode.containerInfo, s = aa(e);
          Wi(e, s, i);
          break;
        default:
          throw Error(M(161));
      }
    } catch (u) {
      ce(e, e.return, u);
    }
    e.flags &= -3;
  }
  t & 4096 && (e.flags &= -4097);
}
function Xh(e, t, n) {
  R = e, Af(e);
}
function Af(e, t, n) {
  for (var r = (e.mode & 1) !== 0; R !== null; ) {
    var o = R, l = o.child;
    if (o.tag === 22 && r) {
      var i = o.memoizedState !== null || yo;
      if (!i) {
        var s = o.alternate, u = s !== null && s.memoizedState !== null || Re;
        s = yo;
        var a = Re;
        if (yo = i, (Re = u) && !a) for (R = o; R !== null; ) i = R, u = i.child, i.tag === 22 && i.memoizedState !== null ? pa(o) : u !== null ? (u.return = i, R = u) : pa(o);
        for (; l !== null; ) R = l, Af(l), l = l.sibling;
        R = o, yo = s, Re = a;
      }
      fa(e);
    } else o.subtreeFlags & 8772 && l !== null ? (l.return = o, R = l) : fa(e);
  }
}
function fa(e) {
  for (; R !== null; ) {
    var t = R;
    if (t.flags & 8772) {
      var n = t.alternate;
      try {
        if (t.flags & 8772) switch (t.tag) {
          case 0:
          case 11:
          case 15:
            Re || ml(5, t);
            break;
          case 1:
            var r = t.stateNode;
            if (t.flags & 4 && !Re) if (n === null) r.componentDidMount();
            else {
              var o = t.elementType === t.type ? n.memoizedProps : yt(t.type, n.memoizedProps);
              r.componentDidUpdate(o, n.memoizedState, r.__reactInternalSnapshotBeforeUpdate);
            }
            var l = t.updateQueue;
            l !== null && Xu(t, l, r);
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
              Xu(t, i, n);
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
                  g !== null && Fr(g);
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
        Re || t.flags & 512 && Hi(t);
      } catch (y) {
        ce(t, t.return, y);
      }
    }
    if (t === e) {
      R = null;
      break;
    }
    if (n = t.sibling, n !== null) {
      n.return = t.return, R = n;
      break;
    }
    R = t.return;
  }
}
function da(e) {
  for (; R !== null; ) {
    var t = R;
    if (t === e) {
      R = null;
      break;
    }
    var n = t.sibling;
    if (n !== null) {
      n.return = t.return, R = n;
      break;
    }
    R = t.return;
  }
}
function pa(e) {
  for (; R !== null; ) {
    var t = R;
    try {
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          var n = t.return;
          try {
            ml(4, t);
          } catch (u) {
            ce(t, n, u);
          }
          break;
        case 1:
          var r = t.stateNode;
          if (typeof r.componentDidMount == "function") {
            var o = t.return;
            try {
              r.componentDidMount();
            } catch (u) {
              ce(t, o, u);
            }
          }
          var l = t.return;
          try {
            Hi(t);
          } catch (u) {
            ce(t, l, u);
          }
          break;
        case 5:
          var i = t.return;
          try {
            Hi(t);
          } catch (u) {
            ce(t, i, u);
          }
      }
    } catch (u) {
      ce(t, t.return, u);
    }
    if (t === e) {
      R = null;
      break;
    }
    var s = t.sibling;
    if (s !== null) {
      s.return = t.return, R = s;
      break;
    }
    R = t.return;
  }
}
var Zh = Math.ceil, el = Ht.ReactCurrentDispatcher, Us = Ht.ReactCurrentOwner, ft = Ht.ReactCurrentBatchConfig, Y = 0, Ce = null, ge = null, _e = 0, et = 0, Bn = fn(0), ke = 0, Yr = null, Cn = 0, gl = 0, Bs = 0, Mr = null, Xe = null, Vs = 0, tr = 1 / 0, $t = null, tl = !1, Qi = null, on = null, vo = !1, Jt = null, nl = 0, _r = 0, Ki = null, Po = -1, To = 0;
function He() {
  return Y & 6 ? pe() : Po !== -1 ? Po : Po = pe();
}
function ln(e) {
  return e.mode & 1 ? Y & 2 && _e !== 0 ? _e & -_e : $h.transition !== null ? (To === 0 && (To = Sc()), To) : (e = J, e !== 0 || (e = window.event, e = e === void 0 ? 16 : zc(e.type)), e) : 1;
}
function kt(e, t, n, r) {
  if (50 < _r) throw _r = 0, Ki = null, Error(M(185));
  Jr(e, n, r), (!(Y & 2) || e !== Ce) && (e === Ce && (!(Y & 2) && (gl |= n), ke === 4 && Xt(e, _e)), be(e, r), n === 1 && Y === 0 && !(t.mode & 1) && (tr = pe() + 500, dl && dn()));
}
function be(e, t) {
  var n = e.callbackNode;
  $p(e, t);
  var r = Ao(e, e === Ce ? _e : 0);
  if (r === 0) n !== null && Su(n), e.callbackNode = null, e.callbackPriority = 0;
  else if (t = r & -r, e.callbackPriority !== t) {
    if (n != null && Su(n), t === 1) e.tag === 0 ? Th(ha.bind(null, e)) : Yc(ha.bind(null, e)), Nh(function() {
      !(Y & 6) && dn();
    }), n = null;
    else {
      switch (Ec(r)) {
        case 1:
          n = hs;
          break;
        case 4:
          n = xc;
          break;
        case 16:
          n = Do;
          break;
        case 536870912:
          n = kc;
          break;
        default:
          n = Do;
      }
      n = Kf(n, Uf.bind(null, e));
    }
    e.callbackPriority = t, e.callbackNode = n;
  }
}
function Uf(e, t) {
  if (Po = -1, To = 0, Y & 6) throw Error(M(327));
  var n = e.callbackNode;
  if (Kn() && e.callbackNode !== n) return null;
  var r = Ao(e, e === Ce ? _e : 0);
  if (r === 0) return null;
  if (r & 30 || r & e.expiredLanes || t) t = rl(e, r);
  else {
    t = r;
    var o = Y;
    Y |= 2;
    var l = Vf();
    (Ce !== e || _e !== t) && ($t = null, tr = pe() + 500, wn(e, t));
    do
      try {
        bh();
        break;
      } catch (s) {
        Bf(e, s);
      }
    while (!0);
    _s(), el.current = l, Y = o, ge !== null ? t = 0 : (Ce = null, _e = 0, t = ke);
  }
  if (t !== 0) {
    if (t === 2 && (o = xi(e), o !== 0 && (r = o, t = Yi(e, o))), t === 1) throw n = Yr, wn(e, 0), Xt(e, r), be(e, pe()), n;
    if (t === 6) Xt(e, r);
    else {
      if (o = e.current.alternate, !(r & 30) && !Jh(o) && (t = rl(e, r), t === 2 && (l = xi(e), l !== 0 && (r = l, t = Yi(e, l))), t === 1)) throw n = Yr, wn(e, 0), Xt(e, r), be(e, pe()), n;
      switch (e.finishedWork = o, e.finishedLanes = r, t) {
        case 0:
        case 1:
          throw Error(M(345));
        case 2:
          mn(e, Xe, $t);
          break;
        case 3:
          if (Xt(e, r), (r & 130023424) === r && (t = Vs + 500 - pe(), 10 < t)) {
            if (Ao(e, 0) !== 0) break;
            if (o = e.suspendedLanes, (o & r) !== r) {
              He(), e.pingedLanes |= e.suspendedLanes & o;
              break;
            }
            e.timeoutHandle = Ni(mn.bind(null, e, Xe, $t), t);
            break;
          }
          mn(e, Xe, $t);
          break;
        case 4:
          if (Xt(e, r), (r & 4194240) === r) break;
          for (t = e.eventTimes, o = -1; 0 < r; ) {
            var i = 31 - xt(r);
            l = 1 << i, i = t[i], i > o && (o = i), r &= ~l;
          }
          if (r = o, r = pe() - r, r = (120 > r ? 120 : 480 > r ? 480 : 1080 > r ? 1080 : 1920 > r ? 1920 : 3e3 > r ? 3e3 : 4320 > r ? 4320 : 1960 * Zh(r / 1960)) - r, 10 < r) {
            e.timeoutHandle = Ni(mn.bind(null, e, Xe, $t), r);
            break;
          }
          mn(e, Xe, $t);
          break;
        case 5:
          mn(e, Xe, $t);
          break;
        default:
          throw Error(M(329));
      }
    }
  }
  return be(e, pe()), e.callbackNode === n ? Uf.bind(null, e) : null;
}
function Yi(e, t) {
  var n = Mr;
  return e.current.memoizedState.isDehydrated && (wn(e, t).flags |= 256), e = rl(e, t), e !== 2 && (t = Xe, Xe = n, t !== null && Xi(t)), e;
}
function Xi(e) {
  Xe === null ? Xe = e : Xe.push.apply(Xe, e);
}
function Jh(e) {
  for (var t = e; ; ) {
    if (t.flags & 16384) {
      var n = t.updateQueue;
      if (n !== null && (n = n.stores, n !== null)) for (var r = 0; r < n.length; r++) {
        var o = n[r], l = o.getSnapshot;
        o = o.value;
        try {
          if (!St(l(), o)) return !1;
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
function Xt(e, t) {
  for (t &= ~Bs, t &= ~gl, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t; ) {
    var n = 31 - xt(t), r = 1 << n;
    e[n] = -1, t &= ~r;
  }
}
function ha(e) {
  if (Y & 6) throw Error(M(327));
  Kn();
  var t = Ao(e, 0);
  if (!(t & 1)) return be(e, pe()), null;
  var n = rl(e, t);
  if (e.tag !== 0 && n === 2) {
    var r = xi(e);
    r !== 0 && (t = r, n = Yi(e, r));
  }
  if (n === 1) throw n = Yr, wn(e, 0), Xt(e, t), be(e, pe()), n;
  if (n === 6) throw Error(M(345));
  return e.finishedWork = e.current.alternate, e.finishedLanes = t, mn(e, Xe, $t), be(e, pe()), null;
}
function Hs(e, t) {
  var n = Y;
  Y |= 1;
  try {
    return e(t);
  } finally {
    Y = n, Y === 0 && (tr = pe() + 500, dl && dn());
  }
}
function jn(e) {
  Jt !== null && Jt.tag === 0 && !(Y & 6) && Kn();
  var t = Y;
  Y |= 1;
  var n = ft.transition, r = J;
  try {
    if (ft.transition = null, J = 1, e) return e();
  } finally {
    J = r, ft.transition = n, Y = t, !(Y & 6) && dn();
  }
}
function Ws() {
  et = Bn.current, ne(Bn);
}
function wn(e, t) {
  e.finishedWork = null, e.finishedLanes = 0;
  var n = e.timeoutHandle;
  if (n !== -1 && (e.timeoutHandle = -1, _h(n)), ge !== null) for (n = ge.return; n !== null; ) {
    var r = n;
    switch (Cs(r), r.tag) {
      case 1:
        r = r.type.childContextTypes, r != null && Wo();
        break;
      case 3:
        bn(), ne(Je), ne(Fe), $s();
        break;
      case 5:
        Ts(r);
        break;
      case 4:
        bn();
        break;
      case 13:
        ne(ie);
        break;
      case 19:
        ne(ie);
        break;
      case 10:
        Ns(r.type._context);
        break;
      case 22:
      case 23:
        Ws();
    }
    n = n.return;
  }
  if (Ce = e, ge = e = sn(e.current, null), _e = et = t, ke = 0, Yr = null, Bs = gl = Cn = 0, Xe = Mr = null, yn !== null) {
    for (t = 0; t < yn.length; t++) if (n = yn[t], r = n.interleaved, r !== null) {
      n.interleaved = null;
      var o = r.next, l = n.pending;
      if (l !== null) {
        var i = l.next;
        l.next = o, r.next = i;
      }
      n.pending = r;
    }
    yn = null;
  }
  return e;
}
function Bf(e, t) {
  do {
    var n = ge;
    try {
      if (_s(), No.current = bo, qo) {
        for (var r = se.memoizedState; r !== null; ) {
          var o = r.queue;
          o !== null && (o.pending = null), r = r.next;
        }
        qo = !1;
      }
      if (En = 0, Ee = xe = se = null, Cr = !1, Gr = 0, Us.current = null, n === null || n.return === null) {
        ke = 1, Yr = t, ge = null;
        break;
      }
      e: {
        var l = e, i = n.return, s = n, u = t;
        if (t = _e, s.flags |= 32768, u !== null && typeof u == "object" && typeof u.then == "function") {
          var a = u, h = s, g = h.tag;
          if (!(h.mode & 1) && (g === 0 || g === 11 || g === 15)) {
            var y = h.alternate;
            y ? (h.updateQueue = y.updateQueue, h.memoizedState = y.memoizedState, h.lanes = y.lanes) : (h.updateQueue = null, h.memoizedState = null);
          }
          var k = ta(i);
          if (k !== null) {
            k.flags &= -257, na(k, i, s, l, t), k.mode & 1 && ea(l, a, t), t = k, u = a;
            var v = t.updateQueue;
            if (v === null) {
              var p = /* @__PURE__ */ new Set();
              p.add(u), t.updateQueue = p;
            } else v.add(u);
            break e;
          } else {
            if (!(t & 1)) {
              ea(l, a, t), Gs();
              break e;
            }
            u = Error(M(426));
          }
        } else if (oe && s.mode & 1) {
          var x = ta(i);
          if (x !== null) {
            !(x.flags & 65536) && (x.flags |= 256), na(x, i, s, l, t), js(er(u, s));
            break e;
          }
        }
        l = u = er(u, s), ke !== 4 && (ke = 2), Mr === null ? Mr = [l] : Mr.push(l), l = i;
        do {
          switch (l.tag) {
            case 3:
              l.flags |= 65536, t &= -t, l.lanes |= t;
              var f = Cf(l, u, t);
              Yu(l, f);
              break e;
            case 1:
              s = u;
              var c = l.type, m = l.stateNode;
              if (!(l.flags & 128) && (typeof c.getDerivedStateFromError == "function" || m !== null && typeof m.componentDidCatch == "function" && (on === null || !on.has(m)))) {
                l.flags |= 65536, t &= -t, l.lanes |= t;
                var w = jf(l, s, t);
                Yu(l, w);
                break e;
              }
          }
          l = l.return;
        } while (l !== null);
      }
      Wf(n);
    } catch (C) {
      t = C, ge === n && n !== null && (ge = n = n.return);
      continue;
    }
    break;
  } while (!0);
}
function Vf() {
  var e = el.current;
  return el.current = bo, e === null ? bo : e;
}
function Gs() {
  (ke === 0 || ke === 3 || ke === 2) && (ke = 4), Ce === null || !(Cn & 268435455) && !(gl & 268435455) || Xt(Ce, _e);
}
function rl(e, t) {
  var n = Y;
  Y |= 2;
  var r = Vf();
  (Ce !== e || _e !== t) && ($t = null, wn(e, t));
  do
    try {
      qh();
      break;
    } catch (o) {
      Bf(e, o);
    }
  while (!0);
  if (_s(), Y = n, el.current = r, ge !== null) throw Error(M(261));
  return Ce = null, _e = 0, ke;
}
function qh() {
  for (; ge !== null; ) Hf(ge);
}
function bh() {
  for (; ge !== null && !Cp(); ) Hf(ge);
}
function Hf(e) {
  var t = Qf(e.alternate, e, et);
  e.memoizedProps = e.pendingProps, t === null ? Wf(e) : ge = t, Us.current = null;
}
function Wf(e) {
  var t = e;
  do {
    var n = t.alternate;
    if (e = t.return, t.flags & 32768) {
      if (n = Qh(n, t), n !== null) {
        n.flags &= 32767, ge = n;
        return;
      }
      if (e !== null) e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null;
      else {
        ke = 6, ge = null;
        return;
      }
    } else if (n = Gh(n, t, et), n !== null) {
      ge = n;
      return;
    }
    if (t = t.sibling, t !== null) {
      ge = t;
      return;
    }
    ge = t = e;
  } while (t !== null);
  ke === 0 && (ke = 5);
}
function mn(e, t, n) {
  var r = J, o = ft.transition;
  try {
    ft.transition = null, J = 1, em(e, t, n, r);
  } finally {
    ft.transition = o, J = r;
  }
  return null;
}
function em(e, t, n, r) {
  do
    Kn();
  while (Jt !== null);
  if (Y & 6) throw Error(M(327));
  n = e.finishedWork;
  var o = e.finishedLanes;
  if (n === null) return null;
  if (e.finishedWork = null, e.finishedLanes = 0, n === e.current) throw Error(M(177));
  e.callbackNode = null, e.callbackPriority = 0;
  var l = n.lanes | n.childLanes;
  if (Rp(e, l), e === Ce && (ge = Ce = null, _e = 0), !(n.subtreeFlags & 2064) && !(n.flags & 2064) || vo || (vo = !0, Kf(Do, function() {
    return Kn(), null;
  })), l = (n.flags & 15990) !== 0, n.subtreeFlags & 15990 || l) {
    l = ft.transition, ft.transition = null;
    var i = J;
    J = 1;
    var s = Y;
    Y |= 4, Us.current = null, Yh(e, n), Df(n, e), xh(Mi), Uo = !!ji, Mi = ji = null, e.current = n, Xh(n), jp(), Y = s, J = i, ft.transition = l;
  } else e.current = n;
  if (vo && (vo = !1, Jt = e, nl = o), l = e.pendingLanes, l === 0 && (on = null), Np(n.stateNode), be(e, pe()), t !== null) for (r = e.onRecoverableError, n = 0; n < t.length; n++) o = t[n], r(o.value, { componentStack: o.stack, digest: o.digest });
  if (tl) throw tl = !1, e = Qi, Qi = null, e;
  return nl & 1 && e.tag !== 0 && Kn(), l = e.pendingLanes, l & 1 ? e === Ki ? _r++ : (_r = 0, Ki = e) : _r = 0, dn(), null;
}
function Kn() {
  if (Jt !== null) {
    var e = Ec(nl), t = ft.transition, n = J;
    try {
      if (ft.transition = null, J = 16 > e ? 16 : e, Jt === null) var r = !1;
      else {
        if (e = Jt, Jt = null, nl = 0, Y & 6) throw Error(M(331));
        var o = Y;
        for (Y |= 4, R = e.current; R !== null; ) {
          var l = R, i = l.child;
          if (R.flags & 16) {
            var s = l.deletions;
            if (s !== null) {
              for (var u = 0; u < s.length; u++) {
                var a = s[u];
                for (R = a; R !== null; ) {
                  var h = R;
                  switch (h.tag) {
                    case 0:
                    case 11:
                    case 15:
                      jr(8, h, l);
                  }
                  var g = h.child;
                  if (g !== null) g.return = h, R = g;
                  else for (; R !== null; ) {
                    h = R;
                    var y = h.sibling, k = h.return;
                    if (If(h), h === a) {
                      R = null;
                      break;
                    }
                    if (y !== null) {
                      y.return = k, R = y;
                      break;
                    }
                    R = k;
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
              R = l;
            }
          }
          if (l.subtreeFlags & 2064 && i !== null) i.return = l, R = i;
          else e: for (; R !== null; ) {
            if (l = R, l.flags & 2048) switch (l.tag) {
              case 0:
              case 11:
              case 15:
                jr(9, l, l.return);
            }
            var f = l.sibling;
            if (f !== null) {
              f.return = l.return, R = f;
              break e;
            }
            R = l.return;
          }
        }
        var c = e.current;
        for (R = c; R !== null; ) {
          i = R;
          var m = i.child;
          if (i.subtreeFlags & 2064 && m !== null) m.return = i, R = m;
          else e: for (i = c; R !== null; ) {
            if (s = R, s.flags & 2048) try {
              switch (s.tag) {
                case 0:
                case 11:
                case 15:
                  ml(9, s);
              }
            } catch (C) {
              ce(s, s.return, C);
            }
            if (s === i) {
              R = null;
              break e;
            }
            var w = s.sibling;
            if (w !== null) {
              w.return = s.return, R = w;
              break e;
            }
            R = s.return;
          }
        }
        if (Y = o, dn(), _t && typeof _t.onPostCommitFiberRoot == "function") try {
          _t.onPostCommitFiberRoot(sl, e);
        } catch {
        }
        r = !0;
      }
      return r;
    } finally {
      J = n, ft.transition = t;
    }
  }
  return !1;
}
function ma(e, t, n) {
  t = er(n, t), t = Cf(e, t, 1), e = rn(e, t, 1), t = He(), e !== null && (Jr(e, 1, t), be(e, t));
}
function ce(e, t, n) {
  if (e.tag === 3) ma(e, e, n);
  else for (; t !== null; ) {
    if (t.tag === 3) {
      ma(t, e, n);
      break;
    } else if (t.tag === 1) {
      var r = t.stateNode;
      if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (on === null || !on.has(r))) {
        e = er(n, e), e = jf(t, e, 1), t = rn(t, e, 1), e = He(), t !== null && (Jr(t, 1, e), be(t, e));
        break;
      }
    }
    t = t.return;
  }
}
function tm(e, t, n) {
  var r = e.pingCache;
  r !== null && r.delete(t), t = He(), e.pingedLanes |= e.suspendedLanes & n, Ce === e && (_e & n) === n && (ke === 4 || ke === 3 && (_e & 130023424) === _e && 500 > pe() - Vs ? wn(e, 0) : Bs |= n), be(e, t);
}
function Gf(e, t) {
  t === 0 && (e.mode & 1 ? (t = so, so <<= 1, !(so & 130023424) && (so = 4194304)) : t = 1);
  var n = He();
  e = Bt(e, t), e !== null && (Jr(e, t, n), be(e, n));
}
function nm(e) {
  var t = e.memoizedState, n = 0;
  t !== null && (n = t.retryLane), Gf(e, n);
}
function rm(e, t) {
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
  r !== null && r.delete(t), Gf(e, n);
}
var Qf;
Qf = function(e, t, n) {
  if (e !== null) if (e.memoizedProps !== t.pendingProps || Je.current) Ze = !0;
  else {
    if (!(e.lanes & n) && !(t.flags & 128)) return Ze = !1, Wh(e, t, n);
    Ze = !!(e.flags & 131072);
  }
  else Ze = !1, oe && t.flags & 1048576 && Xc(t, Ko, t.index);
  switch (t.lanes = 0, t.tag) {
    case 2:
      var r = t.type;
      Lo(e, t), e = t.pendingProps;
      var o = Zn(t, Fe.current);
      Qn(t, n), o = Is(null, t, r, e, o, n);
      var l = Os();
      return t.flags |= 1, typeof o == "object" && o !== null && typeof o.render == "function" && o.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, qe(r) ? (l = !0, Go(t)) : l = !1, t.memoizedState = o.state !== null && o.state !== void 0 ? o.state : null, Ls(t), o.updater = hl, t.stateNode = o, o._reactInternals = t, Ii(t, r, e, n), t = Di(null, t, r, !0, l, n)) : (t.tag = 0, oe && l && Es(t), Ve(null, t, o, n), t = t.child), t;
    case 16:
      r = t.elementType;
      e: {
        switch (Lo(e, t), e = t.pendingProps, o = r._init, r = o(r._payload), t.type = r, o = t.tag = lm(r), e = yt(r, e), o) {
          case 0:
            t = Fi(null, t, r, e, n);
            break e;
          case 1:
            t = la(null, t, r, e, n);
            break e;
          case 11:
            t = ra(null, t, r, e, n);
            break e;
          case 14:
            t = oa(null, t, r, yt(r.type, e), n);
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
      return r = t.type, o = t.pendingProps, o = t.elementType === r ? o : yt(r, o), Fi(e, t, r, o, n);
    case 1:
      return r = t.type, o = t.pendingProps, o = t.elementType === r ? o : yt(r, o), la(e, t, r, o, n);
    case 3:
      e: {
        if (zf(t), e === null) throw Error(M(387));
        r = t.pendingProps, l = t.memoizedState, o = l.element, tf(e, t), Zo(t, r, null, n);
        var i = t.memoizedState;
        if (r = i.element, l.isDehydrated) if (l = { element: r, isDehydrated: !1, cache: i.cache, pendingSuspenseBoundaries: i.pendingSuspenseBoundaries, transitions: i.transitions }, t.updateQueue.baseState = l, t.memoizedState = l, t.flags & 256) {
          o = er(Error(M(423)), t), t = ia(e, t, r, n, o);
          break e;
        } else if (r !== o) {
          o = er(Error(M(424)), t), t = ia(e, t, r, n, o);
          break e;
        } else for (rt = nn(t.stateNode.containerInfo.firstChild), ot = t, oe = !0, wt = null, n = bc(t, null, r, n), t.child = n; n; ) n.flags = n.flags & -3 | 4096, n = n.sibling;
        else {
          if (Jn(), r === o) {
            t = Vt(e, t, n);
            break e;
          }
          Ve(e, t, r, n);
        }
        t = t.child;
      }
      return t;
    case 5:
      return nf(t), e === null && Ti(t), r = t.type, o = t.pendingProps, l = e !== null ? e.memoizedProps : null, i = o.children, _i(r, o) ? i = null : l !== null && _i(r, l) && (t.flags |= 32), Nf(e, t), Ve(e, t, i, n), t.child;
    case 6:
      return e === null && Ti(t), null;
    case 13:
      return Lf(e, t, n);
    case 4:
      return Ps(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = qn(t, null, r, n) : Ve(e, t, r, n), t.child;
    case 11:
      return r = t.type, o = t.pendingProps, o = t.elementType === r ? o : yt(r, o), ra(e, t, r, o, n);
    case 7:
      return Ve(e, t, t.pendingProps, n), t.child;
    case 8:
      return Ve(e, t, t.pendingProps.children, n), t.child;
    case 12:
      return Ve(e, t, t.pendingProps.children, n), t.child;
    case 10:
      e: {
        if (r = t.type._context, o = t.pendingProps, l = t.memoizedProps, i = o.value, b(Yo, r._currentValue), r._currentValue = i, l !== null) if (St(l.value, i)) {
          if (l.children === o.children && !Je.current) {
            t = Vt(e, t, n);
            break e;
          }
        } else for (l = t.child, l !== null && (l.return = t); l !== null; ) {
          var s = l.dependencies;
          if (s !== null) {
            i = l.child;
            for (var u = s.firstContext; u !== null; ) {
              if (u.context === r) {
                if (l.tag === 1) {
                  u = Ft(-1, n & -n), u.tag = 2;
                  var a = l.updateQueue;
                  if (a !== null) {
                    a = a.shared;
                    var h = a.pending;
                    h === null ? u.next = u : (u.next = h.next, h.next = u), a.pending = u;
                  }
                }
                l.lanes |= n, u = l.alternate, u !== null && (u.lanes |= n), $i(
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
            i.lanes |= n, s = i.alternate, s !== null && (s.lanes |= n), $i(i, n, t), i = l.sibling;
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
        Ve(e, t, o.children, n), t = t.child;
      }
      return t;
    case 9:
      return o = t.type, r = t.pendingProps.children, Qn(t, n), o = dt(o), r = r(o), t.flags |= 1, Ve(e, t, r, n), t.child;
    case 14:
      return r = t.type, o = yt(r, t.pendingProps), o = yt(r.type, o), oa(e, t, r, o, n);
    case 15:
      return Mf(e, t, t.type, t.pendingProps, n);
    case 17:
      return r = t.type, o = t.pendingProps, o = t.elementType === r ? o : yt(r, o), Lo(e, t), t.tag = 1, qe(r) ? (e = !0, Go(t)) : e = !1, Qn(t, n), Ef(t, r, o), Ii(t, r, o, n), Di(null, t, r, !0, e, n);
    case 19:
      return Pf(e, t, n);
    case 22:
      return _f(e, t, n);
  }
  throw Error(M(156, t.tag));
};
function Kf(e, t) {
  return wc(e, t);
}
function om(e, t, n, r) {
  this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
}
function ct(e, t, n, r) {
  return new om(e, t, n, r);
}
function Qs(e) {
  return e = e.prototype, !(!e || !e.isReactComponent);
}
function lm(e) {
  if (typeof e == "function") return Qs(e) ? 1 : 0;
  if (e != null) {
    if (e = e.$$typeof, e === fs) return 11;
    if (e === ds) return 14;
  }
  return 2;
}
function sn(e, t) {
  var n = e.alternate;
  return n === null ? (n = ct(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 14680064, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n;
}
function $o(e, t, n, r, o, l) {
  var i = 2;
  if (r = e, typeof e == "function") Qs(e) && (i = 1);
  else if (typeof e == "string") i = 5;
  else e: switch (e) {
    case Pn:
      return xn(n.children, o, l, t);
    case cs:
      i = 8, o |= 8;
      break;
    case li:
      return e = ct(12, n, t, o | 2), e.elementType = li, e.lanes = l, e;
    case ii:
      return e = ct(13, n, t, o), e.elementType = ii, e.lanes = l, e;
    case si:
      return e = ct(19, n, t, o), e.elementType = si, e.lanes = l, e;
    case nc:
      return yl(n, o, l, t);
    default:
      if (typeof e == "object" && e !== null) switch (e.$$typeof) {
        case ec:
          i = 10;
          break e;
        case tc:
          i = 9;
          break e;
        case fs:
          i = 11;
          break e;
        case ds:
          i = 14;
          break e;
        case Qt:
          i = 16, r = null;
          break e;
      }
      throw Error(M(130, e == null ? e : typeof e, ""));
  }
  return t = ct(i, n, t, o), t.elementType = e, t.type = r, t.lanes = l, t;
}
function xn(e, t, n, r) {
  return e = ct(7, e, r, t), e.lanes = n, e;
}
function yl(e, t, n, r) {
  return e = ct(22, e, r, t), e.elementType = nc, e.lanes = n, e.stateNode = { isHidden: !1 }, e;
}
function Yl(e, t, n) {
  return e = ct(6, e, null, t), e.lanes = n, e;
}
function Xl(e, t, n) {
  return t = ct(4, e.children !== null ? e.children : [], e.key, t), t.lanes = n, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
}
function im(e, t, n, r, o) {
  this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = zl(0), this.expirationTimes = zl(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = zl(0), this.identifierPrefix = r, this.onRecoverableError = o, this.mutableSourceEagerHydrationData = null;
}
function Ks(e, t, n, r, o, l, i, s, u) {
  return e = new im(e, t, n, s, u), t === 1 ? (t = 1, l === !0 && (t |= 8)) : t = 0, l = ct(3, null, null, t), e.current = l, l.stateNode = e, l.memoizedState = { element: r, isDehydrated: n, cache: null, transitions: null, pendingSuspenseBoundaries: null }, Ls(l), e;
}
function sm(e, t, n) {
  var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
  return { $$typeof: Ln, key: r == null ? null : "" + r, children: e, containerInfo: t, implementation: n };
}
function Yf(e) {
  if (!e) return an;
  e = e._reactInternals;
  e: {
    if (_n(e) !== e || e.tag !== 1) throw Error(M(170));
    var t = e;
    do {
      switch (t.tag) {
        case 3:
          t = t.stateNode.context;
          break e;
        case 1:
          if (qe(t.type)) {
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
    if (qe(n)) return Kc(e, n, t);
  }
  return t;
}
function Xf(e, t, n, r, o, l, i, s, u) {
  return e = Ks(n, r, !0, e, o, l, i, s, u), e.context = Yf(null), n = e.current, r = He(), o = ln(n), l = Ft(r, o), l.callback = t ?? null, rn(n, l, o), e.current.lanes = o, Jr(e, o, r), be(e, r), e;
}
function vl(e, t, n, r) {
  var o = t.current, l = He(), i = ln(o);
  return n = Yf(n), t.context === null ? t.context = n : t.pendingContext = n, t = Ft(l, i), t.payload = { element: e }, r = r === void 0 ? null : r, r !== null && (t.callback = r), e = rn(o, t, i), e !== null && (kt(e, o, i, l), _o(e, o, i)), i;
}
function ol(e) {
  if (e = e.current, !e.child) return null;
  switch (e.child.tag) {
    case 5:
      return e.child.stateNode;
    default:
      return e.child.stateNode;
  }
}
function ga(e, t) {
  if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
    var n = e.retryLane;
    e.retryLane = n !== 0 && n < t ? n : t;
  }
}
function Ys(e, t) {
  ga(e, t), (e = e.alternate) && ga(e, t);
}
function um() {
  return null;
}
var Zf = typeof reportError == "function" ? reportError : function(e) {
  console.error(e);
};
function Xs(e) {
  this._internalRoot = e;
}
wl.prototype.render = Xs.prototype.render = function(e) {
  var t = this._internalRoot;
  if (t === null) throw Error(M(409));
  vl(e, t, null, null);
};
wl.prototype.unmount = Xs.prototype.unmount = function() {
  var e = this._internalRoot;
  if (e !== null) {
    this._internalRoot = null;
    var t = e.containerInfo;
    jn(function() {
      vl(null, e, null, null);
    }), t[Ut] = null;
  }
};
function wl(e) {
  this._internalRoot = e;
}
wl.prototype.unstable_scheduleHydration = function(e) {
  if (e) {
    var t = Mc();
    e = { blockedOn: null, target: e, priority: t };
    for (var n = 0; n < Yt.length && t !== 0 && t < Yt[n].priority; n++) ;
    Yt.splice(n, 0, e), n === 0 && Nc(e);
  }
};
function Zs(e) {
  return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
}
function xl(e) {
  return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
}
function ya() {
}
function am(e, t, n, r, o) {
  if (o) {
    if (typeof r == "function") {
      var l = r;
      r = function() {
        var a = ol(i);
        l.call(a);
      };
    }
    var i = Xf(t, r, e, 0, null, !1, !1, "", ya);
    return e._reactRootContainer = i, e[Ut] = i.current, Ur(e.nodeType === 8 ? e.parentNode : e), jn(), i;
  }
  for (; o = e.lastChild; ) e.removeChild(o);
  if (typeof r == "function") {
    var s = r;
    r = function() {
      var a = ol(u);
      s.call(a);
    };
  }
  var u = Ks(e, 0, !1, null, null, !1, !1, "", ya);
  return e._reactRootContainer = u, e[Ut] = u.current, Ur(e.nodeType === 8 ? e.parentNode : e), jn(function() {
    vl(t, u, n, r);
  }), u;
}
function kl(e, t, n, r, o) {
  var l = n._reactRootContainer;
  if (l) {
    var i = l;
    if (typeof o == "function") {
      var s = o;
      o = function() {
        var u = ol(i);
        s.call(u);
      };
    }
    vl(t, i, e, o);
  } else i = am(n, t, e, o, r);
  return ol(i);
}
Cc = function(e) {
  switch (e.tag) {
    case 3:
      var t = e.stateNode;
      if (t.current.memoizedState.isDehydrated) {
        var n = gr(t.pendingLanes);
        n !== 0 && (ms(t, n | 1), be(t, pe()), !(Y & 6) && (tr = pe() + 500, dn()));
      }
      break;
    case 13:
      jn(function() {
        var r = Bt(e, 1);
        if (r !== null) {
          var o = He();
          kt(r, e, 1, o);
        }
      }), Ys(e, 1);
  }
};
gs = function(e) {
  if (e.tag === 13) {
    var t = Bt(e, 134217728);
    if (t !== null) {
      var n = He();
      kt(t, e, 134217728, n);
    }
    Ys(e, 134217728);
  }
};
jc = function(e) {
  if (e.tag === 13) {
    var t = ln(e), n = Bt(e, t);
    if (n !== null) {
      var r = He();
      kt(n, e, t, r);
    }
    Ys(e, t);
  }
};
Mc = function() {
  return J;
};
_c = function(e, t) {
  var n = J;
  try {
    return J = e, t();
  } finally {
    J = n;
  }
};
yi = function(e, t, n) {
  switch (t) {
    case "input":
      if (ci(e, n), t = n.name, n.type === "radio" && t != null) {
        for (n = e; n.parentNode; ) n = n.parentNode;
        for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0; t < n.length; t++) {
          var r = n[t];
          if (r !== e && r.form === e.form) {
            var o = fl(r);
            if (!o) throw Error(M(90));
            oc(r), ci(r, o);
          }
        }
      }
      break;
    case "textarea":
      ic(e, n);
      break;
    case "select":
      t = n.value, t != null && Vn(e, !!n.multiple, t, !1);
  }
};
pc = Hs;
hc = jn;
var cm = { usingClientEntryPoint: !1, Events: [br, In, fl, fc, dc, Hs] }, dr = { findFiberByHostInstance: gn, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, fm = { bundleType: dr.bundleType, version: dr.version, rendererPackageName: dr.rendererPackageName, rendererConfig: dr.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: Ht.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
  return e = yc(e), e === null ? null : e.stateNode;
}, findFiberByHostInstance: dr.findFiberByHostInstance || um, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
  var wo = __REACT_DEVTOOLS_GLOBAL_HOOK__;
  if (!wo.isDisabled && wo.supportsFiber) try {
    sl = wo.inject(fm), _t = wo;
  } catch {
  }
}
it.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = cm;
it.createPortal = function(e, t) {
  var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
  if (!Zs(t)) throw Error(M(200));
  return sm(e, t, null, n);
};
it.createRoot = function(e, t) {
  if (!Zs(e)) throw Error(M(299));
  var n = !1, r = "", o = Zf;
  return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onRecoverableError !== void 0 && (o = t.onRecoverableError)), t = Ks(e, 1, !1, null, null, n, !1, r, o), e[Ut] = t.current, Ur(e.nodeType === 8 ? e.parentNode : e), new Xs(t);
};
it.findDOMNode = function(e) {
  if (e == null) return null;
  if (e.nodeType === 1) return e;
  var t = e._reactInternals;
  if (t === void 0)
    throw typeof e.render == "function" ? Error(M(188)) : (e = Object.keys(e).join(","), Error(M(268, e)));
  return e = yc(t), e = e === null ? null : e.stateNode, e;
};
it.flushSync = function(e) {
  return jn(e);
};
it.hydrate = function(e, t, n) {
  if (!xl(t)) throw Error(M(200));
  return kl(null, e, t, !0, n);
};
it.hydrateRoot = function(e, t, n) {
  if (!Zs(e)) throw Error(M(405));
  var r = n != null && n.hydratedSources || null, o = !1, l = "", i = Zf;
  if (n != null && (n.unstable_strictMode === !0 && (o = !0), n.identifierPrefix !== void 0 && (l = n.identifierPrefix), n.onRecoverableError !== void 0 && (i = n.onRecoverableError)), t = Xf(t, null, e, 1, n ?? null, o, !1, l, i), e[Ut] = t.current, Ur(e), r) for (e = 0; e < r.length; e++) n = r[e], o = n._getVersion, o = o(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, o] : t.mutableSourceEagerHydrationData.push(
    n,
    o
  );
  return new wl(t);
};
it.render = function(e, t, n) {
  if (!xl(t)) throw Error(M(200));
  return kl(null, e, t, !1, n);
};
it.unmountComponentAtNode = function(e) {
  if (!xl(e)) throw Error(M(40));
  return e._reactRootContainer ? (jn(function() {
    kl(null, null, e, !1, function() {
      e._reactRootContainer = null, e[Ut] = null;
    });
  }), !0) : !1;
};
it.unstable_batchedUpdates = Hs;
it.unstable_renderSubtreeIntoContainer = function(e, t, n, r) {
  if (!xl(n)) throw Error(M(200));
  if (e == null || e._reactInternals === void 0) throw Error(M(38));
  return kl(e, t, n, !1, r);
};
it.version = "18.3.1-next-f1338f8080-20240426";
function Jf() {
  if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
    try {
      __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Jf);
    } catch (e) {
      console.error(e);
    }
}
Jf(), Za.exports = it;
var qf = Za.exports, bf, va = qf;
bf = va.createRoot, va.hydrateRoot;
let Zi = null;
function dm(e) {
  Zi = e;
}
function zn() {
  if (!Zi) throw new Error("The visualization data isn’t loaded.");
  return Zi;
}
function pm(e, t) {
  const n = e.split(/[\\/]/).pop() || "diagram", r = URL.createObjectURL(new Blob([t])), o = document.createElement("a");
  o.href = r, o.download = n, document.body.appendChild(o), o.click(), o.remove(), setTimeout(() => URL.revokeObjectURL(r), 1e3);
}
const tt = {
  async getItem(e) {
    const t = zn().getItem(e);
    return t ? { name: t.name, extra: "", oldName: "", favorite: !1, properties: new Array(t.propertyCount).fill(null), referencedBy: [] } : null;
  },
  async distinctKeys() {
    return zn().keyNames();
  },
  async graphChildren(e, t, n = []) {
    return zn().graphChildren(e, t, n);
  },
  async networkNode(e, t, n = []) {
    return zn().networkNode(e, t, n);
  },
  async networkNeighbors(e, t, n = []) {
    return zn().networkNeighbors(e, t, n);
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
    pm(e, t);
  }
};
function Nr(e) {
  try {
    return decodeURIComponent(e);
  } catch {
    return e;
  }
}
function wa(e) {
  return (e ?? "").split(",").map((t) => Nr(t).trim()).filter(Boolean);
}
function xa(e) {
  return (e ?? "").split(",").map((t) => Nr(t).trim()).filter(Boolean).join(`
`);
}
function hm(e) {
  const [, t, ...n] = e.replace(/^#/, "").split("/"), [r, o] = n.map(Nr).concat("", "");
  if (t === "item") return r ? { page: "item", name: r } : { page: "home" };
  if (t === "key") return r ? { page: "key", key: r } : { page: "home" };
  if (t === "value") return r ? { page: "value", value: r } : { page: "home" };
  if (t === "graph") return { page: "graph", item: r, key: xa(n[1]), categories: wa(n[2]) };
  if (t === "network") {
    const l = Nr(n[3] ?? "").trim(), i = n[4] === "3d" || n[4] === "2d" ? n[4] : void 0;
    return {
      page: "network",
      item: r,
      key: xa(n[1]),
      categories: wa(n[2]),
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
  if (t === "search") return { page: "search", query: r };
  if (t === "conventions") return { page: "conventions" };
  if (t === "introductions") return { page: "introductions" };
  if (t === "check-conventions") return { page: "checkConventions" };
  if (t === "attachment-problems") return { page: "attachmentProblems" };
  if (t === "suggestions") return r ? { page: "suggestion", id: r } : { page: "suggestions" };
  if (t === "data-summary") return { page: "summary" };
  if (t === "data-dictionary") return { page: "dictionary", table: r, column: o };
  if (t === "help") return { page: "help", topic: r };
  if (t === "databases") return { page: "databases" };
  if (t === "acknowledgement") return { page: "acknowledgement" };
  if (t === "cut-outs") return r ? { page: "cutouts", file: r } : { page: "cutOuts" };
  if (t === "vibes") return { page: "vibes" };
  if (t === "share-cards") return { page: "shareCards" };
  if (t === "stylotron") {
    const [l, i] = n.map(Nr).concat("", "");
    return l === "cutouts" && i ? { page: "cutouts", file: i } : { page: "cutOuts" };
  }
  return t === "merge" ? r ? { page: "mergePair", primary: r, duplicate: o } : { page: "merge" } : t === "split" ? r ? { page: "split", name: r } : { page: "home" } : t === "keys" ? r ? { page: "keyPair", keep: r, old: o } : { page: "keys" } : { page: "home" };
}
const le = encodeURIComponent;
function ed(e) {
  const t = e.map((n) => n.trim()).filter(Boolean);
  return t.length ? `/${t.map(le).join(",")}` : "";
}
function ka(e) {
  return e.split(`
`).map((t) => t.trim()).filter(Boolean).map(le).join(",") || le(e);
}
function mm(e, t) {
  var l;
  const n = (l = t == null ? void 0 : t.layout) == null ? void 0 : l.trim(), r = (t == null ? void 0 : t.dimension) === "3d" || (t == null ? void 0 : t.dimension) === "2d" ? t.dimension : "";
  return !n && !r ? ed(e) : `/${e.map((i) => i.trim()).filter(Boolean).map(le).join(",")}/${n ? le(n) : ""}${r ? `/${r}` : ""}`;
}
const gm = {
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
  item: (e) => `#/item/${le(e)}`,
  key: (e) => `#/key/${le(e)}`,
  value: (e) => `#/value/${le(e)}`,
  graph: (e, t, n = []) => `#/graph/${le(e)}/${ka(t)}${ed(n)}`,
  network: (e, t, n = [], r) => `#/network/${le(e)}/${ka(t)}${mm(n, r)}`,
  merge: () => "#/merge",
  split: (e) => `#/split/${le(e)}`,
  mergePair: (e, t = "") => `#/merge/${le(e)}/${le(t)}`,
  keys: () => "#/keys",
  sameValue: (e = "", t = "") => e || t ? `#/same-value/${le(e)}/${le(t)}` : "#/same-value",
  orphans: () => "#/orphans",
  randomImages: () => "#/random-images",
  /** The Search page, for `query` (blank = whatever was last searched for). */
  search: (e = "") => e ? `#/search/${le(e)}` : "#/search",
  conventions: () => "#/conventions",
  introductions: () => "#/introductions",
  checkConventions: () => "#/check-conventions",
  attachmentProblems: () => "#/attachment-problems",
  /** Review suggested changes: the list, or one submission by its id. */
  suggestions: () => "#/suggestions",
  suggestion: (e) => `#/suggestions/${le(e)}`,
  summary: () => "#/data-summary",
  /** The Data dictionary, at `table`'s section if given (not a plain #anchor: that would be a route). */
  dictionary: (e = "", t = "") => e ? `#/data-dictionary/${le(e)}${t ? `/${le(t)}` : ""}` : "#/data-dictionary",
  keyPair: (e, t = "") => `#/keys/${le(e)}/${le(t)}`,
  /** The Help page, at `topic`'s section if given. */
  help: (e = "") => e ? `#/help/${le(e)}` : "#/help",
  databases: () => "#/databases",
  /** The full Acknowledgement of Country (linked from every page's footer). */
  acknowledgement: () => "#/acknowledgement",
  cutOuts: () => "#/cut-outs",
  vibes: () => "#/vibes",
  shareCards: () => "#/share-cards",
  /** One image's cut-outs (the Manage page). */
  cutouts: (e) => `#/cut-outs/${le(e)}`
}, Zl = (e) => e ?? "#";
function ym(e, t) {
  return {
    ...e,
    home: () => "index.html",
    item: (n) => Zl(t().itemPath(n)),
    key: (n) => Zl(t().keyPath(n)),
    value: (n) => Zl(t().valuePath(n))
  };
}
const Ie = ym(gm, zn), vm = (e) => {
  const t = e == null ? void 0 : e.boothbyIndex;
  return typeof t == "number" ? t : void 0;
};
let wm = -1;
function td(e) {
  const t = vm(window.history.state) ?? Math.max(wm, 0);
  window.history.replaceState({ boothbyIndex: t }, "", e), window.dispatchEvent(new HashChangeEvent("hashchange"));
}
const zr = (e) => e.toLowerCase();
function Oe(e) {
  const t = [];
  for (const n of e.split(`
`).map((r) => r.trim()))
    n && !t.some((r) => zr(r) === zr(n)) && t.push(n);
  return t;
}
function Js(e) {
  return Oe(e.join(`
`)).join(`
`);
}
function xm(e, t) {
  return Js([...Oe(e), t]);
}
function km(e, t, n) {
  const r = Oe(e);
  return r[t] = n, Js(r);
}
function Sm(e, t) {
  const n = Oe(e);
  return n.length <= 1 ? e : Js(n.filter((r, o) => o !== t));
}
function Sa(e, t, n) {
  const r = new Set(t.map(zr));
  return n && r.delete(zr(n)), e.filter((o) => !r.has(zr(o)));
}
function $e(e) {
  return Oe(e).join(" + ");
}
const Ea = 0.05, Em = 0.5, Lr = (e) => e.trim().toLowerCase();
function Cm(e, t) {
  const n = /* @__PURE__ */ new Set(), r = [];
  for (const p of e) {
    const x = Lr(p.from), f = Lr(p.to);
    !x || !f || n.has(`${x}\0${f}`) || (n.add(`${x}\0${f}`), r.push([x, f]));
  }
  const o = /* @__PURE__ */ new Map();
  for (const [p, x] of r)
    o.has(p) || o.set(p, []), o.has(x) || o.set(x, []), o.get(p).push(x), o.get(x).push(p);
  const l = /* @__PURE__ */ new Set(), i = [Lr(t)];
  for (; i.length; ) {
    const p = i.pop();
    l.has(p) || !o.has(p) || (l.add(p), i.push(...o.get(p)));
  }
  const s = r.filter(([p]) => l.has(p));
  if (s.length === 0) return "hierarchy";
  if (s.filter(([p, x]) => p !== x && n.has(`${x}\0${p}`)).length / s.length >= Em) return "network";
  const a = s.filter(([p, x]) => !(p !== x && n.has(`${x}\0${p}`)));
  if (a.length === 0) return "hierarchy";
  const h = /* @__PURE__ */ new Map(), g = /* @__PURE__ */ new Map();
  for (const [p, x] of a)
    h.set(p, (h.get(p) ?? 0) + 1), g.set(x, (g.get(x) ?? 0) + 1);
  const y = (p) => [...p.values()].filter((x) => x > 1).length / p.size, k = y(h) <= Ea, v = y(g) <= Ea;
  return !k && !v || jm(a) ? "network" : "hierarchy";
}
function jm(e) {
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
const nd = "boothby.vizViews";
function rd() {
  try {
    const e = JSON.parse(localStorage.getItem(nd) ?? "{}");
    return e && typeof e == "object" ? e : {};
  } catch {
    return {};
  }
}
function Mm(e) {
  const t = rd()[Lr(Oe(e)[0] ?? e)];
  return t === "hierarchy" || t === "network" ? t : null;
}
function od(e, t) {
  try {
    localStorage.setItem(nd, JSON.stringify({ ...rd(), [Lr(Oe(e)[0] ?? e)]: t }));
  } catch {
  }
}
const Ca = [0.25, 0.33, 0.5, 0.67, 0.8, 0.9, 1, 1.1, 1.25, 1.5, 1.75, 2], qs = 0.1, bs = 2.5, ld = 1, Sl = (e) => Math.min(bs, Math.max(qs, e));
function id(e, t) {
  return t > 0 ? Ca.find((n) => n > e + 1e-3) ?? bs : [...Ca].reverse().find((n) => n < e - 1e-3) ?? qs;
}
function _m(e, t, n, r) {
  return e <= 0 || t <= 0 || n <= 0 || r <= 0 ? 1 : Sl(Math.min(n / e, r / t, ld));
}
const sd = (e) => Math.exp(-e * 2e-3);
function Nm(e, t) {
  return e.length === t.length && e.every((n, r) => Object.is(n, t[r]));
}
function eu(e, t, { keepWhileLoading: n = !1 } = {}) {
  const [r, o] = j.useState(), [l, i] = j.useState(), [s, u] = j.useState(0);
  j.useEffect(() => {
    let g = !0;
    return i(void 0), e().then((y) => g && o({ data: y, deps: t })).catch((y) => g && i(String(y))), () => {
      g = !1;
    };
  }, [...t, s]);
  const a = j.useCallback(() => u((g) => g + 1), []);
  return { data: r && (n || Nm(r.deps, t)) ? r.data : void 0, error: l, reload: a };
}
function zm({ error: e }) {
  if (!e) return null;
  const t = /^(An item named [“"])(.+)([”"] already exists)$/.exec(e);
  return t ? /* @__PURE__ */ d.jsxs("div", { className: "error", children: [
    t[1],
    /* @__PURE__ */ d.jsx("a", { href: Ie.item(t[2]), children: t[2] }),
    t[3]
  ] }) : /* @__PURE__ */ d.jsx("div", { className: "error", children: e });
}
let ja = !1;
function ud({ children: e }) {
  const [t, n] = j.useState(ja), r = j.useId();
  return /* @__PURE__ */ d.jsxs("div", { className: "viz-controls", children: [
    /* @__PURE__ */ d.jsxs(
      "button",
      {
        className: "viz-menu-btn",
        "aria-expanded": t,
        "aria-controls": r,
        onClick: () => {
          ja = !t, n(!t);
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
function ad({
  item: e,
  keyName: t,
  active: n,
  categories: r = []
}) {
  const o = [
    { id: "hierarchy", label: "Hierarchy", href: Ie.graph(e, t, r) },
    { id: "network", label: "Network", href: Ie.network(e, t, r) }
  ];
  return /* @__PURE__ */ d.jsx("nav", { className: "viz-toggle", "aria-label": "Visualization", children: o.map((l) => /* @__PURE__ */ d.jsx("a", { href: l.href, onClick: () => od(t, l.id), "aria-current": l.id === n ? "page" : void 0, className: l.id === n ? "active" : void 0, children: l.label }, l.id)) });
}
function cd({
  item: e,
  keyName: t,
  categories: n,
  view: r
}) {
  const { data: o } = eu(() => tt.distinctKeys(), []), l = r === "network" ? Ie.network : Ie.graph, i = Oe(t), s = (a) => td(l(e, a, n)), u = [...i, ...(o ?? []).filter((a) => !i.some((h) => h.toLowerCase() === a.toLowerCase()))];
  return /* @__PURE__ */ d.jsxs("span", { className: "key-selector", children: [
    i.map((a, h) => /* @__PURE__ */ d.jsxs("span", { className: "key-choice", children: [
      /* @__PURE__ */ d.jsx("select", { "aria-label": i.length > 1 ? `Key ${h + 1}` : "Key", value: a, onChange: (g) => s(km(t, h, g.target.value)), children: Sa(u, i, a).map((g) => /* @__PURE__ */ d.jsx("option", { value: g, children: g }, g)) }),
      /* @__PURE__ */ d.jsx("a", { className: "key-link small", href: Ie.key(a), title: `Open the “${a}” key page`, "aria-label": `Open the “${a}” key page`, children: "↗" }),
      i.length > 1 && /* @__PURE__ */ d.jsx("button", { className: "small", onClick: () => s(Sm(t, h)), title: `Stop showing “${a}”`, "aria-label": `Remove key ${a}`, children: "×" })
    ] }, `${h}\0${a}`)),
    /* @__PURE__ */ d.jsxs("select", { "aria-label": "Add a key", value: "", onChange: (a) => a.target.value && s(xm(t, a.target.value)), children: [
      /* @__PURE__ */ d.jsx("option", { value: "", children: "＋ add key" }),
      Sa(u, i).map((a) => /* @__PURE__ */ d.jsx("option", { value: a, children: a }, a))
    ] })
  ] });
}
function fd({
  item: e,
  keyName: t,
  categories: n,
  view: r
}) {
  const o = r === "network" ? Ie.network : Ie.graph;
  return /* @__PURE__ */ d.jsxs("p", { className: "viz-params small", children: [
    /* @__PURE__ */ d.jsxs("span", { children: [
      "Category: ",
      n.length ? n.join(", ") : "any"
    ] }),
    n.length > 0 && /* @__PURE__ */ d.jsxs(d.Fragment, { children: [
      " ",
      /* @__PURE__ */ d.jsx("button", { className: "small", onClick: () => td(o(e, t, [])), children: "Clear Category" })
    ] })
  ] });
}
function dd({
  zoom: e,
  onStep: t,
  onActualSize: n,
  onFit: r
}) {
  return /* @__PURE__ */ d.jsxs("div", { className: "zoom-controls", role: "group", "aria-label": "Zoom", children: [
    /* @__PURE__ */ d.jsx("button", { onClick: () => t(-1), disabled: e <= qs + 1e-9, title: "Zoom out", "aria-label": "Zoom out", children: /* @__PURE__ */ d.jsx(Ma, { minus: !0 }) }),
    /* @__PURE__ */ d.jsxs("button", { className: "zoom-level", onClick: n, title: "Actual size (100%)", children: [
      Math.round(e * 100),
      "%"
    ] }),
    /* @__PURE__ */ d.jsx("button", { onClick: () => t(1), disabled: e >= bs - 1e-9, title: "Zoom in", "aria-label": "Zoom in", children: /* @__PURE__ */ d.jsx(Ma, {}) }),
    /* @__PURE__ */ d.jsx("span", { className: "zoom-sep" }),
    /* @__PURE__ */ d.jsx("button", { onClick: r, title: "Zoom to fit", "aria-label": "Zoom to fit", children: /* @__PURE__ */ d.jsx(Lm, {}) })
  ] });
}
function Ma({ minus: e = !1 }) {
  return /* @__PURE__ */ d.jsxs("svg", { width: "14", height: "14", viewBox: "0 0 16 16", fill: "none", stroke: "currentColor", strokeWidth: "1.6", strokeLinecap: "round", "aria-hidden": "true", children: [
    /* @__PURE__ */ d.jsx("path", { d: "M3 8h10" }),
    !e && /* @__PURE__ */ d.jsx("path", { d: "M8 3v10" })
  ] });
}
function Lm() {
  return /* @__PURE__ */ d.jsx("svg", { width: "14", height: "14", viewBox: "0 0 16 16", fill: "none", stroke: "currentColor", strokeWidth: "1.6", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: /* @__PURE__ */ d.jsx("path", { d: "M2 6V2h4M10 2h4v4M14 10v4h-4M6 14H2v-4" }) });
}
const Pm = "Scroll to move around, Ctrl + scroll to zoom around the pointer.", Tm = 300;
function pd() {
  const [e, t] = j.useState(!1);
  return j.useEffect(() => {
    const n = setTimeout(() => t(!0), Tm);
    return () => clearTimeout(n);
  }, []), e ? /* @__PURE__ */ d.jsx("p", { className: "muted loading", role: "status", children: "Loading…" }) : null;
}
function hd(e) {
  return null;
}
function md(e) {
  return null;
}
const nt = 160, Dt = 58, _a = 16, $m = 56, xo = 24, Rm = 3, ko = 44, Im = 24, qt = (e) => e.toLowerCase(), gd = "\0";
function Om(e, t, n, r) {
  const o = /* @__PURE__ */ new Set(), l = (s, u, a) => {
    const h = u ? `${u}${gd}${qt(s.name)}` : qt(s.name), g = {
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
    }, y = qt(s.name);
    if (s.isItem ? a.has(y) ? g.kind = "loop" : o.has(y) && (g.kind = "repeat") : g.kind = "text", g.kind !== "item") return g;
    o.add(y);
    const k = n.get(y);
    if (r.has(h) && k) {
      g.expanded = !0;
      const v = new Set(a).add(y);
      g.children = k.map((p) => l(p, h, v));
    }
    return g;
  }, i = n.get(qt(e)) ?? [];
  return l(
    { name: e, isItem: !0, childCount: i.length, propertyCount: t },
    "",
    /* @__PURE__ */ new Set()
  );
}
function yd(e, t, n) {
  e.y = n;
  const r = e.children, o = n + Dt + $m;
  if (e.ladder = r.length >= Rm && r.every((s) => s.children.length === 0), r.length === 0)
    return e.x = t + nt / 2, nt;
  if (e.ladder)
    return e.x = t + nt + ko / 2, r.forEach((s, u) => {
      const a = u % 2;
      s.y = o + Math.floor(u / 2) * (Dt + Im), s.x = a === 0 ? e.x - ko / 2 - nt / 2 : e.x + ko / 2 + nt / 2, s.ladder = !1;
    }), nt * 2 + ko;
  let l = t;
  for (const s of r) l += yd(s, l, o) + _a;
  const i = l - _a - t;
  return e.x = (r[0].x + r[r.length - 1].x) / 2, i;
}
function vd(e, t) {
  const n = e.y + Dt + 12;
  if (e.ladder) {
    const l = t.y + Dt / 2, i = t.x < e.x ? t.x + nt / 2 + 2 : t.x - nt / 2 - 2;
    return `M${e.x},${n} V${l} H${i}`;
  }
  const r = t.y - 2, o = (n + r) / 2;
  return `M${e.x},${n} C${e.x},${o} ${t.x},${o} ${t.x},${r}`;
}
function wd(e, t = []) {
  return t.push(e), e.children.forEach((n) => wd(n, t)), t;
}
const Na = (e) => e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"), Fm = (e, t) => e.length > t ? `${e.slice(0, t - 1)}…` : e;
function Dm(e, t, n) {
  const r = e.flatMap((l) => l.children.map((i) => `<path d="${vd(l, i)}" marker-end="url(#arrow)"/>`)), o = e.map((l) => {
    const i = l.x - nt / 2, s = l.kind === "text" ? ' stroke-dasharray="5 3"' : "", u = l.kind === "text" ? "" : `<text x="${i + nt - 8}" y="${l.y + Dt - 8}" text-anchor="end" font-size="11" fill="#777">${l.propertyCount.toLocaleString()}</text>`;
    return `<g><title>${Na(l.name)}</title><rect x="${i}" y="${l.y}" width="${nt}" height="${Dt}" rx="8" fill="#fff" stroke="#888"${s}/><text x="${l.x}" y="${l.y + Dt / 2 + 5}" text-anchor="middle" font-size="13" fill="#222">${Na(Fm(l.name, 22))}</text>` + u + "</g>";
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
const za = "http://www.w3.org/2000/svg", Am = [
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
function Ji(e, t, n, r = "network") {
  return `${e} - ${t} ${r}.${n}`.replace(/[\\/:*?"<>|]/g, "_");
}
const Um = (e) => !e || e === "transparent" || /rgba\(.*,\s*0\)$/.test(e);
function Bm(e, t) {
  const n = e.querySelector(".net-diagram"), r = n.cloneNode(!0), o = [n, ...n.querySelectorAll("*")], l = [r, ...r.querySelectorAll("*")];
  o.forEach((h, g) => {
    const y = getComputedStyle(h), k = Am.map((v) => [v, y.getPropertyValue(v)]).filter(([, v]) => v).map(([v, p]) => `${v}:${p}`).join(";");
    k && l[g].setAttribute("style", k);
  }), r.removeAttribute("transform"), r.querySelectorAll(".net-toggle").forEach((h) => h.remove());
  for (const h of r.querySelectorAll("*"))
    for (const g of ["href", "role", "tabindex", "aria-label", "aria-disabled", "aria-expanded"]) h.removeAttribute(g);
  const i = Math.ceil(t.w), s = Math.ceil(t.h), u = document.createElementNS(za, "svg");
  u.setAttribute("width", String(i)), u.setAttribute("height", String(s)), u.setAttribute("viewBox", `${t.x} ${t.y} ${t.w} ${t.h}`);
  const a = [getComputedStyle(e).backgroundColor, getComputedStyle(document.body).backgroundColor].find(
    (h) => !Um(h)
  );
  if (a) {
    const h = document.createElementNS(za, "rect");
    for (const [g, y] of [["x", t.x], ["y", t.y], ["width", t.w], ["height", t.h]]) h.setAttribute(g, String(y));
    h.setAttribute("fill", a), u.append(h);
  }
  return u.append(r), { svg: new XMLSerializer().serializeToString(u), width: i, height: s };
}
async function xd(e, t, n) {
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
const Vm = (e, t, n = `${t}s`) => `${e.toLocaleString()} ${e === 1 ? t : n}`;
function tu(e, t, n) {
  return n ? `Downloaded ${e} as ${t}.` : `Exported ${e} to ${t}.`;
}
const nu = () => !0;
async function ru(e) {
  return e;
}
function Hm(e) {
  return null;
}
function kd({ children: e }) {
  return /* @__PURE__ */ d.jsx(d.Fragment, { children: e });
}
function Wm({ item: e, keyName: t, categories: n = [] }) {
  const r = n.join("\0"), o = j.useMemo(() => n, [r]), [l, i] = j.useState(), [s, u] = j.useState(0), [a, h] = j.useState(/* @__PURE__ */ new Map()), [g, y] = j.useState(/* @__PURE__ */ new Set()), [k, v] = j.useState(/* @__PURE__ */ new Set()), [p, x] = j.useState(), [f, c] = j.useState(), { canvasRef: m, zoom: w, zoomTo: C, zoomBy: _, setZoomNow: z } = Gm(l), { data: P } = eu(() => tt.isFavoriteGraph(), [e, t]), [B, $] = j.useState(), [q, ze] = j.useState(0);
  j.useEffect(() => $(void 0), [e, t]);
  const [ae, Et] = j.useState(!1), [Qe, De] = j.useState();
  j.useEffect(() => {
    let O = !0;
    return i(void 0), x(void 0), c(void 0), De(void 0), z(1), Promise.all([tt.getItem(e), tt.graphChildren(e, t, o)]).then(([X, N]) => {
      if (O) {
        if (!X) return i(null);
        h(/* @__PURE__ */ new Map([[qt(X.name), N]])), y(/* @__PURE__ */ new Set([qt(X.name)])), v(/* @__PURE__ */ new Set()), u(X.properties.length), i(X.name);
      }
    }).catch((X) => O && x(String(X))), () => {
      O = !1;
    };
  }, [e, t, o]);
  const fe = async (O) => {
    if (c(void 0), De(void 0), O.expanded) {
      y((N) => {
        const I = new Set(N);
        return I.delete(O.id), I;
      });
      return;
    }
    const X = qt(O.name);
    if (!a.has(X)) {
      v((N) => new Set(N).add(O.id));
      try {
        const N = await tt.graphChildren(O.name, t, o);
        h((I) => new Map(I).set(X, N));
      } catch (N) {
        c(String(N));
        return;
      } finally {
        v((N) => {
          const I = new Set(N);
          return I.delete(O.id), I;
        });
      }
    }
    y((N) => new Set(N).add(O.id));
  }, L = /* @__PURE__ */ d.jsxs("header", { className: "graph-header", children: [
    l && P !== void 0 && /* @__PURE__ */ d.jsx(
      hd,
      {
        favorite: P,
        save: (O) => tt.setFavoriteGraph(),
        onError: $,
        onSaved: () => ze((O) => O + 1)
      },
      `${e}\0${t}`
    ),
    /* @__PURE__ */ d.jsx("p", { className: "muted small", children: "Visualization" }),
    /* @__PURE__ */ d.jsxs("h1", { className: "graph-title", children: [
      "Item ",
      /* @__PURE__ */ d.jsx("a", { href: Ie.item(l ?? e), children: l ?? e }),
      ", ",
      Oe(t).length > 1 ? "keys" : "key",
      " ",
      $e(t)
    ] }),
    /* @__PURE__ */ d.jsxs(ud, { children: [
      /* @__PURE__ */ d.jsx(kd, { topic: "visualizations", children: /* @__PURE__ */ d.jsx(ad, { item: e, keyName: t, active: "hierarchy", categories: o }) }),
      /* @__PURE__ */ d.jsxs("p", { className: "viz-key-row small", children: [
        Oe(t).length > 1 ? "Keys" : "Key",
        " ",
        /* @__PURE__ */ d.jsx(cd, { item: e, keyName: t, categories: o, view: "hierarchy" })
      ] }),
      /* @__PURE__ */ d.jsx(fd, { item: e, keyName: t, categories: o, view: "hierarchy" })
    ] }),
    B && /* @__PURE__ */ d.jsx("div", { className: "error", children: B }),
    /* @__PURE__ */ d.jsx(md, { item: l ?? e, keyName: t, version: q })
  ] });
  if (p) return /* @__PURE__ */ d.jsxs(d.Fragment, { children: [
    L,
    /* @__PURE__ */ d.jsx("div", { className: "error", children: p })
  ] });
  if (l === void 0) return /* @__PURE__ */ d.jsxs(d.Fragment, { children: [
    L,
    /* @__PURE__ */ d.jsx(pd, {})
  ] });
  if (l === null) return /* @__PURE__ */ d.jsxs(d.Fragment, { children: [
    L,
    /* @__PURE__ */ d.jsxs("p", { className: "empty", children: [
      "There is no item named “",
      e,
      "”."
    ] })
  ] });
  const D = Om(l, s, a, g), U = yd(D, xo, xo) + xo * 2, H = wd(D), W = Math.max(...H.map((O) => O.y)) + Dt + xo, Ae = [...g].some((O) => O.includes(gd)), he = () => {
    const O = m.current;
    O && (z(_m(U, W, O.clientWidth - 8, O.clientHeight - 8)), O.scrollTo(0, 0));
  }, Ke = async (O) => {
    c(void 0), De(void 0), Et(!0);
    try {
      const X = await ru(Ji(l, $e(t), O, "hierarchy"), [
        O === "svg" ? { name: "SVG image", extensions: ["svg"] } : { name: "PNG image", extensions: ["png"] }
      ]);
      if (!X) return;
      const N = Dm(H, U, W), I = O === "svg" ? new TextEncoder().encode(N) : await xd(N, U, W);
      await tt.saveFile(X, I), De(tu("the diagram", X, nu()));
    } catch (X) {
      c(String(X));
    } finally {
      Et(!1);
    }
  };
  return /* @__PURE__ */ d.jsxs(d.Fragment, { children: [
    L,
    /* @__PURE__ */ d.jsxs("div", { className: "net-toolbar", children: [
      /* @__PURE__ */ d.jsx("span", { children: Ae && /* @__PURE__ */ d.jsx("button", { className: "link-button", onClick: () => y(/* @__PURE__ */ new Set([qt(l)])), children: "Collapse all" }) }),
      /* @__PURE__ */ d.jsxs("span", { className: "net-actions", children: [
        /* @__PURE__ */ d.jsx("button", { onClick: () => Ke("svg"), disabled: ae, children: "Export SVG" }),
        /* @__PURE__ */ d.jsx("button", { onClick: () => Ke("png"), disabled: ae, children: "Export PNG" })
      ] })
    ] }),
    f && /* @__PURE__ */ d.jsx("div", { className: "error", children: f }),
    Qe && /* @__PURE__ */ d.jsx("p", { className: "notice", children: Qe }),
    D.children.length === 0 && (o.length > 0 && s > 0 ? /* @__PURE__ */ d.jsxs("p", { className: "empty", children: [
      "None of “",
      l,
      "”’s “",
      $e(t),
      "” values are items in Category: ",
      o.join(", "),
      ". Use Clear Category to show them all."
    ] }) : /* @__PURE__ */ d.jsxs("p", { className: "empty", children: [
      "“",
      l,
      "” has no “",
      $e(t),
      "” properties."
    ] })),
    /* @__PURE__ */ d.jsxs("div", { className: "graph-frame", children: [
      /* @__PURE__ */ d.jsx("div", { className: "graph-canvas", ref: m, children: /* @__PURE__ */ d.jsx("div", { className: "graph-sizer", style: { width: U * w, height: W * w }, children: /* @__PURE__ */ d.jsxs("div", { className: "graph-inner", style: { width: U, height: W, transform: `scale(${w})` }, children: [
        /* @__PURE__ */ d.jsxs("svg", { className: "graph-edges", width: U, height: W, "aria-hidden": "true", children: [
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
            (O) => O.children.map((X) => /* @__PURE__ */ d.jsx("path", { d: vd(O, X), markerEnd: "url(#arrow)" }, X.id))
          )
        ] }),
        H.map((O) => /* @__PURE__ */ d.jsx(
          Qm,
          {
            node: O,
            keyName: t,
            isRoot: O === D,
            loading: k.has(O.id),
            onToggle: () => fe(O)
          },
          O.id
        ))
      ] }) }) }),
      /* @__PURE__ */ d.jsx(dd, { zoom: w, onStep: _, onActualSize: () => C(1), onFit: he })
    ] }),
    /* @__PURE__ */ d.jsxs("p", { className: "muted small graph-hint", children: [
      "Each box’s “",
      $e(t),
      "” values are drawn below it. Click ",
      /* @__PURE__ */ d.jsx("b", { children: "+" }),
      " to show a box’s values, ",
      /* @__PURE__ */ d.jsx("b", { children: "−" }),
      " to hide them. Item names link to the item; other values to every property with that value. ",
      Pm
    ] })
  ] });
}
function Gm(e) {
  const t = j.useRef(null), [n, r] = j.useState(1), o = j.useRef(1);
  o.current = n;
  const l = j.useRef(null), i = (a, h, g) => {
    const y = t.current, k = Sl(a);
    if (y) {
      const v = h ?? y.clientWidth / 2, p = g ?? y.clientHeight / 2, x = o.current;
      l.current = { cx: (y.scrollLeft + v) / x, cy: (y.scrollTop + p) / x, vx: v, vy: p };
    }
    o.current = k, r(k);
  }, s = (a) => i(id(o.current, a)), u = (a) => {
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
      i(o.current * sd(g.deltaY), g.clientX - y.left, g.clientY - y.top);
    };
    return a.addEventListener("wheel", h, { passive: !1 }), () => a.removeEventListener("wheel", h);
  }, [e]), { canvasRef: t, zoom: n, zoomTo: i, zoomBy: s, setZoomNow: u };
}
function Qm({
  node: e,
  keyName: t,
  isRoot: n,
  loading: r,
  onToggle: o
}) {
  const l = ["gnode", `gnode-${e.kind}`, n ? "gnode-root" : ""].join(" ").trim(), i = e.kind === "text" ? Ie.value(e.name) : Ie.item(e.name), s = e.kind === "item" && e.childCount > 0 && !n;
  return /* @__PURE__ */ d.jsxs(
    "div",
    {
      className: l,
      style: { left: e.x - nt / 2, top: e.y, width: nt, height: Dt },
      title: e.name,
      children: [
        /* @__PURE__ */ d.jsx("a", { href: i, children: e.name }),
        e.kind !== "text" && /* @__PURE__ */ d.jsx(
          "span",
          {
            className: e.propertyCount === 0 ? "gnode-props gnode-props-empty" : "gnode-props",
            title: Vm(e.propertyCount, "property", "properties"),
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
            title: e.expanded ? "Remove the boxes this added" : `Add its ${e.childCount.toLocaleString()} “${$e(t)}” values`,
            "aria-expanded": e.expanded,
            children: r ? "…" : e.expanded ? "−" : `+${e.childCount.toLocaleString()}`
          }
        )
      ]
    }
  );
}
const ye = (e) => e.toLowerCase();
function Km(e) {
  const t = ye(e.name);
  return { start: t, nodes: /* @__PURE__ */ new Map([[t, e]]), open: /* @__PURE__ */ new Map(), visible: [t] };
}
function Ym(e, t) {
  const n = /* @__PURE__ */ new Set([e]), r = [e];
  for (let o = 0; o < r.length; o++)
    for (const l of t.get(r[o]) ?? [])
      n.has(l) || (n.add(l), r.push(l));
  return r;
}
function Sd(e, t) {
  const n = Ym(e.start, t), r = new Set(n), o = e.visible.filter((u) => r.has(u)), l = new Set(o), i = [...o, ...n.filter((u) => !l.has(u))], s = new Map([...t].filter(([u]) => r.has(u)));
  return { ...e, open: s, visible: i };
}
function Xm(e, t, n) {
  const r = ye(t), o = new Map(e.nodes);
  for (const s of n) o.set(ye(s.name), s);
  const l = n.map((s) => ye(s.name)).filter((s) => s !== r), i = new Map(e.open).set(r, l);
  return Sd({ ...e, nodes: o }, i);
}
function Zm(e, t) {
  const n = new Map(e.open);
  return n.delete(ye(t)), Sd(e, n);
}
const qi = (e, t) => e.open.has(ye(t));
function Jl(e, t) {
  const n = e.nodes.get(ye(t));
  if (!n || qi(e, t)) return !1;
  const r = new Set(e.visible);
  return n.neighbors.some((o) => !r.has(ye(o)));
}
function bi(e) {
  const t = e.visible.map((l) => e.nodes.get(l)), n = t.length, r = /* @__PURE__ */ new Map();
  t.forEach((l, i) => {
    for (const { value: s } of l.values) {
      const u = ye(s), a = r.get(u);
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
    const i = Math.floor(l / n), s = l % n, u = o.get(l), a = /* @__PURE__ */ new Set(), h = t[i].values.map((g) => g.value).filter((g) => u.has(ye(g)) && !a.has(ye(g)) && a.add(ye(g)));
    return { a: e.visible[i], b: e.visible[s], shared: h };
  });
}
const Jm = (e) => e.shared.length > 1 ? String(e.shared.length) : null;
function Ed(e, t) {
  const n = e.findIndex((r) => ye(r) === ye(t ?? ""));
  return Math.min(n < 0 ? 0 : n, 2);
}
function qm(e, t, n) {
  var l;
  if (n.length < 2) return 0;
  const r = new Set(t.shared.map(ye));
  let o = 2;
  for (const i of [t.a, t.b])
    for (const s of ((l = e.nodes.get(i)) == null ? void 0 : l.values) ?? [])
      r.has(ye(s.value)) && (o = Math.min(o, Ed(n, s.key)));
  return o;
}
const ql = ["#4e79a7", "#f28e2b", "#59a14f", "#e15759", "#b07aa1", "#76b7b2", "#c9a227", "#9c755f"], Cd = "#9a9a9a", jd = "#5f6b7a";
function bm(e) {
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
  const r = [...t.values()].sort((i, s) => s.count - i.count || i.label.localeCompare(s.label)), o = r.slice(0, ql.length).map((i, s) => ({ label: i.label, count: i.count, colour: ql[s] })), l = r.slice(ql.length).reduce((i, s) => i + s.count, 0);
  return l > 0 && o.push({ label: "Other categories", count: l, colour: jd }), n > 0 && o.push({ label: "No category", count: n, colour: Cd }), o;
}
function eg(e, t, n = bi(e)) {
  const r = bm(e), o = (i) => {
    var s;
    return i ? ((s = r.find((u) => u.label.toLowerCase() === i.toLowerCase())) == null ? void 0 : s.colour) ?? jd : Cd;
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
function tg(e, t) {
  const n = /* @__PURE__ */ new Map();
  for (const { source: l, target: i } of t)
    n.set(l, [...n.get(l) ?? [], i]), n.set(i, [...n.get(i) ?? [], l]);
  const r = /* @__PURE__ */ new Map([[e, 0]]), o = [e];
  for (let l = 0; l < o.length; l++)
    for (const i of n.get(o[l]) ?? [])
      r.has(i) || (r.set(i, r.get(o[l]) + 1), o.push(i));
  return r;
}
function ng(e, t) {
  if (!e) return /* @__PURE__ */ new Set();
  const n = /* @__PURE__ */ new Set([e]);
  for (const { source: r, target: o } of t)
    r === e && n.add(o), o === e && n.add(r);
  return n;
}
const rg = 8;
function og(e, t = rg) {
  return { shown: e.slice(0, t), more: Math.max(0, e.length - t) };
}
const lg = 60, ig = 0.08;
function sg(e) {
  const { nodes: t, camera: n, hovered: r, neighbours: o, detail: l, cap: i = lg } = e;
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
    if (c === 2 && m < ig) break;
    p.push({ id: x.id, opacity: c === 1 ? Math.max(m, 0.5) : m, detail: x.id === r || l.has(x.id) });
  }
  return { labels: p, nearest: a, radius: u };
}
function ug(e, t) {
  return { near: Math.max(e, 1), far: Math.max(e, 1) + Math.max(2.5 * t, 50) };
}
function ag(e, t, n, r) {
  let o = Math.atan2(r - t, n - e) * 180 / Math.PI;
  return o > 90 && (o -= 180), o < -90 && (o += 180), o;
}
function cg(e, t) {
  const n = e.trim().toLowerCase();
  if (!n) return;
  const r = (o) => o.name.toLowerCase();
  return t.find((o) => r(o) === n) ?? t.find((o) => r(o).startsWith(n)) ?? t.find((o) => r(o).includes(n));
}
const fg = 0, dg = 2;
function pg(e) {
  const t = e;
  t.enableZoom = !0, t.zoomToCursor = !0, t.zoomSpeed = 1.2, t.touches = { ONE: fg, TWO: dg };
}
function bl(e, t, n) {
  if (!t) return !1;
  const r = t.get(e);
  return r === void 0 || r > n;
}
const hg = [1, 2, 3, 4], mg = 2, Md = "boothby.networkDimension";
function gg(e = globalThis.localStorage) {
  try {
    return (e == null ? void 0 : e.getItem(Md)) === "3d" ? "3d" : "2d";
  } catch {
    return "2d";
  }
}
function yg(e, t = globalThis.localStorage) {
  try {
    t == null || t.setItem(Md, e);
  } catch {
  }
}
function vg(e = globalThis.document) {
  if (typeof globalThis.WebGLRenderingContext > "u") return !1;
  try {
    const t = e == null ? void 0 : e.createElement("canvas");
    return !!(t != null && t.getContext("webgl2") || t != null && t.getContext("webgl"));
  } catch {
    return !1;
  }
}
const wg = 280, xg = 1500, kg = 5, La = () => getComputedStyle(document.documentElement).getPropertyValue("--bg").trim() || "#ffffff", Sg = (e, t) => {
  const n = parseInt(e.slice(1), 16);
  return `rgba(${n >> 16 & 255},${n >> 8 & 255},${n & 255},${t})`;
};
function Eg({
  state: e,
  keyName: t,
  canExpand: n,
  busy: r,
  exportName: o,
  onToggle: l,
  onMessage: i
}) {
  const s = j.useRef(null), u = j.useRef(null), a = j.useRef(), h = j.useRef(/* @__PURE__ */ new Map()), [g, y] = j.useState(!1), [k, v] = j.useState(), [p, x] = j.useState(null), [f, c] = j.useState(null), [m, w] = j.useState(null), [C, _] = j.useState(null), [z, P] = j.useState(""), [B, $] = j.useState(!1), q = j.useRef(null), ze = j.useRef(), [ae, Et] = j.useState(mg), Qe = j.useRef(), De = j.useRef({ onToggle: l, busy: r });
  De.current = { onToggle: l, busy: r };
  const fe = j.useMemo(() => eg(e, n), [e, n]), L = j.useMemo(() => f ? tg(f, fe.links) : null, [f, fe]), D = j.useMemo(() => ng(p, fe.links), [p, fe]), U = j.useMemo(() => new Set([f, C].filter((N) => !!N)), [f, C]), H = j.useRef({ hovered: p, neighbours: D, detail: U, hoverLink: m });
  H.current = { hovered: p, neighbours: D, detail: U, hoverLink: m };
  const W = (N) => {
    const I = a.current;
    if (!I || N.x === void 0) return;
    const G = 1 + 120 / (Math.hypot(N.x, N.y ?? 0, N.z ?? 0) || 1);
    I.cameraPosition({ x: N.x * G, y: (N.y ?? 0) * G, z: (N.z ?? 0) * G }, { x: N.x, y: N.y ?? 0, z: N.z ?? 0 }, 900);
  }, Ae = (N) => {
    c(N);
    const I = h.current.get(N);
    I && W(I);
  };
  j.useEffect(() => {
    let N = !0, I;
    return import("./3d-force-graph-DlZeB9JW.js").then(({ default: V }) => {
      !N || !s.current || (I = new V(s.current, {
        controlType: "orbit",
        // Kept, so Export PNG can read the picture back.
        rendererConfig: { preserveDrawingBuffer: !0, antialias: !0, alpha: !0 }
      }), pg(I.controls()), import("./three.module-UXXxHMEP.js").then((G) => G.dl).then(({ Fog: G }) => {
        if (!N || !I) return;
        const me = new G(La(), 1, 2e3);
        ze.current = me, I.scene().fog = me;
      }), I.backgroundColor("rgba(0,0,0,0)").width(s.current.clientWidth || 800).height(s.current.clientHeight || 500).nodeId("id").nodeLabel(() => "").linkLabel(() => "").linkOpacity(0.35).linkHoverPrecision(4).onLinkHover((G) => w(G ?? null)).onNodeHover((G) => x(G ? G.id : null)).onNodeClick((G) => {
        const me = G;
        if (Qe.current) {
          clearTimeout(Qe.current), Qe.current = void 0, Ae(me.id);
          return;
        }
        Qe.current = setTimeout(() => {
          Qe.current = void 0, window.location.assign(Ie.item(me.name));
        }, wg);
      }).onNodeRightClick((G) => {
        De.current.busy || De.current.onToggle(G.name);
      }), a.current = I, y(!0));
    }).catch((V) => N && v(`The 3D view couldn’t load: ${V}`)), () => {
      N = !1, clearTimeout(Qe.current), I == null || I._destructor(), a.current = void 0;
    };
  }, []), j.useEffect(() => {
    const N = s.current;
    if (!g || !N || typeof ResizeObserver > "u") return;
    const I = new ResizeObserver(() => {
      var V;
      return (V = a.current) == null ? void 0 : V.width(N.clientWidth).height(N.clientHeight);
    });
    return I.observe(N), () => I.disconnect();
  }, [g]), j.useEffect(() => {
    const N = a.current;
    if (!g || !N) return;
    const I = h.current, V = /* @__PURE__ */ new Map(), G = (Z) => {
      var zt;
      for (const Se of fe.links) {
        const ve = Se.source === Z ? Se.target : Se.target === Z ? Se.source : null;
        if (ve && ((zt = I.get(ve)) == null ? void 0 : zt.x) !== void 0) return I.get(ve);
      }
    };
    for (const Z of fe.nodes) {
      const zt = I.get(Z.id);
      if (zt)
        V.set(Z.id, Object.assign(zt, Z));
      else {
        const Se = G(Z.id), ve = () => (Math.random() - 0.5) * 20;
        V.set(Z.id, Se ? { ...Z, x: Se.x + ve(), y: (Se.y ?? 0) + ve(), z: (Se.z ?? 0) + ve() } : { ...Z });
      }
    }
    h.current = V;
    const me = fe.nodes.length > 1e3;
    N.nodeResolution(me ? 6 : 12).nodeVal((Z) => Z.isStart ? 4 : Z.expandable ? 2 : 1).graphData({ nodes: [...V.values()], links: fe.links.map((Z) => ({ ...Z })) });
  }, [g, fe]), j.useEffect(() => {
    const N = a.current;
    !g || !N || N.nodeColor((I) => {
      const V = I;
      return bl(V.id, L, ae) ? Sg(V.colour, 0.12) : V.colour;
    }).linkColor((I) => {
      const V = I, G = (Z) => typeof Z == "string" ? Z : Z.id;
      return bl(G(V.source), L, ae) || bl(G(V.target), L, ae) ? "rgba(140,140,140,0.08)" : V === m ? "#d99a00" : "#8a8a8a";
    }).linkWidth((I) => I === m ? 2 : 0.5);
  }, [g, L, ae, fe, m]), j.useEffect(() => {
    if (!f) return;
    const N = (I) => I.key === "Escape" && c(null);
    return window.addEventListener("keydown", N), () => window.removeEventListener("keydown", N);
  }, [f]), j.useEffect(() => {
    if (!C) return;
    const N = (I) => I.key === "Escape" && _(null);
    return window.addEventListener("keydown", N), () => window.removeEventListener("keydown", N);
  }, [C]), j.useEffect(() => {
    const N = a.current, I = u.current;
    if (!g || !N || !I) return;
    const V = /* @__PURE__ */ new Map();
    let G = 0, me = 0, Z = [];
    const zt = (ve, Lt) => {
      const Ue = h.current.get(ve), ht = document.createElement("div");
      ht.className = "net3d-label", ht.dataset.id = ve;
      const pn = document.createElement("strong");
      if (pn.className = "net3d-name", pn.textContent = (Ue == null ? void 0 : Ue.name) ?? ve, ht.append(pn), Lt && Ue && Ue.values.length > 0) {
        const { shown: Pt, more: Ye } = og(Ue.values), re = document.createElement("ul");
        re.className = "net3d-bullets";
        for (const de of Pt) re.append(Object.assign(document.createElement("li"), { textContent: de }));
        Ye > 0 && re.append(Object.assign(document.createElement("li"), { textContent: `+${Ye.toLocaleString()} more`, className: "muted" })), ht.append(re);
      }
      return ht.dataset.detail = Lt ? "true" : "false", ht;
    }, Se = () => {
      const ve = H.current, Lt = [...h.current.values()].filter((re) => re.x !== void 0), Ue = N.camera().position, ht = { x: Number(Ue.x) || 0, y: Number(Ue.y) || 0, z: Number(Ue.z) || 0 }, pn = Lt.length > xg ? kg : 1;
      if (me++ % pn === 0) {
        const re = sg({
          nodes: Lt.map((K) => ({ id: K.id, x: K.x, y: K.y ?? 0, z: K.z ?? 0 })),
          camera: ht,
          hovered: ve.hovered,
          neighbours: ve.neighbours,
          detail: ve.detail
        });
        if (Z = re.labels, ze.current) {
          const { near: K, far: je } = ug(re.nearest, re.radius);
          ze.current.near = K, ze.current.far = je;
        }
        const de = new Map(Z.map((K) => [K.id, K]));
        for (const [K, je] of V)
          (!de.has(K) || je.dataset.detail === "true" !== de.get(K).detail) && (je.remove(), V.delete(K));
        for (const K of Z)
          if (!V.has(K.id)) {
            const je = zt(K.id, K.detail);
            V.set(K.id, je), I.append(je);
          }
      }
      for (const re of Z) {
        const de = h.current.get(re.id), K = V.get(re.id);
        if (!K || (de == null ? void 0 : de.x) === void 0) continue;
        const je = N.graph2ScreenCoords(de.x, de.y ?? 0, de.z ?? 0);
        K.style.transform = `translate(${Math.round(je.x)}px, ${Math.round(je.y)}px)`, K.style.opacity = String(Math.round(re.opacity * 100) / 100), K.style.zIndex = re.detail ? "2" : "1";
      }
      const Pt = q.current, Ye = ve.hoverLink;
      if (Pt) {
        const re = Ye && h.current.get(typeof Ye.source == "string" ? Ye.source : Ye.source.id), de = Ye && h.current.get(typeof Ye.target == "string" ? Ye.target : Ye.target.id);
        if ((re == null ? void 0 : re.x) !== void 0 && (de == null ? void 0 : de.x) !== void 0) {
          const K = N.graph2ScreenCoords(re.x, re.y ?? 0, re.z ?? 0), je = N.graph2ScreenCoords(de.x, de.y ?? 0, de.z ?? 0);
          Pt.hidden = !1, Pt.style.transform = `translate(${Math.round((K.x + je.x) / 2)}px, ${Math.round((K.y + je.y) / 2)}px) translate(-50%, -50%) rotate(${ag(K.x, K.y, je.x, je.y).toFixed(1)}deg)`;
        } else
          Pt.hidden = !0;
      }
      G = requestAnimationFrame(Se);
    };
    return Se(), () => {
      cancelAnimationFrame(G), I.replaceChildren();
    };
  }, [g]), j.useEffect(() => {
    var G;
    if (!g) return;
    const N = () => {
      var me;
      return (me = ze.current) == null ? void 0 : me.color.set(La());
    }, I = new MutationObserver(N);
    I.observe(document.documentElement, { attributes: !0, attributeFilter: ["data-theme", "class"] });
    const V = typeof matchMedia == "function" ? matchMedia("(prefers-color-scheme: dark)") : void 0;
    return (G = V == null ? void 0 : V.addEventListener) == null || G.call(V, "change", N), () => {
      var me;
      I.disconnect(), (me = V == null ? void 0 : V.removeEventListener) == null || me.call(V, "change", N);
    };
  }, [g]);
  const he = (N) => {
    N.preventDefault();
    const I = cg(z, [...h.current.values()]);
    $(!I && z.trim() !== ""), I && (_(I.id), W(I));
  }, Ke = () => {
    var N;
    c(null), _(null), (N = a.current) == null || N.zoomToFit(600, 40);
  }, O = async () => {
    var N;
    v(void 0);
    try {
      const I = await ru(o, [{ name: "PNG image", extensions: ["png"] }]), V = (N = a.current) == null ? void 0 : N.renderer().domElement;
      if (!I || !V) return;
      const G = await new Promise((me) => V.toBlob(me, "image/png"));
      if (!G) throw new Error("The picture couldn’t be made");
      await tt.saveFile(I, new Uint8Array(await G.arrayBuffer())), i(tu("the current view", I, nu()));
    } catch (I) {
      v(String(I));
    }
  }, X = f ?? p ?? e.start;
  return /* @__PURE__ */ d.jsxs(d.Fragment, { children: [
    /* @__PURE__ */ d.jsxs("div", { className: "net3d-toolbar", children: [
      /* @__PURE__ */ d.jsx("button", { onClick: Ke, disabled: !g, children: "Reset view" }),
      /* @__PURE__ */ d.jsx("button", { onClick: () => Ae(X), disabled: !g, title: "Fly to a node and dim what is far from it (or double-click a node)", children: "Focus" }),
      /* @__PURE__ */ d.jsxs("label", { children: [
        "Focus depth",
        " ",
        /* @__PURE__ */ d.jsx("select", { value: ae, onChange: (N) => Et(Number(N.target.value)), children: hg.map((N) => /* @__PURE__ */ d.jsx("option", { value: N, children: N }, N)) })
      ] }),
      /* @__PURE__ */ d.jsxs("form", { onSubmit: he, className: "net3d-find", role: "search", children: [
        /* @__PURE__ */ d.jsx(
          "input",
          {
            type: "search",
            "aria-label": "Find a node",
            placeholder: "Find a node…",
            value: z,
            onChange: (N) => {
              P(N.target.value), $(!1);
            }
          }
        ),
        /* @__PURE__ */ d.jsx("button", { type: "submit", disabled: !g, children: "Find" }),
        B && /* @__PURE__ */ d.jsx("span", { className: "muted small", role: "status", children: "Not on screen" })
      ] }),
      f && /* @__PURE__ */ d.jsx("button", { onClick: () => c(null), title: "Or press Escape", children: "Leave focus" }),
      /* @__PURE__ */ d.jsx("span", { className: "net-actions", children: /* @__PURE__ */ d.jsx("button", { onClick: O, disabled: !g, children: "Export PNG" }) })
    ] }),
    /* @__PURE__ */ d.jsx(zm, { error: k }),
    /* @__PURE__ */ d.jsxs("div", { className: "graph-frame net3d-frame", children: [
      /* @__PURE__ */ d.jsx("div", { ref: s, className: "net3d-canvas", role: "group", "aria-label": `3D network of “${$e(t)}”` }),
      /* @__PURE__ */ d.jsx("div", { ref: u, className: "net3d-labels", "aria-hidden": "true" }),
      /* @__PURE__ */ d.jsx("div", { ref: q, className: "net3d-linklabel", hidden: !0, children: m && /* @__PURE__ */ d.jsxs(d.Fragment, { children: [
        /* @__PURE__ */ d.jsx("strong", { children: $e(t) }),
        /* @__PURE__ */ d.jsxs("span", { className: "muted small", children: [
          " ",
          m.shared.join(", ")
        ] })
      ] }) }),
      !g && !k && /* @__PURE__ */ d.jsx("p", { className: "net3d-loading muted", children: "Loading the 3D view…" }),
      fe.legend.length > 0 && /* @__PURE__ */ d.jsx("ul", { className: "net3d-legend small", "aria-label": "Categories", children: fe.legend.map((N) => /* @__PURE__ */ d.jsxs("li", { children: [
        /* @__PURE__ */ d.jsx("span", { className: "net3d-swatch", style: { background: N.colour } }),
        " ",
        N.label,
        " ",
        /* @__PURE__ */ d.jsx("span", { className: "muted", children: N.count.toLocaleString() })
      ] }, N.label)) })
    ] })
  ] });
}
const es = 12, Yn = 8, ou = 22, _d = 18, Cg = 7.2, jg = 8, lu = 110, Mg = 34, _g = 22, Xr = (e, t = Mg) => e.length > t ? e.slice(0, t - 1) + "…" : e;
function Pa(e) {
  const t = Xr(e.name).length * jg + _g, n = Math.max(t, ...e.values.map((r) => Xr(r.value).length * Cg));
  return {
    w: Math.round(Math.max(lu, n + es * 2)),
    h: Yn * 2 + ou + e.values.length * _d
  };
}
function ll(e, t, n) {
  const r = 180 + n * 6, o = 2 * Math.PI * t / Math.max(n, 1) + 0.3;
  return { x: e.x + r * Math.cos(o), y: e.y + r * Math.sin(o) };
}
function Ta(e, t, n, r) {
  const o = Math.max(Math.abs(e) - (n.w + r.w) / 2, 0), l = Math.max(Math.abs(t) - (n.h + r.h) / 2, 0);
  return Math.hypot(o, l);
}
function Pr(e, t, n, r = /* @__PURE__ */ new Set(), o = e.size > 150 ? 80 : 250, l = 110) {
  const i = [...e.keys()], s = i.map((p) => ({ ...e.get(p) })), u = i.map((p) => t.get(p) ?? { w: lu, h: Yn * 2 + ou }), a = new Map(i.map((p, x) => [p, x])), h = i.map((p) => r.has(p)), g = n.map(([p, x, f = 1]) => [a.get(p), a.get(x), f]).filter((p) => p[0] !== void 0 && p[1] !== void 0), y = i.length, k = new Array(y).fill(0);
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
        let C = s[m].x - s[w].x, _ = s[m].y - s[w].y, z = Math.hypot(C, _);
        z < 0.01 && (C = Math.cos(m + w), _ = Math.sin(m + w), z = 1);
        const P = Ta(C, _, u[m], u[w]), B = 3 * l, $ = l * l / Math.max(P, 6) * (P > B ? B / P : 1) + (P === 0 ? l : 0);
        f[m] += C / z * $, c[m] += _ / z * $, f[w] -= C / z * $, c[w] -= _ / z * $;
      }
    for (const [m, w, C] of g) {
      const _ = s[m].x - s[w].x, z = s[m].y - s[w].y, P = Math.max(Math.hypot(_, z), 0.01), B = Ta(_, z, u[m], u[w]), $ = B * B / l * Math.sqrt(C) / Math.sqrt((k[m] + k[w]) / 2);
      f[m] -= _ / P * $, c[m] -= z / P * $, f[w] += _ / P * $, c[w] += z / P * $;
    }
    for (let m = 0; m < y; m++) {
      if (h[m]) continue;
      f[m] += (v.x - s[m].x) * 0.15, c[m] += (v.y - s[m].y) * 0.15;
      const w = Math.hypot(f[m], c[m]);
      if (w > 0) {
        const C = Math.min(w, x);
        s[m].x += f[m] / w * C, s[m].y += c[m] / w * C;
      }
    }
  }
  return Nd(s, u, h), new Map(i.map((p, x) => [p, s[x]]));
}
function Ng(e, t, n = /* @__PURE__ */ new Set(), r = 16) {
  const o = [...e.keys()], l = o.map((i) => ({ ...e.get(i) }));
  return Nd(l, o.map((i) => t.get(i) ?? { w: lu, h: Yn * 2 + ou }), o.map((i) => n.has(i)), r), new Map(o.map((i, s) => [i, l[s]]));
}
function Nd(e, t, n, r = 16) {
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
function pr(e, t, n = 0) {
  let r = 1 / 0, o = 1 / 0, l = -1 / 0, i = -1 / 0;
  for (const [s, u] of e) {
    const a = t.get(s);
    a && (r = Math.min(r, u.x - a.w / 2), o = Math.min(o, u.y - a.h / 2), l = Math.max(l, u.x + a.w / 2), i = Math.max(i, u.y + a.h / 2));
  }
  return r === 1 / 0 ? { x: 0, y: 0, w: 0, h: 0 } : { x: r - n, y: o - n, w: l - r + n * 2, h: i - o + n * 2 };
}
function ei(e, t, n, r) {
  const o = Sl(e.k * t), l = o / e.k;
  return { k: o, x: n - (n - e.x) * l, y: r - (r - e.y) * l };
}
function ti(e, t, n) {
  if (e.w <= 0 || e.h <= 0 || t <= 0 || n <= 0) return { x: t / 2, y: n / 2, k: 1 };
  const r = Sl(Math.min(t / e.w, n / e.h, ld));
  return { k: r, x: t / 2 - (e.x + e.w / 2) * r, y: n / 2 - (e.y + e.h / 2) * r };
}
function zg(e) {
  const t = Math.max(0, Math.min(1, e));
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}
function Lg(e, t, n, r) {
  const o = /* @__PURE__ */ new Map();
  for (const [l, i] of t) {
    const s = e.get(l) ?? r ?? i;
    o.set(l, { x: s.x + (i.x - s.x) * n, y: s.y + (i.y - s.y) * n });
  }
  return o;
}
const zd = [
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
], Ld = (e) => zd.some((t) => t.name === e);
function Pg(e, t) {
  if (t.ids.length === 0) return { positions: /* @__PURE__ */ new Map(), groups: [] };
  const n = new $g(t);
  let r = [], o;
  switch (e) {
    case "organic":
      o = Fg(t, n);
      break;
    case "layers":
      o = Og(t, n);
      break;
    case "radial":
      o = Td(t, n);
      break;
    case "circle":
      o = Ag(t, n);
      break;
    case "grid":
      o = Ug(t, n);
      break;
    case "groups":
      ({ positions: o, groups: r } = Hg(t, n));
      break;
  }
  return { positions: Tg(o, t), groups: r };
}
function Tg(e, t) {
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
  return Ng(e, t.sizes, s);
}
class $g {
  constructor(t) {
    Tt(this, "ids");
    Tt(this, "start");
    Tt(this, "sizes");
    /** Each box's neighbours, strongest link first (then in order of appearance). */
    Tt(this, "adj", /* @__PURE__ */ new Map());
    Tt(this, "order", /* @__PURE__ */ new Map());
    Tt(this, "weighted");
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
const Rg = 80, Ig = 26, ni = 28;
function $a(e, t) {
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
function Ra(e, t, n) {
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
function Pd(e) {
  let t = e.bfsLayers(), n = t.map((o) => [...o]), r = $a(n, e);
  for (let o = 0; o < 12 && r > 0; o++) {
    for (let i = 1; i < t.length; i++) t[i] = Ra(t[i], t[i - 1], e);
    for (let i = t.length - 2; i >= 0; i--) t[i] = Ra(t[i], t[i + 1], e);
    const l = $a(t, e);
    l < r && (n = t.map((i) => [...i]), r = l);
  }
  return n;
}
function ts(e, t, n) {
  const r = e.length, o = (u) => (e[u - 1] + e[u]) / 2 + n, l = [...t];
  for (let u = 1; u < r; u++) l[u] = Math.max(t[u], l[u - 1] + o(u));
  const i = [...t];
  for (let u = r - 2; u >= 0; u--) i[u] = Math.min(t[u], i[u + 1] - o(u + 1));
  const s = l.map((u, a) => (u + i[a]) / 2);
  for (let u = 1; u < r; u++) s[u] = Math.max(s[u], s[u - 1] + o(u));
  return s;
}
function Og(e, t) {
  const n = Pd(t), r = Math.max(5, Math.ceil(Math.sqrt(t.ids.length) * 1.6)), o = [];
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
    a > 0 && (i += o[a - 1].layer === u.layer ? Ig : Rg);
    const g = u.ids.map((p) => t.size(p).w), y = g.reduce((p, x) => p + x, 0) / g.length + ni, k = n[u.layer].length / Math.ceil(n[u.layer].length / r), v = ts(g, u.order.map((p) => (p - (k - 1) / 2) * y), ni);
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
      }), k = ts(h.ids.map((v) => t.size(v).w), y, ni);
      h.ids.forEach((v, p) => l.set(v, { x: k[p], y: l.get(v).y }));
    }
  }
  return l;
}
const Ro = (e) => 0.65 * e.w + 0.35 * e.h + 26, Ia = (e) => Math.hypot(e.w, e.h) / 2 * 0.8;
function Td(e, t) {
  const n = Pd(t), r = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map();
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
    const f = Math.max(...p.map((w) => Ia(t.size(w)))), c = x === 0 ? 0 : Math.max(...n[x - 1].map((w) => Ia(t.size(w)))), m = p.reduce((w, C) => w + Ro(t.size(C)), 0) / (2 * Math.PI);
    s.push(Math.max((s[x - 1] ?? 0) + c + f + 30, m));
  });
  const u = /* @__PURE__ */ new Map(), a = (p) => {
    const x = r.get(p), f = [];
    f[x] = s[x] > 0 ? Ro(t.size(p)) / s[x] : 0;
    for (const c of l.get(p))
      a(c).forEach((m, w) => f[w] = (f[w] ?? 0) + (m ?? 0));
    return u.set(p, Math.max(1e-6, ...f.filter((c) => c !== void 0))), f;
  };
  i.forEach(a);
  const h = /* @__PURE__ */ new Map(), g = (p, x, f) => {
    h.set(p, (x + f) / 2);
    const c = l.get(p), m = c.reduce((C, _) => C + u.get(_), 0);
    let w = x;
    for (const C of c) {
      const _ = (f - x) * u.get(C) / m;
      g(C, w, w + _), w += _;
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
    const c = [...p].sort((B, $) => h.get(B) - h.get($)), m = c.map((B) => h.get(B));
    let w = 0, C = -1;
    m.forEach((B, $) => {
      const q = $ + 1 < m.length ? m[$ + 1] : m[0] + 2 * Math.PI;
      q - B > C && (C = q - B, w = ($ + 1) % m.length);
    });
    const _ = [...c.slice(w), ...c.slice(0, w)], z = _.map((B, $) => h.get(B) + ($ >= c.length - w ? 2 * Math.PI : 0)), P = ts(_.map((B) => Ro(t.size(B)) / f), z, 0);
    _.forEach((B, $) => v.set(B, { x: f * Math.cos(P[$]), y: f * Math.sin(P[$]) }));
  }), v;
}
function Fg(e, t) {
  const { current: n, anchor: r, pinned: o } = e, l = r ? n.get(r) : void 0;
  if (l && t.ids.some((s) => s !== r && n.has(s))) {
    const s = t.ids.filter((a) => !n.has(a)), u = new Map(t.ids.map((a) => [a, n.get(a) ?? ll(l, s.indexOf(a), s.length)]));
    return Pr(u, t.sizes, t.weighted, /* @__PURE__ */ new Set([...o, r]));
  }
  if (l && t.ids.length > 1) {
    const s = new Map(t.ids.map((u, a) => [u, u === r ? l : ll(l, a - 1, t.ids.length - 1)]));
    return Pr(s, t.sizes, t.weighted, /* @__PURE__ */ new Set([...o, r]));
  }
  const i = Td(e, t);
  for (const s of o) n.has(s) && i.set(s, n.get(s));
  return Pr(i, t.sizes, t.weighted, o, t.ids.length > 150 ? 100 : 300);
}
const ri = (e, t, n) => Math.min(Math.abs(e - t), n - Math.abs(e - t));
function Dg(e) {
  const t = e.walk(), n = t.length;
  if (n < 4) return t;
  const r = new Map(t.map((l, i) => [l, i])), o = (l) => e.adj.get(l).reduce((i, s) => i + s.w * ri(r.get(l), r.get(s.id), n) ** 2, 0);
  for (let l = 0; l < 40; l++) {
    let i = !1;
    for (let s = 1; s < n; s++) {
      const u = (s + 1) % n;
      if (u === 0) continue;
      const a = t[s], h = t[u], g = o(a) + o(h) - 2 * e.weight(a, h) * ri(s, u, n) ** 2;
      r.set(a, u), r.set(h, s), o(a) + o(h) - 2 * e.weight(a, h) * ri(s, u, n) ** 2 < g - 1e-9 ? (t[s] = h, t[u] = a, i = !0) : (r.set(a, s), r.set(h, u));
    }
    if (!i) break;
  }
  return t;
}
function Ag(e, t) {
  const n = Dg(t);
  if (n.length === 1) return /* @__PURE__ */ new Map([[n[0], { x: 0, y: 0 }]]);
  const r = n.map((u) => Ro(t.size(u))), o = r.reduce((u, a) => u + a, 0), l = Math.max(140, o / (2 * Math.PI)), i = /* @__PURE__ */ new Map();
  let s = 0;
  return n.forEach((u, a) => {
    const h = -Math.PI / 2 + (s + r[a] / 2 - r[0] / 2) / o * 2 * Math.PI;
    i.set(u, { x: l * Math.cos(h), y: l * Math.sin(h) }), s += r[a];
  }), i;
}
const Oa = 36, Fa = 40;
function Ug(e, t) {
  const n = t.walk(), r = n.length, o = n.reduce((k, v) => k + t.size(v).w, 0) / r + Oa, l = n.reduce((k, v) => k + t.size(v).h, 0) / r + Fa, i = Math.min(r, Math.max(1, Math.round(Math.sqrt(r * 1.6 * l / o)))), s = Math.ceil(r / i), u = n.map((k, v) => {
    const p = Math.floor(v / i), x = p % 2 === 0 ? v % i : i - 1 - v % i;
    return { id: k, r: p, c: x };
  }), a = new Array(i).fill(0), h = new Array(s).fill(0);
  for (const { id: k, r: v, c: p } of u)
    a[p] = Math.max(a[p], t.size(k).w), h[v] = Math.max(h[v], t.size(k).h);
  const g = [];
  a.reduce((k, v, p) => (g[p] = k + v / 2, k + v + Oa), 0);
  const y = [];
  return h.reduce((k, v, p) => (y[p] = k + v / 2, k + v + Fa), 0), new Map(u.map(({ id: k, r: v, c: p }) => [k, { x: g[p], y: y[v] }]));
}
function Bg(e, t) {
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
function Vg(e, t) {
  const n = new Set(e), r = /* @__PURE__ */ new Map();
  for (const o of t)
    if (!(!n.has(o.a) || !n.has(o.b)))
      for (const l of o.shared) {
        const i = l.toLowerCase(), s = r.get(i) ?? { value: l, n: 0 };
        s.n++, r.set(i, s);
      }
  return [...r.values()].sort((o, l) => l.n - o.n || o.value.localeCompare(l.value)).slice(0, 2).map((o) => o.value).join(" · ");
}
const ns = 16, vr = 18;
function Hg(e, t) {
  const n = Bg(t.ids, e.edges);
  n.sort((v, p) => Number(p.includes(t.start)) - Number(v.includes(t.start)));
  const r = /* @__PURE__ */ new Map();
  n.forEach((v, p) => v.forEach((x) => r.set(x, p)));
  const o = n.map((v) => {
    if (v.length === 1) return /* @__PURE__ */ new Map([[v[0], { x: 0, y: 0 }]]);
    const p = new Set(v), x = new Map(v.map((c, m) => [c, ll({ x: 0, y: 0 }, m, v.length)])), f = t.weighted.filter(([c, m]) => p.has(c) && p.has(m));
    return Pr(x, t.sizes, f, /* @__PURE__ */ new Set(), 200, 60);
  }), l = o.map((v) => {
    let p = 1 / 0, x = 1 / 0, f = -1 / 0, c = -1 / 0;
    for (const [m, w] of v) {
      const C = t.size(m);
      p = Math.min(p, w.x - C.w / 2), x = Math.min(x, w.y - C.h / 2), f = Math.max(f, w.x + C.w / 2), c = Math.max(c, w.y + C.h / 2);
    }
    return { cx: (p + f) / 2, cy: (x + c) / 2, w: f - p + ns * 2 + 24, h: c - x + ns * 2 + vr + 24 };
  }), i = /* @__PURE__ */ new Map();
  for (const [v, p, x = 1] of t.weighted) {
    const f = r.get(v), c = r.get(p);
    if (f === c) continue;
    const m = f < c ? `${f} ${c}` : `${c} ${f}`;
    i.set(m, (i.get(m) ?? 0) + x);
  }
  const s = n.map((v, p) => String(p)), u = new Map(s.map((v, p) => [v, p === 0 ? { x: 0, y: 0 } : ll({ x: 0, y: 0 }, p - 1, s.length - 1)])), a = new Map(s.map((v, p) => [v, { w: l[p].w, h: l[p].h }])), h = [...i].map(([v, p]) => {
    const [x, f] = v.split(" ");
    return [x, f, p];
  }), g = Pr(u, a, h, /* @__PURE__ */ new Set(["0"]), 200, 90), y = /* @__PURE__ */ new Map();
  o.forEach((v, p) => {
    const x = g.get(String(p));
    for (const [f, c] of v) y.set(f, { x: x.x + c.x - l[p].cx, y: x.y + c.y - l[p].cy });
  });
  const k = n.filter((v) => v.length > 1).map((v) => ({ ids: v, label: Vg(v, e.edges) }));
  return { positions: y, groups: k };
}
const Wg = "Scroll to zoom around the pointer, Shift + scroll to move sideways.", Gg = 3, Qg = 550, Da = ["#4e79a7", "#f28e2b", "#59a14f", "#e15759", "#b07aa1", "#76b7b2", "#c9a227", "#9c755f"], $d = "boothby.networkLayout";
function Kg() {
  try {
    const e = localStorage.getItem($d);
    return Ld(e) ? e : "organic";
  } catch {
    return "organic";
  }
}
function Yg(e) {
  try {
    localStorage.setItem($d, e);
  } catch {
  }
}
const Xg = () => typeof window.matchMedia == "function" && typeof window.requestAnimationFrame == "function" && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
function Zg({
  item: e,
  keyName: t,
  categories: n = [],
  layout: r,
  dimension: o
}) {
  const l = n.join("\0"), i = j.useMemo(() => n, [l]), [s, u] = j.useState(), [a, h] = j.useState(/* @__PURE__ */ new Map()), [g, y] = j.useState(/* @__PURE__ */ new Map()), k = j.useRef(g);
  k.current = g;
  const v = j.useRef(), [p, x] = j.useState(() => Ld(r) ? r : Kg()), [f, c] = j.useState(() => o ?? gg()), m = j.useMemo(() => vg(), []), w = m && f === "3d", [C, _] = j.useState([]), z = j.useRef(/* @__PURE__ */ new Set()), [P, B] = j.useState(), [$, q] = j.useState(), [ze, ae] = j.useState(), [Et, Qe] = j.useState(!1), { data: De } = eu(() => tt.isFavoriteGraph(), [e, t]), [fe, L] = j.useState(), [D, U] = j.useState(0);
  j.useEffect(() => L(void 0), [e, t]);
  const [H, W] = j.useState({ x: 0, y: 0, k: 1 }), Ae = j.useRef(H);
  Ae.current = H;
  const he = j.useRef(null), Ke = j.useRef(null), O = j.useRef(!1), X = () => {
    v.current !== void 0 && cancelAnimationFrame(v.current), v.current = void 0;
  };
  j.useEffect(() => X, []);
  const N = (S, E) => {
    X(), h(S);
    const T = k.current;
    if (!Xg()) return y(S);
    const F = performance.now(), A = () => {
      const Le = Math.max(0, Math.min(1, (performance.now() - F) / Qg));
      y(Lg(T, S, zg(Le), E)), v.current = Le < 1 ? requestAnimationFrame(A) : void 0;
    };
    v.current = requestAnimationFrame(A);
  }, I = (S) => {
    X(), h(S), y(S);
  };
  j.useEffect(() => {
    let S = !0;
    return u(void 0), q(void 0), ae(void 0), z.current = /* @__PURE__ */ new Set(), _([]), tt.networkNode(e, t, i).then((E) => {
      if (S) {
        if (!E) return u(null);
        u(Km(E)), I(/* @__PURE__ */ new Map([[ye(E.name), { x: 0, y: 0 }]]));
      }
    }).catch((E) => S && q(String(E))), () => {
      S = !1;
    };
  }, [e, t, i]);
  const V = s == null ? void 0 : s.start;
  j.useLayoutEffect(() => {
    const S = he.current;
    S && V && W({ x: (S.clientWidth || 800) / 2, y: (S.clientHeight || 500) / 2, k: 1 });
  }, [V]), j.useEffect(() => {
    const S = he.current;
    if (!S) return;
    const E = (T) => {
      if (T.preventDefault(), T.shiftKey) {
        const A = Ae.current;
        W({ ...A, x: A.x - (T.deltaX || T.deltaY), y: A.y });
        return;
      }
      const F = S.getBoundingClientRect();
      W(ei(Ae.current, sd(T.deltaY), T.clientX - F.left, T.clientY - F.top));
    };
    return S.addEventListener("wheel", E, { passive: !1 }), () => S.removeEventListener("wheel", E);
  }, [V]), j.useEffect(() => {
    const S = he.current;
    if (!S) return;
    const E = /* @__PURE__ */ new Map();
    let T = null, F = !1;
    const A = () => {
      const [we, mt] = [...E.values()];
      return { cx: (we.x + mt.x) / 2, cy: (we.y + mt.y) / 2, dist: Math.hypot(we.x - mt.x, we.y - mt.y) };
    }, Le = (we) => {
      we.pointerType === "touch" && (E.set(we.pointerId, { x: we.clientX, y: we.clientY }), E.size === 2 && (Ke.current = null, O.current = !0, F = !0, T = A()), E.size >= 2 && we.stopPropagation());
    }, Be = (we) => {
      if (!E.has(we.pointerId) || (E.set(we.pointerId, { x: we.clientX, y: we.clientY }), E.size !== 2 || !T)) return;
      we.stopPropagation();
      const mt = A(), au = S.getBoundingClientRect(), Dd = T.dist > 0 ? mt.dist / T.dist : 1, El = ei(Ae.current, Dd, T.cx - au.left, T.cy - au.top);
      W({ ...El, x: El.x + mt.cx - T.cx, y: El.y + mt.cy - T.cy }), T = mt;
    }, Wt = (we) => {
      if (!E.delete(we.pointerId)) return;
      const mt = T !== null;
      T = null, E.size === 0 ? (F && setTimeout(() => O.current = !1, 0), F = !1) : mt && we.stopPropagation();
    };
    return S.addEventListener("pointerdown", Le, !0), S.addEventListener("pointermove", Be, !0), S.addEventListener("pointerup", Wt, !0), S.addEventListener("pointercancel", Wt, !0), () => {
      S.removeEventListener("pointerdown", Le, !0), S.removeEventListener("pointermove", Be, !0), S.removeEventListener("pointerup", Wt, !0), S.removeEventListener("pointercancel", Wt, !0);
    };
  }, [V]);
  const G = j.useMemo(() => {
    const S = /* @__PURE__ */ new Map();
    if (s) for (const E of s.visible) S.set(E, Pa(s.nodes.get(E)));
    return S;
  }, [s]), me = j.useMemo(() => s ? bi(s) : [], [s]), Z = j.useMemo(() => Oe(t), [t]), zt = j.useCallback((S) => s ? Jl(s, S) : !1, [s]), Se = s == null ? void 0 : s.nodes.get(s.start), ve = (S) => {
    var E, T;
    return /* @__PURE__ */ d.jsxs("header", { className: "graph-header", children: [
      Se && De !== void 0 && /* @__PURE__ */ d.jsx(
        hd,
        {
          favorite: De,
          save: (F) => tt.setFavoriteGraph(Se.name),
          onError: L,
          onSaved: () => U((F) => F + 1)
        },
        `${e}\0${t}`
      ),
      /* @__PURE__ */ d.jsx("p", { className: "muted small", children: "Visualization" }),
      /* @__PURE__ */ d.jsxs("h1", { className: "graph-title", children: [
        "Item ",
        /* @__PURE__ */ d.jsx("a", { href: Ie.item(((E = s == null ? void 0 : s.nodes.get(s.start)) == null ? void 0 : E.name) ?? e), children: ((T = s == null ? void 0 : s.nodes.get(s.start)) == null ? void 0 : T.name) ?? e }),
        ", ",
        Oe(t).length > 1 ? "keys" : "key",
        " ",
        $e(t)
      ] }),
      /* @__PURE__ */ d.jsxs(ud, { children: [
        /* @__PURE__ */ d.jsx(kd, { topic: "visualizations", children: /* @__PURE__ */ d.jsx(ad, { item: e, keyName: t, active: "network", categories: i }) }),
        /* @__PURE__ */ d.jsxs("p", { className: "viz-key-row small", children: [
          Oe(t).length > 1 ? "Keys" : "Key",
          " ",
          /* @__PURE__ */ d.jsx(cd, { item: e, keyName: t, categories: i, view: "network" })
        ] }),
        /* @__PURE__ */ d.jsx(fd, { item: e, keyName: t, categories: i, view: "network" }),
        !w && Z.length > 1 && /* @__PURE__ */ d.jsx("ul", { className: "net-key-legend", "aria-label": "How important each key is", children: Z.map((F, A) => /* @__PURE__ */ d.jsxs("li", { className: `net-rank-${Math.min(A, 2)}`, children: [
          /* @__PURE__ */ d.jsx("svg", { width: "30", height: "8", "aria-hidden": "true", children: /* @__PURE__ */ d.jsx("line", { x1: "1", y1: "4", x2: "29", y2: "4" }) }),
          /* @__PURE__ */ d.jsx("span", { className: "net-legend-name", children: F }),
          /* @__PURE__ */ d.jsx("span", { className: "muted small", children: A === 0 ? "main" : A === 1 ? "second" : "third" })
        ] }, F)) }),
        S
      ] }),
      fe && /* @__PURE__ */ d.jsx("div", { className: "error", children: fe }),
      /* @__PURE__ */ d.jsx(md, { item: (Se == null ? void 0 : Se.name) ?? e, keyName: t, version: D })
    ] });
  }, Lt = ve();
  if ($ && !s) return /* @__PURE__ */ d.jsxs(d.Fragment, { children: [
    Lt,
    /* @__PURE__ */ d.jsx("div", { className: "error", children: $ })
  ] });
  if (s === void 0) return /* @__PURE__ */ d.jsxs(d.Fragment, { children: [
    Lt,
    /* @__PURE__ */ d.jsx(pd, {})
  ] });
  if (s === null) return /* @__PURE__ */ d.jsxs(d.Fragment, { children: [
    Lt,
    /* @__PURE__ */ d.jsxs("p", { className: "empty", children: [
      "There is no item named “",
      e,
      "”."
    ] })
  ] });
  const Ue = (S, E, T) => {
    const F = new Set(S.visible);
    return Pg(E, {
      ids: S.visible,
      start: S.start,
      sizes: new Map(S.visible.map((A) => [A, Pa(S.nodes.get(A))])),
      edges: bi(S).map((A) => ({ a: A.a, b: A.b, shared: A.shared })),
      current: new Map([...a].filter(([A]) => F.has(A))),
      pinned: z.current,
      anchor: T
    });
  }, ht = async (S) => {
    const E = ye(S.name);
    if (q(void 0), ae(void 0), qi(s, E)) {
      const T = Zm(s, E), F = new Set(T.visible);
      for (const A of z.current) F.has(A) || z.current.delete(A);
      if (u(T), w) return;
      if (p === "organic")
        I(new Map([...a].filter(([A]) => F.has(A))));
      else {
        const A = Ue(T, p, E);
        _(A.groups), N(A.positions);
      }
      return;
    }
    if (!(!Jl(s, E) || P)) {
      B(E);
      try {
        const T = await tt.networkNeighbors(S.name, t, i), F = Xm(s, S.name, T);
        if (w) {
          u(F);
          return;
        }
        const A = Ue(F, p, E);
        _(A.groups), N(A.positions, k.current.get(E)), u(F);
      } catch (T) {
        q(String(T));
      } finally {
        B(void 0);
      }
    }
  }, pn = (S) => {
    ae(void 0), x(S), Yg(S), z.current = /* @__PURE__ */ new Set();
    const E = Ue(s, S);
    _(E.groups), N(E.positions);
    const { w: T, h: F } = K();
    W(ti(pr(E.positions, G, 40), T, F));
  }, Pt = (S) => {
    if (c(S), yg(S), ae(void 0), S === "2d" && w) {
      z.current = /* @__PURE__ */ new Set();
      const E = Ue(s, p);
      _(E.groups), I(E.positions), requestAnimationFrame(() => {
        const { w: T, h: F } = K();
        W(ti(pr(E.positions, G, 40), T, F));
      });
    }
  }, Ye = (S, E, T) => {
    if (S.button !== 0) return;
    O.current = !1, E === "node" && v.current !== void 0 && I(a);
    const F = E === "node" ? a.get(T) : { x: H.x, y: H.y };
    Ke.current = { kind: E, id: T, pointerId: S.pointerId, startX: S.clientX, startY: S.clientY, origin: F, moved: !1 };
  }, re = (S) => {
    var A;
    const E = Ke.current;
    if (!E || E.pointerId !== S.pointerId) return;
    const T = S.clientX - E.startX, F = S.clientY - E.startY;
    if (!E.moved) {
      if (Math.hypot(T, F) < Gg) return;
      E.moved = !0;
      try {
        (A = he.current) == null || A.setPointerCapture(S.pointerId);
      } catch {
      }
    }
    if (E.kind === "pan")
      W((Le) => ({ ...Le, x: E.origin.x + T, y: E.origin.y + F }));
    else {
      z.current.add(E.id);
      const Le = Ae.current.k, Be = { x: E.origin.x + T / Le, y: E.origin.y + F / Le };
      h((Wt) => new Map(Wt).set(E.id, Be)), y((Wt) => new Map(Wt).set(E.id, Be));
    }
  }, de = (S) => {
    const E = Ke.current;
    !E || E.pointerId !== S.pointerId || (E.moved && (O.current = !0, setTimeout(() => {
      O.current = !1;
    }, 0)), Ke.current = null);
  }, K = () => {
    var S, E;
    return { w: ((S = he.current) == null ? void 0 : S.clientWidth) || 800, h: ((E = he.current) == null ? void 0 : E.clientHeight) || 500 };
  }, je = () => {
    const { w: S, h: E } = K();
    W(ti(pr(a, G, 30), S, E));
  }, iu = (S) => {
    const { w: E, h: T } = K();
    W((F) => ei(F, S / F.k, E / 2, T / 2));
  }, to = s.nodes.get(s.start).name, su = async (S) => {
    q(void 0), ae(void 0), Qe(!0);
    try {
      const E = await ru(Ji(to, $e(t), S), [
        S === "svg" ? { name: "SVG image", extensions: ["svg"] } : { name: "PNG image", extensions: ["png"] }
      ]);
      if (!E) return;
      v.current !== void 0 && (X(), qf.flushSync(() => y(a)));
      const { svg: T, width: F, height: A } = Bm(he.current, Od(a)), Le = S === "svg" ? new TextEncoder().encode(T) : await xd(T, F, A);
      await tt.saveFile(E, Le), ae(tu("the diagram", E, nu()));
    } catch (E) {
      q(String(E));
    } finally {
      Qe(!1);
    }
  }, Rd = s.visible.map((S) => s.nodes.get(S)), uu = (S) => C.flatMap((E, T) => {
    const F = E.ids.filter((Be) => S.has(Be) && G.has(Be));
    if (F.length < 2) return [];
    const A = pr(new Map(F.map((Be) => [Be, S.get(Be)])), G, ns), Le = F.map((Be) => s.nodes.get(Be).name);
    return [{ key: F.join(`
`), colour: Da[T % Da.length], label: E.label, names: Le, b: A }];
  }), Id = uu(g);
  function Od(S) {
    const E = pr(S, G, 24);
    for (const T of uu(S)) {
      const F = Math.min(E.x, T.b.x - 8), A = Math.min(E.y, T.b.y - vr - 8), Le = Math.max(E.x + E.w, T.b.x + T.b.w + 8), Be = Math.max(E.y + E.h, T.b.y + T.b.h + 8);
      Object.assign(E, { x: F, y: A, w: Le - F, h: Be - A });
    }
    return E;
  }
  const Fd = /* @__PURE__ */ d.jsxs("div", { className: "net-toolbar", children: [
    /* @__PURE__ */ d.jsxs("div", { className: "net-dimension", role: "group", "aria-label": "View", children: [
      /* @__PURE__ */ d.jsx("button", { "aria-pressed": !w, onClick: () => Pt("2d"), children: "2D" }),
      /* @__PURE__ */ d.jsx(
        "button",
        {
          "aria-pressed": w,
          disabled: !m,
          title: m ? "Show the network in three dimensions" : "3D needs WebGL, which isn’t available here",
          onClick: () => Pt("3d"),
          children: "3D"
        }
      )
    ] }),
    !w && /* @__PURE__ */ d.jsx("div", { className: "net-layouts", role: "group", "aria-label": "Layout", children: zd.map((S) => /* @__PURE__ */ d.jsxs(
      "button",
      {
        "aria-pressed": p === S.name,
        title: `${S.description}${p === S.name ? " Click again to re-arrange." : ""}`,
        onClick: () => pn(S.name),
        children: [
          /* @__PURE__ */ d.jsx(qg, { name: S.name }),
          S.label
        ]
      },
      S.name
    )) }),
    /* @__PURE__ */ d.jsx(Hm, { topic: "visualizations" }),
    !w && /* @__PURE__ */ d.jsxs("span", { className: "net-actions", children: [
      /* @__PURE__ */ d.jsx("button", { onClick: () => su("svg"), disabled: Et, children: "Export SVG" }),
      /* @__PURE__ */ d.jsx("button", { onClick: () => su("png"), disabled: Et, children: "Export PNG" })
    ] })
  ] });
  return /* @__PURE__ */ d.jsxs(d.Fragment, { children: [
    ve(Fd),
    $ && /* @__PURE__ */ d.jsx("div", { className: "error", children: $ }),
    ze && /* @__PURE__ */ d.jsx("p", { className: "notice", children: ze }),
    s.nodes.get(s.start).values.length === 0 && /* @__PURE__ */ d.jsxs("p", { className: "empty", children: [
      "“",
      to,
      "” has no “",
      $e(t),
      "” properties."
    ] }),
    w && /* @__PURE__ */ d.jsx(
      Eg,
      {
        state: s,
        keyName: t,
        canExpand: zt,
        busy: P !== void 0,
        exportName: Ji(to, $e(t), "png"),
        onToggle: (S) => ht(s.nodes.get(ye(S))),
        onMessage: ae
      }
    ),
    w && /* @__PURE__ */ d.jsxs("p", { className: "muted small graph-hint", children: [
      "Nodes are joined where they share a “",
      $e(t),
      "” value; hover a join to see which. Drag to turn the scene, scroll or pinch to zoom, right-drag to pan. Nearby nodes are named; hover one to list its “",
      $e(t),
      "” values, and a join to see its key. Use Find a node to fly to one by name. Click a node to open its item; right-click it to add the items it shares values with (or remove them again); double-click it, or use Focus, to fly to it and dim what is further than the focus depth (Escape leaves focus). Colours are the items’ Category."
    ] }),
    !w && /* @__PURE__ */ d.jsxs("div", { className: "graph-frame", children: [
      /* @__PURE__ */ d.jsx(
        "svg",
        {
          ref: he,
          className: "net-canvas",
          role: "group",
          "aria-label": `Network of “${$e(t)}” from ${to}`,
          onPointerDown: (S) => Ye(S, "pan"),
          onPointerMove: re,
          onPointerUp: de,
          onPointerCancel: de,
          children: /* @__PURE__ */ d.jsxs("g", { className: "net-diagram", transform: `translate(${H.x},${H.y}) scale(${H.k})`, children: [
            Id.map((S) => /* @__PURE__ */ d.jsxs("g", { className: "net-group", children: [
              /* @__PURE__ */ d.jsx("title", { children: S.label ? `${S.label}: ${S.names.join(", ")}` : S.names.join(", ") }),
              /* @__PURE__ */ d.jsx(
                "rect",
                {
                  x: S.b.x,
                  y: S.b.y - vr,
                  width: S.b.w,
                  height: S.b.h + vr,
                  rx: 14,
                  ry: 14,
                  fill: S.colour,
                  fillOpacity: 0.09,
                  stroke: S.colour,
                  strokeOpacity: 0.55,
                  strokeDasharray: "6 4"
                }
              ),
              S.label && /* @__PURE__ */ d.jsx("text", { className: "net-group-label", x: S.b.x + 12, y: S.b.y - vr + 15, fill: S.colour, children: Xr(S.label, 48) })
            ] }, S.key)),
            me.map((S) => {
              const E = g.get(S.a), T = g.get(S.b);
              if (!E || !T) return null;
              const F = Jm(S), A = `${s.nodes.get(S.a).name} and ${s.nodes.get(S.b).name}`;
              return /* @__PURE__ */ d.jsxs("g", { className: Z.length > 1 ? `net-edge net-rank-${qm(s, S, Z)}` : "net-edge", children: [
                /* @__PURE__ */ d.jsx("title", { children: `${A} share ${S.shared.join(", ")}` }),
                /* @__PURE__ */ d.jsx("line", { x1: E.x, y1: E.y, x2: T.x, y2: T.y }),
                F && /* @__PURE__ */ d.jsxs("g", { className: "net-edge-label", transform: `translate(${(E.x + T.x) / 2},${(E.y + T.y) / 2})`, children: [
                  /* @__PURE__ */ d.jsx("circle", { r: 10 }),
                  /* @__PURE__ */ d.jsx("text", { textAnchor: "middle", dy: "0.35em", children: F })
                ] })
              ] }, `${S.a}
${S.b}`);
            }),
            Rd.map((S) => {
              const E = ye(S.name), T = g.get(E), F = G.get(E);
              return !T || !F ? null : /* @__PURE__ */ d.jsx(
                Jg,
                {
                  node: S,
                  keys: Z,
                  at: T,
                  size: F,
                  isStart: E === s.start,
                  expanded: qi(s, E),
                  expandable: Jl(s, E),
                  loading: P === E,
                  busy: P !== void 0,
                  onToggle: () => ht(S),
                  onPointerDown: (A) => {
                    A.stopPropagation(), Ye(A, "node", E);
                  },
                  onClickCapture: (A) => {
                    O.current && (O.current = !1, A.preventDefault(), A.stopPropagation());
                  }
                },
                E
              );
            })
          ] })
        }
      ),
      /* @__PURE__ */ d.jsx(
        dd,
        {
          zoom: H.k,
          onStep: (S) => iu(id(H.k, S)),
          onActualSize: () => iu(1),
          onFit: je
        }
      )
    ] }),
    !w && /* @__PURE__ */ d.jsxs("p", { className: "muted small graph-hint", children: [
      "Boxes are joined where they share a “",
      $e(t),
      "” value. Click ",
      /* @__PURE__ */ d.jsx("b", { children: "+" }),
      " to add the items a box shares values with, ",
      /* @__PURE__ */ d.jsx("b", { children: "−" }),
      " to remove them. Item names link to the item; other values to every property with that value. Drag boxes to move them, or the background to pan. ",
      Wg,
      " Choosing a layout re-arranges every box (click it again to re-arrange after dragging)."
    ] })
  ] });
}
function Jg({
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
  }, v = Xr(e.name);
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
        /* @__PURE__ */ d.jsxs("a", { href: Ie.item(e.name), className: "net-title", children: [
          v !== e.name && /* @__PURE__ */ d.jsx("title", { children: e.name }),
          /* @__PURE__ */ d.jsx("text", { x: es, y: Yn + 15, children: v })
        ] }),
        e.values.map((p, x) => {
          const f = Xr(p.value), c = new Set(e.values.map((m) => (m.key ?? "").toLowerCase())).size > 1;
          return /* @__PURE__ */ d.jsxs(
            "a",
            {
              href: p.isItem ? Ie.item(p.value) : Ie.value(p.value),
              className: t.length > 1 ? `net-value-link net-rank-${Ed(t, p.key)}` : "net-value-link",
              children: [
                (f !== p.value || p.key && c) && /* @__PURE__ */ d.jsx("title", { children: p.key && c ? `${p.key}: ${p.value}` : p.value }),
                /* @__PURE__ */ d.jsx("text", { className: "net-value", x: es, y: Yn + 22 + _d * x + 13, children: f })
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
            transform: `translate(${r.w - 14},${Yn + 10})`,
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
function qg({ name: e }) {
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
function bg(e, t, n) {
  const r = /^#?\/auto\//.test(e), o = hm(r ? e.replace(/^#?\/auto\//, "#/graph/") : e);
  if (o.page !== "graph" && o.page !== "network") return { kind: "none" };
  if (!o.item || !o.key) return { kind: "none" };
  if (!r) {
    const s = o.page === "network" ? { layout: o.layout, dimension: o.dimension } : {};
    return { kind: "page", view: o.page === "network" ? "network" : "hierarchy", item: o.item, key: o.key, categories: o.categories, ...s };
  }
  const l = n(o.key) ?? Cm(t.edges(o.key), o.item), i = e.replace(/^#?\/auto\//, "");
  return { kind: "redirect", hash: `#/${l === "network" ? "network" : "graph"}/${i}`, view: l, key: o.key };
}
function ey(e) {
  return `${e.item} › ${e.key.split(`
`).join(" + ")} (${e.view === "network" ? "network" : "hierarchy"})`;
}
function ty({ data: e }) {
  const [t, n] = j.useState(window.location.hash);
  j.useEffect(() => {
    const l = () => n(window.location.hash);
    return window.addEventListener("hashchange", l), () => window.removeEventListener("hashchange", l);
  }, []);
  const r = bg(t, e, Mm);
  if (j.useEffect(() => {
    r.kind === "redirect" && (od(r.key, r.view), window.location.replace(r.hash)), r.kind === "page" && (document.title = ey(r));
  }, [t]), r.kind === "none")
    return /* @__PURE__ */ d.jsxs(d.Fragment, { children: [
      /* @__PURE__ */ d.jsx("h1", { children: "Visualization" }),
      /* @__PURE__ */ d.jsx("p", { className: "empty", children: "Choose a key with the chart icon on an item’s page to see its links." })
    ] });
  if (r.kind === "redirect") return null;
  const o = e.keyName(r.key);
  return r.view === "network" ? /* @__PURE__ */ d.jsx(
    Zg,
    {
      item: r.item,
      keyName: o,
      categories: r.categories,
      layout: r.layout,
      dimension: r.dimension
    },
    `n${r.item}\0${o}\0${r.layout ?? ""}\0${r.dimension ?? ""}`
  ) : /* @__PURE__ */ d.jsx(Wm, { item: r.item, keyName: o, categories: r.categories }, `g${r.item}\0${o}`);
}
const te = (e) => e.toLowerCase(), ny = (e, t) => te(e) < te(t) ? -1 : te(e) > te(t) ? 1 : 0;
class ry {
  constructor(t) {
    Tt(this, "names", /* @__PURE__ */ new Map());
    Tt(this, "keys", /* @__PURE__ */ new Map());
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
    const n = Oe(t);
    return n.length > 0 && n.every((r) => this.keys.has(te(r)));
  }
  /** Every key the visualizations can draw, as the pages spell them, by name (what the key selector offers). */
  keyNames() {
    return [...this.keys.values()].map((t) => t.name).sort((t, n) => t.localeCompare(n, "en", { sensitivity: "base" }));
  }
  /** The key as the pages spell it (as given when it isn't in the index). */
  keyName(t) {
    const n = Oe(t);
    return n.length ? n.map((r) => {
      var o;
      return ((o = this.keys.get(te(r))) == null ? void 0 : o.name) ?? r;
    }).join(`
`) : t;
  }
  /** The index's data for each key of `key` (one key, or several joined by newlines), in order; keys not in the index are left out. */
  keysOf(t) {
    return Oe(t).flatMap((n) => this.keys.get(te(n)) ?? []);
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
    return [...o].sort((l, i) => ny(this.index.items[l][0], this.index.items[i][0]));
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
const oy = "../graph-data.js";
async function ly() {
  const e = document.getElementById("viz-root");
  if (e)
    try {
      const t = await import(
        /* @vite-ignore */
        new URL(oy, import.meta.url).href
      ), n = new ry(t.default);
      dm(n), e.textContent = "", bf(e).render(/* @__PURE__ */ d.jsx(ty, { data: n }));
    } catch (t) {
      e.textContent = `The visualization couldn’t be loaded: ${t}. (A boothlet has to be opened through a web server, not from a file.)`;
    }
}
ly();
