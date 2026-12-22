var Cd = Object.defineProperty;
var Md = (e, t, n) => t in e ? Cd(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n;
var zt = (e, t, n) => Md(e, typeof t != "symbol" ? t + "" : t, n);
var Ra = { exports: {} }, nl = {}, $a = { exports: {} }, V = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Qr = Symbol.for("react.element"), jd = Symbol.for("react.portal"), _d = Symbol.for("react.fragment"), Nd = Symbol.for("react.strict_mode"), zd = Symbol.for("react.profiler"), Pd = Symbol.for("react.provider"), Ld = Symbol.for("react.context"), Td = Symbol.for("react.forward_ref"), Rd = Symbol.for("react.suspense"), $d = Symbol.for("react.memo"), Id = Symbol.for("react.lazy"), ru = Symbol.iterator;
function Od(e) {
  return e === null || typeof e != "object" ? null : (e = ru && e[ru] || e["@@iterator"], typeof e == "function" ? e : null);
}
var Ia = { isMounted: function() {
  return !1;
}, enqueueForceUpdate: function() {
}, enqueueReplaceState: function() {
}, enqueueSetState: function() {
} }, Oa = Object.assign, Fa = {};
function qn(e, t, n) {
  this.props = e, this.context = t, this.refs = Fa, this.updater = n || Ia;
}
qn.prototype.isReactComponent = {};
qn.prototype.setState = function(e, t) {
  if (typeof e != "object" && typeof e != "function" && e != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
  this.updater.enqueueSetState(this, e, t, "setState");
};
qn.prototype.forceUpdate = function(e) {
  this.updater.enqueueForceUpdate(this, e, "forceUpdate");
};
function Da() {
}
Da.prototype = qn.prototype;
function qi(e, t, n) {
  this.props = e, this.context = t, this.refs = Fa, this.updater = n || Ia;
}
var bi = qi.prototype = new Da();
bi.constructor = qi;
Oa(bi, qn.prototype);
bi.isPureReactComponent = !0;
var ou = Array.isArray, Aa = Object.prototype.hasOwnProperty, es = { current: null }, Ua = { key: !0, ref: !0, __self: !0, __source: !0 };
function Ba(e, t, n) {
  var r, o = {}, l = null, i = null;
  if (t != null) for (r in t.ref !== void 0 && (i = t.ref), t.key !== void 0 && (l = "" + t.key), t) Aa.call(t, r) && !Ua.hasOwnProperty(r) && (o[r] = t[r]);
  var s = arguments.length - 2;
  if (s === 1) o.children = n;
  else if (1 < s) {
    for (var u = Array(s), a = 0; a < s; a++) u[a] = arguments[a + 2];
    o.children = u;
  }
  if (e && e.defaultProps) for (r in s = e.defaultProps, s) o[r] === void 0 && (o[r] = s[r]);
  return { $$typeof: Qr, type: e, key: l, ref: i, props: o, _owner: es.current };
}
function Fd(e, t) {
  return { $$typeof: Qr, type: e.type, key: t, ref: e.ref, props: e.props, _owner: e._owner };
}
function ts(e) {
  return typeof e == "object" && e !== null && e.$$typeof === Qr;
}
function Dd(e) {
  var t = { "=": "=0", ":": "=2" };
  return "$" + e.replace(/[=:]/g, function(n) {
    return t[n];
  });
}
var lu = /\/+/g;
function xl(e, t) {
  return typeof e == "object" && e !== null && e.key != null ? Dd("" + e.key) : t.toString(36);
}
function yo(e, t, n, r, o) {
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
        case Qr:
        case jd:
          i = !0;
      }
  }
  if (i) return i = e, o = o(i), e = r === "" ? "." + xl(i, 0) : r, ou(o) ? (n = "", e != null && (n = e.replace(lu, "$&/") + "/"), yo(o, t, n, "", function(a) {
    return a;
  })) : o != null && (ts(o) && (o = Fd(o, n + (!o.key || i && i.key === o.key ? "" : ("" + o.key).replace(lu, "$&/") + "/") + e)), t.push(o)), 1;
  if (i = 0, r = r === "" ? "." : r + ":", ou(e)) for (var s = 0; s < e.length; s++) {
    l = e[s];
    var u = r + xl(l, s);
    i += yo(l, t, n, u, o);
  }
  else if (u = Od(e), typeof u == "function") for (e = u.call(e), s = 0; !(l = e.next()).done; ) l = l.value, u = r + xl(l, s++), i += yo(l, t, n, u, o);
  else if (l === "object") throw t = String(e), Error("Objects are not valid as a React child (found: " + (t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t) + "). If you meant to render a collection of children, use an array instead.");
  return i;
}
function Jr(e, t, n) {
  if (e == null) return e;
  var r = [], o = 0;
  return yo(e, r, "", "", function(l) {
    return t.call(n, l, o++);
  }), r;
}
function Ad(e) {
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
var Ue = { current: null }, vo = { transition: null }, Ud = { ReactCurrentDispatcher: Ue, ReactCurrentBatchConfig: vo, ReactCurrentOwner: es };
function Ha() {
  throw Error("act(...) is not supported in production builds of React.");
}
V.Children = { map: Jr, forEach: function(e, t, n) {
  Jr(e, function() {
    t.apply(this, arguments);
  }, n);
}, count: function(e) {
  var t = 0;
  return Jr(e, function() {
    t++;
  }), t;
}, toArray: function(e) {
  return Jr(e, function(t) {
    return t;
  }) || [];
}, only: function(e) {
  if (!ts(e)) throw Error("React.Children.only expected to receive a single React element child.");
  return e;
} };
V.Component = qn;
V.Fragment = _d;
V.Profiler = zd;
V.PureComponent = qi;
V.StrictMode = Nd;
V.Suspense = Rd;
V.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Ud;
V.act = Ha;
V.cloneElement = function(e, t, n) {
  if (e == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + e + ".");
  var r = Oa({}, e.props), o = e.key, l = e.ref, i = e._owner;
  if (t != null) {
    if (t.ref !== void 0 && (l = t.ref, i = es.current), t.key !== void 0 && (o = "" + t.key), e.type && e.type.defaultProps) var s = e.type.defaultProps;
    for (u in t) Aa.call(t, u) && !Ua.hasOwnProperty(u) && (r[u] = t[u] === void 0 && s !== void 0 ? s[u] : t[u]);
  }
  var u = arguments.length - 2;
  if (u === 1) r.children = n;
  else if (1 < u) {
    s = Array(u);
    for (var a = 0; a < u; a++) s[a] = arguments[a + 2];
    r.children = s;
  }
  return { $$typeof: Qr, type: e.type, key: o, ref: l, props: r, _owner: i };
};
V.createContext = function(e) {
  return e = { $$typeof: Ld, _currentValue: e, _currentValue2: e, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, e.Provider = { $$typeof: Pd, _context: e }, e.Consumer = e;
};
V.createElement = Ba;
V.createFactory = function(e) {
  var t = Ba.bind(null, e);
  return t.type = e, t;
};
V.createRef = function() {
  return { current: null };
};
V.forwardRef = function(e) {
  return { $$typeof: Td, render: e };
};
V.isValidElement = ts;
V.lazy = function(e) {
  return { $$typeof: Id, _payload: { _status: -1, _result: e }, _init: Ad };
};
V.memo = function(e, t) {
  return { $$typeof: $d, type: e, compare: t === void 0 ? null : t };
};
V.startTransition = function(e) {
  var t = vo.transition;
  vo.transition = {};
  try {
    e();
  } finally {
    vo.transition = t;
  }
};
V.unstable_act = Ha;
V.useCallback = function(e, t) {
  return Ue.current.useCallback(e, t);
};
V.useContext = function(e) {
  return Ue.current.useContext(e);
};
V.useDebugValue = function() {
};
V.useDeferredValue = function(e) {
  return Ue.current.useDeferredValue(e);
};
V.useEffect = function(e, t) {
  return Ue.current.useEffect(e, t);
};
V.useId = function() {
  return Ue.current.useId();
};
V.useImperativeHandle = function(e, t, n) {
  return Ue.current.useImperativeHandle(e, t, n);
};
V.useInsertionEffect = function(e, t) {
  return Ue.current.useInsertionEffect(e, t);
};
V.useLayoutEffect = function(e, t) {
  return Ue.current.useLayoutEffect(e, t);
};
V.useMemo = function(e, t) {
  return Ue.current.useMemo(e, t);
};
V.useReducer = function(e, t, n) {
  return Ue.current.useReducer(e, t, n);
};
V.useRef = function(e) {
  return Ue.current.useRef(e);
};
V.useState = function(e) {
  return Ue.current.useState(e);
};
V.useSyncExternalStore = function(e, t, n) {
  return Ue.current.useSyncExternalStore(e, t, n);
};
V.useTransition = function() {
  return Ue.current.useTransition();
};
V.version = "18.3.1";
$a.exports = V;
var j = $a.exports;
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Bd = j, Hd = Symbol.for("react.element"), Vd = Symbol.for("react.fragment"), Wd = Object.prototype.hasOwnProperty, Gd = Bd.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, Qd = { key: !0, ref: !0, __self: !0, __source: !0 };
function Va(e, t, n) {
  var r, o = {}, l = null, i = null;
  n !== void 0 && (l = "" + n), t.key !== void 0 && (l = "" + t.key), t.ref !== void 0 && (i = t.ref);
  for (r in t) Wd.call(t, r) && !Qd.hasOwnProperty(r) && (o[r] = t[r]);
  if (e && e.defaultProps) for (r in t = e.defaultProps, t) o[r] === void 0 && (o[r] = t[r]);
  return { $$typeof: Hd, type: e, key: l, ref: i, props: o, _owner: Gd.current };
}
nl.Fragment = Vd;
nl.jsx = Va;
nl.jsxs = Va;
Ra.exports = nl;
var p = Ra.exports, Wa = { exports: {} }, ot = {}, Ga = { exports: {} }, Qa = {};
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
  function t(N, I) {
    var $ = N.length;
    N.push(I);
    e: for (; 0 < $; ) {
      var K = $ - 1 >>> 1, J = N[K];
      if (0 < o(J, I)) N[K] = I, N[$] = J, $ = K;
      else break e;
    }
  }
  function n(N) {
    return N.length === 0 ? null : N[0];
  }
  function r(N) {
    if (N.length === 0) return null;
    var I = N[0], $ = N.pop();
    if ($ !== I) {
      N[0] = $;
      e: for (var K = 0, J = N.length, Oe = J >>> 1; K < Oe; ) {
        var A = 2 * (K + 1) - 1, X = N[A], Z = A + 1, ie = N[Z];
        if (0 > o(X, $)) Z < J && 0 > o(ie, X) ? (N[K] = ie, N[Z] = $, K = Z) : (N[K] = X, N[A] = $, K = A);
        else if (Z < J && 0 > o(ie, $)) N[K] = ie, N[Z] = $, K = Z;
        else break e;
      }
    }
    return I;
  }
  function o(N, I) {
    var $ = N.sortIndex - I.sortIndex;
    return $ !== 0 ? $ : N.id - I.id;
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
  var u = [], a = [], d = 1, g = null, y = 3, x = !1, v = !1, m = !1, w = typeof setTimeout == "function" ? setTimeout : null, f = typeof clearTimeout == "function" ? clearTimeout : null, c = typeof setImmediate < "u" ? setImmediate : null;
  typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
  function h(N) {
    for (var I = n(a); I !== null; ) {
      if (I.callback === null) r(a);
      else if (I.startTime <= N) r(a), I.sortIndex = I.expirationTime, t(u, I);
      else break;
      I = n(a);
    }
  }
  function k(N) {
    if (m = !1, h(N), !v) if (n(u) !== null) v = !0, Ie(E);
    else {
      var I = n(a);
      I !== null && Q(k, I.startTime - N);
    }
  }
  function E(N, I) {
    v = !1, m && (m = !1, f(P), P = -1), x = !0;
    var $ = y;
    try {
      for (h(I), g = n(u); g !== null && (!(g.expirationTime > I) || N && !b()); ) {
        var K = g.callback;
        if (typeof K == "function") {
          g.callback = null, y = g.priorityLevel;
          var J = K(g.expirationTime <= I);
          I = e.unstable_now(), typeof J == "function" ? g.callback = J : g === n(u) && r(u), h(I);
        } else r(u);
        g = n(u);
      }
      if (g !== null) var Oe = !0;
      else {
        var A = n(a);
        A !== null && Q(k, A.startTime - I), Oe = !1;
      }
      return Oe;
    } finally {
      g = null, y = $, x = !1;
    }
  }
  var _ = !1, z = null, P = -1, F = 5, R = -1;
  function b() {
    return !(e.unstable_now() - R < F);
  }
  function Se() {
    if (z !== null) {
      var N = e.unstable_now();
      R = N;
      var I = !0;
      try {
        I = z(!0, N);
      } finally {
        I ? Ee() : (_ = !1, z = null);
      }
    } else _ = !1;
  }
  var Ee;
  if (typeof c == "function") Ee = function() {
    c(Se);
  };
  else if (typeof MessageChannel < "u") {
    var it = new MessageChannel(), Ke = it.port2;
    it.port1.onmessage = Se, Ee = function() {
      Ke.postMessage(null);
    };
  } else Ee = function() {
    w(Se, 0);
  };
  function Ie(N) {
    z = N, _ || (_ = !0, Ee());
  }
  function Q(N, I) {
    P = w(function() {
      N(e.unstable_now());
    }, I);
  }
  e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(N) {
    N.callback = null;
  }, e.unstable_continueExecution = function() {
    v || x || (v = !0, Ie(E));
  }, e.unstable_forceFrameRate = function(N) {
    0 > N || 125 < N ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : F = 0 < N ? Math.floor(1e3 / N) : 5;
  }, e.unstable_getCurrentPriorityLevel = function() {
    return y;
  }, e.unstable_getFirstCallbackNode = function() {
    return n(u);
  }, e.unstable_next = function(N) {
    switch (y) {
      case 1:
      case 2:
      case 3:
        var I = 3;
        break;
      default:
        I = y;
    }
    var $ = y;
    y = I;
    try {
      return N();
    } finally {
      y = $;
    }
  }, e.unstable_pauseExecution = function() {
  }, e.unstable_requestPaint = function() {
  }, e.unstable_runWithPriority = function(N, I) {
    switch (N) {
      case 1:
      case 2:
      case 3:
      case 4:
      case 5:
        break;
      default:
        N = 3;
    }
    var $ = y;
    y = N;
    try {
      return I();
    } finally {
      y = $;
    }
  }, e.unstable_scheduleCallback = function(N, I, $) {
    var K = e.unstable_now();
    switch (typeof $ == "object" && $ !== null ? ($ = $.delay, $ = typeof $ == "number" && 0 < $ ? K + $ : K) : $ = K, N) {
      case 1:
        var J = -1;
        break;
      case 2:
        J = 250;
        break;
      case 5:
        J = 1073741823;
        break;
      case 4:
        J = 1e4;
        break;
      default:
        J = 5e3;
    }
    return J = $ + J, N = { id: d++, callback: I, priorityLevel: N, startTime: $, expirationTime: J, sortIndex: -1 }, $ > K ? (N.sortIndex = $, t(a, N), n(u) === null && N === n(a) && (m ? (f(P), P = -1) : m = !0, Q(k, $ - K))) : (N.sortIndex = J, t(u, N), v || x || (v = !0, Ie(E))), N;
  }, e.unstable_shouldYield = b, e.unstable_wrapCallback = function(N) {
    var I = y;
    return function() {
      var $ = y;
      y = I;
      try {
        return N.apply(this, arguments);
      } finally {
        y = $;
      }
    };
  };
})(Qa);
Ga.exports = Qa;
var Kd = Ga.exports;
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Yd = j, rt = Kd;
function M(e) {
  for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
  return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
}
var Ka = /* @__PURE__ */ new Set(), Nr = {};
function En(e, t) {
  Gn(e, t), Gn(e + "Capture", t);
}
function Gn(e, t) {
  for (Nr[e] = t, e = 0; e < t.length; e++) Ka.add(t[e]);
}
var Ot = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), bl = Object.prototype.hasOwnProperty, Xd = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, iu = {}, su = {};
function Zd(e) {
  return bl.call(su, e) ? !0 : bl.call(iu, e) ? !1 : Xd.test(e) ? su[e] = !0 : (iu[e] = !0, !1);
}
function Jd(e, t, n, r) {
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
function qd(e, t, n, r) {
  if (t === null || typeof t > "u" || Jd(e, t, n, r)) return !0;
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
var ns = /[\-:]([a-z])/g;
function rs(e) {
  return e[1].toUpperCase();
}
"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
  var t = e.replace(
    ns,
    rs
  );
  _e[t] = new Be(t, 1, !1, e, null, !1, !1);
});
"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
  var t = e.replace(ns, rs);
  _e[t] = new Be(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
});
["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
  var t = e.replace(ns, rs);
  _e[t] = new Be(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
});
["tabIndex", "crossOrigin"].forEach(function(e) {
  _e[e] = new Be(e, 1, !1, e.toLowerCase(), null, !1, !1);
});
_e.xlinkHref = new Be("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1);
["src", "href", "action", "formAction"].forEach(function(e) {
  _e[e] = new Be(e, 1, !1, e.toLowerCase(), null, !0, !0);
});
function os(e, t, n, r) {
  var o = _e.hasOwnProperty(t) ? _e[t] : null;
  (o !== null ? o.type !== 0 : r || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (qd(t, n, o, r) && (n = null), r || o === null ? Zd(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : o.mustUseProperty ? e[o.propertyName] = n === null ? o.type === 3 ? !1 : "" : n : (t = o.attributeName, r = o.attributeNamespace, n === null ? e.removeAttribute(t) : (o = o.type, n = o === 3 || o === 4 && n === !0 ? "" : "" + n, r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))));
}
var Ut = Yd.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, qr = Symbol.for("react.element"), jn = Symbol.for("react.portal"), _n = Symbol.for("react.fragment"), ls = Symbol.for("react.strict_mode"), ei = Symbol.for("react.profiler"), Ya = Symbol.for("react.provider"), Xa = Symbol.for("react.context"), is = Symbol.for("react.forward_ref"), ti = Symbol.for("react.suspense"), ni = Symbol.for("react.suspense_list"), ss = Symbol.for("react.memo"), Ht = Symbol.for("react.lazy"), Za = Symbol.for("react.offscreen"), uu = Symbol.iterator;
function tr(e) {
  return e === null || typeof e != "object" ? null : (e = uu && e[uu] || e["@@iterator"], typeof e == "function" ? e : null);
}
var fe = Object.assign, kl;
function cr(e) {
  if (kl === void 0) try {
    throw Error();
  } catch (n) {
    var t = n.stack.trim().match(/\n( *(at )?)/);
    kl = t && t[1] || "";
  }
  return `
` + kl + e;
}
var Sl = !1;
function El(e, t) {
  if (!e || Sl) return "";
  Sl = !0;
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
    Sl = !1, Error.prepareStackTrace = n;
  }
  return (e = e ? e.displayName || e.name : "") ? cr(e) : "";
}
function bd(e) {
  switch (e.tag) {
    case 5:
      return cr(e.type);
    case 16:
      return cr("Lazy");
    case 13:
      return cr("Suspense");
    case 19:
      return cr("SuspenseList");
    case 0:
    case 2:
    case 15:
      return e = El(e.type, !1), e;
    case 11:
      return e = El(e.type.render, !1), e;
    case 1:
      return e = El(e.type, !0), e;
    default:
      return "";
  }
}
function ri(e) {
  if (e == null) return null;
  if (typeof e == "function") return e.displayName || e.name || null;
  if (typeof e == "string") return e;
  switch (e) {
    case _n:
      return "Fragment";
    case jn:
      return "Portal";
    case ei:
      return "Profiler";
    case ls:
      return "StrictMode";
    case ti:
      return "Suspense";
    case ni:
      return "SuspenseList";
  }
  if (typeof e == "object") switch (e.$$typeof) {
    case Xa:
      return (e.displayName || "Context") + ".Consumer";
    case Ya:
      return (e._context.displayName || "Context") + ".Provider";
    case is:
      var t = e.render;
      return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
    case ss:
      return t = e.displayName || null, t !== null ? t : ri(e.type) || "Memo";
    case Ht:
      t = e._payload, e = e._init;
      try {
        return ri(e(t));
      } catch {
      }
  }
  return null;
}
function ep(e) {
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
      return ri(t);
    case 8:
      return t === ls ? "StrictMode" : "Mode";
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
function rn(e) {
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
function Ja(e) {
  var t = e.type;
  return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
}
function tp(e) {
  var t = Ja(e) ? "checked" : "value", n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t), r = "" + e[t];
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
function br(e) {
  e._valueTracker || (e._valueTracker = tp(e));
}
function qa(e) {
  if (!e) return !1;
  var t = e._valueTracker;
  if (!t) return !0;
  var n = t.getValue(), r = "";
  return e && (r = Ja(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== n ? (t.setValue(e), !0) : !1;
}
function Po(e) {
  if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
  try {
    return e.activeElement || e.body;
  } catch {
    return e.body;
  }
}
function oi(e, t) {
  var n = t.checked;
  return fe({}, t, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: n ?? e._wrapperState.initialChecked });
}
function au(e, t) {
  var n = t.defaultValue == null ? "" : t.defaultValue, r = t.checked != null ? t.checked : t.defaultChecked;
  n = rn(t.value != null ? t.value : n), e._wrapperState = { initialChecked: r, initialValue: n, controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null };
}
function ba(e, t) {
  t = t.checked, t != null && os(e, "checked", t, !1);
}
function li(e, t) {
  ba(e, t);
  var n = rn(t.value), r = t.type;
  if (n != null) r === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
  else if (r === "submit" || r === "reset") {
    e.removeAttribute("value");
    return;
  }
  t.hasOwnProperty("value") ? ii(e, t.type, n) : t.hasOwnProperty("defaultValue") && ii(e, t.type, rn(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked);
}
function cu(e, t, n) {
  if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
    var r = t.type;
    if (!(r !== "submit" && r !== "reset" || t.value !== void 0 && t.value !== null)) return;
    t = "" + e._wrapperState.initialValue, n || t === e.value || (e.value = t), e.defaultValue = t;
  }
  n = e.name, n !== "" && (e.name = ""), e.defaultChecked = !!e._wrapperState.initialChecked, n !== "" && (e.name = n);
}
function ii(e, t, n) {
  (t !== "number" || Po(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
}
var fr = Array.isArray;
function Dn(e, t, n, r) {
  if (e = e.options, t) {
    t = {};
    for (var o = 0; o < n.length; o++) t["$" + n[o]] = !0;
    for (n = 0; n < e.length; n++) o = t.hasOwnProperty("$" + e[n].value), e[n].selected !== o && (e[n].selected = o), o && r && (e[n].defaultSelected = !0);
  } else {
    for (n = "" + rn(n), t = null, o = 0; o < e.length; o++) {
      if (e[o].value === n) {
        e[o].selected = !0, r && (e[o].defaultSelected = !0);
        return;
      }
      t !== null || e[o].disabled || (t = e[o]);
    }
    t !== null && (t.selected = !0);
  }
}
function si(e, t) {
  if (t.dangerouslySetInnerHTML != null) throw Error(M(91));
  return fe({}, t, { value: void 0, defaultValue: void 0, children: "" + e._wrapperState.initialValue });
}
function fu(e, t) {
  var n = t.value;
  if (n == null) {
    if (n = t.children, t = t.defaultValue, n != null) {
      if (t != null) throw Error(M(92));
      if (fr(n)) {
        if (1 < n.length) throw Error(M(93));
        n = n[0];
      }
      t = n;
    }
    t == null && (t = ""), n = t;
  }
  e._wrapperState = { initialValue: rn(n) };
}
function ec(e, t) {
  var n = rn(t.value), r = rn(t.defaultValue);
  n != null && (n = "" + n, n !== e.value && (e.value = n), t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)), r != null && (e.defaultValue = "" + r);
}
function du(e) {
  var t = e.textContent;
  t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t);
}
function tc(e) {
  switch (e) {
    case "svg":
      return "http://www.w3.org/2000/svg";
    case "math":
      return "http://www.w3.org/1998/Math/MathML";
    default:
      return "http://www.w3.org/1999/xhtml";
  }
}
function ui(e, t) {
  return e == null || e === "http://www.w3.org/1999/xhtml" ? tc(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e;
}
var eo, nc = function(e) {
  return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, n, r, o) {
    MSApp.execUnsafeLocalFunction(function() {
      return e(t, n, r, o);
    });
  } : e;
}(function(e, t) {
  if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e) e.innerHTML = t;
  else {
    for (eo = eo || document.createElement("div"), eo.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>", t = eo.firstChild; e.firstChild; ) e.removeChild(e.firstChild);
    for (; t.firstChild; ) e.appendChild(t.firstChild);
  }
});
function zr(e, t) {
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
}, np = ["Webkit", "ms", "Moz", "O"];
Object.keys(gr).forEach(function(e) {
  np.forEach(function(t) {
    t = t + e.charAt(0).toUpperCase() + e.substring(1), gr[t] = gr[e];
  });
});
function rc(e, t, n) {
  return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || gr.hasOwnProperty(e) && gr[e] ? ("" + t).trim() : t + "px";
}
function oc(e, t) {
  e = e.style;
  for (var n in t) if (t.hasOwnProperty(n)) {
    var r = n.indexOf("--") === 0, o = rc(n, t[n], r);
    n === "float" && (n = "cssFloat"), r ? e.setProperty(n, o) : e[n] = o;
  }
}
var rp = fe({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
function ai(e, t) {
  if (t) {
    if (rp[e] && (t.children != null || t.dangerouslySetInnerHTML != null)) throw Error(M(137, e));
    if (t.dangerouslySetInnerHTML != null) {
      if (t.children != null) throw Error(M(60));
      if (typeof t.dangerouslySetInnerHTML != "object" || !("__html" in t.dangerouslySetInnerHTML)) throw Error(M(61));
    }
    if (t.style != null && typeof t.style != "object") throw Error(M(62));
  }
}
function ci(e, t) {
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
var fi = null;
function us(e) {
  return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
}
var di = null, An = null, Un = null;
function pu(e) {
  if (e = Xr(e)) {
    if (typeof di != "function") throw Error(M(280));
    var t = e.stateNode;
    t && (t = sl(t), di(e.stateNode, e.type, t));
  }
}
function lc(e) {
  An ? Un ? Un.push(e) : Un = [e] : An = e;
}
function ic() {
  if (An) {
    var e = An, t = Un;
    if (Un = An = null, pu(e), t) for (e = 0; e < t.length; e++) pu(t[e]);
  }
}
function sc(e, t) {
  return e(t);
}
function uc() {
}
var Cl = !1;
function ac(e, t, n) {
  if (Cl) return e(t, n);
  Cl = !0;
  try {
    return sc(e, t, n);
  } finally {
    Cl = !1, (An !== null || Un !== null) && (uc(), ic());
  }
}
function Pr(e, t) {
  var n = e.stateNode;
  if (n === null) return null;
  var r = sl(n);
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
var pi = !1;
if (Ot) try {
  var nr = {};
  Object.defineProperty(nr, "passive", { get: function() {
    pi = !0;
  } }), window.addEventListener("test", nr, nr), window.removeEventListener("test", nr, nr);
} catch {
  pi = !1;
}
function op(e, t, n, r, o, l, i, s, u) {
  var a = Array.prototype.slice.call(arguments, 3);
  try {
    t.apply(n, a);
  } catch (d) {
    this.onError(d);
  }
}
var yr = !1, Lo = null, To = !1, hi = null, lp = { onError: function(e) {
  yr = !0, Lo = e;
} };
function ip(e, t, n, r, o, l, i, s, u) {
  yr = !1, Lo = null, op.apply(lp, arguments);
}
function sp(e, t, n, r, o, l, i, s, u) {
  if (ip.apply(this, arguments), yr) {
    if (yr) {
      var a = Lo;
      yr = !1, Lo = null;
    } else throw Error(M(198));
    To || (To = !0, hi = a);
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
function cc(e) {
  if (e.tag === 13) {
    var t = e.memoizedState;
    if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
  }
  return null;
}
function hu(e) {
  if (Cn(e) !== e) throw Error(M(188));
}
function up(e) {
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
        if (l === n) return hu(o), e;
        if (l === r) return hu(o), t;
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
function fc(e) {
  return e = up(e), e !== null ? dc(e) : null;
}
function dc(e) {
  if (e.tag === 5 || e.tag === 6) return e;
  for (e = e.child; e !== null; ) {
    var t = dc(e);
    if (t !== null) return t;
    e = e.sibling;
  }
  return null;
}
var pc = rt.unstable_scheduleCallback, mu = rt.unstable_cancelCallback, ap = rt.unstable_shouldYield, cp = rt.unstable_requestPaint, pe = rt.unstable_now, fp = rt.unstable_getCurrentPriorityLevel, as = rt.unstable_ImmediatePriority, hc = rt.unstable_UserBlockingPriority, Ro = rt.unstable_NormalPriority, dp = rt.unstable_LowPriority, mc = rt.unstable_IdlePriority, rl = null, Ct = null;
function pp(e) {
  if (Ct && typeof Ct.onCommitFiberRoot == "function") try {
    Ct.onCommitFiberRoot(rl, e, void 0, (e.current.flags & 128) === 128);
  } catch {
  }
}
var vt = Math.clz32 ? Math.clz32 : gp, hp = Math.log, mp = Math.LN2;
function gp(e) {
  return e >>>= 0, e === 0 ? 32 : 31 - (hp(e) / mp | 0) | 0;
}
var to = 64, no = 4194304;
function dr(e) {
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
function $o(e, t) {
  var n = e.pendingLanes;
  if (n === 0) return 0;
  var r = 0, o = e.suspendedLanes, l = e.pingedLanes, i = n & 268435455;
  if (i !== 0) {
    var s = i & ~o;
    s !== 0 ? r = dr(s) : (l &= i, l !== 0 && (r = dr(l)));
  } else i = n & ~o, i !== 0 ? r = dr(i) : l !== 0 && (r = dr(l));
  if (r === 0) return 0;
  if (t !== 0 && t !== r && !(t & o) && (o = r & -r, l = t & -t, o >= l || o === 16 && (l & 4194240) !== 0)) return t;
  if (r & 4 && (r |= n & 16), t = e.entangledLanes, t !== 0) for (e = e.entanglements, t &= r; 0 < t; ) n = 31 - vt(t), o = 1 << n, r |= e[n], t &= ~o;
  return r;
}
function yp(e, t) {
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
function vp(e, t) {
  for (var n = e.suspendedLanes, r = e.pingedLanes, o = e.expirationTimes, l = e.pendingLanes; 0 < l; ) {
    var i = 31 - vt(l), s = 1 << i, u = o[i];
    u === -1 ? (!(s & n) || s & r) && (o[i] = yp(s, t)) : u <= t && (e.expiredLanes |= s), l &= ~s;
  }
}
function mi(e) {
  return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
}
function gc() {
  var e = to;
  return to <<= 1, !(to & 4194240) && (to = 64), e;
}
function Ml(e) {
  for (var t = [], n = 0; 31 > n; n++) t.push(e);
  return t;
}
function Kr(e, t, n) {
  e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - vt(t), e[t] = n;
}
function wp(e, t) {
  var n = e.pendingLanes & ~t;
  e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
  var r = e.eventTimes;
  for (e = e.expirationTimes; 0 < n; ) {
    var o = 31 - vt(n), l = 1 << o;
    t[o] = 0, r[o] = -1, e[o] = -1, n &= ~l;
  }
}
function cs(e, t) {
  var n = e.entangledLanes |= t;
  for (e = e.entanglements; n; ) {
    var r = 31 - vt(n), o = 1 << r;
    o & t | e[r] & t && (e[r] |= t), n &= ~o;
  }
}
var q = 0;
function yc(e) {
  return e &= -e, 1 < e ? 4 < e ? e & 268435455 ? 16 : 536870912 : 4 : 1;
}
var vc, fs, wc, xc, kc, gi = !1, ro = [], Xt = null, Zt = null, Jt = null, Lr = /* @__PURE__ */ new Map(), Tr = /* @__PURE__ */ new Map(), Wt = [], xp = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
function gu(e, t) {
  switch (e) {
    case "focusin":
    case "focusout":
      Xt = null;
      break;
    case "dragenter":
    case "dragleave":
      Zt = null;
      break;
    case "mouseover":
    case "mouseout":
      Jt = null;
      break;
    case "pointerover":
    case "pointerout":
      Lr.delete(t.pointerId);
      break;
    case "gotpointercapture":
    case "lostpointercapture":
      Tr.delete(t.pointerId);
  }
}
function rr(e, t, n, r, o, l) {
  return e === null || e.nativeEvent !== l ? (e = { blockedOn: t, domEventName: n, eventSystemFlags: r, nativeEvent: l, targetContainers: [o] }, t !== null && (t = Xr(t), t !== null && fs(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, o !== null && t.indexOf(o) === -1 && t.push(o), e);
}
function kp(e, t, n, r, o) {
  switch (t) {
    case "focusin":
      return Xt = rr(Xt, e, t, n, r, o), !0;
    case "dragenter":
      return Zt = rr(Zt, e, t, n, r, o), !0;
    case "mouseover":
      return Jt = rr(Jt, e, t, n, r, o), !0;
    case "pointerover":
      var l = o.pointerId;
      return Lr.set(l, rr(Lr.get(l) || null, e, t, n, r, o)), !0;
    case "gotpointercapture":
      return l = o.pointerId, Tr.set(l, rr(Tr.get(l) || null, e, t, n, r, o)), !0;
  }
  return !1;
}
function Sc(e) {
  var t = pn(e.target);
  if (t !== null) {
    var n = Cn(t);
    if (n !== null) {
      if (t = n.tag, t === 13) {
        if (t = cc(n), t !== null) {
          e.blockedOn = t, kc(e.priority, function() {
            wc(n);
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
function wo(e) {
  if (e.blockedOn !== null) return !1;
  for (var t = e.targetContainers; 0 < t.length; ) {
    var n = yi(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
    if (n === null) {
      n = e.nativeEvent;
      var r = new n.constructor(n.type, n);
      fi = r, n.target.dispatchEvent(r), fi = null;
    } else return t = Xr(n), t !== null && fs(t), e.blockedOn = n, !1;
    t.shift();
  }
  return !0;
}
function yu(e, t, n) {
  wo(e) && n.delete(t);
}
function Sp() {
  gi = !1, Xt !== null && wo(Xt) && (Xt = null), Zt !== null && wo(Zt) && (Zt = null), Jt !== null && wo(Jt) && (Jt = null), Lr.forEach(yu), Tr.forEach(yu);
}
function or(e, t) {
  e.blockedOn === t && (e.blockedOn = null, gi || (gi = !0, rt.unstable_scheduleCallback(rt.unstable_NormalPriority, Sp)));
}
function Rr(e) {
  function t(o) {
    return or(o, e);
  }
  if (0 < ro.length) {
    or(ro[0], e);
    for (var n = 1; n < ro.length; n++) {
      var r = ro[n];
      r.blockedOn === e && (r.blockedOn = null);
    }
  }
  for (Xt !== null && or(Xt, e), Zt !== null && or(Zt, e), Jt !== null && or(Jt, e), Lr.forEach(t), Tr.forEach(t), n = 0; n < Wt.length; n++) r = Wt[n], r.blockedOn === e && (r.blockedOn = null);
  for (; 0 < Wt.length && (n = Wt[0], n.blockedOn === null); ) Sc(n), n.blockedOn === null && Wt.shift();
}
var Bn = Ut.ReactCurrentBatchConfig, Io = !0;
function Ep(e, t, n, r) {
  var o = q, l = Bn.transition;
  Bn.transition = null;
  try {
    q = 1, ds(e, t, n, r);
  } finally {
    q = o, Bn.transition = l;
  }
}
function Cp(e, t, n, r) {
  var o = q, l = Bn.transition;
  Bn.transition = null;
  try {
    q = 4, ds(e, t, n, r);
  } finally {
    q = o, Bn.transition = l;
  }
}
function ds(e, t, n, r) {
  if (Io) {
    var o = yi(e, t, n, r);
    if (o === null) Il(e, t, r, Oo, n), gu(e, r);
    else if (kp(o, e, t, n, r)) r.stopPropagation();
    else if (gu(e, r), t & 4 && -1 < xp.indexOf(e)) {
      for (; o !== null; ) {
        var l = Xr(o);
        if (l !== null && vc(l), l = yi(e, t, n, r), l === null && Il(e, t, r, Oo, n), l === o) break;
        o = l;
      }
      o !== null && r.stopPropagation();
    } else Il(e, t, r, null, n);
  }
}
var Oo = null;
function yi(e, t, n, r) {
  if (Oo = null, e = us(r), e = pn(e), e !== null) if (t = Cn(e), t === null) e = null;
  else if (n = t.tag, n === 13) {
    if (e = cc(t), e !== null) return e;
    e = null;
  } else if (n === 3) {
    if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
    e = null;
  } else t !== e && (e = null);
  return Oo = e, null;
}
function Ec(e) {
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
      switch (fp()) {
        case as:
          return 1;
        case hc:
          return 4;
        case Ro:
        case dp:
          return 16;
        case mc:
          return 536870912;
        default:
          return 16;
      }
    default:
      return 16;
  }
}
var Qt = null, ps = null, xo = null;
function Cc() {
  if (xo) return xo;
  var e, t = ps, n = t.length, r, o = "value" in Qt ? Qt.value : Qt.textContent, l = o.length;
  for (e = 0; e < n && t[e] === o[e]; e++) ;
  var i = n - e;
  for (r = 1; r <= i && t[n - r] === o[l - r]; r++) ;
  return xo = o.slice(e, 1 < r ? 1 - r : void 0);
}
function ko(e) {
  var t = e.keyCode;
  return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
}
function oo() {
  return !0;
}
function vu() {
  return !1;
}
function lt(e) {
  function t(n, r, o, l, i) {
    this._reactName = n, this._targetInst = o, this.type = r, this.nativeEvent = l, this.target = i, this.currentTarget = null;
    for (var s in e) e.hasOwnProperty(s) && (n = e[s], this[s] = n ? n(l) : l[s]);
    return this.isDefaultPrevented = (l.defaultPrevented != null ? l.defaultPrevented : l.returnValue === !1) ? oo : vu, this.isPropagationStopped = vu, this;
  }
  return fe(t.prototype, { preventDefault: function() {
    this.defaultPrevented = !0;
    var n = this.nativeEvent;
    n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = oo);
  }, stopPropagation: function() {
    var n = this.nativeEvent;
    n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = oo);
  }, persist: function() {
  }, isPersistent: oo }), t;
}
var bn = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e) {
  return e.timeStamp || Date.now();
}, defaultPrevented: 0, isTrusted: 0 }, hs = lt(bn), Yr = fe({}, bn, { view: 0, detail: 0 }), Mp = lt(Yr), jl, _l, lr, ol = fe({}, Yr, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: ms, button: 0, buttons: 0, relatedTarget: function(e) {
  return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
}, movementX: function(e) {
  return "movementX" in e ? e.movementX : (e !== lr && (lr && e.type === "mousemove" ? (jl = e.screenX - lr.screenX, _l = e.screenY - lr.screenY) : _l = jl = 0, lr = e), jl);
}, movementY: function(e) {
  return "movementY" in e ? e.movementY : _l;
} }), wu = lt(ol), jp = fe({}, ol, { dataTransfer: 0 }), _p = lt(jp), Np = fe({}, Yr, { relatedTarget: 0 }), Nl = lt(Np), zp = fe({}, bn, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), Pp = lt(zp), Lp = fe({}, bn, { clipboardData: function(e) {
  return "clipboardData" in e ? e.clipboardData : window.clipboardData;
} }), Tp = lt(Lp), Rp = fe({}, bn, { data: 0 }), xu = lt(Rp), $p = {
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
}, Ip = {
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
}, Op = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
function Fp(e) {
  var t = this.nativeEvent;
  return t.getModifierState ? t.getModifierState(e) : (e = Op[e]) ? !!t[e] : !1;
}
function ms() {
  return Fp;
}
var Dp = fe({}, Yr, { key: function(e) {
  if (e.key) {
    var t = $p[e.key] || e.key;
    if (t !== "Unidentified") return t;
  }
  return e.type === "keypress" ? (e = ko(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Ip[e.keyCode] || "Unidentified" : "";
}, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: ms, charCode: function(e) {
  return e.type === "keypress" ? ko(e) : 0;
}, keyCode: function(e) {
  return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
}, which: function(e) {
  return e.type === "keypress" ? ko(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
} }), Ap = lt(Dp), Up = fe({}, ol, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), ku = lt(Up), Bp = fe({}, Yr, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: ms }), Hp = lt(Bp), Vp = fe({}, bn, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), Wp = lt(Vp), Gp = fe({}, ol, {
  deltaX: function(e) {
    return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
  },
  deltaY: function(e) {
    return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
  },
  deltaZ: 0,
  deltaMode: 0
}), Qp = lt(Gp), Kp = [9, 13, 27, 32], gs = Ot && "CompositionEvent" in window, vr = null;
Ot && "documentMode" in document && (vr = document.documentMode);
var Yp = Ot && "TextEvent" in window && !vr, Mc = Ot && (!gs || vr && 8 < vr && 11 >= vr), Su = " ", Eu = !1;
function jc(e, t) {
  switch (e) {
    case "keyup":
      return Kp.indexOf(t.keyCode) !== -1;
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
function _c(e) {
  return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
}
var Nn = !1;
function Xp(e, t) {
  switch (e) {
    case "compositionend":
      return _c(t);
    case "keypress":
      return t.which !== 32 ? null : (Eu = !0, Su);
    case "textInput":
      return e = t.data, e === Su && Eu ? null : e;
    default:
      return null;
  }
}
function Zp(e, t) {
  if (Nn) return e === "compositionend" || !gs && jc(e, t) ? (e = Cc(), xo = ps = Qt = null, Nn = !1, e) : null;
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
      return Mc && t.locale !== "ko" ? null : t.data;
    default:
      return null;
  }
}
var Jp = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
function Cu(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return t === "input" ? !!Jp[e.type] : t === "textarea";
}
function Nc(e, t, n, r) {
  lc(r), t = Fo(t, "onChange"), 0 < t.length && (n = new hs("onChange", "change", null, n, r), e.push({ event: n, listeners: t }));
}
var wr = null, $r = null;
function qp(e) {
  Ac(e, 0);
}
function ll(e) {
  var t = Ln(e);
  if (qa(t)) return e;
}
function bp(e, t) {
  if (e === "change") return t;
}
var zc = !1;
if (Ot) {
  var zl;
  if (Ot) {
    var Pl = "oninput" in document;
    if (!Pl) {
      var Mu = document.createElement("div");
      Mu.setAttribute("oninput", "return;"), Pl = typeof Mu.oninput == "function";
    }
    zl = Pl;
  } else zl = !1;
  zc = zl && (!document.documentMode || 9 < document.documentMode);
}
function ju() {
  wr && (wr.detachEvent("onpropertychange", Pc), $r = wr = null);
}
function Pc(e) {
  if (e.propertyName === "value" && ll($r)) {
    var t = [];
    Nc(t, $r, e, us(e)), ac(qp, t);
  }
}
function eh(e, t, n) {
  e === "focusin" ? (ju(), wr = t, $r = n, wr.attachEvent("onpropertychange", Pc)) : e === "focusout" && ju();
}
function th(e) {
  if (e === "selectionchange" || e === "keyup" || e === "keydown") return ll($r);
}
function nh(e, t) {
  if (e === "click") return ll(t);
}
function rh(e, t) {
  if (e === "input" || e === "change") return ll(t);
}
function oh(e, t) {
  return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
}
var xt = typeof Object.is == "function" ? Object.is : oh;
function Ir(e, t) {
  if (xt(e, t)) return !0;
  if (typeof e != "object" || e === null || typeof t != "object" || t === null) return !1;
  var n = Object.keys(e), r = Object.keys(t);
  if (n.length !== r.length) return !1;
  for (r = 0; r < n.length; r++) {
    var o = n[r];
    if (!bl.call(t, o) || !xt(e[o], t[o])) return !1;
  }
  return !0;
}
function _u(e) {
  for (; e && e.firstChild; ) e = e.firstChild;
  return e;
}
function Nu(e, t) {
  var n = _u(e);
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
    n = _u(n);
  }
}
function Lc(e, t) {
  return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Lc(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
}
function Tc() {
  for (var e = window, t = Po(); t instanceof e.HTMLIFrameElement; ) {
    try {
      var n = typeof t.contentWindow.location.href == "string";
    } catch {
      n = !1;
    }
    if (n) e = t.contentWindow;
    else break;
    t = Po(e.document);
  }
  return t;
}
function ys(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
}
function lh(e) {
  var t = Tc(), n = e.focusedElem, r = e.selectionRange;
  if (t !== n && n && n.ownerDocument && Lc(n.ownerDocument.documentElement, n)) {
    if (r !== null && ys(n)) {
      if (t = r.start, e = r.end, e === void 0 && (e = t), "selectionStart" in n) n.selectionStart = t, n.selectionEnd = Math.min(e, n.value.length);
      else if (e = (t = n.ownerDocument || document) && t.defaultView || window, e.getSelection) {
        e = e.getSelection();
        var o = n.textContent.length, l = Math.min(r.start, o);
        r = r.end === void 0 ? l : Math.min(r.end, o), !e.extend && l > r && (o = r, r = l, l = o), o = Nu(n, l);
        var i = Nu(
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
var ih = Ot && "documentMode" in document && 11 >= document.documentMode, zn = null, vi = null, xr = null, wi = !1;
function zu(e, t, n) {
  var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
  wi || zn == null || zn !== Po(r) || (r = zn, "selectionStart" in r && ys(r) ? r = { start: r.selectionStart, end: r.selectionEnd } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = { anchorNode: r.anchorNode, anchorOffset: r.anchorOffset, focusNode: r.focusNode, focusOffset: r.focusOffset }), xr && Ir(xr, r) || (xr = r, r = Fo(vi, "onSelect"), 0 < r.length && (t = new hs("onSelect", "select", null, t, n), e.push({ event: t, listeners: r }), t.target = zn)));
}
function lo(e, t) {
  var n = {};
  return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
}
var Pn = { animationend: lo("Animation", "AnimationEnd"), animationiteration: lo("Animation", "AnimationIteration"), animationstart: lo("Animation", "AnimationStart"), transitionend: lo("Transition", "TransitionEnd") }, Ll = {}, Rc = {};
Ot && (Rc = document.createElement("div").style, "AnimationEvent" in window || (delete Pn.animationend.animation, delete Pn.animationiteration.animation, delete Pn.animationstart.animation), "TransitionEvent" in window || delete Pn.transitionend.transition);
function il(e) {
  if (Ll[e]) return Ll[e];
  if (!Pn[e]) return e;
  var t = Pn[e], n;
  for (n in t) if (t.hasOwnProperty(n) && n in Rc) return Ll[e] = t[n];
  return e;
}
var $c = il("animationend"), Ic = il("animationiteration"), Oc = il("animationstart"), Fc = il("transitionend"), Dc = /* @__PURE__ */ new Map(), Pu = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
function ln(e, t) {
  Dc.set(e, t), En(t, [e]);
}
for (var Tl = 0; Tl < Pu.length; Tl++) {
  var Rl = Pu[Tl], sh = Rl.toLowerCase(), uh = Rl[0].toUpperCase() + Rl.slice(1);
  ln(sh, "on" + uh);
}
ln($c, "onAnimationEnd");
ln(Ic, "onAnimationIteration");
ln(Oc, "onAnimationStart");
ln("dblclick", "onDoubleClick");
ln("focusin", "onFocus");
ln("focusout", "onBlur");
ln(Fc, "onTransitionEnd");
Gn("onMouseEnter", ["mouseout", "mouseover"]);
Gn("onMouseLeave", ["mouseout", "mouseover"]);
Gn("onPointerEnter", ["pointerout", "pointerover"]);
Gn("onPointerLeave", ["pointerout", "pointerover"]);
En("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" "));
En("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));
En("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
En("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" "));
En("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" "));
En("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
var pr = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), ah = new Set("cancel close invalid load scroll toggle".split(" ").concat(pr));
function Lu(e, t, n) {
  var r = e.type || "unknown-event";
  e.currentTarget = n, sp(r, t, void 0, e), e.currentTarget = null;
}
function Ac(e, t) {
  t = (t & 4) !== 0;
  for (var n = 0; n < e.length; n++) {
    var r = e[n], o = r.event;
    r = r.listeners;
    e: {
      var l = void 0;
      if (t) for (var i = r.length - 1; 0 <= i; i--) {
        var s = r[i], u = s.instance, a = s.currentTarget;
        if (s = s.listener, u !== l && o.isPropagationStopped()) break e;
        Lu(o, s, a), l = u;
      }
      else for (i = 0; i < r.length; i++) {
        if (s = r[i], u = s.instance, a = s.currentTarget, s = s.listener, u !== l && o.isPropagationStopped()) break e;
        Lu(o, s, a), l = u;
      }
    }
  }
  if (To) throw e = hi, To = !1, hi = null, e;
}
function oe(e, t) {
  var n = t[Ci];
  n === void 0 && (n = t[Ci] = /* @__PURE__ */ new Set());
  var r = e + "__bubble";
  n.has(r) || (Uc(t, e, 2, !1), n.add(r));
}
function $l(e, t, n) {
  var r = 0;
  t && (r |= 4), Uc(n, e, r, t);
}
var io = "_reactListening" + Math.random().toString(36).slice(2);
function Or(e) {
  if (!e[io]) {
    e[io] = !0, Ka.forEach(function(n) {
      n !== "selectionchange" && (ah.has(n) || $l(n, !1, e), $l(n, !0, e));
    });
    var t = e.nodeType === 9 ? e : e.ownerDocument;
    t === null || t[io] || (t[io] = !0, $l("selectionchange", !1, t));
  }
}
function Uc(e, t, n, r) {
  switch (Ec(t)) {
    case 1:
      var o = Ep;
      break;
    case 4:
      o = Cp;
      break;
    default:
      o = ds;
  }
  n = o.bind(null, t, n, e), o = void 0, !pi || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (o = !0), r ? o !== void 0 ? e.addEventListener(t, n, { capture: !0, passive: o }) : e.addEventListener(t, n, !0) : o !== void 0 ? e.addEventListener(t, n, { passive: o }) : e.addEventListener(t, n, !1);
}
function Il(e, t, n, r, o) {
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
  ac(function() {
    var a = l, d = us(n), g = [];
    e: {
      var y = Dc.get(e);
      if (y !== void 0) {
        var x = hs, v = e;
        switch (e) {
          case "keypress":
            if (ko(n) === 0) break e;
          case "keydown":
          case "keyup":
            x = Ap;
            break;
          case "focusin":
            v = "focus", x = Nl;
            break;
          case "focusout":
            v = "blur", x = Nl;
            break;
          case "beforeblur":
          case "afterblur":
            x = Nl;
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
            x = wu;
            break;
          case "drag":
          case "dragend":
          case "dragenter":
          case "dragexit":
          case "dragleave":
          case "dragover":
          case "dragstart":
          case "drop":
            x = _p;
            break;
          case "touchcancel":
          case "touchend":
          case "touchmove":
          case "touchstart":
            x = Hp;
            break;
          case $c:
          case Ic:
          case Oc:
            x = Pp;
            break;
          case Fc:
            x = Wp;
            break;
          case "scroll":
            x = Mp;
            break;
          case "wheel":
            x = Qp;
            break;
          case "copy":
          case "cut":
          case "paste":
            x = Tp;
            break;
          case "gotpointercapture":
          case "lostpointercapture":
          case "pointercancel":
          case "pointerdown":
          case "pointermove":
          case "pointerout":
          case "pointerover":
          case "pointerup":
            x = ku;
        }
        var m = (t & 4) !== 0, w = !m && e === "scroll", f = m ? y !== null ? y + "Capture" : null : y;
        m = [];
        for (var c = a, h; c !== null; ) {
          h = c;
          var k = h.stateNode;
          if (h.tag === 5 && k !== null && (h = k, f !== null && (k = Pr(c, f), k != null && m.push(Fr(c, k, h)))), w) break;
          c = c.return;
        }
        0 < m.length && (y = new x(y, v, null, n, d), g.push({ event: y, listeners: m }));
      }
    }
    if (!(t & 7)) {
      e: {
        if (y = e === "mouseover" || e === "pointerover", x = e === "mouseout" || e === "pointerout", y && n !== fi && (v = n.relatedTarget || n.fromElement) && (pn(v) || v[Ft])) break e;
        if ((x || y) && (y = d.window === d ? d : (y = d.ownerDocument) ? y.defaultView || y.parentWindow : window, x ? (v = n.relatedTarget || n.toElement, x = a, v = v ? pn(v) : null, v !== null && (w = Cn(v), v !== w || v.tag !== 5 && v.tag !== 6) && (v = null)) : (x = null, v = a), x !== v)) {
          if (m = wu, k = "onMouseLeave", f = "onMouseEnter", c = "mouse", (e === "pointerout" || e === "pointerover") && (m = ku, k = "onPointerLeave", f = "onPointerEnter", c = "pointer"), w = x == null ? y : Ln(x), h = v == null ? y : Ln(v), y = new m(k, c + "leave", x, n, d), y.target = w, y.relatedTarget = h, k = null, pn(d) === a && (m = new m(f, c + "enter", v, n, d), m.target = h, m.relatedTarget = w, k = m), w = k, x && v) t: {
            for (m = x, f = v, c = 0, h = m; h; h = Mn(h)) c++;
            for (h = 0, k = f; k; k = Mn(k)) h++;
            for (; 0 < c - h; ) m = Mn(m), c--;
            for (; 0 < h - c; ) f = Mn(f), h--;
            for (; c--; ) {
              if (m === f || f !== null && m === f.alternate) break t;
              m = Mn(m), f = Mn(f);
            }
            m = null;
          }
          else m = null;
          x !== null && Tu(g, y, x, m, !1), v !== null && w !== null && Tu(g, w, v, m, !0);
        }
      }
      e: {
        if (y = a ? Ln(a) : window, x = y.nodeName && y.nodeName.toLowerCase(), x === "select" || x === "input" && y.type === "file") var E = bp;
        else if (Cu(y)) if (zc) E = rh;
        else {
          E = th;
          var _ = eh;
        }
        else (x = y.nodeName) && x.toLowerCase() === "input" && (y.type === "checkbox" || y.type === "radio") && (E = nh);
        if (E && (E = E(e, a))) {
          Nc(g, E, n, d);
          break e;
        }
        _ && _(e, y, a), e === "focusout" && (_ = y._wrapperState) && _.controlled && y.type === "number" && ii(y, "number", y.value);
      }
      switch (_ = a ? Ln(a) : window, e) {
        case "focusin":
          (Cu(_) || _.contentEditable === "true") && (zn = _, vi = a, xr = null);
          break;
        case "focusout":
          xr = vi = zn = null;
          break;
        case "mousedown":
          wi = !0;
          break;
        case "contextmenu":
        case "mouseup":
        case "dragend":
          wi = !1, zu(g, n, d);
          break;
        case "selectionchange":
          if (ih) break;
        case "keydown":
        case "keyup":
          zu(g, n, d);
      }
      var z;
      if (gs) e: {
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
      else Nn ? jc(e, n) && (P = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (P = "onCompositionStart");
      P && (Mc && n.locale !== "ko" && (Nn || P !== "onCompositionStart" ? P === "onCompositionEnd" && Nn && (z = Cc()) : (Qt = d, ps = "value" in Qt ? Qt.value : Qt.textContent, Nn = !0)), _ = Fo(a, P), 0 < _.length && (P = new xu(P, e, null, n, d), g.push({ event: P, listeners: _ }), z ? P.data = z : (z = _c(n), z !== null && (P.data = z)))), (z = Yp ? Xp(e, n) : Zp(e, n)) && (a = Fo(a, "onBeforeInput"), 0 < a.length && (d = new xu("onBeforeInput", "beforeinput", null, n, d), g.push({ event: d, listeners: a }), d.data = z));
    }
    Ac(g, t);
  });
}
function Fr(e, t, n) {
  return { instance: e, listener: t, currentTarget: n };
}
function Fo(e, t) {
  for (var n = t + "Capture", r = []; e !== null; ) {
    var o = e, l = o.stateNode;
    o.tag === 5 && l !== null && (o = l, l = Pr(e, n), l != null && r.unshift(Fr(e, l, o)), l = Pr(e, t), l != null && r.push(Fr(e, l, o))), e = e.return;
  }
  return r;
}
function Mn(e) {
  if (e === null) return null;
  do
    e = e.return;
  while (e && e.tag !== 5);
  return e || null;
}
function Tu(e, t, n, r, o) {
  for (var l = t._reactName, i = []; n !== null && n !== r; ) {
    var s = n, u = s.alternate, a = s.stateNode;
    if (u !== null && u === r) break;
    s.tag === 5 && a !== null && (s = a, o ? (u = Pr(n, l), u != null && i.unshift(Fr(n, u, s))) : o || (u = Pr(n, l), u != null && i.push(Fr(n, u, s)))), n = n.return;
  }
  i.length !== 0 && e.push({ event: t, listeners: i });
}
var ch = /\r\n?/g, fh = /\u0000|\uFFFD/g;
function Ru(e) {
  return (typeof e == "string" ? e : "" + e).replace(ch, `
`).replace(fh, "");
}
function so(e, t, n) {
  if (t = Ru(t), Ru(e) !== t && n) throw Error(M(425));
}
function Do() {
}
var xi = null, ki = null;
function Si(e, t) {
  return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
}
var Ei = typeof setTimeout == "function" ? setTimeout : void 0, dh = typeof clearTimeout == "function" ? clearTimeout : void 0, $u = typeof Promise == "function" ? Promise : void 0, ph = typeof queueMicrotask == "function" ? queueMicrotask : typeof $u < "u" ? function(e) {
  return $u.resolve(null).then(e).catch(hh);
} : Ei;
function hh(e) {
  setTimeout(function() {
    throw e;
  });
}
function Ol(e, t) {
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
function qt(e) {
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
function Iu(e) {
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
var er = Math.random().toString(36).slice(2), Et = "__reactFiber$" + er, Dr = "__reactProps$" + er, Ft = "__reactContainer$" + er, Ci = "__reactEvents$" + er, mh = "__reactListeners$" + er, gh = "__reactHandles$" + er;
function pn(e) {
  var t = e[Et];
  if (t) return t;
  for (var n = e.parentNode; n; ) {
    if (t = n[Ft] || n[Et]) {
      if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = Iu(e); e !== null; ) {
        if (n = e[Et]) return n;
        e = Iu(e);
      }
      return t;
    }
    e = n, n = e.parentNode;
  }
  return null;
}
function Xr(e) {
  return e = e[Et] || e[Ft], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e;
}
function Ln(e) {
  if (e.tag === 5 || e.tag === 6) return e.stateNode;
  throw Error(M(33));
}
function sl(e) {
  return e[Dr] || null;
}
var Mi = [], Tn = -1;
function sn(e) {
  return { current: e };
}
function le(e) {
  0 > Tn || (e.current = Mi[Tn], Mi[Tn] = null, Tn--);
}
function ne(e, t) {
  Tn++, Mi[Tn] = e.current, e.current = t;
}
var on = {}, $e = sn(on), We = sn(!1), vn = on;
function Qn(e, t) {
  var n = e.type.contextTypes;
  if (!n) return on;
  var r = e.stateNode;
  if (r && r.__reactInternalMemoizedUnmaskedChildContext === t) return r.__reactInternalMemoizedMaskedChildContext;
  var o = {}, l;
  for (l in n) o[l] = t[l];
  return r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = o), o;
}
function Ge(e) {
  return e = e.childContextTypes, e != null;
}
function Ao() {
  le(We), le($e);
}
function Ou(e, t, n) {
  if ($e.current !== on) throw Error(M(168));
  ne($e, t), ne(We, n);
}
function Bc(e, t, n) {
  var r = e.stateNode;
  if (t = t.childContextTypes, typeof r.getChildContext != "function") return n;
  r = r.getChildContext();
  for (var o in r) if (!(o in t)) throw Error(M(108, ep(e) || "Unknown", o));
  return fe({}, n, r);
}
function Uo(e) {
  return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || on, vn = $e.current, ne($e, e), ne(We, We.current), !0;
}
function Fu(e, t, n) {
  var r = e.stateNode;
  if (!r) throw Error(M(169));
  n ? (e = Bc(e, t, vn), r.__reactInternalMemoizedMergedChildContext = e, le(We), le($e), ne($e, e)) : le(We), ne(We, n);
}
var Lt = null, ul = !1, Fl = !1;
function Hc(e) {
  Lt === null ? Lt = [e] : Lt.push(e);
}
function yh(e) {
  ul = !0, Hc(e);
}
function un() {
  if (!Fl && Lt !== null) {
    Fl = !0;
    var e = 0, t = q;
    try {
      var n = Lt;
      for (q = 1; e < n.length; e++) {
        var r = n[e];
        do
          r = r(!0);
        while (r !== null);
      }
      Lt = null, ul = !1;
    } catch (o) {
      throw Lt !== null && (Lt = Lt.slice(e + 1)), pc(as, un), o;
    } finally {
      q = t, Fl = !1;
    }
  }
  return null;
}
var Rn = [], $n = 0, Bo = null, Ho = 0, ut = [], at = 0, wn = null, Tt = 1, Rt = "";
function fn(e, t) {
  Rn[$n++] = Ho, Rn[$n++] = Bo, Bo = e, Ho = t;
}
function Vc(e, t, n) {
  ut[at++] = Tt, ut[at++] = Rt, ut[at++] = wn, wn = e;
  var r = Tt;
  e = Rt;
  var o = 32 - vt(r) - 1;
  r &= ~(1 << o), n += 1;
  var l = 32 - vt(t) + o;
  if (30 < l) {
    var i = o - o % 5;
    l = (r & (1 << i) - 1).toString(32), r >>= i, o -= i, Tt = 1 << 32 - vt(t) + o | n << o | r, Rt = l + e;
  } else Tt = 1 << l | n << o | r, Rt = e;
}
function vs(e) {
  e.return !== null && (fn(e, 1), Vc(e, 1, 0));
}
function ws(e) {
  for (; e === Bo; ) Bo = Rn[--$n], Rn[$n] = null, Ho = Rn[--$n], Rn[$n] = null;
  for (; e === wn; ) wn = ut[--at], ut[at] = null, Rt = ut[--at], ut[at] = null, Tt = ut[--at], ut[at] = null;
}
var nt = null, tt = null, se = !1, yt = null;
function Wc(e, t) {
  var n = ct(5, null, null, 0);
  n.elementType = "DELETED", n.stateNode = t, n.return = e, t = e.deletions, t === null ? (e.deletions = [n], e.flags |= 16) : t.push(n);
}
function Du(e, t) {
  switch (e.tag) {
    case 5:
      var n = e.type;
      return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, nt = e, tt = qt(t.firstChild), !0) : !1;
    case 6:
      return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, nt = e, tt = null, !0) : !1;
    case 13:
      return t = t.nodeType !== 8 ? null : t, t !== null ? (n = wn !== null ? { id: Tt, overflow: Rt } : null, e.memoizedState = { dehydrated: t, treeContext: n, retryLane: 1073741824 }, n = ct(18, null, null, 0), n.stateNode = t, n.return = e, e.child = n, nt = e, tt = null, !0) : !1;
    default:
      return !1;
  }
}
function ji(e) {
  return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
}
function _i(e) {
  if (se) {
    var t = tt;
    if (t) {
      var n = t;
      if (!Du(e, t)) {
        if (ji(e)) throw Error(M(418));
        t = qt(n.nextSibling);
        var r = nt;
        t && Du(e, t) ? Wc(r, n) : (e.flags = e.flags & -4097 | 2, se = !1, nt = e);
      }
    } else {
      if (ji(e)) throw Error(M(418));
      e.flags = e.flags & -4097 | 2, se = !1, nt = e;
    }
  }
}
function Au(e) {
  for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
  nt = e;
}
function uo(e) {
  if (e !== nt) return !1;
  if (!se) return Au(e), se = !0, !1;
  var t;
  if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !Si(e.type, e.memoizedProps)), t && (t = tt)) {
    if (ji(e)) throw Gc(), Error(M(418));
    for (; t; ) Wc(e, t), t = qt(t.nextSibling);
  }
  if (Au(e), e.tag === 13) {
    if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(M(317));
    e: {
      for (e = e.nextSibling, t = 0; e; ) {
        if (e.nodeType === 8) {
          var n = e.data;
          if (n === "/$") {
            if (t === 0) {
              tt = qt(e.nextSibling);
              break e;
            }
            t--;
          } else n !== "$" && n !== "$!" && n !== "$?" || t++;
        }
        e = e.nextSibling;
      }
      tt = null;
    }
  } else tt = nt ? qt(e.stateNode.nextSibling) : null;
  return !0;
}
function Gc() {
  for (var e = tt; e; ) e = qt(e.nextSibling);
}
function Kn() {
  tt = nt = null, se = !1;
}
function xs(e) {
  yt === null ? yt = [e] : yt.push(e);
}
var vh = Ut.ReactCurrentBatchConfig;
function ir(e, t, n) {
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
function ao(e, t) {
  throw e = Object.prototype.toString.call(t), Error(M(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e));
}
function Uu(e) {
  var t = e._init;
  return t(e._payload);
}
function Qc(e) {
  function t(f, c) {
    if (e) {
      var h = f.deletions;
      h === null ? (f.deletions = [c], f.flags |= 16) : h.push(c);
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
    return f = nn(f, c), f.index = 0, f.sibling = null, f;
  }
  function l(f, c, h) {
    return f.index = h, e ? (h = f.alternate, h !== null ? (h = h.index, h < c ? (f.flags |= 2, c) : h) : (f.flags |= 2, c)) : (f.flags |= 1048576, c);
  }
  function i(f) {
    return e && f.alternate === null && (f.flags |= 2), f;
  }
  function s(f, c, h, k) {
    return c === null || c.tag !== 6 ? (c = Wl(h, f.mode, k), c.return = f, c) : (c = o(c, h), c.return = f, c);
  }
  function u(f, c, h, k) {
    var E = h.type;
    return E === _n ? d(f, c, h.props.children, k, h.key) : c !== null && (c.elementType === E || typeof E == "object" && E !== null && E.$$typeof === Ht && Uu(E) === c.type) ? (k = o(c, h.props), k.ref = ir(f, c, h), k.return = f, k) : (k = No(h.type, h.key, h.props, null, f.mode, k), k.ref = ir(f, c, h), k.return = f, k);
  }
  function a(f, c, h, k) {
    return c === null || c.tag !== 4 || c.stateNode.containerInfo !== h.containerInfo || c.stateNode.implementation !== h.implementation ? (c = Gl(h, f.mode, k), c.return = f, c) : (c = o(c, h.children || []), c.return = f, c);
  }
  function d(f, c, h, k, E) {
    return c === null || c.tag !== 7 ? (c = yn(h, f.mode, k, E), c.return = f, c) : (c = o(c, h), c.return = f, c);
  }
  function g(f, c, h) {
    if (typeof c == "string" && c !== "" || typeof c == "number") return c = Wl("" + c, f.mode, h), c.return = f, c;
    if (typeof c == "object" && c !== null) {
      switch (c.$$typeof) {
        case qr:
          return h = No(c.type, c.key, c.props, null, f.mode, h), h.ref = ir(f, null, c), h.return = f, h;
        case jn:
          return c = Gl(c, f.mode, h), c.return = f, c;
        case Ht:
          var k = c._init;
          return g(f, k(c._payload), h);
      }
      if (fr(c) || tr(c)) return c = yn(c, f.mode, h, null), c.return = f, c;
      ao(f, c);
    }
    return null;
  }
  function y(f, c, h, k) {
    var E = c !== null ? c.key : null;
    if (typeof h == "string" && h !== "" || typeof h == "number") return E !== null ? null : s(f, c, "" + h, k);
    if (typeof h == "object" && h !== null) {
      switch (h.$$typeof) {
        case qr:
          return h.key === E ? u(f, c, h, k) : null;
        case jn:
          return h.key === E ? a(f, c, h, k) : null;
        case Ht:
          return E = h._init, y(
            f,
            c,
            E(h._payload),
            k
          );
      }
      if (fr(h) || tr(h)) return E !== null ? null : d(f, c, h, k, null);
      ao(f, h);
    }
    return null;
  }
  function x(f, c, h, k, E) {
    if (typeof k == "string" && k !== "" || typeof k == "number") return f = f.get(h) || null, s(c, f, "" + k, E);
    if (typeof k == "object" && k !== null) {
      switch (k.$$typeof) {
        case qr:
          return f = f.get(k.key === null ? h : k.key) || null, u(c, f, k, E);
        case jn:
          return f = f.get(k.key === null ? h : k.key) || null, a(c, f, k, E);
        case Ht:
          var _ = k._init;
          return x(f, c, h, _(k._payload), E);
      }
      if (fr(k) || tr(k)) return f = f.get(h) || null, d(c, f, k, E, null);
      ao(c, k);
    }
    return null;
  }
  function v(f, c, h, k) {
    for (var E = null, _ = null, z = c, P = c = 0, F = null; z !== null && P < h.length; P++) {
      z.index > P ? (F = z, z = null) : F = z.sibling;
      var R = y(f, z, h[P], k);
      if (R === null) {
        z === null && (z = F);
        break;
      }
      e && z && R.alternate === null && t(f, z), c = l(R, c, P), _ === null ? E = R : _.sibling = R, _ = R, z = F;
    }
    if (P === h.length) return n(f, z), se && fn(f, P), E;
    if (z === null) {
      for (; P < h.length; P++) z = g(f, h[P], k), z !== null && (c = l(z, c, P), _ === null ? E = z : _.sibling = z, _ = z);
      return se && fn(f, P), E;
    }
    for (z = r(f, z); P < h.length; P++) F = x(z, f, P, h[P], k), F !== null && (e && F.alternate !== null && z.delete(F.key === null ? P : F.key), c = l(F, c, P), _ === null ? E = F : _.sibling = F, _ = F);
    return e && z.forEach(function(b) {
      return t(f, b);
    }), se && fn(f, P), E;
  }
  function m(f, c, h, k) {
    var E = tr(h);
    if (typeof E != "function") throw Error(M(150));
    if (h = E.call(h), h == null) throw Error(M(151));
    for (var _ = E = null, z = c, P = c = 0, F = null, R = h.next(); z !== null && !R.done; P++, R = h.next()) {
      z.index > P ? (F = z, z = null) : F = z.sibling;
      var b = y(f, z, R.value, k);
      if (b === null) {
        z === null && (z = F);
        break;
      }
      e && z && b.alternate === null && t(f, z), c = l(b, c, P), _ === null ? E = b : _.sibling = b, _ = b, z = F;
    }
    if (R.done) return n(
      f,
      z
    ), se && fn(f, P), E;
    if (z === null) {
      for (; !R.done; P++, R = h.next()) R = g(f, R.value, k), R !== null && (c = l(R, c, P), _ === null ? E = R : _.sibling = R, _ = R);
      return se && fn(f, P), E;
    }
    for (z = r(f, z); !R.done; P++, R = h.next()) R = x(z, f, P, R.value, k), R !== null && (e && R.alternate !== null && z.delete(R.key === null ? P : R.key), c = l(R, c, P), _ === null ? E = R : _.sibling = R, _ = R);
    return e && z.forEach(function(Se) {
      return t(f, Se);
    }), se && fn(f, P), E;
  }
  function w(f, c, h, k) {
    if (typeof h == "object" && h !== null && h.type === _n && h.key === null && (h = h.props.children), typeof h == "object" && h !== null) {
      switch (h.$$typeof) {
        case qr:
          e: {
            for (var E = h.key, _ = c; _ !== null; ) {
              if (_.key === E) {
                if (E = h.type, E === _n) {
                  if (_.tag === 7) {
                    n(f, _.sibling), c = o(_, h.props.children), c.return = f, f = c;
                    break e;
                  }
                } else if (_.elementType === E || typeof E == "object" && E !== null && E.$$typeof === Ht && Uu(E) === _.type) {
                  n(f, _.sibling), c = o(_, h.props), c.ref = ir(f, _, h), c.return = f, f = c;
                  break e;
                }
                n(f, _);
                break;
              } else t(f, _);
              _ = _.sibling;
            }
            h.type === _n ? (c = yn(h.props.children, f.mode, k, h.key), c.return = f, f = c) : (k = No(h.type, h.key, h.props, null, f.mode, k), k.ref = ir(f, c, h), k.return = f, f = k);
          }
          return i(f);
        case jn:
          e: {
            for (_ = h.key; c !== null; ) {
              if (c.key === _) if (c.tag === 4 && c.stateNode.containerInfo === h.containerInfo && c.stateNode.implementation === h.implementation) {
                n(f, c.sibling), c = o(c, h.children || []), c.return = f, f = c;
                break e;
              } else {
                n(f, c);
                break;
              }
              else t(f, c);
              c = c.sibling;
            }
            c = Gl(h, f.mode, k), c.return = f, f = c;
          }
          return i(f);
        case Ht:
          return _ = h._init, w(f, c, _(h._payload), k);
      }
      if (fr(h)) return v(f, c, h, k);
      if (tr(h)) return m(f, c, h, k);
      ao(f, h);
    }
    return typeof h == "string" && h !== "" || typeof h == "number" ? (h = "" + h, c !== null && c.tag === 6 ? (n(f, c.sibling), c = o(c, h), c.return = f, f = c) : (n(f, c), c = Wl(h, f.mode, k), c.return = f, f = c), i(f)) : n(f, c);
  }
  return w;
}
var Yn = Qc(!0), Kc = Qc(!1), Vo = sn(null), Wo = null, In = null, ks = null;
function Ss() {
  ks = In = Wo = null;
}
function Es(e) {
  var t = Vo.current;
  le(Vo), e._currentValue = t;
}
function Ni(e, t, n) {
  for (; e !== null; ) {
    var r = e.alternate;
    if ((e.childLanes & t) !== t ? (e.childLanes |= t, r !== null && (r.childLanes |= t)) : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t), e === n) break;
    e = e.return;
  }
}
function Hn(e, t) {
  Wo = e, ks = In = null, e = e.dependencies, e !== null && e.firstContext !== null && (e.lanes & t && (Ve = !0), e.firstContext = null);
}
function dt(e) {
  var t = e._currentValue;
  if (ks !== e) if (e = { context: e, memoizedValue: t, next: null }, In === null) {
    if (Wo === null) throw Error(M(308));
    In = e, Wo.dependencies = { lanes: 0, firstContext: e };
  } else In = In.next = e;
  return t;
}
var hn = null;
function Cs(e) {
  hn === null ? hn = [e] : hn.push(e);
}
function Yc(e, t, n, r) {
  var o = t.interleaved;
  return o === null ? (n.next = n, Cs(t)) : (n.next = o.next, o.next = n), t.interleaved = n, Dt(e, r);
}
function Dt(e, t) {
  e.lanes |= t;
  var n = e.alternate;
  for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; ) e.childLanes |= t, n = e.alternate, n !== null && (n.childLanes |= t), n = e, e = e.return;
  return n.tag === 3 ? n.stateNode : null;
}
var Vt = !1;
function Ms(e) {
  e.updateQueue = { baseState: e.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
}
function Xc(e, t) {
  e = e.updateQueue, t.updateQueue === e && (t.updateQueue = { baseState: e.baseState, firstBaseUpdate: e.firstBaseUpdate, lastBaseUpdate: e.lastBaseUpdate, shared: e.shared, effects: e.effects });
}
function $t(e, t) {
  return { eventTime: e, lane: t, tag: 0, payload: null, callback: null, next: null };
}
function bt(e, t, n) {
  var r = e.updateQueue;
  if (r === null) return null;
  if (r = r.shared, G & 2) {
    var o = r.pending;
    return o === null ? t.next = t : (t.next = o.next, o.next = t), r.pending = t, Dt(e, n);
  }
  return o = r.interleaved, o === null ? (t.next = t, Cs(r)) : (t.next = o.next, o.next = t), r.interleaved = t, Dt(e, n);
}
function So(e, t, n) {
  if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194240) !== 0)) {
    var r = t.lanes;
    r &= e.pendingLanes, n |= r, t.lanes = n, cs(e, n);
  }
}
function Bu(e, t) {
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
function Go(e, t, n, r) {
  var o = e.updateQueue;
  Vt = !1;
  var l = o.firstBaseUpdate, i = o.lastBaseUpdate, s = o.shared.pending;
  if (s !== null) {
    o.shared.pending = null;
    var u = s, a = u.next;
    u.next = null, i === null ? l = a : i.next = a, i = u;
    var d = e.alternate;
    d !== null && (d = d.updateQueue, s = d.lastBaseUpdate, s !== i && (s === null ? d.firstBaseUpdate = a : s.next = a, d.lastBaseUpdate = u));
  }
  if (l !== null) {
    var g = o.baseState;
    i = 0, d = a = u = null, s = l;
    do {
      var y = s.lane, x = s.eventTime;
      if ((r & y) === y) {
        d !== null && (d = d.next = {
          eventTime: x,
          lane: 0,
          tag: s.tag,
          payload: s.payload,
          callback: s.callback,
          next: null
        });
        e: {
          var v = e, m = s;
          switch (y = t, x = n, m.tag) {
            case 1:
              if (v = m.payload, typeof v == "function") {
                g = v.call(x, g, y);
                break e;
              }
              g = v;
              break e;
            case 3:
              v.flags = v.flags & -65537 | 128;
            case 0:
              if (v = m.payload, y = typeof v == "function" ? v.call(x, g, y) : v, y == null) break e;
              g = fe({}, g, y);
              break e;
            case 2:
              Vt = !0;
          }
        }
        s.callback !== null && s.lane !== 0 && (e.flags |= 64, y = o.effects, y === null ? o.effects = [s] : y.push(s));
      } else x = { eventTime: x, lane: y, tag: s.tag, payload: s.payload, callback: s.callback, next: null }, d === null ? (a = d = x, u = g) : d = d.next = x, i |= y;
      if (s = s.next, s === null) {
        if (s = o.shared.pending, s === null) break;
        y = s, s = y.next, y.next = null, o.lastBaseUpdate = y, o.shared.pending = null;
      }
    } while (!0);
    if (d === null && (u = g), o.baseState = u, o.firstBaseUpdate = a, o.lastBaseUpdate = d, t = o.shared.interleaved, t !== null) {
      o = t;
      do
        i |= o.lane, o = o.next;
      while (o !== t);
    } else l === null && (o.shared.lanes = 0);
    kn |= i, e.lanes = i, e.memoizedState = g;
  }
}
function Hu(e, t, n) {
  if (e = t.effects, t.effects = null, e !== null) for (t = 0; t < e.length; t++) {
    var r = e[t], o = r.callback;
    if (o !== null) {
      if (r.callback = null, r = n, typeof o != "function") throw Error(M(191, o));
      o.call(r);
    }
  }
}
var Zr = {}, Mt = sn(Zr), Ar = sn(Zr), Ur = sn(Zr);
function mn(e) {
  if (e === Zr) throw Error(M(174));
  return e;
}
function js(e, t) {
  switch (ne(Ur, t), ne(Ar, e), ne(Mt, Zr), e = t.nodeType, e) {
    case 9:
    case 11:
      t = (t = t.documentElement) ? t.namespaceURI : ui(null, "");
      break;
    default:
      e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = ui(t, e);
  }
  le(Mt), ne(Mt, t);
}
function Xn() {
  le(Mt), le(Ar), le(Ur);
}
function Zc(e) {
  mn(Ur.current);
  var t = mn(Mt.current), n = ui(t, e.type);
  t !== n && (ne(Ar, e), ne(Mt, n));
}
function _s(e) {
  Ar.current === e && (le(Mt), le(Ar));
}
var ae = sn(0);
function Qo(e) {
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
var Dl = [];
function Ns() {
  for (var e = 0; e < Dl.length; e++) Dl[e]._workInProgressVersionPrimary = null;
  Dl.length = 0;
}
var Eo = Ut.ReactCurrentDispatcher, Al = Ut.ReactCurrentBatchConfig, xn = 0, ce = null, ye = null, xe = null, Ko = !1, kr = !1, Br = 0, wh = 0;
function ze() {
  throw Error(M(321));
}
function zs(e, t) {
  if (t === null) return !1;
  for (var n = 0; n < t.length && n < e.length; n++) if (!xt(e[n], t[n])) return !1;
  return !0;
}
function Ps(e, t, n, r, o, l) {
  if (xn = l, ce = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, Eo.current = e === null || e.memoizedState === null ? Eh : Ch, e = n(r, o), kr) {
    l = 0;
    do {
      if (kr = !1, Br = 0, 25 <= l) throw Error(M(301));
      l += 1, xe = ye = null, t.updateQueue = null, Eo.current = Mh, e = n(r, o);
    } while (kr);
  }
  if (Eo.current = Yo, t = ye !== null && ye.next !== null, xn = 0, xe = ye = ce = null, Ko = !1, t) throw Error(M(300));
  return e;
}
function Ls() {
  var e = Br !== 0;
  return Br = 0, e;
}
function St() {
  var e = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
  return xe === null ? ce.memoizedState = xe = e : xe = xe.next = e, xe;
}
function pt() {
  if (ye === null) {
    var e = ce.alternate;
    e = e !== null ? e.memoizedState : null;
  } else e = ye.next;
  var t = xe === null ? ce.memoizedState : xe.next;
  if (t !== null) xe = t, ye = e;
  else {
    if (e === null) throw Error(M(310));
    ye = e, e = { memoizedState: ye.memoizedState, baseState: ye.baseState, baseQueue: ye.baseQueue, queue: ye.queue, next: null }, xe === null ? ce.memoizedState = xe = e : xe = xe.next = e;
  }
  return xe;
}
function Hr(e, t) {
  return typeof t == "function" ? t(e) : t;
}
function Ul(e) {
  var t = pt(), n = t.queue;
  if (n === null) throw Error(M(311));
  n.lastRenderedReducer = e;
  var r = ye, o = r.baseQueue, l = n.pending;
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
      var d = a.lane;
      if ((xn & d) === d) u !== null && (u = u.next = { lane: 0, action: a.action, hasEagerState: a.hasEagerState, eagerState: a.eagerState, next: null }), r = a.hasEagerState ? a.eagerState : e(r, a.action);
      else {
        var g = {
          lane: d,
          action: a.action,
          hasEagerState: a.hasEagerState,
          eagerState: a.eagerState,
          next: null
        };
        u === null ? (s = u = g, i = r) : u = u.next = g, ce.lanes |= d, kn |= d;
      }
      a = a.next;
    } while (a !== null && a !== l);
    u === null ? i = r : u.next = s, xt(r, t.memoizedState) || (Ve = !0), t.memoizedState = r, t.baseState = i, t.baseQueue = u, n.lastRenderedState = r;
  }
  if (e = n.interleaved, e !== null) {
    o = e;
    do
      l = o.lane, ce.lanes |= l, kn |= l, o = o.next;
    while (o !== e);
  } else o === null && (n.lanes = 0);
  return [t.memoizedState, n.dispatch];
}
function Bl(e) {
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
    xt(l, t.memoizedState) || (Ve = !0), t.memoizedState = l, t.baseQueue === null && (t.baseState = l), n.lastRenderedState = l;
  }
  return [l, r];
}
function Jc() {
}
function qc(e, t) {
  var n = ce, r = pt(), o = t(), l = !xt(r.memoizedState, o);
  if (l && (r.memoizedState = o, Ve = !0), r = r.queue, Ts(tf.bind(null, n, r, e), [e]), r.getSnapshot !== t || l || xe !== null && xe.memoizedState.tag & 1) {
    if (n.flags |= 2048, Vr(9, ef.bind(null, n, r, o, t), void 0, null), ke === null) throw Error(M(349));
    xn & 30 || bc(n, t, o);
  }
  return o;
}
function bc(e, t, n) {
  e.flags |= 16384, e = { getSnapshot: t, value: n }, t = ce.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, ce.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
}
function ef(e, t, n, r) {
  t.value = n, t.getSnapshot = r, nf(t) && rf(e);
}
function tf(e, t, n) {
  return n(function() {
    nf(t) && rf(e);
  });
}
function nf(e) {
  var t = e.getSnapshot;
  e = e.value;
  try {
    var n = t();
    return !xt(e, n);
  } catch {
    return !0;
  }
}
function rf(e) {
  var t = Dt(e, 1);
  t !== null && wt(t, e, 1, -1);
}
function Vu(e) {
  var t = St();
  return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: Hr, lastRenderedState: e }, t.queue = e, e = e.dispatch = Sh.bind(null, ce, e), [t.memoizedState, e];
}
function Vr(e, t, n, r) {
  return e = { tag: e, create: t, destroy: n, deps: r, next: null }, t = ce.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, ce.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e)), e;
}
function of() {
  return pt().memoizedState;
}
function Co(e, t, n, r) {
  var o = St();
  ce.flags |= e, o.memoizedState = Vr(1 | t, n, void 0, r === void 0 ? null : r);
}
function al(e, t, n, r) {
  var o = pt();
  r = r === void 0 ? null : r;
  var l = void 0;
  if (ye !== null) {
    var i = ye.memoizedState;
    if (l = i.destroy, r !== null && zs(r, i.deps)) {
      o.memoizedState = Vr(t, n, l, r);
      return;
    }
  }
  ce.flags |= e, o.memoizedState = Vr(1 | t, n, l, r);
}
function Wu(e, t) {
  return Co(8390656, 8, e, t);
}
function Ts(e, t) {
  return al(2048, 8, e, t);
}
function lf(e, t) {
  return al(4, 2, e, t);
}
function sf(e, t) {
  return al(4, 4, e, t);
}
function uf(e, t) {
  if (typeof t == "function") return e = e(), t(e), function() {
    t(null);
  };
  if (t != null) return e = e(), t.current = e, function() {
    t.current = null;
  };
}
function af(e, t, n) {
  return n = n != null ? n.concat([e]) : null, al(4, 4, uf.bind(null, t, e), n);
}
function Rs() {
}
function cf(e, t) {
  var n = pt();
  t = t === void 0 ? null : t;
  var r = n.memoizedState;
  return r !== null && t !== null && zs(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
}
function ff(e, t) {
  var n = pt();
  t = t === void 0 ? null : t;
  var r = n.memoizedState;
  return r !== null && t !== null && zs(t, r[1]) ? r[0] : (e = e(), n.memoizedState = [e, t], e);
}
function df(e, t, n) {
  return xn & 21 ? (xt(n, t) || (n = gc(), ce.lanes |= n, kn |= n, e.baseState = !0), t) : (e.baseState && (e.baseState = !1, Ve = !0), e.memoizedState = n);
}
function xh(e, t) {
  var n = q;
  q = n !== 0 && 4 > n ? n : 4, e(!0);
  var r = Al.transition;
  Al.transition = {};
  try {
    e(!1), t();
  } finally {
    q = n, Al.transition = r;
  }
}
function pf() {
  return pt().memoizedState;
}
function kh(e, t, n) {
  var r = tn(e);
  if (n = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null }, hf(e)) mf(t, n);
  else if (n = Yc(e, t, n, r), n !== null) {
    var o = Ae();
    wt(n, e, r, o), gf(n, t, r);
  }
}
function Sh(e, t, n) {
  var r = tn(e), o = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null };
  if (hf(e)) mf(t, o);
  else {
    var l = e.alternate;
    if (e.lanes === 0 && (l === null || l.lanes === 0) && (l = t.lastRenderedReducer, l !== null)) try {
      var i = t.lastRenderedState, s = l(i, n);
      if (o.hasEagerState = !0, o.eagerState = s, xt(s, i)) {
        var u = t.interleaved;
        u === null ? (o.next = o, Cs(t)) : (o.next = u.next, u.next = o), t.interleaved = o;
        return;
      }
    } catch {
    } finally {
    }
    n = Yc(e, t, o, r), n !== null && (o = Ae(), wt(n, e, r, o), gf(n, t, r));
  }
}
function hf(e) {
  var t = e.alternate;
  return e === ce || t !== null && t === ce;
}
function mf(e, t) {
  kr = Ko = !0;
  var n = e.pending;
  n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
}
function gf(e, t, n) {
  if (n & 4194240) {
    var r = t.lanes;
    r &= e.pendingLanes, n |= r, t.lanes = n, cs(e, n);
  }
}
var Yo = { readContext: dt, useCallback: ze, useContext: ze, useEffect: ze, useImperativeHandle: ze, useInsertionEffect: ze, useLayoutEffect: ze, useMemo: ze, useReducer: ze, useRef: ze, useState: ze, useDebugValue: ze, useDeferredValue: ze, useTransition: ze, useMutableSource: ze, useSyncExternalStore: ze, useId: ze, unstable_isNewReconciler: !1 }, Eh = { readContext: dt, useCallback: function(e, t) {
  return St().memoizedState = [e, t === void 0 ? null : t], e;
}, useContext: dt, useEffect: Wu, useImperativeHandle: function(e, t, n) {
  return n = n != null ? n.concat([e]) : null, Co(
    4194308,
    4,
    uf.bind(null, t, e),
    n
  );
}, useLayoutEffect: function(e, t) {
  return Co(4194308, 4, e, t);
}, useInsertionEffect: function(e, t) {
  return Co(4, 2, e, t);
}, useMemo: function(e, t) {
  var n = St();
  return t = t === void 0 ? null : t, e = e(), n.memoizedState = [e, t], e;
}, useReducer: function(e, t, n) {
  var r = St();
  return t = n !== void 0 ? n(t) : t, r.memoizedState = r.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, r.queue = e, e = e.dispatch = kh.bind(null, ce, e), [r.memoizedState, e];
}, useRef: function(e) {
  var t = St();
  return e = { current: e }, t.memoizedState = e;
}, useState: Vu, useDebugValue: Rs, useDeferredValue: function(e) {
  return St().memoizedState = e;
}, useTransition: function() {
  var e = Vu(!1), t = e[0];
  return e = xh.bind(null, e[1]), St().memoizedState = e, [t, e];
}, useMutableSource: function() {
}, useSyncExternalStore: function(e, t, n) {
  var r = ce, o = St();
  if (se) {
    if (n === void 0) throw Error(M(407));
    n = n();
  } else {
    if (n = t(), ke === null) throw Error(M(349));
    xn & 30 || bc(r, t, n);
  }
  o.memoizedState = n;
  var l = { value: n, getSnapshot: t };
  return o.queue = l, Wu(tf.bind(
    null,
    r,
    l,
    e
  ), [e]), r.flags |= 2048, Vr(9, ef.bind(null, r, l, n, t), void 0, null), n;
}, useId: function() {
  var e = St(), t = ke.identifierPrefix;
  if (se) {
    var n = Rt, r = Tt;
    n = (r & ~(1 << 32 - vt(r) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = Br++, 0 < n && (t += "H" + n.toString(32)), t += ":";
  } else n = wh++, t = ":" + t + "r" + n.toString(32) + ":";
  return e.memoizedState = t;
}, unstable_isNewReconciler: !1 }, Ch = {
  readContext: dt,
  useCallback: cf,
  useContext: dt,
  useEffect: Ts,
  useImperativeHandle: af,
  useInsertionEffect: lf,
  useLayoutEffect: sf,
  useMemo: ff,
  useReducer: Ul,
  useRef: of,
  useState: function() {
    return Ul(Hr);
  },
  useDebugValue: Rs,
  useDeferredValue: function(e) {
    var t = pt();
    return df(t, ye.memoizedState, e);
  },
  useTransition: function() {
    var e = Ul(Hr)[0], t = pt().memoizedState;
    return [e, t];
  },
  useMutableSource: Jc,
  useSyncExternalStore: qc,
  useId: pf,
  unstable_isNewReconciler: !1
}, Mh = { readContext: dt, useCallback: cf, useContext: dt, useEffect: Ts, useImperativeHandle: af, useInsertionEffect: lf, useLayoutEffect: sf, useMemo: ff, useReducer: Bl, useRef: of, useState: function() {
  return Bl(Hr);
}, useDebugValue: Rs, useDeferredValue: function(e) {
  var t = pt();
  return ye === null ? t.memoizedState = e : df(t, ye.memoizedState, e);
}, useTransition: function() {
  var e = Bl(Hr)[0], t = pt().memoizedState;
  return [e, t];
}, useMutableSource: Jc, useSyncExternalStore: qc, useId: pf, unstable_isNewReconciler: !1 };
function mt(e, t) {
  if (e && e.defaultProps) {
    t = fe({}, t), e = e.defaultProps;
    for (var n in e) t[n] === void 0 && (t[n] = e[n]);
    return t;
  }
  return t;
}
function zi(e, t, n, r) {
  t = e.memoizedState, n = n(r, t), n = n == null ? t : fe({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
}
var cl = { isMounted: function(e) {
  return (e = e._reactInternals) ? Cn(e) === e : !1;
}, enqueueSetState: function(e, t, n) {
  e = e._reactInternals;
  var r = Ae(), o = tn(e), l = $t(r, o);
  l.payload = t, n != null && (l.callback = n), t = bt(e, l, o), t !== null && (wt(t, e, o, r), So(t, e, o));
}, enqueueReplaceState: function(e, t, n) {
  e = e._reactInternals;
  var r = Ae(), o = tn(e), l = $t(r, o);
  l.tag = 1, l.payload = t, n != null && (l.callback = n), t = bt(e, l, o), t !== null && (wt(t, e, o, r), So(t, e, o));
}, enqueueForceUpdate: function(e, t) {
  e = e._reactInternals;
  var n = Ae(), r = tn(e), o = $t(n, r);
  o.tag = 2, t != null && (o.callback = t), t = bt(e, o, r), t !== null && (wt(t, e, r, n), So(t, e, r));
} };
function Gu(e, t, n, r, o, l, i) {
  return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, l, i) : t.prototype && t.prototype.isPureReactComponent ? !Ir(n, r) || !Ir(o, l) : !0;
}
function yf(e, t, n) {
  var r = !1, o = on, l = t.contextType;
  return typeof l == "object" && l !== null ? l = dt(l) : (o = Ge(t) ? vn : $e.current, r = t.contextTypes, l = (r = r != null) ? Qn(e, o) : on), t = new t(n, l), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = cl, e.stateNode = t, t._reactInternals = e, r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = o, e.__reactInternalMemoizedMaskedChildContext = l), t;
}
function Qu(e, t, n, r) {
  e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && cl.enqueueReplaceState(t, t.state, null);
}
function Pi(e, t, n, r) {
  var o = e.stateNode;
  o.props = n, o.state = e.memoizedState, o.refs = {}, Ms(e);
  var l = t.contextType;
  typeof l == "object" && l !== null ? o.context = dt(l) : (l = Ge(t) ? vn : $e.current, o.context = Qn(e, l)), o.state = e.memoizedState, l = t.getDerivedStateFromProps, typeof l == "function" && (zi(e, t, l, n), o.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof o.getSnapshotBeforeUpdate == "function" || typeof o.UNSAFE_componentWillMount != "function" && typeof o.componentWillMount != "function" || (t = o.state, typeof o.componentWillMount == "function" && o.componentWillMount(), typeof o.UNSAFE_componentWillMount == "function" && o.UNSAFE_componentWillMount(), t !== o.state && cl.enqueueReplaceState(o, o.state, null), Go(e, n, o, r), o.state = e.memoizedState), typeof o.componentDidMount == "function" && (e.flags |= 4194308);
}
function Zn(e, t) {
  try {
    var n = "", r = t;
    do
      n += bd(r), r = r.return;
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
function Li(e, t) {
  try {
    console.error(t.value);
  } catch (n) {
    setTimeout(function() {
      throw n;
    });
  }
}
var jh = typeof WeakMap == "function" ? WeakMap : Map;
function vf(e, t, n) {
  n = $t(-1, n), n.tag = 3, n.payload = { element: null };
  var r = t.value;
  return n.callback = function() {
    Zo || (Zo = !0, Bi = r), Li(e, t);
  }, n;
}
function wf(e, t, n) {
  n = $t(-1, n), n.tag = 3;
  var r = e.type.getDerivedStateFromError;
  if (typeof r == "function") {
    var o = t.value;
    n.payload = function() {
      return r(o);
    }, n.callback = function() {
      Li(e, t);
    };
  }
  var l = e.stateNode;
  return l !== null && typeof l.componentDidCatch == "function" && (n.callback = function() {
    Li(e, t), typeof r != "function" && (en === null ? en = /* @__PURE__ */ new Set([this]) : en.add(this));
    var i = t.stack;
    this.componentDidCatch(t.value, { componentStack: i !== null ? i : "" });
  }), n;
}
function Ku(e, t, n) {
  var r = e.pingCache;
  if (r === null) {
    r = e.pingCache = new jh();
    var o = /* @__PURE__ */ new Set();
    r.set(t, o);
  } else o = r.get(t), o === void 0 && (o = /* @__PURE__ */ new Set(), r.set(t, o));
  o.has(n) || (o.add(n), e = Uh.bind(null, e, t, n), t.then(e, e));
}
function Yu(e) {
  do {
    var t;
    if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
    e = e.return;
  } while (e !== null);
  return null;
}
function Xu(e, t, n, r, o) {
  return e.mode & 1 ? (e.flags |= 65536, e.lanes = o, e) : (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = $t(-1, 1), t.tag = 2, bt(n, t, 1))), n.lanes |= 1), e);
}
var _h = Ut.ReactCurrentOwner, Ve = !1;
function De(e, t, n, r) {
  t.child = e === null ? Kc(t, null, n, r) : Yn(t, e.child, n, r);
}
function Zu(e, t, n, r, o) {
  n = n.render;
  var l = t.ref;
  return Hn(t, o), r = Ps(e, t, n, r, l, o), n = Ls(), e !== null && !Ve ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~o, At(e, t, o)) : (se && n && vs(t), t.flags |= 1, De(e, t, r, o), t.child);
}
function Ju(e, t, n, r, o) {
  if (e === null) {
    var l = n.type;
    return typeof l == "function" && !Bs(l) && l.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = l, xf(e, t, l, r, o)) : (e = No(n.type, null, r, t, t.mode, o), e.ref = t.ref, e.return = t, t.child = e);
  }
  if (l = e.child, !(e.lanes & o)) {
    var i = l.memoizedProps;
    if (n = n.compare, n = n !== null ? n : Ir, n(i, r) && e.ref === t.ref) return At(e, t, o);
  }
  return t.flags |= 1, e = nn(l, r), e.ref = t.ref, e.return = t, t.child = e;
}
function xf(e, t, n, r, o) {
  if (e !== null) {
    var l = e.memoizedProps;
    if (Ir(l, r) && e.ref === t.ref) if (Ve = !1, t.pendingProps = r = l, (e.lanes & o) !== 0) e.flags & 131072 && (Ve = !0);
    else return t.lanes = e.lanes, At(e, t, o);
  }
  return Ti(e, t, n, r, o);
}
function kf(e, t, n) {
  var r = t.pendingProps, o = r.children, l = e !== null ? e.memoizedState : null;
  if (r.mode === "hidden") if (!(t.mode & 1)) t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, ne(Fn, Je), Je |= n;
  else {
    if (!(n & 1073741824)) return e = l !== null ? l.baseLanes | n : n, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, ne(Fn, Je), Je |= e, null;
    t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, r = l !== null ? l.baseLanes : n, ne(Fn, Je), Je |= r;
  }
  else l !== null ? (r = l.baseLanes | n, t.memoizedState = null) : r = n, ne(Fn, Je), Je |= r;
  return De(e, t, o, n), t.child;
}
function Sf(e, t) {
  var n = t.ref;
  (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152);
}
function Ti(e, t, n, r, o) {
  var l = Ge(n) ? vn : $e.current;
  return l = Qn(t, l), Hn(t, o), n = Ps(e, t, n, r, l, o), r = Ls(), e !== null && !Ve ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~o, At(e, t, o)) : (se && r && vs(t), t.flags |= 1, De(e, t, n, o), t.child);
}
function qu(e, t, n, r, o) {
  if (Ge(n)) {
    var l = !0;
    Uo(t);
  } else l = !1;
  if (Hn(t, o), t.stateNode === null) Mo(e, t), yf(t, n, r), Pi(t, n, r, o), r = !0;
  else if (e === null) {
    var i = t.stateNode, s = t.memoizedProps;
    i.props = s;
    var u = i.context, a = n.contextType;
    typeof a == "object" && a !== null ? a = dt(a) : (a = Ge(n) ? vn : $e.current, a = Qn(t, a));
    var d = n.getDerivedStateFromProps, g = typeof d == "function" || typeof i.getSnapshotBeforeUpdate == "function";
    g || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (s !== r || u !== a) && Qu(t, i, r, a), Vt = !1;
    var y = t.memoizedState;
    i.state = y, Go(t, r, i, o), u = t.memoizedState, s !== r || y !== u || We.current || Vt ? (typeof d == "function" && (zi(t, n, d, r), u = t.memoizedState), (s = Vt || Gu(t, n, s, r, y, u, a)) ? (g || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount()), typeof i.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof i.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = u), i.props = r, i.state = u, i.context = a, r = s) : (typeof i.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
  } else {
    i = t.stateNode, Xc(e, t), s = t.memoizedProps, a = t.type === t.elementType ? s : mt(t.type, s), i.props = a, g = t.pendingProps, y = i.context, u = n.contextType, typeof u == "object" && u !== null ? u = dt(u) : (u = Ge(n) ? vn : $e.current, u = Qn(t, u));
    var x = n.getDerivedStateFromProps;
    (d = typeof x == "function" || typeof i.getSnapshotBeforeUpdate == "function") || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (s !== g || y !== u) && Qu(t, i, r, u), Vt = !1, y = t.memoizedState, i.state = y, Go(t, r, i, o);
    var v = t.memoizedState;
    s !== g || y !== v || We.current || Vt ? (typeof x == "function" && (zi(t, n, x, r), v = t.memoizedState), (a = Vt || Gu(t, n, a, r, y, v, u) || !1) ? (d || typeof i.UNSAFE_componentWillUpdate != "function" && typeof i.componentWillUpdate != "function" || (typeof i.componentWillUpdate == "function" && i.componentWillUpdate(r, v, u), typeof i.UNSAFE_componentWillUpdate == "function" && i.UNSAFE_componentWillUpdate(r, v, u)), typeof i.componentDidUpdate == "function" && (t.flags |= 4), typeof i.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof i.componentDidUpdate != "function" || s === e.memoizedProps && y === e.memoizedState || (t.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || s === e.memoizedProps && y === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = v), i.props = r, i.state = v, i.context = u, r = a) : (typeof i.componentDidUpdate != "function" || s === e.memoizedProps && y === e.memoizedState || (t.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || s === e.memoizedProps && y === e.memoizedState || (t.flags |= 1024), r = !1);
  }
  return Ri(e, t, n, r, l, o);
}
function Ri(e, t, n, r, o, l) {
  Sf(e, t);
  var i = (t.flags & 128) !== 0;
  if (!r && !i) return o && Fu(t, n, !1), At(e, t, l);
  r = t.stateNode, _h.current = t;
  var s = i && typeof n.getDerivedStateFromError != "function" ? null : r.render();
  return t.flags |= 1, e !== null && i ? (t.child = Yn(t, e.child, null, l), t.child = Yn(t, null, s, l)) : De(e, t, s, l), t.memoizedState = r.state, o && Fu(t, n, !0), t.child;
}
function Ef(e) {
  var t = e.stateNode;
  t.pendingContext ? Ou(e, t.pendingContext, t.pendingContext !== t.context) : t.context && Ou(e, t.context, !1), js(e, t.containerInfo);
}
function bu(e, t, n, r, o) {
  return Kn(), xs(o), t.flags |= 256, De(e, t, n, r), t.child;
}
var $i = { dehydrated: null, treeContext: null, retryLane: 0 };
function Ii(e) {
  return { baseLanes: e, cachePool: null, transitions: null };
}
function Cf(e, t, n) {
  var r = t.pendingProps, o = ae.current, l = !1, i = (t.flags & 128) !== 0, s;
  if ((s = i) || (s = e !== null && e.memoizedState === null ? !1 : (o & 2) !== 0), s ? (l = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (o |= 1), ne(ae, o & 1), e === null)
    return _i(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? (t.mode & 1 ? e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824 : t.lanes = 1, null) : (i = r.children, e = r.fallback, l ? (r = t.mode, l = t.child, i = { mode: "hidden", children: i }, !(r & 1) && l !== null ? (l.childLanes = 0, l.pendingProps = i) : l = pl(i, r, 0, null), e = yn(e, r, n, null), l.return = t, e.return = t, l.sibling = e, t.child = l, t.child.memoizedState = Ii(n), t.memoizedState = $i, e) : $s(t, i));
  if (o = e.memoizedState, o !== null && (s = o.dehydrated, s !== null)) return Nh(e, t, i, r, s, o, n);
  if (l) {
    l = r.fallback, i = t.mode, o = e.child, s = o.sibling;
    var u = { mode: "hidden", children: r.children };
    return !(i & 1) && t.child !== o ? (r = t.child, r.childLanes = 0, r.pendingProps = u, t.deletions = null) : (r = nn(o, u), r.subtreeFlags = o.subtreeFlags & 14680064), s !== null ? l = nn(s, l) : (l = yn(l, i, n, null), l.flags |= 2), l.return = t, r.return = t, r.sibling = l, t.child = r, r = l, l = t.child, i = e.child.memoizedState, i = i === null ? Ii(n) : { baseLanes: i.baseLanes | n, cachePool: null, transitions: i.transitions }, l.memoizedState = i, l.childLanes = e.childLanes & ~n, t.memoizedState = $i, r;
  }
  return l = e.child, e = l.sibling, r = nn(l, { mode: "visible", children: r.children }), !(t.mode & 1) && (r.lanes = n), r.return = t, r.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = r, t.memoizedState = null, r;
}
function $s(e, t) {
  return t = pl({ mode: "visible", children: t }, e.mode, 0, null), t.return = e, e.child = t;
}
function co(e, t, n, r) {
  return r !== null && xs(r), Yn(t, e.child, null, n), e = $s(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
}
function Nh(e, t, n, r, o, l, i) {
  if (n)
    return t.flags & 256 ? (t.flags &= -257, r = Hl(Error(M(422))), co(e, t, i, r)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (l = r.fallback, o = t.mode, r = pl({ mode: "visible", children: r.children }, o, 0, null), l = yn(l, o, i, null), l.flags |= 2, r.return = t, l.return = t, r.sibling = l, t.child = r, t.mode & 1 && Yn(t, e.child, null, i), t.child.memoizedState = Ii(i), t.memoizedState = $i, l);
  if (!(t.mode & 1)) return co(e, t, i, null);
  if (o.data === "$!") {
    if (r = o.nextSibling && o.nextSibling.dataset, r) var s = r.dgst;
    return r = s, l = Error(M(419)), r = Hl(l, r, void 0), co(e, t, i, r);
  }
  if (s = (i & e.childLanes) !== 0, Ve || s) {
    if (r = ke, r !== null) {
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
      o = o & (r.suspendedLanes | i) ? 0 : o, o !== 0 && o !== l.retryLane && (l.retryLane = o, Dt(e, o), wt(r, e, o, -1));
    }
    return Us(), r = Hl(Error(M(421))), co(e, t, i, r);
  }
  return o.data === "$?" ? (t.flags |= 128, t.child = e.child, t = Bh.bind(null, e), o._reactRetry = t, null) : (e = l.treeContext, tt = qt(o.nextSibling), nt = t, se = !0, yt = null, e !== null && (ut[at++] = Tt, ut[at++] = Rt, ut[at++] = wn, Tt = e.id, Rt = e.overflow, wn = t), t = $s(t, r.children), t.flags |= 4096, t);
}
function ea(e, t, n) {
  e.lanes |= t;
  var r = e.alternate;
  r !== null && (r.lanes |= t), Ni(e.return, t, n);
}
function Vl(e, t, n, r, o) {
  var l = e.memoizedState;
  l === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: r, tail: n, tailMode: o } : (l.isBackwards = t, l.rendering = null, l.renderingStartTime = 0, l.last = r, l.tail = n, l.tailMode = o);
}
function Mf(e, t, n) {
  var r = t.pendingProps, o = r.revealOrder, l = r.tail;
  if (De(e, t, r.children, n), r = ae.current, r & 2) r = r & 1 | 2, t.flags |= 128;
  else {
    if (e !== null && e.flags & 128) e: for (e = t.child; e !== null; ) {
      if (e.tag === 13) e.memoizedState !== null && ea(e, n, t);
      else if (e.tag === 19) ea(e, n, t);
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
  if (ne(ae, r), !(t.mode & 1)) t.memoizedState = null;
  else switch (o) {
    case "forwards":
      for (n = t.child, o = null; n !== null; ) e = n.alternate, e !== null && Qo(e) === null && (o = n), n = n.sibling;
      n = o, n === null ? (o = t.child, t.child = null) : (o = n.sibling, n.sibling = null), Vl(t, !1, o, n, l);
      break;
    case "backwards":
      for (n = null, o = t.child, t.child = null; o !== null; ) {
        if (e = o.alternate, e !== null && Qo(e) === null) {
          t.child = o;
          break;
        }
        e = o.sibling, o.sibling = n, n = o, o = e;
      }
      Vl(t, !0, n, null, l);
      break;
    case "together":
      Vl(t, !1, null, null, void 0);
      break;
    default:
      t.memoizedState = null;
  }
  return t.child;
}
function Mo(e, t) {
  !(t.mode & 1) && e !== null && (e.alternate = null, t.alternate = null, t.flags |= 2);
}
function At(e, t, n) {
  if (e !== null && (t.dependencies = e.dependencies), kn |= t.lanes, !(n & t.childLanes)) return null;
  if (e !== null && t.child !== e.child) throw Error(M(153));
  if (t.child !== null) {
    for (e = t.child, n = nn(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; ) e = e.sibling, n = n.sibling = nn(e, e.pendingProps), n.return = t;
    n.sibling = null;
  }
  return t.child;
}
function zh(e, t, n) {
  switch (t.tag) {
    case 3:
      Ef(t), Kn();
      break;
    case 5:
      Zc(t);
      break;
    case 1:
      Ge(t.type) && Uo(t);
      break;
    case 4:
      js(t, t.stateNode.containerInfo);
      break;
    case 10:
      var r = t.type._context, o = t.memoizedProps.value;
      ne(Vo, r._currentValue), r._currentValue = o;
      break;
    case 13:
      if (r = t.memoizedState, r !== null)
        return r.dehydrated !== null ? (ne(ae, ae.current & 1), t.flags |= 128, null) : n & t.child.childLanes ? Cf(e, t, n) : (ne(ae, ae.current & 1), e = At(e, t, n), e !== null ? e.sibling : null);
      ne(ae, ae.current & 1);
      break;
    case 19:
      if (r = (n & t.childLanes) !== 0, e.flags & 128) {
        if (r) return Mf(e, t, n);
        t.flags |= 128;
      }
      if (o = t.memoizedState, o !== null && (o.rendering = null, o.tail = null, o.lastEffect = null), ne(ae, ae.current), r) break;
      return null;
    case 22:
    case 23:
      return t.lanes = 0, kf(e, t, n);
  }
  return At(e, t, n);
}
var jf, Oi, _f, Nf;
jf = function(e, t) {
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
Oi = function() {
};
_f = function(e, t, n, r) {
  var o = e.memoizedProps;
  if (o !== r) {
    e = t.stateNode, mn(Mt.current);
    var l = null;
    switch (n) {
      case "input":
        o = oi(e, o), r = oi(e, r), l = [];
        break;
      case "select":
        o = fe({}, o, { value: void 0 }), r = fe({}, r, { value: void 0 }), l = [];
        break;
      case "textarea":
        o = si(e, o), r = si(e, r), l = [];
        break;
      default:
        typeof o.onClick != "function" && typeof r.onClick == "function" && (e.onclick = Do);
    }
    ai(n, r);
    var i;
    n = null;
    for (a in o) if (!r.hasOwnProperty(a) && o.hasOwnProperty(a) && o[a] != null) if (a === "style") {
      var s = o[a];
      for (i in s) s.hasOwnProperty(i) && (n || (n = {}), n[i] = "");
    } else a !== "dangerouslySetInnerHTML" && a !== "children" && a !== "suppressContentEditableWarning" && a !== "suppressHydrationWarning" && a !== "autoFocus" && (Nr.hasOwnProperty(a) ? l || (l = []) : (l = l || []).push(a, null));
    for (a in r) {
      var u = r[a];
      if (s = o != null ? o[a] : void 0, r.hasOwnProperty(a) && u !== s && (u != null || s != null)) if (a === "style") if (s) {
        for (i in s) !s.hasOwnProperty(i) || u && u.hasOwnProperty(i) || (n || (n = {}), n[i] = "");
        for (i in u) u.hasOwnProperty(i) && s[i] !== u[i] && (n || (n = {}), n[i] = u[i]);
      } else n || (l || (l = []), l.push(
        a,
        n
      )), n = u;
      else a === "dangerouslySetInnerHTML" ? (u = u ? u.__html : void 0, s = s ? s.__html : void 0, u != null && s !== u && (l = l || []).push(a, u)) : a === "children" ? typeof u != "string" && typeof u != "number" || (l = l || []).push(a, "" + u) : a !== "suppressContentEditableWarning" && a !== "suppressHydrationWarning" && (Nr.hasOwnProperty(a) ? (u != null && a === "onScroll" && oe("scroll", e), l || s === u || (l = [])) : (l = l || []).push(a, u));
    }
    n && (l = l || []).push("style", n);
    var a = l;
    (t.updateQueue = a) && (t.flags |= 4);
  }
};
Nf = function(e, t, n, r) {
  n !== r && (t.flags |= 4);
};
function sr(e, t) {
  if (!se) switch (e.tailMode) {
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
function Ph(e, t, n) {
  var r = t.pendingProps;
  switch (ws(t), t.tag) {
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
      return Ge(t.type) && Ao(), Pe(t), null;
    case 3:
      return r = t.stateNode, Xn(), le(We), le($e), Ns(), r.pendingContext && (r.context = r.pendingContext, r.pendingContext = null), (e === null || e.child === null) && (uo(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, yt !== null && (Wi(yt), yt = null))), Oi(e, t), Pe(t), null;
    case 5:
      _s(t);
      var o = mn(Ur.current);
      if (n = t.type, e !== null && t.stateNode != null) _f(e, t, n, r, o), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
      else {
        if (!r) {
          if (t.stateNode === null) throw Error(M(166));
          return Pe(t), null;
        }
        if (e = mn(Mt.current), uo(t)) {
          r = t.stateNode, n = t.type;
          var l = t.memoizedProps;
          switch (r[Et] = t, r[Dr] = l, e = (t.mode & 1) !== 0, n) {
            case "dialog":
              oe("cancel", r), oe("close", r);
              break;
            case "iframe":
            case "object":
            case "embed":
              oe("load", r);
              break;
            case "video":
            case "audio":
              for (o = 0; o < pr.length; o++) oe(pr[o], r);
              break;
            case "source":
              oe("error", r);
              break;
            case "img":
            case "image":
            case "link":
              oe(
                "error",
                r
              ), oe("load", r);
              break;
            case "details":
              oe("toggle", r);
              break;
            case "input":
              au(r, l), oe("invalid", r);
              break;
            case "select":
              r._wrapperState = { wasMultiple: !!l.multiple }, oe("invalid", r);
              break;
            case "textarea":
              fu(r, l), oe("invalid", r);
          }
          ai(n, l), o = null;
          for (var i in l) if (l.hasOwnProperty(i)) {
            var s = l[i];
            i === "children" ? typeof s == "string" ? r.textContent !== s && (l.suppressHydrationWarning !== !0 && so(r.textContent, s, e), o = ["children", s]) : typeof s == "number" && r.textContent !== "" + s && (l.suppressHydrationWarning !== !0 && so(
              r.textContent,
              s,
              e
            ), o = ["children", "" + s]) : Nr.hasOwnProperty(i) && s != null && i === "onScroll" && oe("scroll", r);
          }
          switch (n) {
            case "input":
              br(r), cu(r, l, !0);
              break;
            case "textarea":
              br(r), du(r);
              break;
            case "select":
            case "option":
              break;
            default:
              typeof l.onClick == "function" && (r.onclick = Do);
          }
          r = o, t.updateQueue = r, r !== null && (t.flags |= 4);
        } else {
          i = o.nodeType === 9 ? o : o.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = tc(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = i.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof r.is == "string" ? e = i.createElement(n, { is: r.is }) : (e = i.createElement(n), n === "select" && (i = e, r.multiple ? i.multiple = !0 : r.size && (i.size = r.size))) : e = i.createElementNS(e, n), e[Et] = t, e[Dr] = r, jf(e, t, !1, !1), t.stateNode = e;
          e: {
            switch (i = ci(n, r), n) {
              case "dialog":
                oe("cancel", e), oe("close", e), o = r;
                break;
              case "iframe":
              case "object":
              case "embed":
                oe("load", e), o = r;
                break;
              case "video":
              case "audio":
                for (o = 0; o < pr.length; o++) oe(pr[o], e);
                o = r;
                break;
              case "source":
                oe("error", e), o = r;
                break;
              case "img":
              case "image":
              case "link":
                oe(
                  "error",
                  e
                ), oe("load", e), o = r;
                break;
              case "details":
                oe("toggle", e), o = r;
                break;
              case "input":
                au(e, r), o = oi(e, r), oe("invalid", e);
                break;
              case "option":
                o = r;
                break;
              case "select":
                e._wrapperState = { wasMultiple: !!r.multiple }, o = fe({}, r, { value: void 0 }), oe("invalid", e);
                break;
              case "textarea":
                fu(e, r), o = si(e, r), oe("invalid", e);
                break;
              default:
                o = r;
            }
            ai(n, o), s = o;
            for (l in s) if (s.hasOwnProperty(l)) {
              var u = s[l];
              l === "style" ? oc(e, u) : l === "dangerouslySetInnerHTML" ? (u = u ? u.__html : void 0, u != null && nc(e, u)) : l === "children" ? typeof u == "string" ? (n !== "textarea" || u !== "") && zr(e, u) : typeof u == "number" && zr(e, "" + u) : l !== "suppressContentEditableWarning" && l !== "suppressHydrationWarning" && l !== "autoFocus" && (Nr.hasOwnProperty(l) ? u != null && l === "onScroll" && oe("scroll", e) : u != null && os(e, l, u, i));
            }
            switch (n) {
              case "input":
                br(e), cu(e, r, !1);
                break;
              case "textarea":
                br(e), du(e);
                break;
              case "option":
                r.value != null && e.setAttribute("value", "" + rn(r.value));
                break;
              case "select":
                e.multiple = !!r.multiple, l = r.value, l != null ? Dn(e, !!r.multiple, l, !1) : r.defaultValue != null && Dn(
                  e,
                  !!r.multiple,
                  r.defaultValue,
                  !0
                );
                break;
              default:
                typeof o.onClick == "function" && (e.onclick = Do);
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
      if (e && t.stateNode != null) Nf(e, t, e.memoizedProps, r);
      else {
        if (typeof r != "string" && t.stateNode === null) throw Error(M(166));
        if (n = mn(Ur.current), mn(Mt.current), uo(t)) {
          if (r = t.stateNode, n = t.memoizedProps, r[Et] = t, (l = r.nodeValue !== n) && (e = nt, e !== null)) switch (e.tag) {
            case 3:
              so(r.nodeValue, n, (e.mode & 1) !== 0);
              break;
            case 5:
              e.memoizedProps.suppressHydrationWarning !== !0 && so(r.nodeValue, n, (e.mode & 1) !== 0);
          }
          l && (t.flags |= 4);
        } else r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r), r[Et] = t, t.stateNode = r;
      }
      return Pe(t), null;
    case 13:
      if (le(ae), r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
        if (se && tt !== null && t.mode & 1 && !(t.flags & 128)) Gc(), Kn(), t.flags |= 98560, l = !1;
        else if (l = uo(t), r !== null && r.dehydrated !== null) {
          if (e === null) {
            if (!l) throw Error(M(318));
            if (l = t.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(M(317));
            l[Et] = t;
          } else Kn(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
          Pe(t), l = !1;
        } else yt !== null && (Wi(yt), yt = null), l = !0;
        if (!l) return t.flags & 65536 ? t : null;
      }
      return t.flags & 128 ? (t.lanes = n, t) : (r = r !== null, r !== (e !== null && e.memoizedState !== null) && r && (t.child.flags |= 8192, t.mode & 1 && (e === null || ae.current & 1 ? ve === 0 && (ve = 3) : Us())), t.updateQueue !== null && (t.flags |= 4), Pe(t), null);
    case 4:
      return Xn(), Oi(e, t), e === null && Or(t.stateNode.containerInfo), Pe(t), null;
    case 10:
      return Es(t.type._context), Pe(t), null;
    case 17:
      return Ge(t.type) && Ao(), Pe(t), null;
    case 19:
      if (le(ae), l = t.memoizedState, l === null) return Pe(t), null;
      if (r = (t.flags & 128) !== 0, i = l.rendering, i === null) if (r) sr(l, !1);
      else {
        if (ve !== 0 || e !== null && e.flags & 128) for (e = t.child; e !== null; ) {
          if (i = Qo(e), i !== null) {
            for (t.flags |= 128, sr(l, !1), r = i.updateQueue, r !== null && (t.updateQueue = r, t.flags |= 4), t.subtreeFlags = 0, r = n, n = t.child; n !== null; ) l = n, e = r, l.flags &= 14680066, i = l.alternate, i === null ? (l.childLanes = 0, l.lanes = e, l.child = null, l.subtreeFlags = 0, l.memoizedProps = null, l.memoizedState = null, l.updateQueue = null, l.dependencies = null, l.stateNode = null) : (l.childLanes = i.childLanes, l.lanes = i.lanes, l.child = i.child, l.subtreeFlags = 0, l.deletions = null, l.memoizedProps = i.memoizedProps, l.memoizedState = i.memoizedState, l.updateQueue = i.updateQueue, l.type = i.type, e = i.dependencies, l.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), n = n.sibling;
            return ne(ae, ae.current & 1 | 2), t.child;
          }
          e = e.sibling;
        }
        l.tail !== null && pe() > Jn && (t.flags |= 128, r = !0, sr(l, !1), t.lanes = 4194304);
      }
      else {
        if (!r) if (e = Qo(i), e !== null) {
          if (t.flags |= 128, r = !0, n = e.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), sr(l, !0), l.tail === null && l.tailMode === "hidden" && !i.alternate && !se) return Pe(t), null;
        } else 2 * pe() - l.renderingStartTime > Jn && n !== 1073741824 && (t.flags |= 128, r = !0, sr(l, !1), t.lanes = 4194304);
        l.isBackwards ? (i.sibling = t.child, t.child = i) : (n = l.last, n !== null ? n.sibling = i : t.child = i, l.last = i);
      }
      return l.tail !== null ? (t = l.tail, l.rendering = t, l.tail = t.sibling, l.renderingStartTime = pe(), t.sibling = null, n = ae.current, ne(ae, r ? n & 1 | 2 : n & 1), t) : (Pe(t), null);
    case 22:
    case 23:
      return As(), r = t.memoizedState !== null, e !== null && e.memoizedState !== null !== r && (t.flags |= 8192), r && t.mode & 1 ? Je & 1073741824 && (Pe(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Pe(t), null;
    case 24:
      return null;
    case 25:
      return null;
  }
  throw Error(M(156, t.tag));
}
function Lh(e, t) {
  switch (ws(t), t.tag) {
    case 1:
      return Ge(t.type) && Ao(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
    case 3:
      return Xn(), le(We), le($e), Ns(), e = t.flags, e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
    case 5:
      return _s(t), null;
    case 13:
      if (le(ae), e = t.memoizedState, e !== null && e.dehydrated !== null) {
        if (t.alternate === null) throw Error(M(340));
        Kn();
      }
      return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
    case 19:
      return le(ae), null;
    case 4:
      return Xn(), null;
    case 10:
      return Es(t.type._context), null;
    case 22:
    case 23:
      return As(), null;
    case 24:
      return null;
    default:
      return null;
  }
}
var fo = !1, Le = !1, Th = typeof WeakSet == "function" ? WeakSet : Set, T = null;
function On(e, t) {
  var n = e.ref;
  if (n !== null) if (typeof n == "function") try {
    n(null);
  } catch (r) {
    de(e, t, r);
  }
  else n.current = null;
}
function Fi(e, t, n) {
  try {
    n();
  } catch (r) {
    de(e, t, r);
  }
}
var ta = !1;
function Rh(e, t) {
  if (xi = Io, e = Tc(), ys(e)) {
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
        var i = 0, s = -1, u = -1, a = 0, d = 0, g = e, y = null;
        t: for (; ; ) {
          for (var x; g !== n || o !== 0 && g.nodeType !== 3 || (s = i + o), g !== l || r !== 0 && g.nodeType !== 3 || (u = i + r), g.nodeType === 3 && (i += g.nodeValue.length), (x = g.firstChild) !== null; )
            y = g, g = x;
          for (; ; ) {
            if (g === e) break t;
            if (y === n && ++a === o && (s = i), y === l && ++d === r && (u = i), (x = g.nextSibling) !== null) break;
            g = y, y = g.parentNode;
          }
          g = x;
        }
        n = s === -1 || u === -1 ? null : { start: s, end: u };
      } else n = null;
    }
    n = n || { start: 0, end: 0 };
  } else n = null;
  for (ki = { focusedElem: e, selectionRange: n }, Io = !1, T = t; T !== null; ) if (t = T, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, T = e;
  else for (; T !== null; ) {
    t = T;
    try {
      var v = t.alternate;
      if (t.flags & 1024) switch (t.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if (v !== null) {
            var m = v.memoizedProps, w = v.memoizedState, f = t.stateNode, c = f.getSnapshotBeforeUpdate(t.elementType === t.type ? m : mt(t.type, m), w);
            f.__reactInternalSnapshotBeforeUpdate = c;
          }
          break;
        case 3:
          var h = t.stateNode.containerInfo;
          h.nodeType === 1 ? h.textContent = "" : h.nodeType === 9 && h.documentElement && h.removeChild(h.documentElement);
          break;
        case 5:
        case 6:
        case 4:
        case 17:
          break;
        default:
          throw Error(M(163));
      }
    } catch (k) {
      de(t, t.return, k);
    }
    if (e = t.sibling, e !== null) {
      e.return = t.return, T = e;
      break;
    }
    T = t.return;
  }
  return v = ta, ta = !1, v;
}
function Sr(e, t, n) {
  var r = t.updateQueue;
  if (r = r !== null ? r.lastEffect : null, r !== null) {
    var o = r = r.next;
    do {
      if ((o.tag & e) === e) {
        var l = o.destroy;
        o.destroy = void 0, l !== void 0 && Fi(t, n, l);
      }
      o = o.next;
    } while (o !== r);
  }
}
function fl(e, t) {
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
function Di(e) {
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
function zf(e) {
  var t = e.alternate;
  t !== null && (e.alternate = null, zf(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[Et], delete t[Dr], delete t[Ci], delete t[mh], delete t[gh])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
}
function Pf(e) {
  return e.tag === 5 || e.tag === 3 || e.tag === 4;
}
function na(e) {
  e: for (; ; ) {
    for (; e.sibling === null; ) {
      if (e.return === null || Pf(e.return)) return null;
      e = e.return;
    }
    for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
      if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
      e.child.return = e, e = e.child;
    }
    if (!(e.flags & 2)) return e.stateNode;
  }
}
function Ai(e, t, n) {
  var r = e.tag;
  if (r === 5 || r === 6) e = e.stateNode, t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode, t.insertBefore(e, n)) : (t = n, t.appendChild(e)), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = Do));
  else if (r !== 4 && (e = e.child, e !== null)) for (Ai(e, t, n), e = e.sibling; e !== null; ) Ai(e, t, n), e = e.sibling;
}
function Ui(e, t, n) {
  var r = e.tag;
  if (r === 5 || r === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
  else if (r !== 4 && (e = e.child, e !== null)) for (Ui(e, t, n), e = e.sibling; e !== null; ) Ui(e, t, n), e = e.sibling;
}
var Me = null, gt = !1;
function Bt(e, t, n) {
  for (n = n.child; n !== null; ) Lf(e, t, n), n = n.sibling;
}
function Lf(e, t, n) {
  if (Ct && typeof Ct.onCommitFiberUnmount == "function") try {
    Ct.onCommitFiberUnmount(rl, n);
  } catch {
  }
  switch (n.tag) {
    case 5:
      Le || On(n, t);
    case 6:
      var r = Me, o = gt;
      Me = null, Bt(e, t, n), Me = r, gt = o, Me !== null && (gt ? (e = Me, n = n.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : Me.removeChild(n.stateNode));
      break;
    case 18:
      Me !== null && (gt ? (e = Me, n = n.stateNode, e.nodeType === 8 ? Ol(e.parentNode, n) : e.nodeType === 1 && Ol(e, n), Rr(e)) : Ol(Me, n.stateNode));
      break;
    case 4:
      r = Me, o = gt, Me = n.stateNode.containerInfo, gt = !0, Bt(e, t, n), Me = r, gt = o;
      break;
    case 0:
    case 11:
    case 14:
    case 15:
      if (!Le && (r = n.updateQueue, r !== null && (r = r.lastEffect, r !== null))) {
        o = r = r.next;
        do {
          var l = o, i = l.destroy;
          l = l.tag, i !== void 0 && (l & 2 || l & 4) && Fi(n, t, i), o = o.next;
        } while (o !== r);
      }
      Bt(e, t, n);
      break;
    case 1:
      if (!Le && (On(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function")) try {
        r.props = n.memoizedProps, r.state = n.memoizedState, r.componentWillUnmount();
      } catch (s) {
        de(n, t, s);
      }
      Bt(e, t, n);
      break;
    case 21:
      Bt(e, t, n);
      break;
    case 22:
      n.mode & 1 ? (Le = (r = Le) || n.memoizedState !== null, Bt(e, t, n), Le = r) : Bt(e, t, n);
      break;
    default:
      Bt(e, t, n);
  }
}
function ra(e) {
  var t = e.updateQueue;
  if (t !== null) {
    e.updateQueue = null;
    var n = e.stateNode;
    n === null && (n = e.stateNode = new Th()), t.forEach(function(r) {
      var o = Hh.bind(null, e, r);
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
            Me = s.stateNode, gt = !1;
            break e;
          case 3:
            Me = s.stateNode.containerInfo, gt = !0;
            break e;
          case 4:
            Me = s.stateNode.containerInfo, gt = !0;
            break e;
        }
        s = s.return;
      }
      if (Me === null) throw Error(M(160));
      Lf(l, i, o), Me = null, gt = !1;
      var u = o.alternate;
      u !== null && (u.return = null), o.return = null;
    } catch (a) {
      de(o, t, a);
    }
  }
  if (t.subtreeFlags & 12854) for (t = t.child; t !== null; ) Tf(t, e), t = t.sibling;
}
function Tf(e, t) {
  var n = e.alternate, r = e.flags;
  switch (e.tag) {
    case 0:
    case 11:
    case 14:
    case 15:
      if (ht(t, e), kt(e), r & 4) {
        try {
          Sr(3, e, e.return), fl(3, e);
        } catch (m) {
          de(e, e.return, m);
        }
        try {
          Sr(5, e, e.return);
        } catch (m) {
          de(e, e.return, m);
        }
      }
      break;
    case 1:
      ht(t, e), kt(e), r & 512 && n !== null && On(n, n.return);
      break;
    case 5:
      if (ht(t, e), kt(e), r & 512 && n !== null && On(n, n.return), e.flags & 32) {
        var o = e.stateNode;
        try {
          zr(o, "");
        } catch (m) {
          de(e, e.return, m);
        }
      }
      if (r & 4 && (o = e.stateNode, o != null)) {
        var l = e.memoizedProps, i = n !== null ? n.memoizedProps : l, s = e.type, u = e.updateQueue;
        if (e.updateQueue = null, u !== null) try {
          s === "input" && l.type === "radio" && l.name != null && ba(o, l), ci(s, i);
          var a = ci(s, l);
          for (i = 0; i < u.length; i += 2) {
            var d = u[i], g = u[i + 1];
            d === "style" ? oc(o, g) : d === "dangerouslySetInnerHTML" ? nc(o, g) : d === "children" ? zr(o, g) : os(o, d, g, a);
          }
          switch (s) {
            case "input":
              li(o, l);
              break;
            case "textarea":
              ec(o, l);
              break;
            case "select":
              var y = o._wrapperState.wasMultiple;
              o._wrapperState.wasMultiple = !!l.multiple;
              var x = l.value;
              x != null ? Dn(o, !!l.multiple, x, !1) : y !== !!l.multiple && (l.defaultValue != null ? Dn(
                o,
                !!l.multiple,
                l.defaultValue,
                !0
              ) : Dn(o, !!l.multiple, l.multiple ? [] : "", !1));
          }
          o[Dr] = l;
        } catch (m) {
          de(e, e.return, m);
        }
      }
      break;
    case 6:
      if (ht(t, e), kt(e), r & 4) {
        if (e.stateNode === null) throw Error(M(162));
        o = e.stateNode, l = e.memoizedProps;
        try {
          o.nodeValue = l;
        } catch (m) {
          de(e, e.return, m);
        }
      }
      break;
    case 3:
      if (ht(t, e), kt(e), r & 4 && n !== null && n.memoizedState.isDehydrated) try {
        Rr(t.containerInfo);
      } catch (m) {
        de(e, e.return, m);
      }
      break;
    case 4:
      ht(t, e), kt(e);
      break;
    case 13:
      ht(t, e), kt(e), o = e.child, o.flags & 8192 && (l = o.memoizedState !== null, o.stateNode.isHidden = l, !l || o.alternate !== null && o.alternate.memoizedState !== null || (Fs = pe())), r & 4 && ra(e);
      break;
    case 22:
      if (d = n !== null && n.memoizedState !== null, e.mode & 1 ? (Le = (a = Le) || d, ht(t, e), Le = a) : ht(t, e), kt(e), r & 8192) {
        if (a = e.memoizedState !== null, (e.stateNode.isHidden = a) && !d && e.mode & 1) for (T = e, d = e.child; d !== null; ) {
          for (g = T = d; T !== null; ) {
            switch (y = T, x = y.child, y.tag) {
              case 0:
              case 11:
              case 14:
              case 15:
                Sr(4, y, y.return);
                break;
              case 1:
                On(y, y.return);
                var v = y.stateNode;
                if (typeof v.componentWillUnmount == "function") {
                  r = y, n = y.return;
                  try {
                    t = r, v.props = t.memoizedProps, v.state = t.memoizedState, v.componentWillUnmount();
                  } catch (m) {
                    de(r, n, m);
                  }
                }
                break;
              case 5:
                On(y, y.return);
                break;
              case 22:
                if (y.memoizedState !== null) {
                  la(g);
                  continue;
                }
            }
            x !== null ? (x.return = y, T = x) : la(g);
          }
          d = d.sibling;
        }
        e: for (d = null, g = e; ; ) {
          if (g.tag === 5) {
            if (d === null) {
              d = g;
              try {
                o = g.stateNode, a ? (l = o.style, typeof l.setProperty == "function" ? l.setProperty("display", "none", "important") : l.display = "none") : (s = g.stateNode, u = g.memoizedProps.style, i = u != null && u.hasOwnProperty("display") ? u.display : null, s.style.display = rc("display", i));
              } catch (m) {
                de(e, e.return, m);
              }
            }
          } else if (g.tag === 6) {
            if (d === null) try {
              g.stateNode.nodeValue = a ? "" : g.memoizedProps;
            } catch (m) {
              de(e, e.return, m);
            }
          } else if ((g.tag !== 22 && g.tag !== 23 || g.memoizedState === null || g === e) && g.child !== null) {
            g.child.return = g, g = g.child;
            continue;
          }
          if (g === e) break e;
          for (; g.sibling === null; ) {
            if (g.return === null || g.return === e) break e;
            d === g && (d = null), g = g.return;
          }
          d === g && (d = null), g.sibling.return = g.return, g = g.sibling;
        }
      }
      break;
    case 19:
      ht(t, e), kt(e), r & 4 && ra(e);
      break;
    case 21:
      break;
    default:
      ht(
        t,
        e
      ), kt(e);
  }
}
function kt(e) {
  var t = e.flags;
  if (t & 2) {
    try {
      e: {
        for (var n = e.return; n !== null; ) {
          if (Pf(n)) {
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
          r.flags & 32 && (zr(o, ""), r.flags &= -33);
          var l = na(e);
          Ui(e, l, o);
          break;
        case 3:
        case 4:
          var i = r.stateNode.containerInfo, s = na(e);
          Ai(e, s, i);
          break;
        default:
          throw Error(M(161));
      }
    } catch (u) {
      de(e, e.return, u);
    }
    e.flags &= -3;
  }
  t & 4096 && (e.flags &= -4097);
}
function $h(e, t, n) {
  T = e, Rf(e);
}
function Rf(e, t, n) {
  for (var r = (e.mode & 1) !== 0; T !== null; ) {
    var o = T, l = o.child;
    if (o.tag === 22 && r) {
      var i = o.memoizedState !== null || fo;
      if (!i) {
        var s = o.alternate, u = s !== null && s.memoizedState !== null || Le;
        s = fo;
        var a = Le;
        if (fo = i, (Le = u) && !a) for (T = o; T !== null; ) i = T, u = i.child, i.tag === 22 && i.memoizedState !== null ? ia(o) : u !== null ? (u.return = i, T = u) : ia(o);
        for (; l !== null; ) T = l, Rf(l), l = l.sibling;
        T = o, fo = s, Le = a;
      }
      oa(e);
    } else o.subtreeFlags & 8772 && l !== null ? (l.return = o, T = l) : oa(e);
  }
}
function oa(e) {
  for (; T !== null; ) {
    var t = T;
    if (t.flags & 8772) {
      var n = t.alternate;
      try {
        if (t.flags & 8772) switch (t.tag) {
          case 0:
          case 11:
          case 15:
            Le || fl(5, t);
            break;
          case 1:
            var r = t.stateNode;
            if (t.flags & 4 && !Le) if (n === null) r.componentDidMount();
            else {
              var o = t.elementType === t.type ? n.memoizedProps : mt(t.type, n.memoizedProps);
              r.componentDidUpdate(o, n.memoizedState, r.__reactInternalSnapshotBeforeUpdate);
            }
            var l = t.updateQueue;
            l !== null && Hu(t, l, r);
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
              Hu(t, i, n);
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
                var d = a.memoizedState;
                if (d !== null) {
                  var g = d.dehydrated;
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
        Le || t.flags & 512 && Di(t);
      } catch (y) {
        de(t, t.return, y);
      }
    }
    if (t === e) {
      T = null;
      break;
    }
    if (n = t.sibling, n !== null) {
      n.return = t.return, T = n;
      break;
    }
    T = t.return;
  }
}
function la(e) {
  for (; T !== null; ) {
    var t = T;
    if (t === e) {
      T = null;
      break;
    }
    var n = t.sibling;
    if (n !== null) {
      n.return = t.return, T = n;
      break;
    }
    T = t.return;
  }
}
function ia(e) {
  for (; T !== null; ) {
    var t = T;
    try {
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          var n = t.return;
          try {
            fl(4, t);
          } catch (u) {
            de(t, n, u);
          }
          break;
        case 1:
          var r = t.stateNode;
          if (typeof r.componentDidMount == "function") {
            var o = t.return;
            try {
              r.componentDidMount();
            } catch (u) {
              de(t, o, u);
            }
          }
          var l = t.return;
          try {
            Di(t);
          } catch (u) {
            de(t, l, u);
          }
          break;
        case 5:
          var i = t.return;
          try {
            Di(t);
          } catch (u) {
            de(t, i, u);
          }
      }
    } catch (u) {
      de(t, t.return, u);
    }
    if (t === e) {
      T = null;
      break;
    }
    var s = t.sibling;
    if (s !== null) {
      s.return = t.return, T = s;
      break;
    }
    T = t.return;
  }
}
var Ih = Math.ceil, Xo = Ut.ReactCurrentDispatcher, Is = Ut.ReactCurrentOwner, ft = Ut.ReactCurrentBatchConfig, G = 0, ke = null, me = null, je = 0, Je = 0, Fn = sn(0), ve = 0, Wr = null, kn = 0, dl = 0, Os = 0, Er = null, He = null, Fs = 0, Jn = 1 / 0, Pt = null, Zo = !1, Bi = null, en = null, po = !1, Kt = null, Jo = 0, Cr = 0, Hi = null, jo = -1, _o = 0;
function Ae() {
  return G & 6 ? pe() : jo !== -1 ? jo : jo = pe();
}
function tn(e) {
  return e.mode & 1 ? G & 2 && je !== 0 ? je & -je : vh.transition !== null ? (_o === 0 && (_o = gc()), _o) : (e = q, e !== 0 || (e = window.event, e = e === void 0 ? 16 : Ec(e.type)), e) : 1;
}
function wt(e, t, n, r) {
  if (50 < Cr) throw Cr = 0, Hi = null, Error(M(185));
  Kr(e, n, r), (!(G & 2) || e !== ke) && (e === ke && (!(G & 2) && (dl |= n), ve === 4 && Gt(e, je)), Qe(e, r), n === 1 && G === 0 && !(t.mode & 1) && (Jn = pe() + 500, ul && un()));
}
function Qe(e, t) {
  var n = e.callbackNode;
  vp(e, t);
  var r = $o(e, e === ke ? je : 0);
  if (r === 0) n !== null && mu(n), e.callbackNode = null, e.callbackPriority = 0;
  else if (t = r & -r, e.callbackPriority !== t) {
    if (n != null && mu(n), t === 1) e.tag === 0 ? yh(sa.bind(null, e)) : Hc(sa.bind(null, e)), ph(function() {
      !(G & 6) && un();
    }), n = null;
    else {
      switch (yc(r)) {
        case 1:
          n = as;
          break;
        case 4:
          n = hc;
          break;
        case 16:
          n = Ro;
          break;
        case 536870912:
          n = mc;
          break;
        default:
          n = Ro;
      }
      n = Bf(n, $f.bind(null, e));
    }
    e.callbackPriority = t, e.callbackNode = n;
  }
}
function $f(e, t) {
  if (jo = -1, _o = 0, G & 6) throw Error(M(327));
  var n = e.callbackNode;
  if (Vn() && e.callbackNode !== n) return null;
  var r = $o(e, e === ke ? je : 0);
  if (r === 0) return null;
  if (r & 30 || r & e.expiredLanes || t) t = qo(e, r);
  else {
    t = r;
    var o = G;
    G |= 2;
    var l = Of();
    (ke !== e || je !== t) && (Pt = null, Jn = pe() + 500, gn(e, t));
    do
      try {
        Dh();
        break;
      } catch (s) {
        If(e, s);
      }
    while (!0);
    Ss(), Xo.current = l, G = o, me !== null ? t = 0 : (ke = null, je = 0, t = ve);
  }
  if (t !== 0) {
    if (t === 2 && (o = mi(e), o !== 0 && (r = o, t = Vi(e, o))), t === 1) throw n = Wr, gn(e, 0), Gt(e, r), Qe(e, pe()), n;
    if (t === 6) Gt(e, r);
    else {
      if (o = e.current.alternate, !(r & 30) && !Oh(o) && (t = qo(e, r), t === 2 && (l = mi(e), l !== 0 && (r = l, t = Vi(e, l))), t === 1)) throw n = Wr, gn(e, 0), Gt(e, r), Qe(e, pe()), n;
      switch (e.finishedWork = o, e.finishedLanes = r, t) {
        case 0:
        case 1:
          throw Error(M(345));
        case 2:
          dn(e, He, Pt);
          break;
        case 3:
          if (Gt(e, r), (r & 130023424) === r && (t = Fs + 500 - pe(), 10 < t)) {
            if ($o(e, 0) !== 0) break;
            if (o = e.suspendedLanes, (o & r) !== r) {
              Ae(), e.pingedLanes |= e.suspendedLanes & o;
              break;
            }
            e.timeoutHandle = Ei(dn.bind(null, e, He, Pt), t);
            break;
          }
          dn(e, He, Pt);
          break;
        case 4:
          if (Gt(e, r), (r & 4194240) === r) break;
          for (t = e.eventTimes, o = -1; 0 < r; ) {
            var i = 31 - vt(r);
            l = 1 << i, i = t[i], i > o && (o = i), r &= ~l;
          }
          if (r = o, r = pe() - r, r = (120 > r ? 120 : 480 > r ? 480 : 1080 > r ? 1080 : 1920 > r ? 1920 : 3e3 > r ? 3e3 : 4320 > r ? 4320 : 1960 * Ih(r / 1960)) - r, 10 < r) {
            e.timeoutHandle = Ei(dn.bind(null, e, He, Pt), r);
            break;
          }
          dn(e, He, Pt);
          break;
        case 5:
          dn(e, He, Pt);
          break;
        default:
          throw Error(M(329));
      }
    }
  }
  return Qe(e, pe()), e.callbackNode === n ? $f.bind(null, e) : null;
}
function Vi(e, t) {
  var n = Er;
  return e.current.memoizedState.isDehydrated && (gn(e, t).flags |= 256), e = qo(e, t), e !== 2 && (t = He, He = n, t !== null && Wi(t)), e;
}
function Wi(e) {
  He === null ? He = e : He.push.apply(He, e);
}
function Oh(e) {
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
function Gt(e, t) {
  for (t &= ~Os, t &= ~dl, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t; ) {
    var n = 31 - vt(t), r = 1 << n;
    e[n] = -1, t &= ~r;
  }
}
function sa(e) {
  if (G & 6) throw Error(M(327));
  Vn();
  var t = $o(e, 0);
  if (!(t & 1)) return Qe(e, pe()), null;
  var n = qo(e, t);
  if (e.tag !== 0 && n === 2) {
    var r = mi(e);
    r !== 0 && (t = r, n = Vi(e, r));
  }
  if (n === 1) throw n = Wr, gn(e, 0), Gt(e, t), Qe(e, pe()), n;
  if (n === 6) throw Error(M(345));
  return e.finishedWork = e.current.alternate, e.finishedLanes = t, dn(e, He, Pt), Qe(e, pe()), null;
}
function Ds(e, t) {
  var n = G;
  G |= 1;
  try {
    return e(t);
  } finally {
    G = n, G === 0 && (Jn = pe() + 500, ul && un());
  }
}
function Sn(e) {
  Kt !== null && Kt.tag === 0 && !(G & 6) && Vn();
  var t = G;
  G |= 1;
  var n = ft.transition, r = q;
  try {
    if (ft.transition = null, q = 1, e) return e();
  } finally {
    q = r, ft.transition = n, G = t, !(G & 6) && un();
  }
}
function As() {
  Je = Fn.current, le(Fn);
}
function gn(e, t) {
  e.finishedWork = null, e.finishedLanes = 0;
  var n = e.timeoutHandle;
  if (n !== -1 && (e.timeoutHandle = -1, dh(n)), me !== null) for (n = me.return; n !== null; ) {
    var r = n;
    switch (ws(r), r.tag) {
      case 1:
        r = r.type.childContextTypes, r != null && Ao();
        break;
      case 3:
        Xn(), le(We), le($e), Ns();
        break;
      case 5:
        _s(r);
        break;
      case 4:
        Xn();
        break;
      case 13:
        le(ae);
        break;
      case 19:
        le(ae);
        break;
      case 10:
        Es(r.type._context);
        break;
      case 22:
      case 23:
        As();
    }
    n = n.return;
  }
  if (ke = e, me = e = nn(e.current, null), je = Je = t, ve = 0, Wr = null, Os = dl = kn = 0, He = Er = null, hn !== null) {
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
function If(e, t) {
  do {
    var n = me;
    try {
      if (Ss(), Eo.current = Yo, Ko) {
        for (var r = ce.memoizedState; r !== null; ) {
          var o = r.queue;
          o !== null && (o.pending = null), r = r.next;
        }
        Ko = !1;
      }
      if (xn = 0, xe = ye = ce = null, kr = !1, Br = 0, Is.current = null, n === null || n.return === null) {
        ve = 1, Wr = t, me = null;
        break;
      }
      e: {
        var l = e, i = n.return, s = n, u = t;
        if (t = je, s.flags |= 32768, u !== null && typeof u == "object" && typeof u.then == "function") {
          var a = u, d = s, g = d.tag;
          if (!(d.mode & 1) && (g === 0 || g === 11 || g === 15)) {
            var y = d.alternate;
            y ? (d.updateQueue = y.updateQueue, d.memoizedState = y.memoizedState, d.lanes = y.lanes) : (d.updateQueue = null, d.memoizedState = null);
          }
          var x = Yu(i);
          if (x !== null) {
            x.flags &= -257, Xu(x, i, s, l, t), x.mode & 1 && Ku(l, a, t), t = x, u = a;
            var v = t.updateQueue;
            if (v === null) {
              var m = /* @__PURE__ */ new Set();
              m.add(u), t.updateQueue = m;
            } else v.add(u);
            break e;
          } else {
            if (!(t & 1)) {
              Ku(l, a, t), Us();
              break e;
            }
            u = Error(M(426));
          }
        } else if (se && s.mode & 1) {
          var w = Yu(i);
          if (w !== null) {
            !(w.flags & 65536) && (w.flags |= 256), Xu(w, i, s, l, t), xs(Zn(u, s));
            break e;
          }
        }
        l = u = Zn(u, s), ve !== 4 && (ve = 2), Er === null ? Er = [l] : Er.push(l), l = i;
        do {
          switch (l.tag) {
            case 3:
              l.flags |= 65536, t &= -t, l.lanes |= t;
              var f = vf(l, u, t);
              Bu(l, f);
              break e;
            case 1:
              s = u;
              var c = l.type, h = l.stateNode;
              if (!(l.flags & 128) && (typeof c.getDerivedStateFromError == "function" || h !== null && typeof h.componentDidCatch == "function" && (en === null || !en.has(h)))) {
                l.flags |= 65536, t &= -t, l.lanes |= t;
                var k = wf(l, s, t);
                Bu(l, k);
                break e;
              }
          }
          l = l.return;
        } while (l !== null);
      }
      Df(n);
    } catch (E) {
      t = E, me === n && n !== null && (me = n = n.return);
      continue;
    }
    break;
  } while (!0);
}
function Of() {
  var e = Xo.current;
  return Xo.current = Yo, e === null ? Yo : e;
}
function Us() {
  (ve === 0 || ve === 3 || ve === 2) && (ve = 4), ke === null || !(kn & 268435455) && !(dl & 268435455) || Gt(ke, je);
}
function qo(e, t) {
  var n = G;
  G |= 2;
  var r = Of();
  (ke !== e || je !== t) && (Pt = null, gn(e, t));
  do
    try {
      Fh();
      break;
    } catch (o) {
      If(e, o);
    }
  while (!0);
  if (Ss(), G = n, Xo.current = r, me !== null) throw Error(M(261));
  return ke = null, je = 0, ve;
}
function Fh() {
  for (; me !== null; ) Ff(me);
}
function Dh() {
  for (; me !== null && !ap(); ) Ff(me);
}
function Ff(e) {
  var t = Uf(e.alternate, e, Je);
  e.memoizedProps = e.pendingProps, t === null ? Df(e) : me = t, Is.current = null;
}
function Df(e) {
  var t = e;
  do {
    var n = t.alternate;
    if (e = t.return, t.flags & 32768) {
      if (n = Lh(n, t), n !== null) {
        n.flags &= 32767, me = n;
        return;
      }
      if (e !== null) e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null;
      else {
        ve = 6, me = null;
        return;
      }
    } else if (n = Ph(n, t, Je), n !== null) {
      me = n;
      return;
    }
    if (t = t.sibling, t !== null) {
      me = t;
      return;
    }
    me = t = e;
  } while (t !== null);
  ve === 0 && (ve = 5);
}
function dn(e, t, n) {
  var r = q, o = ft.transition;
  try {
    ft.transition = null, q = 1, Ah(e, t, n, r);
  } finally {
    ft.transition = o, q = r;
  }
  return null;
}
function Ah(e, t, n, r) {
  do
    Vn();
  while (Kt !== null);
  if (G & 6) throw Error(M(327));
  n = e.finishedWork;
  var o = e.finishedLanes;
  if (n === null) return null;
  if (e.finishedWork = null, e.finishedLanes = 0, n === e.current) throw Error(M(177));
  e.callbackNode = null, e.callbackPriority = 0;
  var l = n.lanes | n.childLanes;
  if (wp(e, l), e === ke && (me = ke = null, je = 0), !(n.subtreeFlags & 2064) && !(n.flags & 2064) || po || (po = !0, Bf(Ro, function() {
    return Vn(), null;
  })), l = (n.flags & 15990) !== 0, n.subtreeFlags & 15990 || l) {
    l = ft.transition, ft.transition = null;
    var i = q;
    q = 1;
    var s = G;
    G |= 4, Is.current = null, Rh(e, n), Tf(n, e), lh(ki), Io = !!xi, ki = xi = null, e.current = n, $h(n), cp(), G = s, q = i, ft.transition = l;
  } else e.current = n;
  if (po && (po = !1, Kt = e, Jo = o), l = e.pendingLanes, l === 0 && (en = null), pp(n.stateNode), Qe(e, pe()), t !== null) for (r = e.onRecoverableError, n = 0; n < t.length; n++) o = t[n], r(o.value, { componentStack: o.stack, digest: o.digest });
  if (Zo) throw Zo = !1, e = Bi, Bi = null, e;
  return Jo & 1 && e.tag !== 0 && Vn(), l = e.pendingLanes, l & 1 ? e === Hi ? Cr++ : (Cr = 0, Hi = e) : Cr = 0, un(), null;
}
function Vn() {
  if (Kt !== null) {
    var e = yc(Jo), t = ft.transition, n = q;
    try {
      if (ft.transition = null, q = 16 > e ? 16 : e, Kt === null) var r = !1;
      else {
        if (e = Kt, Kt = null, Jo = 0, G & 6) throw Error(M(331));
        var o = G;
        for (G |= 4, T = e.current; T !== null; ) {
          var l = T, i = l.child;
          if (T.flags & 16) {
            var s = l.deletions;
            if (s !== null) {
              for (var u = 0; u < s.length; u++) {
                var a = s[u];
                for (T = a; T !== null; ) {
                  var d = T;
                  switch (d.tag) {
                    case 0:
                    case 11:
                    case 15:
                      Sr(8, d, l);
                  }
                  var g = d.child;
                  if (g !== null) g.return = d, T = g;
                  else for (; T !== null; ) {
                    d = T;
                    var y = d.sibling, x = d.return;
                    if (zf(d), d === a) {
                      T = null;
                      break;
                    }
                    if (y !== null) {
                      y.return = x, T = y;
                      break;
                    }
                    T = x;
                  }
                }
              }
              var v = l.alternate;
              if (v !== null) {
                var m = v.child;
                if (m !== null) {
                  v.child = null;
                  do {
                    var w = m.sibling;
                    m.sibling = null, m = w;
                  } while (m !== null);
                }
              }
              T = l;
            }
          }
          if (l.subtreeFlags & 2064 && i !== null) i.return = l, T = i;
          else e: for (; T !== null; ) {
            if (l = T, l.flags & 2048) switch (l.tag) {
              case 0:
              case 11:
              case 15:
                Sr(9, l, l.return);
            }
            var f = l.sibling;
            if (f !== null) {
              f.return = l.return, T = f;
              break e;
            }
            T = l.return;
          }
        }
        var c = e.current;
        for (T = c; T !== null; ) {
          i = T;
          var h = i.child;
          if (i.subtreeFlags & 2064 && h !== null) h.return = i, T = h;
          else e: for (i = c; T !== null; ) {
            if (s = T, s.flags & 2048) try {
              switch (s.tag) {
                case 0:
                case 11:
                case 15:
                  fl(9, s);
              }
            } catch (E) {
              de(s, s.return, E);
            }
            if (s === i) {
              T = null;
              break e;
            }
            var k = s.sibling;
            if (k !== null) {
              k.return = s.return, T = k;
              break e;
            }
            T = s.return;
          }
        }
        if (G = o, un(), Ct && typeof Ct.onPostCommitFiberRoot == "function") try {
          Ct.onPostCommitFiberRoot(rl, e);
        } catch {
        }
        r = !0;
      }
      return r;
    } finally {
      q = n, ft.transition = t;
    }
  }
  return !1;
}
function ua(e, t, n) {
  t = Zn(n, t), t = vf(e, t, 1), e = bt(e, t, 1), t = Ae(), e !== null && (Kr(e, 1, t), Qe(e, t));
}
function de(e, t, n) {
  if (e.tag === 3) ua(e, e, n);
  else for (; t !== null; ) {
    if (t.tag === 3) {
      ua(t, e, n);
      break;
    } else if (t.tag === 1) {
      var r = t.stateNode;
      if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (en === null || !en.has(r))) {
        e = Zn(n, e), e = wf(t, e, 1), t = bt(t, e, 1), e = Ae(), t !== null && (Kr(t, 1, e), Qe(t, e));
        break;
      }
    }
    t = t.return;
  }
}
function Uh(e, t, n) {
  var r = e.pingCache;
  r !== null && r.delete(t), t = Ae(), e.pingedLanes |= e.suspendedLanes & n, ke === e && (je & n) === n && (ve === 4 || ve === 3 && (je & 130023424) === je && 500 > pe() - Fs ? gn(e, 0) : Os |= n), Qe(e, t);
}
function Af(e, t) {
  t === 0 && (e.mode & 1 ? (t = no, no <<= 1, !(no & 130023424) && (no = 4194304)) : t = 1);
  var n = Ae();
  e = Dt(e, t), e !== null && (Kr(e, t, n), Qe(e, n));
}
function Bh(e) {
  var t = e.memoizedState, n = 0;
  t !== null && (n = t.retryLane), Af(e, n);
}
function Hh(e, t) {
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
  r !== null && r.delete(t), Af(e, n);
}
var Uf;
Uf = function(e, t, n) {
  if (e !== null) if (e.memoizedProps !== t.pendingProps || We.current) Ve = !0;
  else {
    if (!(e.lanes & n) && !(t.flags & 128)) return Ve = !1, zh(e, t, n);
    Ve = !!(e.flags & 131072);
  }
  else Ve = !1, se && t.flags & 1048576 && Vc(t, Ho, t.index);
  switch (t.lanes = 0, t.tag) {
    case 2:
      var r = t.type;
      Mo(e, t), e = t.pendingProps;
      var o = Qn(t, $e.current);
      Hn(t, n), o = Ps(null, t, r, e, o, n);
      var l = Ls();
      return t.flags |= 1, typeof o == "object" && o !== null && typeof o.render == "function" && o.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, Ge(r) ? (l = !0, Uo(t)) : l = !1, t.memoizedState = o.state !== null && o.state !== void 0 ? o.state : null, Ms(t), o.updater = cl, t.stateNode = o, o._reactInternals = t, Pi(t, r, e, n), t = Ri(null, t, r, !0, l, n)) : (t.tag = 0, se && l && vs(t), De(null, t, o, n), t = t.child), t;
    case 16:
      r = t.elementType;
      e: {
        switch (Mo(e, t), e = t.pendingProps, o = r._init, r = o(r._payload), t.type = r, o = t.tag = Wh(r), e = mt(r, e), o) {
          case 0:
            t = Ti(null, t, r, e, n);
            break e;
          case 1:
            t = qu(null, t, r, e, n);
            break e;
          case 11:
            t = Zu(null, t, r, e, n);
            break e;
          case 14:
            t = Ju(null, t, r, mt(r.type, e), n);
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
      return r = t.type, o = t.pendingProps, o = t.elementType === r ? o : mt(r, o), Ti(e, t, r, o, n);
    case 1:
      return r = t.type, o = t.pendingProps, o = t.elementType === r ? o : mt(r, o), qu(e, t, r, o, n);
    case 3:
      e: {
        if (Ef(t), e === null) throw Error(M(387));
        r = t.pendingProps, l = t.memoizedState, o = l.element, Xc(e, t), Go(t, r, null, n);
        var i = t.memoizedState;
        if (r = i.element, l.isDehydrated) if (l = { element: r, isDehydrated: !1, cache: i.cache, pendingSuspenseBoundaries: i.pendingSuspenseBoundaries, transitions: i.transitions }, t.updateQueue.baseState = l, t.memoizedState = l, t.flags & 256) {
          o = Zn(Error(M(423)), t), t = bu(e, t, r, n, o);
          break e;
        } else if (r !== o) {
          o = Zn(Error(M(424)), t), t = bu(e, t, r, n, o);
          break e;
        } else for (tt = qt(t.stateNode.containerInfo.firstChild), nt = t, se = !0, yt = null, n = Kc(t, null, r, n), t.child = n; n; ) n.flags = n.flags & -3 | 4096, n = n.sibling;
        else {
          if (Kn(), r === o) {
            t = At(e, t, n);
            break e;
          }
          De(e, t, r, n);
        }
        t = t.child;
      }
      return t;
    case 5:
      return Zc(t), e === null && _i(t), r = t.type, o = t.pendingProps, l = e !== null ? e.memoizedProps : null, i = o.children, Si(r, o) ? i = null : l !== null && Si(r, l) && (t.flags |= 32), Sf(e, t), De(e, t, i, n), t.child;
    case 6:
      return e === null && _i(t), null;
    case 13:
      return Cf(e, t, n);
    case 4:
      return js(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = Yn(t, null, r, n) : De(e, t, r, n), t.child;
    case 11:
      return r = t.type, o = t.pendingProps, o = t.elementType === r ? o : mt(r, o), Zu(e, t, r, o, n);
    case 7:
      return De(e, t, t.pendingProps, n), t.child;
    case 8:
      return De(e, t, t.pendingProps.children, n), t.child;
    case 12:
      return De(e, t, t.pendingProps.children, n), t.child;
    case 10:
      e: {
        if (r = t.type._context, o = t.pendingProps, l = t.memoizedProps, i = o.value, ne(Vo, r._currentValue), r._currentValue = i, l !== null) if (xt(l.value, i)) {
          if (l.children === o.children && !We.current) {
            t = At(e, t, n);
            break e;
          }
        } else for (l = t.child, l !== null && (l.return = t); l !== null; ) {
          var s = l.dependencies;
          if (s !== null) {
            i = l.child;
            for (var u = s.firstContext; u !== null; ) {
              if (u.context === r) {
                if (l.tag === 1) {
                  u = $t(-1, n & -n), u.tag = 2;
                  var a = l.updateQueue;
                  if (a !== null) {
                    a = a.shared;
                    var d = a.pending;
                    d === null ? u.next = u : (u.next = d.next, d.next = u), a.pending = u;
                  }
                }
                l.lanes |= n, u = l.alternate, u !== null && (u.lanes |= n), Ni(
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
            i.lanes |= n, s = i.alternate, s !== null && (s.lanes |= n), Ni(i, n, t), i = l.sibling;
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
      return o = t.type, r = t.pendingProps.children, Hn(t, n), o = dt(o), r = r(o), t.flags |= 1, De(e, t, r, n), t.child;
    case 14:
      return r = t.type, o = mt(r, t.pendingProps), o = mt(r.type, o), Ju(e, t, r, o, n);
    case 15:
      return xf(e, t, t.type, t.pendingProps, n);
    case 17:
      return r = t.type, o = t.pendingProps, o = t.elementType === r ? o : mt(r, o), Mo(e, t), t.tag = 1, Ge(r) ? (e = !0, Uo(t)) : e = !1, Hn(t, n), yf(t, r, o), Pi(t, r, o, n), Ri(null, t, r, !0, e, n);
    case 19:
      return Mf(e, t, n);
    case 22:
      return kf(e, t, n);
  }
  throw Error(M(156, t.tag));
};
function Bf(e, t) {
  return pc(e, t);
}
function Vh(e, t, n, r) {
  this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
}
function ct(e, t, n, r) {
  return new Vh(e, t, n, r);
}
function Bs(e) {
  return e = e.prototype, !(!e || !e.isReactComponent);
}
function Wh(e) {
  if (typeof e == "function") return Bs(e) ? 1 : 0;
  if (e != null) {
    if (e = e.$$typeof, e === is) return 11;
    if (e === ss) return 14;
  }
  return 2;
}
function nn(e, t) {
  var n = e.alternate;
  return n === null ? (n = ct(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 14680064, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n;
}
function No(e, t, n, r, o, l) {
  var i = 2;
  if (r = e, typeof e == "function") Bs(e) && (i = 1);
  else if (typeof e == "string") i = 5;
  else e: switch (e) {
    case _n:
      return yn(n.children, o, l, t);
    case ls:
      i = 8, o |= 8;
      break;
    case ei:
      return e = ct(12, n, t, o | 2), e.elementType = ei, e.lanes = l, e;
    case ti:
      return e = ct(13, n, t, o), e.elementType = ti, e.lanes = l, e;
    case ni:
      return e = ct(19, n, t, o), e.elementType = ni, e.lanes = l, e;
    case Za:
      return pl(n, o, l, t);
    default:
      if (typeof e == "object" && e !== null) switch (e.$$typeof) {
        case Ya:
          i = 10;
          break e;
        case Xa:
          i = 9;
          break e;
        case is:
          i = 11;
          break e;
        case ss:
          i = 14;
          break e;
        case Ht:
          i = 16, r = null;
          break e;
      }
      throw Error(M(130, e == null ? e : typeof e, ""));
  }
  return t = ct(i, n, t, o), t.elementType = e, t.type = r, t.lanes = l, t;
}
function yn(e, t, n, r) {
  return e = ct(7, e, r, t), e.lanes = n, e;
}
function pl(e, t, n, r) {
  return e = ct(22, e, r, t), e.elementType = Za, e.lanes = n, e.stateNode = { isHidden: !1 }, e;
}
function Wl(e, t, n) {
  return e = ct(6, e, null, t), e.lanes = n, e;
}
function Gl(e, t, n) {
  return t = ct(4, e.children !== null ? e.children : [], e.key, t), t.lanes = n, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
}
function Gh(e, t, n, r, o) {
  this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = Ml(0), this.expirationTimes = Ml(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Ml(0), this.identifierPrefix = r, this.onRecoverableError = o, this.mutableSourceEagerHydrationData = null;
}
function Hs(e, t, n, r, o, l, i, s, u) {
  return e = new Gh(e, t, n, s, u), t === 1 ? (t = 1, l === !0 && (t |= 8)) : t = 0, l = ct(3, null, null, t), e.current = l, l.stateNode = e, l.memoizedState = { element: r, isDehydrated: n, cache: null, transitions: null, pendingSuspenseBoundaries: null }, Ms(l), e;
}
function Qh(e, t, n) {
  var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
  return { $$typeof: jn, key: r == null ? null : "" + r, children: e, containerInfo: t, implementation: n };
}
function Hf(e) {
  if (!e) return on;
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
          if (Ge(t.type)) {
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
    if (Ge(n)) return Bc(e, n, t);
  }
  return t;
}
function Vf(e, t, n, r, o, l, i, s, u) {
  return e = Hs(n, r, !0, e, o, l, i, s, u), e.context = Hf(null), n = e.current, r = Ae(), o = tn(n), l = $t(r, o), l.callback = t ?? null, bt(n, l, o), e.current.lanes = o, Kr(e, o, r), Qe(e, r), e;
}
function hl(e, t, n, r) {
  var o = t.current, l = Ae(), i = tn(o);
  return n = Hf(n), t.context === null ? t.context = n : t.pendingContext = n, t = $t(l, i), t.payload = { element: e }, r = r === void 0 ? null : r, r !== null && (t.callback = r), e = bt(o, t, i), e !== null && (wt(e, o, i, l), So(e, o, i)), i;
}
function bo(e) {
  if (e = e.current, !e.child) return null;
  switch (e.child.tag) {
    case 5:
      return e.child.stateNode;
    default:
      return e.child.stateNode;
  }
}
function aa(e, t) {
  if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
    var n = e.retryLane;
    e.retryLane = n !== 0 && n < t ? n : t;
  }
}
function Vs(e, t) {
  aa(e, t), (e = e.alternate) && aa(e, t);
}
function Kh() {
  return null;
}
var Wf = typeof reportError == "function" ? reportError : function(e) {
  console.error(e);
};
function Ws(e) {
  this._internalRoot = e;
}
ml.prototype.render = Ws.prototype.render = function(e) {
  var t = this._internalRoot;
  if (t === null) throw Error(M(409));
  hl(e, t, null, null);
};
ml.prototype.unmount = Ws.prototype.unmount = function() {
  var e = this._internalRoot;
  if (e !== null) {
    this._internalRoot = null;
    var t = e.containerInfo;
    Sn(function() {
      hl(null, e, null, null);
    }), t[Ft] = null;
  }
};
function ml(e) {
  this._internalRoot = e;
}
ml.prototype.unstable_scheduleHydration = function(e) {
  if (e) {
    var t = xc();
    e = { blockedOn: null, target: e, priority: t };
    for (var n = 0; n < Wt.length && t !== 0 && t < Wt[n].priority; n++) ;
    Wt.splice(n, 0, e), n === 0 && Sc(e);
  }
};
function Gs(e) {
  return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
}
function gl(e) {
  return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
}
function ca() {
}
function Yh(e, t, n, r, o) {
  if (o) {
    if (typeof r == "function") {
      var l = r;
      r = function() {
        var a = bo(i);
        l.call(a);
      };
    }
    var i = Vf(t, r, e, 0, null, !1, !1, "", ca);
    return e._reactRootContainer = i, e[Ft] = i.current, Or(e.nodeType === 8 ? e.parentNode : e), Sn(), i;
  }
  for (; o = e.lastChild; ) e.removeChild(o);
  if (typeof r == "function") {
    var s = r;
    r = function() {
      var a = bo(u);
      s.call(a);
    };
  }
  var u = Hs(e, 0, !1, null, null, !1, !1, "", ca);
  return e._reactRootContainer = u, e[Ft] = u.current, Or(e.nodeType === 8 ? e.parentNode : e), Sn(function() {
    hl(t, u, n, r);
  }), u;
}
function yl(e, t, n, r, o) {
  var l = n._reactRootContainer;
  if (l) {
    var i = l;
    if (typeof o == "function") {
      var s = o;
      o = function() {
        var u = bo(i);
        s.call(u);
      };
    }
    hl(t, i, e, o);
  } else i = Yh(n, t, e, o, r);
  return bo(i);
}
vc = function(e) {
  switch (e.tag) {
    case 3:
      var t = e.stateNode;
      if (t.current.memoizedState.isDehydrated) {
        var n = dr(t.pendingLanes);
        n !== 0 && (cs(t, n | 1), Qe(t, pe()), !(G & 6) && (Jn = pe() + 500, un()));
      }
      break;
    case 13:
      Sn(function() {
        var r = Dt(e, 1);
        if (r !== null) {
          var o = Ae();
          wt(r, e, 1, o);
        }
      }), Vs(e, 1);
  }
};
fs = function(e) {
  if (e.tag === 13) {
    var t = Dt(e, 134217728);
    if (t !== null) {
      var n = Ae();
      wt(t, e, 134217728, n);
    }
    Vs(e, 134217728);
  }
};
wc = function(e) {
  if (e.tag === 13) {
    var t = tn(e), n = Dt(e, t);
    if (n !== null) {
      var r = Ae();
      wt(n, e, t, r);
    }
    Vs(e, t);
  }
};
xc = function() {
  return q;
};
kc = function(e, t) {
  var n = q;
  try {
    return q = e, t();
  } finally {
    q = n;
  }
};
di = function(e, t, n) {
  switch (t) {
    case "input":
      if (li(e, n), t = n.name, n.type === "radio" && t != null) {
        for (n = e; n.parentNode; ) n = n.parentNode;
        for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0; t < n.length; t++) {
          var r = n[t];
          if (r !== e && r.form === e.form) {
            var o = sl(r);
            if (!o) throw Error(M(90));
            qa(r), li(r, o);
          }
        }
      }
      break;
    case "textarea":
      ec(e, n);
      break;
    case "select":
      t = n.value, t != null && Dn(e, !!n.multiple, t, !1);
  }
};
sc = Ds;
uc = Sn;
var Xh = { usingClientEntryPoint: !1, Events: [Xr, Ln, sl, lc, ic, Ds] }, ur = { findFiberByHostInstance: pn, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, Zh = { bundleType: ur.bundleType, version: ur.version, rendererPackageName: ur.rendererPackageName, rendererConfig: ur.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: Ut.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
  return e = fc(e), e === null ? null : e.stateNode;
}, findFiberByHostInstance: ur.findFiberByHostInstance || Kh, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
  var ho = __REACT_DEVTOOLS_GLOBAL_HOOK__;
  if (!ho.isDisabled && ho.supportsFiber) try {
    rl = ho.inject(Zh), Ct = ho;
  } catch {
  }
}
ot.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Xh;
ot.createPortal = function(e, t) {
  var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
  if (!Gs(t)) throw Error(M(200));
  return Qh(e, t, null, n);
};
ot.createRoot = function(e, t) {
  if (!Gs(e)) throw Error(M(299));
  var n = !1, r = "", o = Wf;
  return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onRecoverableError !== void 0 && (o = t.onRecoverableError)), t = Hs(e, 1, !1, null, null, n, !1, r, o), e[Ft] = t.current, Or(e.nodeType === 8 ? e.parentNode : e), new Ws(t);
};
ot.findDOMNode = function(e) {
  if (e == null) return null;
  if (e.nodeType === 1) return e;
  var t = e._reactInternals;
  if (t === void 0)
    throw typeof e.render == "function" ? Error(M(188)) : (e = Object.keys(e).join(","), Error(M(268, e)));
  return e = fc(t), e = e === null ? null : e.stateNode, e;
};
ot.flushSync = function(e) {
  return Sn(e);
};
ot.hydrate = function(e, t, n) {
  if (!gl(t)) throw Error(M(200));
  return yl(null, e, t, !0, n);
};
ot.hydrateRoot = function(e, t, n) {
  if (!Gs(e)) throw Error(M(405));
  var r = n != null && n.hydratedSources || null, o = !1, l = "", i = Wf;
  if (n != null && (n.unstable_strictMode === !0 && (o = !0), n.identifierPrefix !== void 0 && (l = n.identifierPrefix), n.onRecoverableError !== void 0 && (i = n.onRecoverableError)), t = Vf(t, null, e, 1, n ?? null, o, !1, l, i), e[Ft] = t.current, Or(e), r) for (e = 0; e < r.length; e++) n = r[e], o = n._getVersion, o = o(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, o] : t.mutableSourceEagerHydrationData.push(
    n,
    o
  );
  return new ml(t);
};
ot.render = function(e, t, n) {
  if (!gl(t)) throw Error(M(200));
  return yl(null, e, t, !1, n);
};
ot.unmountComponentAtNode = function(e) {
  if (!gl(e)) throw Error(M(40));
  return e._reactRootContainer ? (Sn(function() {
    yl(null, null, e, !1, function() {
      e._reactRootContainer = null, e[Ft] = null;
    });
  }), !0) : !1;
};
ot.unstable_batchedUpdates = Ds;
ot.unstable_renderSubtreeIntoContainer = function(e, t, n, r) {
  if (!gl(n)) throw Error(M(200));
  if (e == null || e._reactInternals === void 0) throw Error(M(38));
  return yl(e, t, n, !1, r);
};
ot.version = "18.3.1-next-f1338f8080-20240426";
function Gf() {
  if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
    try {
      __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Gf);
    } catch (e) {
      console.error(e);
    }
}
Gf(), Wa.exports = ot;
var Qf = Wa.exports, Kf, fa = Qf;
Kf = fa.createRoot, fa.hydrateRoot;
let Gi = null;
function Jh(e) {
  Gi = e;
}
function hr() {
  if (!Gi) throw new Error("The visualization data isn’t loaded.");
  return Gi;
}
function qh(e, t) {
  const n = e.split(/[\\/]/).pop() || "diagram", r = URL.createObjectURL(new Blob([t])), o = document.createElement("a");
  o.href = r, o.download = n, document.body.appendChild(o), o.click(), o.remove(), setTimeout(() => URL.revokeObjectURL(r), 1e3);
}
const be = {
  async getItem(e) {
    const t = hr().getItem(e);
    return t ? { name: t.name, extra: "", oldName: "", favorite: !1, properties: new Array(t.propertyCount).fill(null), referencedBy: [] } : null;
  },
  async graphChildren(e, t, n = []) {
    return hr().graphChildren(e, t, n);
  },
  async networkNode(e, t, n = []) {
    return hr().networkNode(e, t, n);
  },
  async networkNeighbors(e, t, n = []) {
    return hr().networkNeighbors(e, t, n);
  },
  /** Boothlets have no favorites. */
  async isFavoriteGraph() {
    return !1;
  },
  async setFavoriteGraph() {
  },
  async saveFile(e, t) {
    qh(e, t);
  }
};
function el(e) {
  try {
    return decodeURIComponent(e);
  } catch {
    return e;
  }
}
function da(e) {
  return (e ?? "").split(",").map((t) => el(t).trim()).filter(Boolean);
}
function pa(e) {
  return (e ?? "").split(",").map((t) => el(t).trim()).filter(Boolean).join(`
`);
}
function bh(e) {
  const [, t, ...n] = e.replace(/^#/, "").split("/"), [r, o] = n.map(el).concat("", "");
  if (t === "item") return r ? { page: "item", name: r } : { page: "home" };
  if (t === "key") return r ? { page: "key", key: r } : { page: "home" };
  if (t === "value") return r ? { page: "value", value: r } : { page: "home" };
  if (t === "graph") return { page: "graph", item: r, key: pa(n[1]), categories: da(n[2]) };
  if (t === "network") return { page: "network", item: r, key: pa(n[1]), categories: da(n[2]) };
  if (t === "admin")
    return r === "attachments" ? { page: "adminAttachments" } : r === "backups" ? { page: "adminBackups" } : r === "boothlet" ? { page: "adminBoothlet" } : r === "history" ? { page: "adminHistory" } : r === "icon" ? { page: "adminIcon" } : r === "lite" ? { page: "adminLite" } : { page: "admin" };
  if (t === "import") return r === "log" ? { page: "importLog" } : { page: "import" };
  if (t === "export") return { page: "export" };
  if (t === "same-value") return { page: "sameValue", a: r, b: o };
  if (t === "orphans") return { page: "orphans" };
  if (t === "conventions") return { page: "conventions" };
  if (t === "check-conventions") return { page: "checkConventions" };
  if (t === "attachment-problems") return { page: "attachmentProblems" };
  if (t === "data-summary") return { page: "summary" };
  if (t === "data-dictionary") return { page: "dictionary", table: r, column: o };
  if (t === "help") return { page: "help", topic: r };
  if (t === "databases") return { page: "databases" };
  if (t === "acknowledgement") return { page: "acknowledgement" };
  if (t === "stylotron") {
    const [l, i] = n.map(el).concat("", "");
    return l === "cutouts" && i ? { page: "cutouts", file: i } : { page: "stylotron" };
  }
  return t === "merge" ? r ? { page: "mergePair", primary: r, duplicate: o } : { page: "merge" } : t === "keys" ? r ? { page: "keyPair", keep: r, old: o } : { page: "keys" } : { page: "home" };
}
const we = encodeURIComponent;
function ha(e) {
  const t = e.map((n) => n.trim()).filter(Boolean);
  return t.length ? `/${t.map(we).join(",")}` : "";
}
function ma(e) {
  return e.split(`
`).map((t) => t.trim()).filter(Boolean).map(we).join(",") || we(e);
}
const em = {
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
  item: (e) => `#/item/${we(e)}`,
  key: (e) => `#/key/${we(e)}`,
  value: (e) => `#/value/${we(e)}`,
  graph: (e, t, n = []) => `#/graph/${we(e)}/${ma(t)}${ha(n)}`,
  network: (e, t, n = []) => `#/network/${we(e)}/${ma(t)}${ha(n)}`,
  merge: () => "#/merge",
  mergePair: (e, t = "") => `#/merge/${we(e)}/${we(t)}`,
  keys: () => "#/keys",
  sameValue: (e = "", t = "") => e || t ? `#/same-value/${we(e)}/${we(t)}` : "#/same-value",
  orphans: () => "#/orphans",
  conventions: () => "#/conventions",
  checkConventions: () => "#/check-conventions",
  attachmentProblems: () => "#/attachment-problems",
  summary: () => "#/data-summary",
  /** The Data dictionary, at `table`'s section if given (not a plain #anchor: that would be a route). */
  dictionary: (e = "", t = "") => e ? `#/data-dictionary/${we(e)}${t ? `/${we(t)}` : ""}` : "#/data-dictionary",
  keyPair: (e, t = "") => `#/keys/${we(e)}/${we(t)}`,
  /** The Help page, at `topic`'s section if given. */
  help: (e = "") => e ? `#/help/${we(e)}` : "#/help",
  databases: () => "#/databases",
  /** The full Acknowledgement of Country (linked from every page's footer). */
  acknowledgement: () => "#/acknowledgement",
  stylotron: () => "#/stylotron",
  /** One image's cut-outs (the Stylotron's Manage page). */
  cutouts: (e) => `#/stylotron/cutouts/${we(e)}`
}, Ql = (e) => e ?? "#";
function tm(e, t) {
  return {
    ...e,
    home: () => "index.html",
    item: (n) => Ql(t().itemPath(n)),
    key: (n) => Ql(t().keyPath(n)),
    value: (n) => Ql(t().valuePath(n))
  };
}
const Re = tm(em, hr), nm = (e) => {
  const t = e == null ? void 0 : e.boothbyIndex;
  return typeof t == "number" ? t : void 0;
};
let rm = -1;
function Yf(e) {
  const t = nm(window.history.state) ?? Math.max(rm, 0);
  window.history.replaceState({ boothbyIndex: t }, "", e), window.dispatchEvent(new HashChangeEvent("hashchange"));
}
const Mr = (e) => e.toLowerCase();
function jt(e) {
  const t = [];
  for (const n of e.split(`
`).map((r) => r.trim()))
    n && !t.some((r) => Mr(r) === Mr(n)) && t.push(n);
  return t;
}
function Qs(e) {
  return jt(e.join(`
`)).join(`
`);
}
function om(e, t) {
  return Qs([...jt(e), t]);
}
function lm(e, t, n) {
  const r = jt(e);
  return r[t] = n, Qs(r);
}
function im(e, t) {
  const n = jt(e);
  return n.length <= 1 ? e : Qs(n.filter((r, o) => o !== t));
}
function ga(e, t, n) {
  const r = new Set(t.map(Mr));
  return n && r.delete(Mr(n)), e.filter((o) => !r.has(Mr(o)));
}
function qe(e) {
  return jt(e).join(" + ");
}
const ya = 0.05, sm = 0.5, jr = (e) => e.trim().toLowerCase();
function um(e, t) {
  const n = /* @__PURE__ */ new Set(), r = [];
  for (const m of e) {
    const w = jr(m.from), f = jr(m.to);
    !w || !f || n.has(`${w}\0${f}`) || (n.add(`${w}\0${f}`), r.push([w, f]));
  }
  const o = /* @__PURE__ */ new Map();
  for (const [m, w] of r)
    o.has(m) || o.set(m, []), o.has(w) || o.set(w, []), o.get(m).push(w), o.get(w).push(m);
  const l = /* @__PURE__ */ new Set(), i = [jr(t)];
  for (; i.length; ) {
    const m = i.pop();
    l.has(m) || !o.has(m) || (l.add(m), i.push(...o.get(m)));
  }
  const s = r.filter(([m]) => l.has(m));
  if (s.length === 0) return "hierarchy";
  if (s.filter(([m, w]) => m !== w && n.has(`${w}\0${m}`)).length / s.length >= sm) return "network";
  const a = s.filter(([m, w]) => !(m !== w && n.has(`${w}\0${m}`)));
  if (a.length === 0) return "hierarchy";
  const d = /* @__PURE__ */ new Map(), g = /* @__PURE__ */ new Map();
  for (const [m, w] of a)
    d.set(m, (d.get(m) ?? 0) + 1), g.set(w, (g.get(w) ?? 0) + 1);
  const y = (m) => [...m.values()].filter((w) => w > 1).length / m.size, x = y(d) <= ya, v = y(g) <= ya;
  return !x && !v || am(a) ? "network" : "hierarchy";
}
function am(e) {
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
const Xf = "boothby.vizViews";
function Zf() {
  try {
    const e = JSON.parse(localStorage.getItem(Xf) ?? "{}");
    return e && typeof e == "object" ? e : {};
  } catch {
    return {};
  }
}
function cm(e) {
  const t = Zf()[jr(jt(e)[0] ?? e)];
  return t === "hierarchy" || t === "network" ? t : null;
}
function Jf(e, t) {
  try {
    localStorage.setItem(Xf, JSON.stringify({ ...Zf(), [jr(jt(e)[0] ?? e)]: t }));
  } catch {
  }
}
const va = [0.25, 0.33, 0.5, 0.67, 0.8, 0.9, 1, 1.1, 1.25, 1.5, 1.75, 2], Ks = 0.1, Ys = 2.5, qf = 1, vl = (e) => Math.min(Ys, Math.max(Ks, e));
function bf(e, t) {
  return t > 0 ? va.find((n) => n > e + 1e-3) ?? Ys : [...va].reverse().find((n) => n < e - 1e-3) ?? Ks;
}
function fm(e, t, n, r) {
  return e <= 0 || t <= 0 || n <= 0 || r <= 0 ? 1 : vl(Math.min(n / e, r / t, qf));
}
const ed = (e) => Math.exp(-e * 2e-3);
function dm(e, t) {
  return e.length === t.length && e.every((n, r) => Object.is(n, t[r]));
}
function Xs(e, t, { keepWhileLoading: n = !1 } = {}) {
  const [r, o] = j.useState(), [l, i] = j.useState(), [s, u] = j.useState(0);
  j.useEffect(() => {
    let g = !0;
    return i(void 0), e().then((y) => g && o({ data: y, deps: t })).catch((y) => g && i(String(y))), () => {
      g = !1;
    };
  }, [...t, s]);
  const a = j.useCallback(() => u((g) => g + 1), []);
  return { data: r && (n || dm(r.deps, t)) ? r.data : void 0, error: l, reload: a };
}
function pm({ error: e }) {
  if (!e) return null;
  const t = /^(An item named [“"])(.+)([”"] already exists)$/.exec(e);
  return t ? /* @__PURE__ */ p.jsxs("div", { className: "error", children: [
    t[1],
    /* @__PURE__ */ p.jsx("a", { href: Re.item(t[2]), children: t[2] }),
    t[3]
  ] }) : /* @__PURE__ */ p.jsx("div", { className: "error", children: e });
}
function td({
  item: e,
  keyName: t,
  active: n,
  categories: r = []
}) {
  const o = [
    { id: "hierarchy", label: "Hierarchy", href: Re.graph(e, t, r) },
    { id: "network", label: "Network", href: Re.network(e, t, r) }
  ];
  return /* @__PURE__ */ p.jsx("nav", { className: "viz-toggle", "aria-label": "Visualization", children: o.map((l) => /* @__PURE__ */ p.jsx("a", { href: l.href, onClick: () => Jf(t, l.id), "aria-current": l.id === n ? "page" : void 0, className: l.id === n ? "active" : void 0, children: l.label }, l.id)) });
}
function nd({
  item: e,
  keyName: t,
  categories: n,
  view: r
}) {
  const { data: o } = Xs(() => be.distinctKeys(), []), l = r === "network" ? Re.network : Re.graph, i = jt(t), s = (a) => Yf(l(e, a, n)), u = [...i, ...(o ?? []).filter((a) => !i.some((d) => d.toLowerCase() === a.toLowerCase()))];
  return /* @__PURE__ */ p.jsxs("span", { className: "key-selector", children: [
    i.map((a, d) => /* @__PURE__ */ p.jsxs("span", { className: "key-choice", children: [
      /* @__PURE__ */ p.jsx("select", { "aria-label": i.length > 1 ? `Key ${d + 1}` : "Key", value: a, onChange: (g) => s(lm(t, d, g.target.value)), children: ga(u, i, a).map((g) => /* @__PURE__ */ p.jsx("option", { value: g, children: g }, g)) }),
      /* @__PURE__ */ p.jsx("a", { className: "key-link small", href: Re.key(a), title: `Open the “${a}” key page`, "aria-label": `Open the “${a}” key page`, children: "↗" }),
      i.length > 1 && /* @__PURE__ */ p.jsx("button", { className: "small", onClick: () => s(im(t, d)), title: `Stop showing “${a}”`, "aria-label": `Remove key ${a}`, children: "×" })
    ] }, `${d}\0${a}`)),
    /* @__PURE__ */ p.jsxs("select", { "aria-label": "Add a key", value: "", onChange: (a) => a.target.value && s(om(t, a.target.value)), children: [
      /* @__PURE__ */ p.jsx("option", { value: "", children: "＋ add key" }),
      ga(u, i).map((a) => /* @__PURE__ */ p.jsx("option", { value: a, children: a }, a))
    ] })
  ] });
}
function rd({
  item: e,
  keyName: t,
  categories: n,
  view: r
}) {
  const o = r === "network" ? Re.network : Re.graph;
  return /* @__PURE__ */ p.jsxs("p", { className: "viz-params small", children: [
    /* @__PURE__ */ p.jsxs("span", { children: [
      "Category: ",
      n.length ? n.join(", ") : "any"
    ] }),
    n.length > 0 && /* @__PURE__ */ p.jsxs(p.Fragment, { children: [
      " ",
      /* @__PURE__ */ p.jsx("button", { className: "small", onClick: () => Yf(o(e, t, [])), children: "Clear Category" })
    ] })
  ] });
}
function od({
  zoom: e,
  onStep: t,
  onActualSize: n,
  onFit: r
}) {
  return /* @__PURE__ */ p.jsxs("div", { className: "zoom-controls", role: "group", "aria-label": "Zoom", children: [
    /* @__PURE__ */ p.jsx("button", { onClick: () => t(-1), disabled: e <= Ks + 1e-9, title: "Zoom out", "aria-label": "Zoom out", children: /* @__PURE__ */ p.jsx(wa, { minus: !0 }) }),
    /* @__PURE__ */ p.jsxs("button", { className: "zoom-level", onClick: n, title: "Actual size (100%)", children: [
      Math.round(e * 100),
      "%"
    ] }),
    /* @__PURE__ */ p.jsx("button", { onClick: () => t(1), disabled: e >= Ys - 1e-9, title: "Zoom in", "aria-label": "Zoom in", children: /* @__PURE__ */ p.jsx(wa, {}) }),
    /* @__PURE__ */ p.jsx("span", { className: "zoom-sep" }),
    /* @__PURE__ */ p.jsx("button", { onClick: r, title: "Zoom to fit", "aria-label": "Zoom to fit", children: /* @__PURE__ */ p.jsx(hm, {}) })
  ] });
}
function wa({ minus: e = !1 }) {
  return /* @__PURE__ */ p.jsxs("svg", { width: "14", height: "14", viewBox: "0 0 16 16", fill: "none", stroke: "currentColor", strokeWidth: "1.6", strokeLinecap: "round", "aria-hidden": "true", children: [
    /* @__PURE__ */ p.jsx("path", { d: "M3 8h10" }),
    !e && /* @__PURE__ */ p.jsx("path", { d: "M8 3v10" })
  ] });
}
function hm() {
  return /* @__PURE__ */ p.jsx("svg", { width: "14", height: "14", viewBox: "0 0 16 16", fill: "none", stroke: "currentColor", strokeWidth: "1.6", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: /* @__PURE__ */ p.jsx("path", { d: "M2 6V2h4M10 2h4v4M14 10v4h-4M6 14H2v-4" }) });
}
const mm = "Scroll to move around, Ctrl + scroll to zoom around the pointer.", gm = 300;
function ld() {
  const [e, t] = j.useState(!1);
  return j.useEffect(() => {
    const n = setTimeout(() => t(!0), gm);
    return () => clearTimeout(n);
  }, []), e ? /* @__PURE__ */ p.jsx("p", { className: "muted loading", role: "status", children: "Loading…" }) : null;
}
function id(e) {
  return null;
}
const et = 160, It = 58, xa = 16, ym = 56, mo = 24, vm = 3, go = 44, wm = 24, Yt = (e) => e.toLowerCase(), sd = "\0";
function xm(e, t, n, r) {
  const o = /* @__PURE__ */ new Set(), l = (s, u, a) => {
    const d = u ? `${u}${sd}${Yt(s.name)}` : Yt(s.name), g = {
      id: d,
      name: s.name,
      kind: "item",
      childCount: s.childCount,
      propertyCount: s.propertyCount,
      expanded: !1,
      children: [],
      ladder: !1,
      x: 0,
      y: 0
    }, y = Yt(s.name);
    if (s.isItem ? a.has(y) ? g.kind = "loop" : o.has(y) && (g.kind = "repeat") : g.kind = "text", g.kind !== "item") return g;
    o.add(y);
    const x = n.get(y);
    if (r.has(d) && x) {
      g.expanded = !0;
      const v = new Set(a).add(y);
      g.children = x.map((m) => l(m, d, v));
    }
    return g;
  }, i = n.get(Yt(e)) ?? [];
  return l(
    { name: e, isItem: !0, childCount: i.length, propertyCount: t },
    "",
    /* @__PURE__ */ new Set()
  );
}
function ud(e, t, n) {
  e.y = n;
  const r = e.children, o = n + It + ym;
  if (e.ladder = r.length >= vm && r.every((s) => s.children.length === 0), r.length === 0)
    return e.x = t + et / 2, et;
  if (e.ladder)
    return e.x = t + et + go / 2, r.forEach((s, u) => {
      const a = u % 2;
      s.y = o + Math.floor(u / 2) * (It + wm), s.x = a === 0 ? e.x - go / 2 - et / 2 : e.x + go / 2 + et / 2, s.ladder = !1;
    }), et * 2 + go;
  let l = t;
  for (const s of r) l += ud(s, l, o) + xa;
  const i = l - xa - t;
  return e.x = (r[0].x + r[r.length - 1].x) / 2, i;
}
function ad(e, t) {
  const n = e.y + It + 12;
  if (e.ladder) {
    const l = t.y + It / 2, i = t.x < e.x ? t.x + et / 2 + 2 : t.x - et / 2 - 2;
    return `M${e.x},${n} V${l} H${i}`;
  }
  const r = t.y - 2, o = (n + r) / 2;
  return `M${e.x},${n} C${e.x},${o} ${t.x},${o} ${t.x},${r}`;
}
function cd(e, t = []) {
  return t.push(e), e.children.forEach((n) => cd(n, t)), t;
}
const ka = (e) => e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"), km = (e, t) => e.length > t ? `${e.slice(0, t - 1)}…` : e;
function Sm(e, t, n) {
  const r = e.flatMap((l) => l.children.map((i) => `<path d="${ad(l, i)}" marker-end="url(#arrow)"/>`)), o = e.map((l) => {
    const i = l.x - et / 2, s = l.kind === "text" ? ' stroke-dasharray="5 3"' : "", u = l.kind === "text" ? "" : `<text x="${i + et - 8}" y="${l.y + It - 8}" text-anchor="end" font-size="11" fill="#777">${l.propertyCount.toLocaleString()}</text>`;
    return `<g><title>${ka(l.name)}</title><rect x="${i}" y="${l.y}" width="${et}" height="${It}" rx="8" fill="#fff" stroke="#888"${s}/><text x="${l.x}" y="${l.y + It / 2 + 5}" text-anchor="middle" font-size="13" fill="#222">${ka(km(l.name, 22))}</text>` + u + "</g>";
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
const Sa = "http://www.w3.org/2000/svg", Em = [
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
function Qi(e, t, n, r = "network") {
  return `${e} - ${t} ${r}.${n}`.replace(/[\\/:*?"<>|]/g, "_");
}
const Cm = (e) => !e || e === "transparent" || /rgba\(.*,\s*0\)$/.test(e);
function Mm(e, t) {
  const n = e.querySelector(".net-diagram"), r = n.cloneNode(!0), o = [n, ...n.querySelectorAll("*")], l = [r, ...r.querySelectorAll("*")];
  o.forEach((d, g) => {
    const y = getComputedStyle(d), x = Em.map((v) => [v, y.getPropertyValue(v)]).filter(([, v]) => v).map(([v, m]) => `${v}:${m}`).join(";");
    x && l[g].setAttribute("style", x);
  }), r.removeAttribute("transform"), r.querySelectorAll(".net-toggle").forEach((d) => d.remove());
  for (const d of r.querySelectorAll("*"))
    for (const g of ["href", "role", "tabindex", "aria-label", "aria-disabled", "aria-expanded"]) d.removeAttribute(g);
  const i = Math.ceil(t.w), s = Math.ceil(t.h), u = document.createElementNS(Sa, "svg");
  u.setAttribute("width", String(i)), u.setAttribute("height", String(s)), u.setAttribute("viewBox", `${t.x} ${t.y} ${t.w} ${t.h}`);
  const a = [getComputedStyle(e).backgroundColor, getComputedStyle(document.body).backgroundColor].find(
    (d) => !Cm(d)
  );
  if (a) {
    const d = document.createElementNS(Sa, "rect");
    for (const [g, y] of [["x", t.x], ["y", t.y], ["width", t.w], ["height", t.h]]) d.setAttribute(g, String(y));
    d.setAttribute("fill", a), u.append(d);
  }
  return u.append(r), { svg: new XMLSerializer().serializeToString(u), width: i, height: s };
}
async function fd(e, t, n) {
  const r = Math.min(2, 16e3 / Math.max(t, 1), 16e3 / Math.max(n, 1)), o = new Image(), l = new Promise((a, d) => {
    o.onload = () => a(), o.onerror = () => d(new Error("Could not draw the diagram as a PNG."));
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
const jm = (e, t, n = `${t}s`) => `${e.toLocaleString()} ${e === 1 ? t : n}`;
function Zs(e, t, n) {
  return n ? `Downloaded ${e} as ${t}.` : `Exported ${e} to ${t}.`;
}
const Js = () => !0;
async function qs(e) {
  return e;
}
function _m(e) {
  return null;
}
function dd({ children: e }) {
  return /* @__PURE__ */ p.jsx(p.Fragment, { children: e });
}
function Nm({ item: e, keyName: t, categories: n = [] }) {
  const r = n.join("\0"), o = j.useMemo(() => n, [r]), [l, i] = j.useState(), [s, u] = j.useState(0), [a, d] = j.useState(/* @__PURE__ */ new Map()), [g, y] = j.useState(/* @__PURE__ */ new Set()), [x, v] = j.useState(/* @__PURE__ */ new Set()), [m, w] = j.useState(), [f, c] = j.useState(), { canvasRef: h, zoom: k, zoomTo: E, zoomBy: _, setZoomNow: z } = zm(l), { data: P } = Xs(() => be.isFavoriteGraph(e, t), [e, t]), [F, R] = j.useState();
  j.useEffect(() => R(void 0), [e, t]);
  const [b, Se] = j.useState(!1), [Ee, it] = j.useState();
  j.useEffect(() => {
    let A = !0;
    return i(void 0), w(void 0), c(void 0), it(void 0), z(1), Promise.all([be.getItem(e), be.graphChildren(e, t, o)]).then(([X, Z]) => {
      if (A) {
        if (!X) return i(null);
        d(/* @__PURE__ */ new Map([[Yt(X.name), Z]])), y(/* @__PURE__ */ new Set([Yt(X.name)])), v(/* @__PURE__ */ new Set()), u(X.properties.length), i(X.name);
      }
    }).catch((X) => A && w(String(X))), () => {
      A = !1;
    };
  }, [e, t, o]);
  const Ke = async (A) => {
    if (c(void 0), it(void 0), A.expanded) {
      y((Z) => {
        const ie = new Set(Z);
        return ie.delete(A.id), ie;
      });
      return;
    }
    const X = Yt(A.name);
    if (!a.has(X)) {
      v((Z) => new Set(Z).add(A.id));
      try {
        const Z = await be.graphChildren(A.name, t, o);
        d((ie) => new Map(ie).set(X, Z));
      } catch (Z) {
        c(String(Z));
        return;
      } finally {
        v((Z) => {
          const ie = new Set(Z);
          return ie.delete(A.id), ie;
        });
      }
    }
    y((Z) => new Set(Z).add(A.id));
  }, Ie = /* @__PURE__ */ p.jsxs("header", { className: "graph-header", children: [
    l && P !== void 0 && /* @__PURE__ */ p.jsx(
      id,
      {
        favorite: P,
        save: (A) => be.setFavoriteGraph(l, t, A, "hierarchy", o),
        onError: R
      },
      `${e}\0${t}`
    ),
    /* @__PURE__ */ p.jsx("p", { className: "muted small", children: "Visualization" }),
    /* @__PURE__ */ p.jsx(dd, { topic: "visualizations", children: /* @__PURE__ */ p.jsx(td, { item: e, keyName: t, active: "hierarchy", categories: o }) }),
    /* @__PURE__ */ p.jsxs("h1", { className: "graph-title", children: [
      "Item ",
      /* @__PURE__ */ p.jsx("a", { href: Re.item(l ?? e), children: l ?? e }),
      ", ",
      jt(t).length > 1 ? "keys" : "key",
      " ",
      /* @__PURE__ */ p.jsx(nd, { item: e, keyName: t, categories: o, view: "hierarchy" })
    ] }),
    /* @__PURE__ */ p.jsx(rd, { item: e, keyName: t, categories: o, view: "hierarchy" }),
    F && /* @__PURE__ */ p.jsx("div", { className: "error", children: F })
  ] });
  if (m) return /* @__PURE__ */ p.jsxs(p.Fragment, { children: [
    Ie,
    /* @__PURE__ */ p.jsx("div", { className: "error", children: m })
  ] });
  if (l === void 0) return /* @__PURE__ */ p.jsxs(p.Fragment, { children: [
    Ie,
    /* @__PURE__ */ p.jsx(ld, {})
  ] });
  if (l === null) return /* @__PURE__ */ p.jsxs(p.Fragment, { children: [
    Ie,
    /* @__PURE__ */ p.jsxs("p", { className: "empty", children: [
      "There is no item named “",
      e,
      "”."
    ] })
  ] });
  const Q = xm(l, s, a, g), N = ud(Q, mo, mo) + mo * 2, I = cd(Q), $ = Math.max(...I.map((A) => A.y)) + It + mo, K = [...g].some((A) => A.includes(sd)), J = () => {
    const A = h.current;
    A && (z(fm(N, $, A.clientWidth - 8, A.clientHeight - 8)), A.scrollTo(0, 0));
  }, Oe = async (A) => {
    c(void 0), it(void 0), Se(!0);
    try {
      const X = await qs(Qi(l, qe(t), A, "hierarchy"), [
        A === "svg" ? { name: "SVG image", extensions: ["svg"] } : { name: "PNG image", extensions: ["png"] }
      ]);
      if (!X) return;
      const Z = Sm(I, N, $), ie = A === "svg" ? new TextEncoder().encode(Z) : await fd(Z, N, $);
      await be.saveFile(X, ie), it(Zs("the diagram", X, Js()));
    } catch (X) {
      c(String(X));
    } finally {
      Se(!1);
    }
  };
  return /* @__PURE__ */ p.jsxs(p.Fragment, { children: [
    Ie,
    /* @__PURE__ */ p.jsxs("div", { className: "net-toolbar", children: [
      /* @__PURE__ */ p.jsx("span", { children: K && /* @__PURE__ */ p.jsx("button", { className: "link-button", onClick: () => y(/* @__PURE__ */ new Set([Yt(l)])), children: "Collapse all" }) }),
      /* @__PURE__ */ p.jsxs("span", { className: "net-actions", children: [
        /* @__PURE__ */ p.jsx("button", { onClick: () => Oe("svg"), disabled: b, children: "Export SVG" }),
        /* @__PURE__ */ p.jsx("button", { onClick: () => Oe("png"), disabled: b, children: "Export PNG" })
      ] })
    ] }),
    f && /* @__PURE__ */ p.jsx("div", { className: "error", children: f }),
    Ee && /* @__PURE__ */ p.jsx("p", { className: "notice", children: Ee }),
    Q.children.length === 0 && /* @__PURE__ */ p.jsxs("p", { className: "empty", children: [
      "“",
      l,
      "” has no “",
      qe(t),
      "” properties."
    ] }),
    /* @__PURE__ */ p.jsxs("div", { className: "graph-frame", children: [
      /* @__PURE__ */ p.jsx("div", { className: "graph-canvas", ref: h, children: /* @__PURE__ */ p.jsx("div", { className: "graph-sizer", style: { width: N * k, height: $ * k }, children: /* @__PURE__ */ p.jsxs("div", { className: "graph-inner", style: { width: N, height: $, transform: `scale(${k})` }, children: [
        /* @__PURE__ */ p.jsxs("svg", { className: "graph-edges", width: N, height: $, "aria-hidden": "true", children: [
          /* @__PURE__ */ p.jsx("defs", { children: /* @__PURE__ */ p.jsx(
            "marker",
            {
              id: "arrow",
              viewBox: "0 0 10 10",
              refX: "9",
              refY: "5",
              markerWidth: "7",
              markerHeight: "7",
              orient: "auto",
              children: /* @__PURE__ */ p.jsx("path", { d: "M0,0 L10,5 L0,10 z", fill: "currentColor" })
            }
          ) }),
          I.flatMap(
            (A) => A.children.map((X) => /* @__PURE__ */ p.jsx("path", { d: ad(A, X), markerEnd: "url(#arrow)" }, X.id))
          )
        ] }),
        I.map((A) => /* @__PURE__ */ p.jsx(
          Pm,
          {
            node: A,
            keyName: t,
            isRoot: A === Q,
            loading: x.has(A.id),
            onToggle: () => Ke(A)
          },
          A.id
        ))
      ] }) }) }),
      /* @__PURE__ */ p.jsx(od, { zoom: k, onStep: _, onActualSize: () => E(1), onFit: J })
    ] }),
    /* @__PURE__ */ p.jsxs("p", { className: "muted small graph-hint", children: [
      "Each box’s “",
      qe(t),
      "” values are drawn below it. Click ",
      /* @__PURE__ */ p.jsx("b", { children: "+" }),
      " to show a box’s values, ",
      /* @__PURE__ */ p.jsx("b", { children: "−" }),
      " to hide them. Item names link to the item; other values to every property with that value. ",
      mm
    ] })
  ] });
}
function zm(e) {
  const t = j.useRef(null), [n, r] = j.useState(1), o = j.useRef(1);
  o.current = n;
  const l = j.useRef(null), i = (a, d, g) => {
    const y = t.current, x = vl(a);
    if (y) {
      const v = d ?? y.clientWidth / 2, m = g ?? y.clientHeight / 2, w = o.current;
      l.current = { cx: (y.scrollLeft + v) / w, cy: (y.scrollTop + m) / w, vx: v, vy: m };
    }
    o.current = x, r(x);
  }, s = (a) => i(bf(o.current, a)), u = (a) => {
    l.current = null, o.current = a, r(a);
  };
  return j.useLayoutEffect(() => {
    const a = t.current, d = l.current;
    !a || !d || (a.scrollLeft = d.cx * n - d.vx, a.scrollTop = d.cy * n - d.vy, l.current = null);
  }, [n]), j.useEffect(() => {
    const a = t.current;
    if (!a) return;
    const d = (g) => {
      if (!g.ctrlKey) return;
      g.preventDefault();
      const y = a.getBoundingClientRect();
      i(o.current * ed(g.deltaY), g.clientX - y.left, g.clientY - y.top);
    };
    return a.addEventListener("wheel", d, { passive: !1 }), () => a.removeEventListener("wheel", d);
  }, [e]), { canvasRef: t, zoom: n, zoomTo: i, zoomBy: s, setZoomNow: u };
}
function Pm({
  node: e,
  keyName: t,
  isRoot: n,
  loading: r,
  onToggle: o
}) {
  const l = ["gnode", `gnode-${e.kind}`, n ? "gnode-root" : ""].join(" ").trim(), i = e.kind === "text" ? Re.value(e.name) : Re.item(e.name), s = e.kind === "item" && e.childCount > 0 && !n;
  return /* @__PURE__ */ p.jsxs(
    "div",
    {
      className: l,
      style: { left: e.x - et / 2, top: e.y, width: et, height: It },
      title: e.name,
      children: [
        /* @__PURE__ */ p.jsx("a", { href: i, children: e.name }),
        e.kind !== "text" && /* @__PURE__ */ p.jsx(
          "span",
          {
            className: e.propertyCount === 0 ? "gnode-props gnode-props-empty" : "gnode-props",
            title: jm(e.propertyCount, "property", "properties"),
            children: e.propertyCount.toLocaleString()
          }
        ),
        e.kind === "loop" && /* @__PURE__ */ p.jsx(
          "span",
          {
            className: "gnode-mark",
            role: "img",
            "aria-label": "Loops back to an item above it",
            title: "Loops back to an item above it, so it isn’t expanded again",
            children: "↺"
          }
        ),
        e.kind === "repeat" && /* @__PURE__ */ p.jsx(
          "span",
          {
            className: "gnode-mark",
            role: "img",
            "aria-label": "Already shown elsewhere",
            title: "Already shown elsewhere in this hierarchy, so it isn’t expanded again",
            children: "⧉"
          }
        ),
        s && /* @__PURE__ */ p.jsx(
          "button",
          {
            className: "gnode-toggle",
            onClick: o,
            disabled: r,
            "aria-label": e.expanded ? `Collapse ${e.name}` : `Expand ${e.name}`,
            title: e.expanded ? "Remove the boxes this added" : `Add its ${e.childCount.toLocaleString()} “${qe(t)}” values`,
            "aria-expanded": e.expanded,
            children: r ? "…" : e.expanded ? "−" : `+${e.childCount.toLocaleString()}`
          }
        )
      ]
    }
  );
}
const Te = (e) => e.toLowerCase();
function Lm(e) {
  const t = Te(e.name);
  return { start: t, nodes: /* @__PURE__ */ new Map([[t, e]]), open: /* @__PURE__ */ new Map(), visible: [t] };
}
function Tm(e, t) {
  const n = /* @__PURE__ */ new Set([e]), r = [e];
  for (let o = 0; o < r.length; o++)
    for (const l of t.get(r[o]) ?? [])
      n.has(l) || (n.add(l), r.push(l));
  return r;
}
function pd(e, t) {
  const n = Tm(e.start, t), r = new Set(n), o = e.visible.filter((u) => r.has(u)), l = new Set(o), i = [...o, ...n.filter((u) => !l.has(u))], s = new Map([...t].filter(([u]) => r.has(u)));
  return { ...e, open: s, visible: i };
}
function Rm(e, t, n) {
  const r = Te(t), o = new Map(e.nodes);
  for (const s of n) o.set(Te(s.name), s);
  const l = n.map((s) => Te(s.name)).filter((s) => s !== r), i = new Map(e.open).set(r, l);
  return pd({ ...e, nodes: o }, i);
}
function $m(e, t) {
  const n = new Map(e.open);
  return n.delete(Te(t)), pd(e, n);
}
const Ki = (e, t) => e.open.has(Te(t));
function Kl(e, t) {
  const n = e.nodes.get(Te(t));
  if (!n || Ki(e, t)) return !1;
  const r = new Set(e.visible);
  return n.neighbors.some((o) => !r.has(Te(o)));
}
function Yi(e) {
  const t = e.visible.map((l) => e.nodes.get(l)), n = t.length, r = /* @__PURE__ */ new Map();
  t.forEach((l, i) => {
    for (const { value: s } of l.values) {
      const u = Te(s), a = r.get(u);
      a ? a[a.length - 1] !== i && a.push(i) : r.set(u, [i]);
    }
  });
  const o = /* @__PURE__ */ new Map();
  for (const [l, i] of r)
    for (let s = 0; s < i.length; s++)
      for (let u = s + 1; u < i.length; u++) {
        const a = i[s] * n + i[u], d = o.get(a);
        d ? d.add(l) : o.set(a, /* @__PURE__ */ new Set([l]));
      }
  return [...o.keys()].sort((l, i) => l - i).map((l) => {
    const i = Math.floor(l / n), s = l % n, u = o.get(l), a = /* @__PURE__ */ new Set(), d = t[i].values.map((g) => g.value).filter((g) => u.has(Te(g)) && !a.has(Te(g)) && a.add(Te(g)));
    return { a: e.visible[i], b: e.visible[s], shared: d };
  });
}
const Im = (e) => e.shared.length > 1 ? String(e.shared.length) : null, Yl = ["#4e79a7", "#f28e2b", "#59a14f", "#e15759", "#b07aa1", "#76b7b2", "#c9a227", "#9c755f"], hd = "#9a9a9a", md = "#5f6b7a";
function Om(e) {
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
  const r = [...t.values()].sort((i, s) => s.count - i.count || i.label.localeCompare(s.label)), o = r.slice(0, Yl.length).map((i, s) => ({ label: i.label, count: i.count, colour: Yl[s] })), l = r.slice(Yl.length).reduce((i, s) => i + s.count, 0);
  return l > 0 && o.push({ label: "Other categories", count: l, colour: md }), n > 0 && o.push({ label: "No category", count: n, colour: hd }), o;
}
function Fm(e, t, n = Yi(e)) {
  const r = Om(e), o = (i) => {
    var s;
    return i ? ((s = r.find((u) => u.label.toLowerCase() === i.toLowerCase())) == null ? void 0 : s.colour) ?? md : hd;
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
function Dm(e, t) {
  const n = /* @__PURE__ */ new Map();
  for (const { source: l, target: i } of t)
    n.set(l, [...n.get(l) ?? [], i]), n.set(i, [...n.get(i) ?? [], l]);
  const r = /* @__PURE__ */ new Map([[e, 0]]), o = [e];
  for (let l = 0; l < o.length; l++)
    for (const i of n.get(o[l]) ?? [])
      r.has(i) || (r.set(i, r.get(o[l]) + 1), o.push(i));
  return r;
}
function Am(e, t) {
  if (!e) return /* @__PURE__ */ new Set();
  const n = /* @__PURE__ */ new Set([e]);
  for (const { source: r, target: o } of t)
    r === e && n.add(o), o === e && n.add(r);
  return n;
}
const Um = 8;
function Bm(e, t = Um) {
  return { shown: e.slice(0, t), more: Math.max(0, e.length - t) };
}
const Hm = 60, Vm = 0.08;
function Wm(e) {
  const { nodes: t, camera: n, hovered: r, neighbours: o, detail: l, cap: i = Hm } = e;
  if (t.length === 0) return { labels: [], nearest: 0, radius: 0 };
  const s = { x: 0, y: 0, z: 0 };
  for (const w of t)
    s.x += w.x / t.length, s.y += w.y / t.length, s.z += w.z / t.length;
  let u = 0, a = 1 / 0;
  const d = t.map((w) => {
    u = Math.max(u, Math.hypot(w.x - s.x, w.y - s.y, w.z - s.z));
    const f = Math.hypot(w.x - n.x, w.y - n.y, w.z - n.z);
    return a = Math.min(a, f), f;
  }), g = Math.max(1.5 * u, 1), y = (w) => Math.max(0, Math.min(1, 1 - (w - a) / g)), x = (w) => w.id === r || l.has(w.id) ? 0 : o.has(w.id) ? 1 : 2, v = t.map((w, f) => ({ n: w, d: d[f], r: x(w) })).sort((w, f) => w.r - f.r || w.d - f.d), m = [];
  for (const { n: w, d: f, r: c } of v) {
    if (m.length >= i) break;
    const h = c === 0 ? 1 : y(f);
    if (c === 2 && h < Vm) break;
    m.push({ id: w.id, opacity: c === 1 ? Math.max(h, 0.5) : h, detail: w.id === r || l.has(w.id) });
  }
  return { labels: m, nearest: a, radius: u };
}
function Gm(e, t) {
  return { near: Math.max(e, 1), far: Math.max(e, 1) + Math.max(2.5 * t, 50) };
}
function Qm(e, t, n, r) {
  let o = Math.atan2(r - t, n - e) * 180 / Math.PI;
  return o > 90 && (o -= 180), o < -90 && (o += 180), o;
}
function Km(e, t) {
  const n = e.trim().toLowerCase();
  if (!n) return;
  const r = (o) => o.name.toLowerCase();
  return t.find((o) => r(o) === n) ?? t.find((o) => r(o).startsWith(n)) ?? t.find((o) => r(o).includes(n));
}
const Ym = 0, Xm = 2;
function Zm(e) {
  const t = e;
  t.enableZoom = !0, t.zoomToCursor = !0, t.zoomSpeed = 1.2, t.touches = { ONE: Ym, TWO: Xm };
}
function Xl(e, t, n) {
  if (!t) return !1;
  const r = t.get(e);
  return r === void 0 || r > n;
}
const Jm = [1, 2, 3, 4], qm = 2, gd = "boothby.networkDimension";
function bm(e = globalThis.localStorage) {
  try {
    return (e == null ? void 0 : e.getItem(gd)) === "3d" ? "3d" : "2d";
  } catch {
    return "2d";
  }
}
function eg(e, t = globalThis.localStorage) {
  try {
    t == null || t.setItem(gd, e);
  } catch {
  }
}
function tg(e = globalThis.document) {
  if (typeof globalThis.WebGLRenderingContext > "u") return !1;
  try {
    const t = e == null ? void 0 : e.createElement("canvas");
    return !!(t != null && t.getContext("webgl2") || t != null && t.getContext("webgl"));
  } catch {
    return !1;
  }
}
const ng = 280, rg = 1500, og = 5, Ea = () => getComputedStyle(document.documentElement).getPropertyValue("--bg").trim() || "#ffffff", lg = (e, t) => {
  const n = parseInt(e.slice(1), 16);
  return `rgba(${n >> 16 & 255},${n >> 8 & 255},${n & 255},${t})`;
};
function ig({
  state: e,
  keyName: t,
  canExpand: n,
  busy: r,
  exportName: o,
  onToggle: l,
  onMessage: i
}) {
  const s = j.useRef(null), u = j.useRef(null), a = j.useRef(), d = j.useRef(/* @__PURE__ */ new Map()), [g, y] = j.useState(!1), [x, v] = j.useState(), [m, w] = j.useState(null), [f, c] = j.useState(null), [h, k] = j.useState(null), [E, _] = j.useState(null), [z, P] = j.useState(""), [F, R] = j.useState(!1), b = j.useRef(null), Se = j.useRef(), [Ee, it] = j.useState(qm), Ke = j.useRef(), Ie = j.useRef({ onToggle: l, busy: r });
  Ie.current = { onToggle: l, busy: r };
  const Q = j.useMemo(() => Fm(e, n), [e, n]), N = j.useMemo(() => f ? Dm(f, Q.links) : null, [f, Q]), I = j.useMemo(() => Am(m, Q.links), [m, Q]), $ = j.useMemo(() => new Set([f, E].filter((L) => !!L)), [f, E]), K = j.useRef({ hovered: m, neighbours: I, detail: $, hoverLink: h });
  K.current = { hovered: m, neighbours: I, detail: $, hoverLink: h };
  const J = (L) => {
    const D = a.current;
    if (!D || L.x === void 0) return;
    const W = 1 + 120 / (Math.hypot(L.x, L.y ?? 0, L.z ?? 0) || 1);
    D.cameraPosition({ x: L.x * W, y: (L.y ?? 0) * W, z: (L.z ?? 0) * W }, { x: L.x, y: L.y ?? 0, z: L.z ?? 0 }, 900);
  }, Oe = (L) => {
    c(L);
    const D = d.current.get(L);
    D && J(D);
  };
  j.useEffect(() => {
    let L = !0, D;
    return import("./3d-force-graph-DlZeB9JW.js").then(({ default: B }) => {
      !L || !s.current || (D = new B(s.current, {
        controlType: "orbit",
        // Kept, so Export PNG can read the picture back.
        rendererConfig: { preserveDrawingBuffer: !0, antialias: !0, alpha: !0 }
      }), Zm(D.controls()), import("./three.module-UXXxHMEP.js").then((W) => W.dl).then(({ Fog: W }) => {
        if (!L || !D) return;
        const ue = new W(Ea(), 1, 2e3);
        Se.current = ue, D.scene().fog = ue;
      }), D.backgroundColor("rgba(0,0,0,0)").width(s.current.clientWidth || 800).height(s.current.clientHeight || 500).nodeId("id").nodeLabel(() => "").linkLabel(() => "").linkOpacity(0.35).linkHoverPrecision(4).onLinkHover((W) => k(W ?? null)).onNodeHover((W) => w(W ? W.id : null)).onNodeClick((W) => {
        const ue = W;
        if (Ke.current) {
          clearTimeout(Ke.current), Ke.current = void 0, Oe(ue.id);
          return;
        }
        Ke.current = setTimeout(() => {
          Ke.current = void 0, window.location.assign(Re.item(ue.name));
        }, ng);
      }).onNodeRightClick((W) => {
        Ie.current.busy || Ie.current.onToggle(W.name);
      }), a.current = D, y(!0));
    }).catch((B) => L && v(`The 3D view couldn’t load: ${B}`)), () => {
      L = !1, clearTimeout(Ke.current), D == null || D._destructor(), a.current = void 0;
    };
  }, []), j.useEffect(() => {
    const L = s.current;
    if (!g || !L || typeof ResizeObserver > "u") return;
    const D = new ResizeObserver(() => {
      var B;
      return (B = a.current) == null ? void 0 : B.width(L.clientWidth).height(L.clientHeight);
    });
    return D.observe(L), () => D.disconnect();
  }, [g]), j.useEffect(() => {
    const L = a.current;
    if (!g || !L) return;
    const D = d.current, B = /* @__PURE__ */ new Map(), W = (ee) => {
      var _t;
      for (const Fe of Q.links) {
        const ge = Fe.source === ee ? Fe.target : Fe.target === ee ? Fe.source : null;
        if (ge && ((_t = D.get(ge)) == null ? void 0 : _t.x) !== void 0) return D.get(ge);
      }
    };
    for (const ee of Q.nodes) {
      const _t = D.get(ee.id);
      if (_t)
        B.set(ee.id, Object.assign(_t, ee));
      else {
        const Fe = W(ee.id), ge = () => (Math.random() - 0.5) * 20;
        B.set(ee.id, Fe ? { ...ee, x: Fe.x + ge(), y: (Fe.y ?? 0) + ge(), z: (Fe.z ?? 0) + ge() } : { ...ee });
      }
    }
    d.current = B;
    const ue = Q.nodes.length > 1e3;
    L.nodeResolution(ue ? 6 : 12).nodeVal((ee) => ee.isStart ? 4 : ee.expandable ? 2 : 1).graphData({ nodes: [...B.values()], links: Q.links.map((ee) => ({ ...ee })) });
  }, [g, Q]), j.useEffect(() => {
    const L = a.current;
    !g || !L || L.nodeColor((D) => {
      const B = D;
      return Xl(B.id, N, Ee) ? lg(B.colour, 0.12) : B.colour;
    }).linkColor((D) => {
      const B = D, W = (ee) => typeof ee == "string" ? ee : ee.id;
      return Xl(W(B.source), N, Ee) || Xl(W(B.target), N, Ee) ? "rgba(140,140,140,0.08)" : B === h ? "#d99a00" : "#8a8a8a";
    }).linkWidth((D) => D === h ? 2 : 0.5);
  }, [g, N, Ee, Q, h]), j.useEffect(() => {
    if (!f) return;
    const L = (D) => D.key === "Escape" && c(null);
    return window.addEventListener("keydown", L), () => window.removeEventListener("keydown", L);
  }, [f]), j.useEffect(() => {
    if (!E) return;
    const L = (D) => D.key === "Escape" && _(null);
    return window.addEventListener("keydown", L), () => window.removeEventListener("keydown", L);
  }, [E]), j.useEffect(() => {
    const L = a.current, D = u.current;
    if (!g || !L || !D) return;
    const B = /* @__PURE__ */ new Map();
    let W = 0, ue = 0, ee = [];
    const _t = (ge, an) => {
      const Ye = d.current.get(ge), Xe = document.createElement("div");
      Xe.className = "net3d-label", Xe.dataset.id = ge;
      const cn = document.createElement("strong");
      if (cn.className = "net3d-name", cn.textContent = (Ye == null ? void 0 : Ye.name) ?? ge, Xe.append(cn), an && Ye && Ye.values.length > 0) {
        const { shown: Nt, more: Ne } = Bm(Ye.values), re = document.createElement("ul");
        re.className = "net3d-bullets";
        for (const he of Nt) re.append(Object.assign(document.createElement("li"), { textContent: he }));
        Ne > 0 && re.append(Object.assign(document.createElement("li"), { textContent: `+${Ne.toLocaleString()} more`, className: "muted" })), Xe.append(re);
      }
      return Xe.dataset.detail = an ? "true" : "false", Xe;
    }, Fe = () => {
      const ge = K.current, an = [...d.current.values()].filter((re) => re.x !== void 0), Ye = L.camera().position, Xe = { x: Number(Ye.x) || 0, y: Number(Ye.y) || 0, z: Number(Ye.z) || 0 }, cn = an.length > rg ? og : 1;
      if (ue++ % cn === 0) {
        const re = Wm({
          nodes: an.map((Y) => ({ id: Y.id, x: Y.x, y: Y.y ?? 0, z: Y.z ?? 0 })),
          camera: Xe,
          hovered: ge.hovered,
          neighbours: ge.neighbours,
          detail: ge.detail
        });
        if (ee = re.labels, Se.current) {
          const { near: Y, far: Ce } = Gm(re.nearest, re.radius);
          Se.current.near = Y, Se.current.far = Ce;
        }
        const he = new Map(ee.map((Y) => [Y.id, Y]));
        for (const [Y, Ce] of B)
          (!he.has(Y) || Ce.dataset.detail === "true" !== he.get(Y).detail) && (Ce.remove(), B.delete(Y));
        for (const Y of ee)
          if (!B.has(Y.id)) {
            const Ce = _t(Y.id, Y.detail);
            B.set(Y.id, Ce), D.append(Ce);
          }
      }
      for (const re of ee) {
        const he = d.current.get(re.id), Y = B.get(re.id);
        if (!Y || (he == null ? void 0 : he.x) === void 0) continue;
        const Ce = L.graph2ScreenCoords(he.x, he.y ?? 0, he.z ?? 0);
        Y.style.transform = `translate(${Math.round(Ce.x)}px, ${Math.round(Ce.y)}px)`, Y.style.opacity = String(Math.round(re.opacity * 100) / 100), Y.style.zIndex = re.detail ? "2" : "1";
      }
      const Nt = b.current, Ne = ge.hoverLink;
      if (Nt) {
        const re = Ne && d.current.get(typeof Ne.source == "string" ? Ne.source : Ne.source.id), he = Ne && d.current.get(typeof Ne.target == "string" ? Ne.target : Ne.target.id);
        if ((re == null ? void 0 : re.x) !== void 0 && (he == null ? void 0 : he.x) !== void 0) {
          const Y = L.graph2ScreenCoords(re.x, re.y ?? 0, re.z ?? 0), Ce = L.graph2ScreenCoords(he.x, he.y ?? 0, he.z ?? 0);
          Nt.hidden = !1, Nt.style.transform = `translate(${Math.round((Y.x + Ce.x) / 2)}px, ${Math.round((Y.y + Ce.y) / 2)}px) translate(-50%, -50%) rotate(${Qm(Y.x, Y.y, Ce.x, Ce.y).toFixed(1)}deg)`;
        } else
          Nt.hidden = !0;
      }
      W = requestAnimationFrame(Fe);
    };
    return Fe(), () => {
      cancelAnimationFrame(W), D.replaceChildren();
    };
  }, [g]), j.useEffect(() => {
    var W;
    if (!g) return;
    const L = () => {
      var ue;
      return (ue = Se.current) == null ? void 0 : ue.color.set(Ea());
    }, D = new MutationObserver(L);
    D.observe(document.documentElement, { attributes: !0, attributeFilter: ["data-theme", "class"] });
    const B = typeof matchMedia == "function" ? matchMedia("(prefers-color-scheme: dark)") : void 0;
    return (W = B == null ? void 0 : B.addEventListener) == null || W.call(B, "change", L), () => {
      var ue;
      D.disconnect(), (ue = B == null ? void 0 : B.removeEventListener) == null || ue.call(B, "change", L);
    };
  }, [g]);
  const A = (L) => {
    L.preventDefault();
    const D = Km(z, [...d.current.values()]);
    R(!D && z.trim() !== ""), D && (_(D.id), J(D));
  }, X = () => {
    var L;
    c(null), _(null), (L = a.current) == null || L.zoomToFit(600, 40);
  }, Z = async () => {
    var L;
    v(void 0);
    try {
      const D = await qs(o, [{ name: "PNG image", extensions: ["png"] }]), B = (L = a.current) == null ? void 0 : L.renderer().domElement;
      if (!D || !B) return;
      const W = await new Promise((ue) => B.toBlob(ue, "image/png"));
      if (!W) throw new Error("The picture couldn’t be made");
      await be.saveFile(D, new Uint8Array(await W.arrayBuffer())), i(Zs("the current view", D, Js()));
    } catch (D) {
      v(String(D));
    }
  }, ie = f ?? m ?? e.start;
  return /* @__PURE__ */ p.jsxs(p.Fragment, { children: [
    /* @__PURE__ */ p.jsxs("div", { className: "net3d-toolbar", children: [
      /* @__PURE__ */ p.jsx("button", { onClick: X, disabled: !g, children: "Reset view" }),
      /* @__PURE__ */ p.jsx("button", { onClick: () => Oe(ie), disabled: !g, title: "Fly to a node and dim what is far from it (or double-click a node)", children: "Focus" }),
      /* @__PURE__ */ p.jsxs("label", { children: [
        "Focus depth",
        " ",
        /* @__PURE__ */ p.jsx("select", { value: Ee, onChange: (L) => it(Number(L.target.value)), children: Jm.map((L) => /* @__PURE__ */ p.jsx("option", { value: L, children: L }, L)) })
      ] }),
      /* @__PURE__ */ p.jsxs("form", { onSubmit: A, className: "net3d-find", role: "search", children: [
        /* @__PURE__ */ p.jsx(
          "input",
          {
            type: "search",
            "aria-label": "Find a node",
            placeholder: "Find a node…",
            value: z,
            onChange: (L) => {
              P(L.target.value), R(!1);
            }
          }
        ),
        /* @__PURE__ */ p.jsx("button", { type: "submit", disabled: !g, children: "Find" }),
        F && /* @__PURE__ */ p.jsx("span", { className: "muted small", role: "status", children: "Not on screen" })
      ] }),
      f && /* @__PURE__ */ p.jsx("button", { onClick: () => c(null), title: "Or press Escape", children: "Leave focus" }),
      /* @__PURE__ */ p.jsx("span", { className: "net-actions", children: /* @__PURE__ */ p.jsx("button", { onClick: Z, disabled: !g, children: "Export PNG" }) })
    ] }),
    /* @__PURE__ */ p.jsx(pm, { error: x }),
    /* @__PURE__ */ p.jsxs("div", { className: "graph-frame net3d-frame", children: [
      /* @__PURE__ */ p.jsx("div", { ref: s, className: "net3d-canvas", role: "group", "aria-label": `3D network of “${qe(t)}”` }),
      /* @__PURE__ */ p.jsx("div", { ref: u, className: "net3d-labels", "aria-hidden": "true" }),
      /* @__PURE__ */ p.jsx("div", { ref: b, className: "net3d-linklabel", hidden: !0, children: h && /* @__PURE__ */ p.jsxs(p.Fragment, { children: [
        /* @__PURE__ */ p.jsx("strong", { children: qe(t) }),
        /* @__PURE__ */ p.jsxs("span", { className: "muted small", children: [
          " ",
          h.shared.join(", ")
        ] })
      ] }) }),
      !g && !x && /* @__PURE__ */ p.jsx("p", { className: "net3d-loading muted", children: "Loading the 3D view…" }),
      Q.legend.length > 0 && /* @__PURE__ */ p.jsx("ul", { className: "net3d-legend small", "aria-label": "Categories", children: Q.legend.map((L) => /* @__PURE__ */ p.jsxs("li", { children: [
        /* @__PURE__ */ p.jsx("span", { className: "net3d-swatch", style: { background: L.colour } }),
        " ",
        L.label,
        " ",
        /* @__PURE__ */ p.jsx("span", { className: "muted", children: L.count.toLocaleString() })
      ] }, L.label)) })
    ] })
  ] });
}
const Xi = 12, Wn = 8, bs = 22, yd = 18, sg = 7.2, ug = 8, eu = 110, ag = 34, cg = 22, Gr = (e, t = ag) => e.length > t ? e.slice(0, t - 1) + "…" : e;
function Ca(e) {
  const t = Gr(e.name).length * ug + cg, n = Math.max(t, ...e.values.map((r) => Gr(r.value).length * sg));
  return {
    w: Math.round(Math.max(eu, n + Xi * 2)),
    h: Wn * 2 + bs + e.values.length * yd
  };
}
function tl(e, t, n) {
  const r = 180 + n * 6, o = 2 * Math.PI * t / Math.max(n, 1) + 0.3;
  return { x: e.x + r * Math.cos(o), y: e.y + r * Math.sin(o) };
}
function Ma(e, t, n, r) {
  const o = Math.max(Math.abs(e) - (n.w + r.w) / 2, 0), l = Math.max(Math.abs(t) - (n.h + r.h) / 2, 0);
  return Math.hypot(o, l);
}
function _r(e, t, n, r = /* @__PURE__ */ new Set(), o = e.size > 150 ? 80 : 250, l = 110) {
  const i = [...e.keys()], s = i.map((m) => ({ ...e.get(m) })), u = i.map((m) => t.get(m) ?? { w: eu, h: Wn * 2 + bs }), a = new Map(i.map((m, w) => [m, w])), d = i.map((m) => r.has(m)), g = n.map(([m, w, f = 1]) => [a.get(m), a.get(w), f]).filter((m) => m[0] !== void 0 && m[1] !== void 0), y = i.length, x = new Array(y).fill(0);
  for (const [m, w] of g)
    x[m]++, x[w]++;
  const v = {
    x: s.reduce((m, w) => m + w.x, 0) / Math.max(y, 1),
    y: s.reduce((m, w) => m + w.y, 0) / Math.max(y, 1)
  };
  for (let m = 0; m < o; m++) {
    const w = 40 * (1 - m / o) + 1, f = new Array(y).fill(0), c = new Array(y).fill(0);
    for (let h = 0; h < y; h++)
      for (let k = h + 1; k < y; k++) {
        let E = s[h].x - s[k].x, _ = s[h].y - s[k].y, z = Math.hypot(E, _);
        z < 0.01 && (E = Math.cos(h + k), _ = Math.sin(h + k), z = 1);
        const P = Ma(E, _, u[h], u[k]), F = 3 * l, R = l * l / Math.max(P, 6) * (P > F ? F / P : 1) + (P === 0 ? l : 0);
        f[h] += E / z * R, c[h] += _ / z * R, f[k] -= E / z * R, c[k] -= _ / z * R;
      }
    for (const [h, k, E] of g) {
      const _ = s[h].x - s[k].x, z = s[h].y - s[k].y, P = Math.max(Math.hypot(_, z), 0.01), F = Ma(_, z, u[h], u[k]), R = F * F / l * Math.sqrt(E) / Math.sqrt((x[h] + x[k]) / 2);
      f[h] -= _ / P * R, c[h] -= z / P * R, f[k] += _ / P * R, c[k] += z / P * R;
    }
    for (let h = 0; h < y; h++) {
      if (d[h]) continue;
      f[h] += (v.x - s[h].x) * 0.15, c[h] += (v.y - s[h].y) * 0.15;
      const k = Math.hypot(f[h], c[h]);
      if (k > 0) {
        const E = Math.min(k, w);
        s[h].x += f[h] / k * E, s[h].y += c[h] / k * E;
      }
    }
  }
  return vd(s, u, d), new Map(i.map((m, w) => [m, s[w]]));
}
function fg(e, t, n = /* @__PURE__ */ new Set(), r = 16) {
  const o = [...e.keys()], l = o.map((i) => ({ ...e.get(i) }));
  return vd(l, o.map((i) => t.get(i) ?? { w: eu, h: Wn * 2 + bs }), o.map((i) => n.has(i)), r), new Map(o.map((i, s) => [i, l[s]]));
}
function vd(e, t, n, r = 16) {
  for (let o = 0; o < 300; o++) {
    let l = !1;
    for (let i = 0; i < e.length; i++)
      for (let s = i + 1; s < e.length; s++) {
        if (n[i] && n[s]) continue;
        const u = (t[i].w + t[s].w) / 2 + r - Math.abs(e[i].x - e[s].x), a = (t[i].h + t[s].h) / 2 + r - Math.abs(e[i].y - e[s].y);
        if (u <= 0 || a <= 0) continue;
        l = !0;
        const d = u < a, g = d ? u : a, y = d ? Math.sign(e[i].x - e[s].x) || 1 : Math.sign(e[i].y - e[s].y) || 1, x = n[i] ? 0 : n[s] ? 1 : 0.5, v = 1 - x;
        d ? (e[i].x += y * g * x, e[s].x -= y * g * v) : (e[i].y += y * g * x, e[s].y -= y * g * v);
      }
    if (!l) return;
  }
}
function ar(e, t, n = 0) {
  let r = 1 / 0, o = 1 / 0, l = -1 / 0, i = -1 / 0;
  for (const [s, u] of e) {
    const a = t.get(s);
    a && (r = Math.min(r, u.x - a.w / 2), o = Math.min(o, u.y - a.h / 2), l = Math.max(l, u.x + a.w / 2), i = Math.max(i, u.y + a.h / 2));
  }
  return r === 1 / 0 ? { x: 0, y: 0, w: 0, h: 0 } : { x: r - n, y: o - n, w: l - r + n * 2, h: i - o + n * 2 };
}
function ja(e, t, n, r) {
  const o = vl(e.k * t), l = o / e.k;
  return { k: o, x: n - (n - e.x) * l, y: r - (r - e.y) * l };
}
function Zl(e, t, n) {
  if (e.w <= 0 || e.h <= 0 || t <= 0 || n <= 0) return { x: t / 2, y: n / 2, k: 1 };
  const r = vl(Math.min(t / e.w, n / e.h, qf));
  return { k: r, x: t / 2 - (e.x + e.w / 2) * r, y: n / 2 - (e.y + e.h / 2) * r };
}
function dg(e) {
  const t = Math.max(0, Math.min(1, e));
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}
function pg(e, t, n, r) {
  const o = /* @__PURE__ */ new Map();
  for (const [l, i] of t) {
    const s = e.get(l) ?? r ?? i;
    o.set(l, { x: s.x + (i.x - s.x) * n, y: s.y + (i.y - s.y) * n });
  }
  return o;
}
const wd = [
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
], hg = (e) => wd.some((t) => t.name === e);
function mg(e, t) {
  if (t.ids.length === 0) return { positions: /* @__PURE__ */ new Map(), groups: [] };
  const n = new yg(t);
  let r = [], o;
  switch (e) {
    case "organic":
      o = kg(t, n);
      break;
    case "layers":
      o = xg(t, n);
      break;
    case "radial":
      o = kd(t, n);
      break;
    case "circle":
      o = Eg(t, n);
      break;
    case "grid":
      o = Cg(t, n);
      break;
    case "groups":
      ({ positions: o, groups: r } = _g(t, n));
      break;
  }
  return { positions: gg(o, t), groups: r };
}
function gg(e, t) {
  const { anchor: n, current: r, pinned: o } = t, l = n ? r.get(n) : void 0, i = n ? e.get(n) : void 0;
  if (l && i && !o.has(n)) {
    const u = l.x - i.x, a = l.y - i.y;
    for (const [d, g] of e) e.set(d, { x: g.x + u, y: g.y + a });
  }
  const s = new Set(l && i ? [n] : []);
  for (const u of o) {
    const a = r.get(u);
    a && e.has(u) && (e.set(u, a), s.add(u));
  }
  return fg(e, t.sizes, s);
}
class yg {
  constructor(t) {
    zt(this, "ids");
    zt(this, "start");
    zt(this, "sizes");
    /** Each box's neighbours, strongest link first (then in order of appearance). */
    zt(this, "adj", /* @__PURE__ */ new Map());
    zt(this, "order", /* @__PURE__ */ new Map());
    zt(this, "weighted");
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
        s.sort((a, d) => d.w - a.w || r(a.id) - r(d.id) || this.order.get(a.id) - this.order.get(d.id));
        const u = s[0].id;
        n.add(u), t.push(u), l.push(u);
      }
    }
    return t;
  }
}
const vg = 80, wg = 26, Jl = 28;
function _a(e, t) {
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
function Na(e, t, n) {
  const r = new Map(t.map((s, u) => [s, u])), o = [], l = [];
  e.forEach((s, u) => {
    let a = 0, d = 0;
    for (const g of n.adj.get(s)) {
      const y = r.get(g.id);
      y !== void 0 && (a += y * g.w, d += g.w);
    }
    d > 0 && (o.push({ id: s, key: a / d + u * 1e-6 }), l.push(u));
  }), o.sort((s, u) => s.key - u.key);
  const i = [...e];
  return l.forEach((s, u) => i[s] = o[u].id), i;
}
function xd(e) {
  let t = e.bfsLayers(), n = t.map((o) => [...o]), r = _a(n, e);
  for (let o = 0; o < 12 && r > 0; o++) {
    for (let i = 1; i < t.length; i++) t[i] = Na(t[i], t[i - 1], e);
    for (let i = t.length - 2; i >= 0; i--) t[i] = Na(t[i], t[i + 1], e);
    const l = _a(t, e);
    l < r && (n = t.map((i) => [...i]), r = l);
  }
  return n;
}
function Zi(e, t, n) {
  const r = e.length, o = (u) => (e[u - 1] + e[u]) / 2 + n, l = [...t];
  for (let u = 1; u < r; u++) l[u] = Math.max(t[u], l[u - 1] + o(u));
  const i = [...t];
  for (let u = r - 2; u >= 0; u--) i[u] = Math.min(t[u], i[u + 1] - o(u + 1));
  const s = l.map((u, a) => (u + i[a]) / 2);
  for (let u = 1; u < r; u++) s[u] = Math.max(s[u], s[u - 1] + o(u));
  return s;
}
function xg(e, t) {
  const n = xd(t), r = Math.max(5, Math.ceil(Math.sqrt(t.ids.length) * 1.6)), o = [];
  n.forEach((u, a) => {
    const d = Math.ceil(u.length / r);
    for (let g = 0; g < d; g++) {
      const y = u.map((x, v) => v).filter((x) => x % d === g);
      o.push({ ids: y.map((x) => u[x]), layer: a, order: y.map((x) => x / d) });
    }
  });
  const l = /* @__PURE__ */ new Map();
  let i = 0;
  o.forEach((u, a) => {
    const d = Math.max(...u.ids.map((m) => t.size(m).h));
    a > 0 && (i += o[a - 1].layer === u.layer ? wg : vg);
    const g = u.ids.map((m) => t.size(m).w), y = g.reduce((m, w) => m + w, 0) / g.length + Jl, x = n[u.layer].length / Math.ceil(n[u.layer].length / r), v = Zi(g, u.order.map((m) => (m - (x - 1) / 2) * y), Jl);
    u.ids.forEach((m, w) => l.set(m, { x: v[w], y: i + d / 2 })), i += d;
  });
  const s = /* @__PURE__ */ new Map();
  n.forEach((u, a) => u.forEach((d) => s.set(d, a)));
  for (let u = 0; u < 4; u++) {
    const a = u % 2 === 0 ? o : [...o].reverse();
    for (const d of a) {
      const g = u % 2 === 0 ? d.layer - 1 : d.layer + 1, y = d.ids.map((v) => {
        let m = 0, w = 0;
        for (const f of t.adj.get(v))
          s.get(f.id) === g && (m += l.get(f.id).x * f.w, w += f.w);
        return w > 0 ? m / w : l.get(v).x;
      }), x = Zi(d.ids.map((v) => t.size(v).w), y, Jl);
      d.ids.forEach((v, m) => l.set(v, { x: x[m], y: l.get(v).y }));
    }
  }
  return l;
}
const zo = (e) => 0.65 * e.w + 0.35 * e.h + 26, za = (e) => Math.hypot(e.w, e.h) / 2 * 0.8;
function kd(e, t) {
  const n = xd(t), r = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map();
  n.forEach((m, w) => m.forEach((f, c) => (r.set(f, w), o.set(f, c))));
  const l = new Map(t.ids.map((m) => [m, []])), i = [];
  for (const m of n)
    for (const w of m) {
      const f = t.adj.get(w).filter((c) => r.get(c.id) === r.get(w) - 1);
      f.sort((c, h) => h.w - c.w || o.get(c.id) - o.get(h.id)), f.length > 0 ? l.get(f[0].id).push(w) : i.push(w);
    }
  for (const m of l.values()) m.sort((w, f) => o.get(w) - o.get(f));
  const s = [];
  n.forEach((m, w) => {
    if (w === 0 && m.length === 1) return void s.push(0);
    const f = Math.max(...m.map((k) => za(t.size(k)))), c = w === 0 ? 0 : Math.max(...n[w - 1].map((k) => za(t.size(k)))), h = m.reduce((k, E) => k + zo(t.size(E)), 0) / (2 * Math.PI);
    s.push(Math.max((s[w - 1] ?? 0) + c + f + 30, h));
  });
  const u = /* @__PURE__ */ new Map(), a = (m) => {
    const w = r.get(m), f = [];
    f[w] = s[w] > 0 ? zo(t.size(m)) / s[w] : 0;
    for (const c of l.get(m))
      a(c).forEach((h, k) => f[k] = (f[k] ?? 0) + (h ?? 0));
    return u.set(m, Math.max(1e-6, ...f.filter((c) => c !== void 0))), f;
  };
  i.forEach(a);
  const d = /* @__PURE__ */ new Map(), g = (m, w, f) => {
    d.set(m, (w + f) / 2);
    const c = l.get(m), h = c.reduce((E, _) => E + u.get(_), 0);
    let k = w;
    for (const E of c) {
      const _ = (f - w) * u.get(E) / h;
      g(E, k, k + _), k += _;
    }
  }, y = i.reduce((m, w) => m + u.get(w), 0);
  let x = -Math.PI / 2;
  for (const m of i) {
    const w = 2 * Math.PI * u.get(m) / y;
    g(m, x, x + w), x += w;
  }
  const v = /* @__PURE__ */ new Map();
  return n.forEach((m, w) => {
    const f = s[w];
    if (f === 0) return void v.set(m[0], { x: 0, y: 0 });
    const c = [...m].sort((F, R) => d.get(F) - d.get(R)), h = c.map((F) => d.get(F));
    let k = 0, E = -1;
    h.forEach((F, R) => {
      const b = R + 1 < h.length ? h[R + 1] : h[0] + 2 * Math.PI;
      b - F > E && (E = b - F, k = (R + 1) % h.length);
    });
    const _ = [...c.slice(k), ...c.slice(0, k)], z = _.map((F, R) => d.get(F) + (R >= c.length - k ? 2 * Math.PI : 0)), P = Zi(_.map((F) => zo(t.size(F)) / f), z, 0);
    _.forEach((F, R) => v.set(F, { x: f * Math.cos(P[R]), y: f * Math.sin(P[R]) }));
  }), v;
}
function kg(e, t) {
  const { current: n, anchor: r, pinned: o } = e, l = r ? n.get(r) : void 0;
  if (l && t.ids.some((s) => s !== r && n.has(s))) {
    const s = t.ids.filter((a) => !n.has(a)), u = new Map(t.ids.map((a) => [a, n.get(a) ?? tl(l, s.indexOf(a), s.length)]));
    return _r(u, t.sizes, t.weighted, /* @__PURE__ */ new Set([...o, r]));
  }
  if (l && t.ids.length > 1) {
    const s = new Map(t.ids.map((u, a) => [u, u === r ? l : tl(l, a - 1, t.ids.length - 1)]));
    return _r(s, t.sizes, t.weighted, /* @__PURE__ */ new Set([...o, r]));
  }
  const i = kd(e, t);
  for (const s of o) n.has(s) && i.set(s, n.get(s));
  return _r(i, t.sizes, t.weighted, o, t.ids.length > 150 ? 100 : 300);
}
const ql = (e, t, n) => Math.min(Math.abs(e - t), n - Math.abs(e - t));
function Sg(e) {
  const t = e.walk(), n = t.length;
  if (n < 4) return t;
  const r = new Map(t.map((l, i) => [l, i])), o = (l) => e.adj.get(l).reduce((i, s) => i + s.w * ql(r.get(l), r.get(s.id), n) ** 2, 0);
  for (let l = 0; l < 40; l++) {
    let i = !1;
    for (let s = 1; s < n; s++) {
      const u = (s + 1) % n;
      if (u === 0) continue;
      const a = t[s], d = t[u], g = o(a) + o(d) - 2 * e.weight(a, d) * ql(s, u, n) ** 2;
      r.set(a, u), r.set(d, s), o(a) + o(d) - 2 * e.weight(a, d) * ql(s, u, n) ** 2 < g - 1e-9 ? (t[s] = d, t[u] = a, i = !0) : (r.set(a, s), r.set(d, u));
    }
    if (!i) break;
  }
  return t;
}
function Eg(e, t) {
  const n = Sg(t);
  if (n.length === 1) return /* @__PURE__ */ new Map([[n[0], { x: 0, y: 0 }]]);
  const r = n.map((u) => zo(t.size(u))), o = r.reduce((u, a) => u + a, 0), l = Math.max(140, o / (2 * Math.PI)), i = /* @__PURE__ */ new Map();
  let s = 0;
  return n.forEach((u, a) => {
    const d = -Math.PI / 2 + (s + r[a] / 2 - r[0] / 2) / o * 2 * Math.PI;
    i.set(u, { x: l * Math.cos(d), y: l * Math.sin(d) }), s += r[a];
  }), i;
}
const Pa = 36, La = 40;
function Cg(e, t) {
  const n = t.walk(), r = n.length, o = n.reduce((x, v) => x + t.size(v).w, 0) / r + Pa, l = n.reduce((x, v) => x + t.size(v).h, 0) / r + La, i = Math.min(r, Math.max(1, Math.round(Math.sqrt(r * 1.6 * l / o)))), s = Math.ceil(r / i), u = n.map((x, v) => {
    const m = Math.floor(v / i), w = m % 2 === 0 ? v % i : i - 1 - v % i;
    return { id: x, r: m, c: w };
  }), a = new Array(i).fill(0), d = new Array(s).fill(0);
  for (const { id: x, r: v, c: m } of u)
    a[m] = Math.max(a[m], t.size(x).w), d[v] = Math.max(d[v], t.size(x).h);
  const g = [];
  a.reduce((x, v, m) => (g[m] = x + v / 2, x + v + Pa), 0);
  const y = [];
  return d.reduce((x, v, m) => (y[m] = x + v / 2, x + v + La), 0), new Map(u.map(({ id: x, r: v, c: m }) => [x, { x: g[m], y: y[v] }]));
}
function Mg(e, t) {
  const n = new Map(e.map((s, u) => [s, u])), r = e.map(() => /* @__PURE__ */ new Map());
  let o = 0;
  for (const s of t) {
    const u = n.get(s.a), a = n.get(s.b);
    if (u === void 0 || a === void 0 || u === a) continue;
    const d = Math.max(1, s.shared.length);
    r[u].set(a, (r[u].get(a) ?? 0) + d), r[a].set(u, (r[a].get(u) ?? 0) + d), o += d;
  }
  const l = e.map((s, u) => u);
  if (o > 0) {
    const s = 2 * o, u = r.map((d) => [...d.values()].reduce((g, y) => g + y, 0)), a = [...u];
    for (let d = 0; d < 30; d++) {
      let g = !1;
      for (let y = 0; y < e.length; y++) {
        const x = l[y];
        a[x] -= u[y];
        const v = /* @__PURE__ */ new Map();
        for (const [f, c] of r[y]) v.set(l[f], (v.get(l[f]) ?? 0) + c);
        let m = x, w = (v.get(x) ?? 0) - a[x] * u[y] / s;
        for (const [f, c] of v) {
          const h = c - a[f] * u[y] / s;
          h > w + 1e-9 && (m = f, w = h);
        }
        a[m] += u[y], m !== x && (l[y] = m, g = !0);
      }
      if (!g) break;
    }
  }
  const i = /* @__PURE__ */ new Map();
  return e.forEach((s, u) => {
    i.has(l[u]) || i.set(l[u], []), i.get(l[u]).push(s);
  }), [...i.values()];
}
function jg(e, t) {
  const n = new Set(e), r = /* @__PURE__ */ new Map();
  for (const o of t)
    if (!(!n.has(o.a) || !n.has(o.b)))
      for (const l of o.shared) {
        const i = l.toLowerCase(), s = r.get(i) ?? { value: l, n: 0 };
        s.n++, r.set(i, s);
      }
  return [...r.values()].sort((o, l) => l.n - o.n || o.value.localeCompare(l.value)).slice(0, 2).map((o) => o.value).join(" · ");
}
const Ji = 16, mr = 18;
function _g(e, t) {
  const n = Mg(t.ids, e.edges);
  n.sort((v, m) => Number(m.includes(t.start)) - Number(v.includes(t.start)));
  const r = /* @__PURE__ */ new Map();
  n.forEach((v, m) => v.forEach((w) => r.set(w, m)));
  const o = n.map((v) => {
    if (v.length === 1) return /* @__PURE__ */ new Map([[v[0], { x: 0, y: 0 }]]);
    const m = new Set(v), w = new Map(v.map((c, h) => [c, tl({ x: 0, y: 0 }, h, v.length)])), f = t.weighted.filter(([c, h]) => m.has(c) && m.has(h));
    return _r(w, t.sizes, f, /* @__PURE__ */ new Set(), 200, 60);
  }), l = o.map((v) => {
    let m = 1 / 0, w = 1 / 0, f = -1 / 0, c = -1 / 0;
    for (const [h, k] of v) {
      const E = t.size(h);
      m = Math.min(m, k.x - E.w / 2), w = Math.min(w, k.y - E.h / 2), f = Math.max(f, k.x + E.w / 2), c = Math.max(c, k.y + E.h / 2);
    }
    return { cx: (m + f) / 2, cy: (w + c) / 2, w: f - m + Ji * 2 + 24, h: c - w + Ji * 2 + mr + 24 };
  }), i = /* @__PURE__ */ new Map();
  for (const [v, m, w = 1] of t.weighted) {
    const f = r.get(v), c = r.get(m);
    if (f === c) continue;
    const h = f < c ? `${f} ${c}` : `${c} ${f}`;
    i.set(h, (i.get(h) ?? 0) + w);
  }
  const s = n.map((v, m) => String(m)), u = new Map(s.map((v, m) => [v, m === 0 ? { x: 0, y: 0 } : tl({ x: 0, y: 0 }, m - 1, s.length - 1)])), a = new Map(s.map((v, m) => [v, { w: l[m].w, h: l[m].h }])), d = [...i].map(([v, m]) => {
    const [w, f] = v.split(" ");
    return [w, f, m];
  }), g = _r(u, a, d, /* @__PURE__ */ new Set(["0"]), 200, 90), y = /* @__PURE__ */ new Map();
  o.forEach((v, m) => {
    const w = g.get(String(m));
    for (const [f, c] of v) y.set(f, { x: w.x + c.x - l[m].cx, y: w.y + c.y - l[m].cy });
  });
  const x = n.filter((v) => v.length > 1).map((v) => ({ ids: v, label: jg(v, e.edges) }));
  return { positions: y, groups: x };
}
const Ng = "Scroll to zoom around the pointer, Shift + scroll to move sideways.", zg = 3, Pg = 550, Ta = ["#4e79a7", "#f28e2b", "#59a14f", "#e15759", "#b07aa1", "#76b7b2", "#c9a227", "#9c755f"], Sd = "boothby.networkLayout";
function Lg() {
  try {
    const e = localStorage.getItem(Sd);
    return hg(e) ? e : "organic";
  } catch {
    return "organic";
  }
}
function Tg(e) {
  try {
    localStorage.setItem(Sd, e);
  } catch {
  }
}
const Rg = () => typeof window.matchMedia == "function" && typeof window.requestAnimationFrame == "function" && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
function $g({ item: e, keyName: t, categories: n = [] }) {
  var tu, nu;
  const r = n.join("\0"), o = j.useMemo(() => n, [r]), [l, i] = j.useState(), [s, u] = j.useState(/* @__PURE__ */ new Map()), [a, d] = j.useState(/* @__PURE__ */ new Map()), g = j.useRef(a);
  g.current = a;
  const y = j.useRef(), [x, v] = j.useState(Lg), [m, w] = j.useState(bm), f = j.useMemo(() => tg(), []), c = f && m === "3d", [h, k] = j.useState([]), E = j.useRef(/* @__PURE__ */ new Set()), [_, z] = j.useState(), [P, F] = j.useState(), [R, b] = j.useState(), [Se, Ee] = j.useState(!1), { data: it } = Xs(() => be.isFavoriteGraph(e, t), [e, t]), [Ke, Ie] = j.useState();
  j.useEffect(() => Ie(void 0), [e, t]);
  const [Q, N] = j.useState({ x: 0, y: 0, k: 1 }), I = j.useRef(Q);
  I.current = Q;
  const $ = j.useRef(null), K = j.useRef(null), J = j.useRef(!1), Oe = () => {
    y.current !== void 0 && cancelAnimationFrame(y.current), y.current = void 0;
  };
  j.useEffect(() => Oe, []);
  const A = (S, C) => {
    Oe(), u(S);
    const O = g.current;
    if (!Rg()) return d(S);
    const H = performance.now(), U = () => {
      const Ze = Math.max(0, Math.min(1, (performance.now() - H) / Pg));
      d(pg(O, S, dg(Ze), C)), y.current = Ze < 1 ? requestAnimationFrame(U) : void 0;
    };
    y.current = requestAnimationFrame(U);
  }, X = (S) => {
    Oe(), u(S), d(S);
  };
  j.useEffect(() => {
    let S = !0;
    return i(void 0), F(void 0), b(void 0), E.current = /* @__PURE__ */ new Set(), k([]), be.networkNode(e, t, o).then((C) => {
      if (S) {
        if (!C) return i(null);
        i(Lm(C)), X(/* @__PURE__ */ new Map([[Te(C.name), { x: 0, y: 0 }]]));
      }
    }).catch((C) => S && F(String(C))), () => {
      S = !1;
    };
  }, [e, t, o]);
  const Z = l == null ? void 0 : l.start;
  j.useLayoutEffect(() => {
    const S = $.current;
    S && Z && N({ x: (S.clientWidth || 800) / 2, y: (S.clientHeight || 500) / 2, k: 1 });
  }, [Z]), j.useEffect(() => {
    const S = $.current;
    if (!S) return;
    const C = (O) => {
      if (O.preventDefault(), O.shiftKey) {
        const U = I.current;
        N({ ...U, x: U.x - (O.deltaX || O.deltaY), y: U.y });
        return;
      }
      const H = S.getBoundingClientRect();
      N(ja(I.current, ed(O.deltaY), O.clientX - H.left, O.clientY - H.top));
    };
    return S.addEventListener("wheel", C, { passive: !1 }), () => S.removeEventListener("wheel", C);
  }, [Z]);
  const ie = j.useMemo(() => {
    const S = /* @__PURE__ */ new Map();
    if (l) for (const C of l.visible) S.set(C, Ca(l.nodes.get(C)));
    return S;
  }, [l]), L = j.useMemo(() => l ? Yi(l) : [], [l]), D = j.useCallback((S) => l ? Kl(l, S) : !1, [l]), B = l == null ? void 0 : l.nodes.get(l.start), W = /* @__PURE__ */ p.jsxs("header", { className: "graph-header", children: [
    B && it !== void 0 && /* @__PURE__ */ p.jsx(
      id,
      {
        favorite: it,
        save: (S) => be.setFavoriteGraph(B.name, t, S, "network", o),
        onError: Ie
      },
      `${e}\0${t}`
    ),
    /* @__PURE__ */ p.jsx("p", { className: "muted small", children: "Visualization" }),
    /* @__PURE__ */ p.jsx(dd, { topic: "visualizations", children: /* @__PURE__ */ p.jsx(td, { item: e, keyName: t, active: "network", categories: o }) }),
    /* @__PURE__ */ p.jsxs("h1", { className: "graph-title", children: [
      "Item ",
      /* @__PURE__ */ p.jsx("a", { href: Re.item(((tu = l == null ? void 0 : l.nodes.get(l.start)) == null ? void 0 : tu.name) ?? e), children: ((nu = l == null ? void 0 : l.nodes.get(l.start)) == null ? void 0 : nu.name) ?? e }),
      ", ",
      jt(t).length > 1 ? "keys" : "key",
      " ",
      /* @__PURE__ */ p.jsx(nd, { item: e, keyName: t, categories: o, view: "network" })
    ] }),
    /* @__PURE__ */ p.jsx(rd, { item: e, keyName: t, categories: o, view: "network" }),
    Ke && /* @__PURE__ */ p.jsx("div", { className: "error", children: Ke })
  ] });
  if (P && !l) return /* @__PURE__ */ p.jsxs(p.Fragment, { children: [
    W,
    /* @__PURE__ */ p.jsx("div", { className: "error", children: P })
  ] });
  if (l === void 0) return /* @__PURE__ */ p.jsxs(p.Fragment, { children: [
    W,
    /* @__PURE__ */ p.jsx(ld, {})
  ] });
  if (l === null) return /* @__PURE__ */ p.jsxs(p.Fragment, { children: [
    W,
    /* @__PURE__ */ p.jsxs("p", { className: "empty", children: [
      "There is no item named “",
      e,
      "”."
    ] })
  ] });
  const ue = (S, C, O) => {
    const H = new Set(S.visible);
    return mg(C, {
      ids: S.visible,
      start: S.start,
      sizes: new Map(S.visible.map((U) => [U, Ca(S.nodes.get(U))])),
      edges: Yi(S).map((U) => ({ a: U.a, b: U.b, shared: U.shared })),
      current: new Map([...s].filter(([U]) => H.has(U))),
      pinned: E.current,
      anchor: O
    });
  }, ee = async (S) => {
    const C = Te(S.name);
    if (F(void 0), b(void 0), Ki(l, C)) {
      const O = $m(l, C), H = new Set(O.visible);
      for (const U of E.current) H.has(U) || E.current.delete(U);
      if (i(O), c) return;
      if (x === "organic")
        X(new Map([...s].filter(([U]) => H.has(U))));
      else {
        const U = ue(O, x, C);
        k(U.groups), A(U.positions);
      }
      return;
    }
    if (!(!Kl(l, C) || _)) {
      z(C);
      try {
        const O = await be.networkNeighbors(S.name, t, o), H = Rm(l, S.name, O);
        if (c) {
          i(H);
          return;
        }
        const U = ue(H, x, C);
        k(U.groups), A(U.positions, g.current.get(C)), i(H);
      } catch (O) {
        F(String(O));
      } finally {
        z(void 0);
      }
    }
  }, _t = (S) => {
    b(void 0), v(S), Tg(S), E.current = /* @__PURE__ */ new Set();
    const C = ue(l, S);
    k(C.groups), A(C.positions);
    const { w: O, h: H } = Xe();
    N(Zl(ar(C.positions, ie, 40), O, H));
  }, Fe = (S) => {
    if (w(S), eg(S), b(void 0), S === "2d" && c) {
      E.current = /* @__PURE__ */ new Set();
      const C = ue(l, x);
      k(C.groups), X(C.positions), requestAnimationFrame(() => {
        const { w: O, h: H } = Xe();
        N(Zl(ar(C.positions, ie, 40), O, H));
      });
    }
  }, ge = (S, C, O) => {
    if (S.button !== 0) return;
    J.current = !1, C === "node" && y.current !== void 0 && X(s);
    const H = C === "node" ? s.get(O) : { x: Q.x, y: Q.y };
    K.current = { kind: C, id: O, pointerId: S.pointerId, startX: S.clientX, startY: S.clientY, origin: H, moved: !1 };
  }, an = (S) => {
    var U;
    const C = K.current;
    if (!C || C.pointerId !== S.pointerId) return;
    const O = S.clientX - C.startX, H = S.clientY - C.startY;
    if (!C.moved) {
      if (Math.hypot(O, H) < zg) return;
      C.moved = !0;
      try {
        (U = $.current) == null || U.setPointerCapture(S.pointerId);
      } catch {
      }
    }
    if (C.kind === "pan")
      N((Ze) => ({ ...Ze, x: C.origin.x + O, y: C.origin.y + H }));
    else {
      E.current.add(C.id);
      const Ze = I.current.k, st = { x: C.origin.x + O / Ze, y: C.origin.y + H / Ze };
      u((wl) => new Map(wl).set(C.id, st)), d((wl) => new Map(wl).set(C.id, st));
    }
  }, Ye = (S) => {
    const C = K.current;
    !C || C.pointerId !== S.pointerId || (C.moved && (J.current = !0, setTimeout(() => {
      J.current = !1;
    }, 0)), K.current = null);
  }, Xe = () => {
    var S, C;
    return { w: ((S = $.current) == null ? void 0 : S.clientWidth) || 800, h: ((C = $.current) == null ? void 0 : C.clientHeight) || 500 };
  }, cn = () => {
    const { w: S, h: C } = Xe();
    N(Zl(ar(s, ie, 30), S, C));
  }, Nt = (S) => {
    const { w: C, h: O } = Xe();
    N((H) => ja(H, S / H.k, C / 2, O / 2));
  }, Ne = l.nodes.get(l.start).name, re = async (S) => {
    F(void 0), b(void 0), Ee(!0);
    try {
      const C = await qs(Qi(Ne, qe(t), S), [
        S === "svg" ? { name: "SVG image", extensions: ["svg"] } : { name: "PNG image", extensions: ["png"] }
      ]);
      if (!C) return;
      y.current !== void 0 && (Oe(), Qf.flushSync(() => d(s)));
      const { svg: O, width: H, height: U } = Mm($.current, Ed(s)), Ze = S === "svg" ? new TextEncoder().encode(O) : await fd(O, H, U);
      await be.saveFile(C, Ze), b(Zs("the diagram", C, Js()));
    } catch (C) {
      F(String(C));
    } finally {
      Ee(!1);
    }
  }, he = l.visible.map((S) => l.nodes.get(S)), Y = (S) => h.flatMap((C, O) => {
    const H = C.ids.filter((st) => S.has(st) && ie.has(st));
    if (H.length < 2) return [];
    const U = ar(new Map(H.map((st) => [st, S.get(st)])), ie, Ji), Ze = H.map((st) => l.nodes.get(st).name);
    return [{ key: H.join(`
`), colour: Ta[O % Ta.length], label: C.label, names: Ze, b: U }];
  }), Ce = Y(a);
  function Ed(S) {
    const C = ar(S, ie, 24);
    for (const O of Y(S)) {
      const H = Math.min(C.x, O.b.x - 8), U = Math.min(C.y, O.b.y - mr - 8), Ze = Math.max(C.x + C.w, O.b.x + O.b.w + 8), st = Math.max(C.y + C.h, O.b.y + O.b.h + 8);
      Object.assign(C, { x: H, y: U, w: Ze - H, h: st - U });
    }
    return C;
  }
  return /* @__PURE__ */ p.jsxs(p.Fragment, { children: [
    W,
    /* @__PURE__ */ p.jsxs("div", { className: "net-toolbar", children: [
      /* @__PURE__ */ p.jsxs("div", { className: "net-dimension", role: "group", "aria-label": "View", children: [
        /* @__PURE__ */ p.jsx("button", { "aria-pressed": !c, onClick: () => Fe("2d"), children: "2D" }),
        /* @__PURE__ */ p.jsx(
          "button",
          {
            "aria-pressed": c,
            disabled: !f,
            title: f ? "Show the network in three dimensions" : "3D needs WebGL, which isn’t available here",
            onClick: () => Fe("3d"),
            children: "3D"
          }
        )
      ] }),
      !c && /* @__PURE__ */ p.jsx("div", { className: "net-layouts", role: "group", "aria-label": "Layout", children: wd.map((S) => /* @__PURE__ */ p.jsxs(
        "button",
        {
          "aria-pressed": x === S.name,
          title: `${S.description}${x === S.name ? " Click again to re-arrange." : ""}`,
          onClick: () => _t(S.name),
          children: [
            /* @__PURE__ */ p.jsx(Og, { name: S.name }),
            S.label
          ]
        },
        S.name
      )) }),
      /* @__PURE__ */ p.jsx(_m, { topic: "visualizations" }),
      !c && /* @__PURE__ */ p.jsxs("span", { className: "net-actions", children: [
        /* @__PURE__ */ p.jsx("button", { onClick: () => re("svg"), disabled: Se, children: "Export SVG" }),
        /* @__PURE__ */ p.jsx("button", { onClick: () => re("png"), disabled: Se, children: "Export PNG" })
      ] })
    ] }),
    P && /* @__PURE__ */ p.jsx("div", { className: "error", children: P }),
    R && /* @__PURE__ */ p.jsx("p", { className: "notice", children: R }),
    l.nodes.get(l.start).values.length === 0 && /* @__PURE__ */ p.jsxs("p", { className: "empty", children: [
      "“",
      Ne,
      "” has no “",
      qe(t),
      "” properties."
    ] }),
    c && /* @__PURE__ */ p.jsx(
      ig,
      {
        state: l,
        keyName: t,
        canExpand: D,
        busy: _ !== void 0,
        exportName: Qi(Ne, qe(t), "png"),
        onToggle: (S) => ee(l.nodes.get(Te(S))),
        onMessage: b
      }
    ),
    c && /* @__PURE__ */ p.jsxs("p", { className: "muted small graph-hint", children: [
      "Nodes are joined where they share a “",
      qe(t),
      "” value; hover a join to see which. Drag to turn the scene, scroll or pinch to zoom, right-drag to pan. Nearby nodes are named; hover one to list its “",
      qe(t),
      "” values, and a join to see its key. Use Find a node to fly to one by name. Click a node to open its item; right-click it to add the items it shares values with (or remove them again); double-click it, or use Focus, to fly to it and dim what is further than the focus depth (Escape leaves focus). Colours are the items’ Category."
    ] }),
    !c && /* @__PURE__ */ p.jsxs("div", { className: "graph-frame", children: [
      /* @__PURE__ */ p.jsx(
        "svg",
        {
          ref: $,
          className: "net-canvas",
          role: "group",
          "aria-label": `Network of “${qe(t)}” from ${Ne}`,
          onPointerDown: (S) => ge(S, "pan"),
          onPointerMove: an,
          onPointerUp: Ye,
          onPointerCancel: Ye,
          children: /* @__PURE__ */ p.jsxs("g", { className: "net-diagram", transform: `translate(${Q.x},${Q.y}) scale(${Q.k})`, children: [
            Ce.map((S) => /* @__PURE__ */ p.jsxs("g", { className: "net-group", children: [
              /* @__PURE__ */ p.jsx("title", { children: S.label ? `${S.label}: ${S.names.join(", ")}` : S.names.join(", ") }),
              /* @__PURE__ */ p.jsx(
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
              S.label && /* @__PURE__ */ p.jsx("text", { className: "net-group-label", x: S.b.x + 12, y: S.b.y - mr + 15, fill: S.colour, children: Gr(S.label, 48) })
            ] }, S.key)),
            L.map((S) => {
              const C = a.get(S.a), O = a.get(S.b);
              if (!C || !O) return null;
              const H = Im(S), U = `${l.nodes.get(S.a).name} and ${l.nodes.get(S.b).name}`;
              return /* @__PURE__ */ p.jsxs("g", { className: "net-edge", children: [
                /* @__PURE__ */ p.jsx("title", { children: `${U} share ${S.shared.join(", ")}` }),
                /* @__PURE__ */ p.jsx("line", { x1: C.x, y1: C.y, x2: O.x, y2: O.y }),
                H && /* @__PURE__ */ p.jsxs("g", { className: "net-edge-label", transform: `translate(${(C.x + O.x) / 2},${(C.y + O.y) / 2})`, children: [
                  /* @__PURE__ */ p.jsx("circle", { r: 10 }),
                  /* @__PURE__ */ p.jsx("text", { textAnchor: "middle", dy: "0.35em", children: H })
                ] })
              ] }, `${S.a}
${S.b}`);
            }),
            he.map((S) => {
              const C = Te(S.name), O = a.get(C), H = ie.get(C);
              return !O || !H ? null : /* @__PURE__ */ p.jsx(
                Ig,
                {
                  node: S,
                  at: O,
                  size: H,
                  isStart: C === l.start,
                  expanded: Ki(l, C),
                  expandable: Kl(l, C),
                  loading: _ === C,
                  busy: _ !== void 0,
                  onToggle: () => ee(S),
                  onPointerDown: (U) => {
                    U.stopPropagation(), ge(U, "node", C);
                  },
                  onClickCapture: (U) => {
                    J.current && (J.current = !1, U.preventDefault(), U.stopPropagation());
                  }
                },
                C
              );
            })
          ] })
        }
      ),
      /* @__PURE__ */ p.jsx(
        od,
        {
          zoom: Q.k,
          onStep: (S) => Nt(bf(Q.k, S)),
          onActualSize: () => Nt(1),
          onFit: cn
        }
      )
    ] }),
    !c && /* @__PURE__ */ p.jsxs("p", { className: "muted small graph-hint", children: [
      "Boxes are joined where they share a “",
      qe(t),
      "” value. Click ",
      /* @__PURE__ */ p.jsx("b", { children: "+" }),
      " to add the items a box shares values with, ",
      /* @__PURE__ */ p.jsx("b", { children: "−" }),
      " to remove them. Item names link to the item; other values to every property with that value. Drag boxes to move them, or the background to pan. ",
      Ng,
      " Choosing a layout re-arranges every box (click it again to re-arrange after dragging)."
    ] })
  ] });
}
function Ig({
  node: e,
  at: t,
  size: n,
  isStart: r,
  expanded: o,
  expandable: l,
  loading: i,
  busy: s,
  onToggle: u,
  onPointerDown: a,
  onClickCapture: d
}) {
  const g = (o || l) && !s, y = (v) => {
    (v.key === "Enter" || v.key === " ") && (v.preventDefault(), g && u());
  }, x = Gr(e.name);
  return /* @__PURE__ */ p.jsxs(
    "g",
    {
      className: r ? "net-node net-start" : "net-node",
      role: "group",
      "aria-label": e.name,
      transform: `translate(${t.x - n.w / 2},${t.y - n.h / 2})`,
      onPointerDown: a,
      onClickCapture: d,
      children: [
        /* @__PURE__ */ p.jsx("rect", { className: "net-box", width: n.w, height: n.h, rx: 8, ry: 8 }),
        /* @__PURE__ */ p.jsxs("a", { href: Re.item(e.name), className: "net-title", children: [
          x !== e.name && /* @__PURE__ */ p.jsx("title", { children: e.name }),
          /* @__PURE__ */ p.jsx("text", { x: Xi, y: Wn + 15, children: x })
        ] }),
        e.values.map((v, m) => {
          const w = Gr(v.value), f = new Set(e.values.map((c) => (c.key ?? "").toLowerCase())).size > 1;
          return /* @__PURE__ */ p.jsxs("a", { href: v.isItem ? Re.item(v.value) : Re.value(v.value), className: "net-value-link", children: [
            (w !== v.value || v.key && f) && /* @__PURE__ */ p.jsx("title", { children: v.key && f ? `${v.key}: ${v.value}` : v.value }),
            /* @__PURE__ */ p.jsx("text", { className: "net-value", x: Xi, y: Wn + 22 + yd * m + 13, children: w })
          ] }, m);
        }),
        /* @__PURE__ */ p.jsxs(
          "g",
          {
            className: g ? "net-toggle" : "net-toggle net-toggle-disabled",
            role: "button",
            tabIndex: 0,
            "aria-label": o ? `Collapse ${e.name}` : `Expand ${e.name}`,
            "aria-disabled": !g,
            "aria-expanded": o,
            transform: `translate(${n.w - 14},${Wn + 10})`,
            onPointerDown: (v) => v.stopPropagation(),
            onClick: () => g && u(),
            onKeyDown: y,
            children: [
              /* @__PURE__ */ p.jsx("title", { children: s && !i ? "Wait for the other box to finish loading" : o ? "Remove the boxes this added" : l ? "Add the items sharing a value with this one" : "Nothing new to add: every item sharing a value is already shown" }),
              /* @__PURE__ */ p.jsx("circle", { r: 9 }),
              /* @__PURE__ */ p.jsx("text", { textAnchor: "middle", dy: "0.35em", children: i ? "…" : o ? "−" : "+" })
            ]
          }
        )
      ]
    }
  );
}
function Og({ name: e }) {
  const t = {
    organic: /* @__PURE__ */ p.jsxs(p.Fragment, { children: [
      /* @__PURE__ */ p.jsx("path", { d: "M4 5l5 2M9 7l3 5M9 7l-4 6" }),
      /* @__PURE__ */ p.jsx("circle", { cx: "3.5", cy: "4.5", r: "1.8" }),
      /* @__PURE__ */ p.jsx("circle", { cx: "9.5", cy: "7", r: "1.8" }),
      /* @__PURE__ */ p.jsx("circle", { cx: "12.5", cy: "12.5", r: "1.8" }),
      /* @__PURE__ */ p.jsx("circle", { cx: "4.5", cy: "13", r: "1.8" })
    ] }),
    layers: /* @__PURE__ */ p.jsxs(p.Fragment, { children: [
      /* @__PURE__ */ p.jsx("path", { d: "M8 4v3M8 7L3.5 11M8 7l4.5 4M8 7v4" }),
      /* @__PURE__ */ p.jsx("rect", { x: "6", y: "1.5", width: "4", height: "3", rx: "0.8" }),
      /* @__PURE__ */ p.jsx("rect", { x: "1", y: "11", width: "4", height: "3", rx: "0.8" }),
      /* @__PURE__ */ p.jsx("rect", { x: "6", y: "11", width: "4", height: "3", rx: "0.8" }),
      /* @__PURE__ */ p.jsx("rect", { x: "11", y: "11", width: "4", height: "3", rx: "0.8" })
    ] }),
    radial: /* @__PURE__ */ p.jsxs(p.Fragment, { children: [
      /* @__PURE__ */ p.jsx("circle", { cx: "8", cy: "8", r: "5.5", strokeDasharray: "2 2" }),
      /* @__PURE__ */ p.jsx("circle", { cx: "8", cy: "8", r: "1.8" }),
      /* @__PURE__ */ p.jsx("circle", { cx: "8", cy: "2.5", r: "1.4" }),
      /* @__PURE__ */ p.jsx("circle", { cx: "13", cy: "10.5", r: "1.4" }),
      /* @__PURE__ */ p.jsx("circle", { cx: "3", cy: "10.5", r: "1.4" })
    ] }),
    circle: /* @__PURE__ */ p.jsxs(p.Fragment, { children: [
      /* @__PURE__ */ p.jsx("path", { d: "M8 2.5L13.2 6.3M2.8 6.3L13.2 6.3M4.8 12.8L11.2 12.8M8 2.5L4.8 12.8" }),
      /* @__PURE__ */ p.jsx("circle", { cx: "8", cy: "2.5", r: "1.5" }),
      /* @__PURE__ */ p.jsx("circle", { cx: "13.2", cy: "6.3", r: "1.5" }),
      /* @__PURE__ */ p.jsx("circle", { cx: "11.2", cy: "12.8", r: "1.5" }),
      /* @__PURE__ */ p.jsx("circle", { cx: "4.8", cy: "12.8", r: "1.5" }),
      /* @__PURE__ */ p.jsx("circle", { cx: "2.8", cy: "6.3", r: "1.5" })
    ] }),
    groups: /* @__PURE__ */ p.jsxs(p.Fragment, { children: [
      /* @__PURE__ */ p.jsx("rect", { x: "0.8", y: "1.5", width: "7.4", height: "7.4", rx: "2.5", strokeDasharray: "2 1.5" }),
      /* @__PURE__ */ p.jsx("rect", { x: "8.2", y: "7.2", width: "7", height: "7.3", rx: "2.5", strokeDasharray: "2 1.5" }),
      /* @__PURE__ */ p.jsx("circle", { cx: "3.5", cy: "4.5", r: "1.2" }),
      /* @__PURE__ */ p.jsx("circle", { cx: "5.5", cy: "6.5", r: "1.2" }),
      /* @__PURE__ */ p.jsx("circle", { cx: "11", cy: "10", r: "1.2" }),
      /* @__PURE__ */ p.jsx("circle", { cx: "12.5", cy: "12", r: "1.2" })
    ] }),
    grid: /* @__PURE__ */ p.jsxs(p.Fragment, { children: [
      /* @__PURE__ */ p.jsx("rect", { x: "1", y: "1.5", width: "4", height: "3", rx: "0.8" }),
      /* @__PURE__ */ p.jsx("rect", { x: "6", y: "1.5", width: "4", height: "3", rx: "0.8" }),
      /* @__PURE__ */ p.jsx("rect", { x: "11", y: "1.5", width: "4", height: "3", rx: "0.8" }),
      /* @__PURE__ */ p.jsx("rect", { x: "1", y: "6.5", width: "4", height: "3", rx: "0.8" }),
      /* @__PURE__ */ p.jsx("rect", { x: "6", y: "6.5", width: "4", height: "3", rx: "0.8" }),
      /* @__PURE__ */ p.jsx("rect", { x: "11", y: "6.5", width: "4", height: "3", rx: "0.8" }),
      /* @__PURE__ */ p.jsx("rect", { x: "1", y: "11.5", width: "4", height: "3", rx: "0.8" }),
      /* @__PURE__ */ p.jsx("rect", { x: "6", y: "11.5", width: "4", height: "3", rx: "0.8" })
    ] })
  };
  return /* @__PURE__ */ p.jsx("svg", { width: "16", height: "16", viewBox: "0 0 16 16", fill: "none", stroke: "currentColor", strokeWidth: "1.2", "aria-hidden": "true", children: t[e] });
}
function Fg(e, t, n) {
  const r = /^#?\/auto\//.test(e), o = bh(r ? e.replace(/^#?\/auto\//, "#/graph/") : e);
  if (o.page !== "graph" && o.page !== "network") return { kind: "none" };
  if (!o.item || !o.key) return { kind: "none" };
  if (!r) return { kind: "page", view: o.page === "network" ? "network" : "hierarchy", item: o.item, key: o.key, categories: o.categories };
  const l = n(o.key) ?? um(t.edges(o.key), o.item), i = e.replace(/^#?\/auto\//, "");
  return { kind: "redirect", hash: `#/${l === "network" ? "network" : "graph"}/${i}`, view: l, key: o.key };
}
function Dg(e) {
  return `${e.item} › ${e.key} (${e.view === "network" ? "network" : "hierarchy"})`;
}
function Ag({ data: e }) {
  const [t, n] = j.useState(window.location.hash);
  j.useEffect(() => {
    const l = () => n(window.location.hash);
    return window.addEventListener("hashchange", l), () => window.removeEventListener("hashchange", l);
  }, []);
  const r = Fg(t, e, cm);
  if (j.useEffect(() => {
    r.kind === "redirect" && (Jf(r.key, r.view), window.location.replace(r.hash)), r.kind === "page" && (document.title = Dg(r));
  }, [t]), r.kind === "none")
    return /* @__PURE__ */ p.jsxs(p.Fragment, { children: [
      /* @__PURE__ */ p.jsx("h1", { children: "Visualization" }),
      /* @__PURE__ */ p.jsx("p", { className: "empty", children: "Choose a key with the chart icon on an item’s page to see its links." })
    ] });
  if (r.kind === "redirect") return null;
  const o = e.keyName(r.key);
  return r.view === "network" ? /* @__PURE__ */ p.jsx($g, { item: r.item, keyName: o, categories: r.categories }, `n${r.item}\0${o}`) : /* @__PURE__ */ p.jsx(Nm, { item: r.item, keyName: o, categories: r.categories }, `g${r.item}\0${o}`);
}
const te = (e) => e.toLowerCase(), Ug = (e, t) => te(e) < te(t) ? -1 : te(e) > te(t) ? 1 : 0;
class Bg {
  constructor(t) {
    zt(this, "names", /* @__PURE__ */ new Map());
    zt(this, "keys", /* @__PURE__ */ new Map());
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
    return this.keys.has(te(t.trim()));
  }
  /** The key as the pages spell it (as given when it isn't in the index). */
  keyName(t) {
    var n;
    return ((n = this.keys.get(te(t.trim()))) == null ? void 0 : n.name) ?? t;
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
    const o = this.names.get(te(t.trim())), l = this.keys.get(te(n.trim()));
    if (o === void 0 || !l) return [];
    const i = r.some((u) => u.trim()), s = [];
    for (const u of l.values.get(o) ?? []) {
      const a = this.names.get(te(u));
      if (i && (a === void 0 || !this.allowed(a, r))) continue;
      if (a === void 0) {
        s.push({ name: u, isItem: !1, childCount: 0, propertyCount: 0 });
        continue;
      }
      const d = (l.values.get(a) ?? []).filter((g) => {
        if (!i) return !0;
        const y = this.names.get(te(g));
        return y !== void 0 && this.allowed(y, r);
      });
      s.push({ name: this.index.items[a][0], isItem: !0, childCount: d.length, propertyCount: this.index.items[a][2] });
    }
    return s;
  }
  /** The other items sharing a value of `key` with item `n`, by name (limited to the categories). */
  neighborIndexes(t, n, r) {
    const o = /* @__PURE__ */ new Set();
    for (const l of n.values.get(t) ?? [])
      for (const i of n.holders.get(te(l)) ?? [])
        i !== t && this.allowed(i, r) && o.add(i);
    return [...o].sort((l, i) => Ug(this.index.items[l][0], this.index.items[i][0]));
  }
  node(t, n, r) {
    return {
      name: this.index.items[t][0],
      values: ((n == null ? void 0 : n.values.get(t)) ?? []).map((o) => ({ value: o, isItem: this.names.has(te(o)) })),
      neighbors: n ? this.neighborIndexes(t, n, r).map((o) => this.index.items[o][0]) : [],
      category: this.index.items[t][3][0] ?? null
    };
  }
  /** `network_node_in`: the item as a node of `key`, or null when there is no such item. */
  networkNode(t, n, r = []) {
    const o = this.names.get(te(t.trim()));
    return o === void 0 ? null : this.node(o, this.keys.get(te(n.trim())), r);
  }
  /** `network_neighbors_in`: the items sharing a value with `item`, by name, each as a node. */
  networkNeighbors(t, n, r = []) {
    const o = this.names.get(te(t.trim())), l = this.keys.get(te(n.trim()));
    return o === void 0 || !l ? [] : this.neighborIndexes(o, l, r).map((i) => this.node(i, l, r));
  }
  /** Every link of the key (item → value), what `chooseView` judges the key's shape by. */
  edges(t) {
    const n = this.keys.get(te(t.trim()));
    if (!n) return [];
    const r = [];
    for (const [o, l] of n.values) for (const i of l) r.push({ from: this.index.items[o][0], to: i });
    return r;
  }
}
const Hg = "../graph-data.js";
async function Vg() {
  const e = document.getElementById("viz-root");
  if (e)
    try {
      const t = await import(
        /* @vite-ignore */
        new URL(Hg, import.meta.url).href
      ), n = new Bg(t.default);
      Jh(n), e.textContent = "", Kf(e).render(/* @__PURE__ */ p.jsx(Ag, { data: n }));
    } catch (t) {
      e.textContent = `The visualization couldn’t be loaded: ${t}. (A boothlet has to be opened through a web server, not from a file.)`;
    }
}
Vg();
