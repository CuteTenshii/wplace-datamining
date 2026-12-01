import {
  Ft as e,
  Gt as t,
  Ht as n,
  Lt as r,
  Nt as i,
  Ut as a,
  Vt as o,
  Wt as s,
  _t as c,
  pt as l
} from "./DXDHrD2o.js";
import {
  t as u
} from "./SY_sUpFu.js";
import {
  V as d,
  t as f
} from "./BnXnEyF8.js";
import {
  u as p
} from "./DbUzVlSs.js";
import {
  d as m,
  f as h
} from "./CtVlTAlW.js";
import {
  r as ee,
  t as te
} from "./CiztQLle.js";
var g = 6e4;
3 * g;
var ne = 15e4,
  re = 15e3,
  ie = 5e3,
  ae = 6e4,
  _ = 250,
  v = 1e4,
  oe = [`stripe`, `fastspring`],
  se = [`everyone`, `new_customers`, `returning_customers`, `roles`],
  y = /^[A-Z]{3}$/,
  ce = /^[1-9]\d{0,9}$/,
  le = 2147483647;

function ue(e) {
  return e.iosShell ? `ios` : e.twa ? `android` : `web`
}
var de = `fastspring`;

function b(e) {
  return (e == null ? void 0 : e.toUpperCase()) === `BR` ? `BRL` : `USD`
}

function x(e, t) {
  return t.toUpperCase() === `BRL` ? e * 4 : e
}

function S(e, t) {
  let n = t.toUpperCase();
  return n === `USD` ? `$${h(e,n)}` : n === `BRL` ? `R$${h(e,n).replace(`.`,`,`)}` : m(e, n)
}

function C(e, t, n) {
  if (!Number.isSafeInteger(e) || e <= 0) return null;
  let r = t.toUpperCase(),
    i;
  if (n.discountType === `percent`) {
    let t = n.percentBps;
    if (!w(t)) return null;
    let r = e * t;
    if (!Number.isSafeInteger(r)) return null;
    let a = r % v;
    i = (r - a) / v + +(a * 2 >= v)
  } else if (n.discountType === `fixed`) {
    var a;
    let e = (a = n.fixedAmounts) == null ? void 0 : a[r];
    if (typeof e != `number` || !Number.isSafeInteger(e) || e <= 0) return null;
    i = e
  } else return null;
  let o = e - i;
  return i <= 0 || o <= 0 ? null : {
    currency: r,
    originalMinor: e,
    discountMinor: i,
    finalMinor: o
  }
}

function w(e) {
  return typeof e == `number` && Number.isInteger(e) && e > 0 && e <= 9e3
}

function T(e) {
  return typeof e == `object` && !!e && !Array.isArray(e)
}

function fe(e) {
  return oe.includes(e)
}

function pe(e) {
  return se.includes(e)
}

function E(e) {
  return typeof e == `number` && Number.isSafeInteger(e) && e > 0
}

function me(e) {
  return e == null ? null : typeof e == `number` && Number.isInteger(e) && e > 0 && e <= le ? e : void 0
}

function he(e) {
  if (!Array.isArray(e)) return [];
  let t = [];
  for (let n of e) {
    if (!T(n)) continue;
    let {
      currency: e,
      amountMinor: r
    } = n;
    typeof e != `string` || !y.test(e) || E(r) && t.push({
      currency: e,
      amountMinor: r
    })
  }
  return t
}

function ge(e) {
  if (!T(e)) return null;
  let t = {};
  for (let [n, r] of Object.entries(e)) y.test(n) && E(r) && (t[n] = r);
  return Object.keys(t).length ? t : null
}

function _e(e) {
  if (!T(e)) return null;
  let {
    id: t,
    kind: n,
    discountType: r,
    percentBps: i,
    fixedAmounts: a,
    startsAt: o,
    endsAt: s,
    providers: c,
    eligibility: l
  } = e;
  if (typeof t != `number` || !Number.isSafeInteger(t) || n !== `sale` || typeof o != `string` || typeof s != `string`) return null;
  let u = Date.parse(o),
    d = Date.parse(s);
  if (!Number.isFinite(u) || !Number.isFinite(d) || d <= u) return null;
  let f = Array.isArray(c) ? c.filter(fe) : [];
  if (!f.length || !pe(l)) return null;
  let p = me(e.perUserLimit);
  if (p === void 0) return null;
  let m = {
    id: t,
    kind: n,
    startsAt: o,
    endsAt: s,
    providers: f,
    eligibility: l,
    perUserLimit: p
  };
  if (r === `percent`) return w(i) ? {
    ...m,
    discountType: r,
    percentBps: i,
    fixedAmounts: null
  } : null;
  if (r === `fixed`) {
    let e = ge(a);
    return e ? {
      ...m,
      discountType: r,
      percentBps: null,
      fixedAmounts: e
    } : null
  }
  return null
}

function ve(e) {
  let t = {};
  if (!T(e)) return t;
  for (let n of ee) {
    let r = _e(e[n]);
    (r == null ? void 0 : r.eligibility) === `roles` && (t[n] = r)
  }
  return t
}

function ye(e) {
  if (!T(e) || !T(e.products)) return null;
  let t = {};
  for (let [n, r] of Object.entries(e.products)) {
    if (!ce.test(n) || !T(r)) continue;
    let e = {};
    if (T(r.prices))
      for (let [t, n] of Object.entries(r.prices)) {
        if (!fe(t)) continue;
        let r = he(n);
        r.length && (e[t] = r)
      }
    let i = _e(r.promotion);
    t[n] = {
      promotion: (i == null ? void 0 : i.eligibility) === `roles` ? null : i,
      rolePromotions: ve(r.rolePromotions),
      prices: e
    }
  }
  return {
    revision: typeof e.revision == `string` ? e.revision : ``,
    generatedAt: typeof e.generatedAt == `string` ? e.generatedAt : ``,
    promotionsEnabled: e.promotionsEnabled === !0,
    couponEntry: e.couponEntry === !0,
    products: t
  }
}
var be = Object.entries(d.products).flatMap(([e, t]) => {
  if (t.priceCurrency !== `fiat` || !t.lookupKey) return [];
  let n = t.items.map(e => e.name),
    r = n.includes(`Prism`) ? `prism` : n.includes(`Droplet`) ? `droplets` : null;
  return r ? [{
    productId: Number(e),
    priceCents: t.price ?? 0,
    currency: r
  }] : []
});

function xe(e) {
  let t = e && p.hidden(e);
  if (!e || !t) return [];
  let n = [`droplets`, `prism`].flatMap(t => p.products(e, t).filter(e => e.priceCurrency === `fiat`).map(e => ({
    productId: e.id,
    priceCents: e.price,
    currency: t
  })));
  return [...be.filter(e => !t.has(e.productId)), ...n]
}

function D(e) {
  let t = e.filter(e => (e == null ? void 0 : e.kind) === `sale`);
  if (!t.length) return null;
  let n = Math.min(...t.map(e => e.endsAt)),
    r = t.map(e => e.promotion.discountType === `percent` ? e.promotion.percentBps : null);
  if (r.some(e => typeof e != `number`)) return {
    kind: `generic`,
    endsAt: n
  };
  let i = r,
    a = Math.max(...i);
  return {
    kind: i.every(e => e === a) ? `percent` : `up_to`,
    percentBps: a,
    endsAt: n
  }
}

function O(e, t) {
  return new Intl.NumberFormat(t ?? A(), {
    maximumFractionDigits: 2
  }).format(e / 100)
}

function Se(e) {
  return e.promotion.discountType === `percent` && e.promotion.percentBps ? u.store_offer_badge_percent({
    percent: O(e.promotion.percentBps)
  }) : u.store_offer_badge_fixed({
    amount: S(e.estimate.discountMinor, e.estimate.currency)
  })
}

function Ce(e, t) {
  switch (e) {
    case `new_customers`:
      return u.store_offer_new_customers_only();
    case `returning_customers`:
      return u.store_offer_returning_customers_only();
    case `roles`:
      return t ? u.store_offer_role_only({
        role: te[t]
      }) : null;
    case `everyone`:
      return null
  }
}

function we(e) {
  return typeof e != `number` || !Number.isInteger(e) || e <= 0 ? null : u.store_offer_per_customer_limit({
    count: new Intl.NumberFormat(A()).format(e)
  })
}

function Te(e) {
  return e.kind === `generic` ? `%` : u.store_offer_badge_percent({
    percent: O(e.percentBps)
  })
}

function Ee(e) {
  return e ? {
    label: Te(e),
    title: k(e)
  } : null
}

function k(e) {
  if (e.kind === `generic`) return u.store_offer_notice_generic();
  let t = O(e.percentBps);
  return e.kind === `percent` ? u.store_offer_notice_percent({
    percent: t
  }) : u.store_offer_notice_up_to({
    percent: t
  })
}

function De(e, t) {
  let n = e - t;
  if (!Number.isFinite(n) || n <= 0) return null;
  let r = Math.ceil(n / 6e4);
  if (r < 60) return u.store_offer_ends_in_minutes({
    minutes: r
  });
  let i = Math.floor(r / 60);
  return i < 24 ? u.store_offer_ends_in_hours({
    hours: i,
    minutes: r % 60
  }) : u.store_offer_ends_in_days({
    days: Math.floor(i / 24),
    hours: i % 24
  })
}

function Oe(e) {
  return new Date(e).toISOString()
}

function A() {
  return typeof navigator > `u` ? void 0 : navigator.language
}
var ke = /^[A-Z0-9]{4,32}$/;

function Ae(e) {
  return e.toUpperCase().replace(/[\s_-]+/g, ``)
}

function j(e, t) {
  let n = (Array.isArray(e.estimate) ? e.estimate : []).filter(e => T(e) && typeof e.currency == `string` && y.test(e.currency) && E(e.originalMinor) && E(e.discountedMinor) && e.discountedMinor <= e.originalMinor);
  return n.find(e => e.currency === t.toUpperCase()) ?? n[0] ?? null
}

function je(e, t) {
  var n;
  let r = e.promotion;
  if ((r == null ? void 0 : r.discountType) === `percent` && w(r.percentBps)) return u.store_offer_badge_percent({
    percent: O(r.percentBps)
  });
  let i = t.toUpperCase(),
    a = (r == null ? void 0 : r.discountType) === `fixed` ? (n = r.fixedAmounts) == null ? void 0 : n[i] : void 0;
  if (E(a)) return u.store_offer_badge_fixed({
    amount: S(a, i)
  });
  let o = j(e, t);
  return !o || o.discountedMinor >= o.originalMinor ? null : u.store_offer_badge_fixed({
    amount: S(o.originalMinor - o.discountedMinor, o.currency)
  })
}

function Me(e, t) {
  return new Promise((n, r) => {
    let i = setTimeout(() => r(Error(`Store offers request timed out`)), t);
    e.then(e => {
      clearTimeout(i), n(e)
    }, e => {
      clearTimeout(i), r(e)
    })
  })
}

function Ne() {
  return f.hasServerTimeEstimate() ? f.getEstimatedServerNowMs() : Date.now()
}
var M = new WeakMap,
  N = new WeakMap,
  P = new WeakMap,
  F = new WeakMap,
  I = new WeakMap,
  L = new WeakMap,
  R = new WeakMap,
  z = new WeakMap,
  B = new WeakMap,
  V = new WeakMap,
  H = new WeakMap,
  U = new WeakMap,
  W = new WeakMap,
  G = new WeakSet,
  K = new WeakMap,
  Pe = class {
    get now() {
      return l(o(M, this))
    }
    set now(t) {
      e(o(M, this), t, !0)
    }
    constructor(e = {}) {
      t(this, G), s(this, M, r(i(Date.now()))), s(this, N, r(null)), s(this, P, r(!1)), s(this, F, r(null)), s(this, I, []), s(this, L, !1), s(this, R, 0), s(this, z, null), s(this, B, -1 / 0), s(this, V, void 0), s(this, H, void 0), s(this, U, void 0), s(this, W, void 0), s(this, K, () => {
        if (o(L, this)) {
          if (a(G, this, X).call(this)) {
            clearTimeout(o(V, this)), clearTimeout(o(H, this));
            return
          }
          a(G, this, Q).call(this), o(W, this).call(this) - o(B, this) >= a(G, this, Y).call(this) ? this.refresh() : a(G, this, Z).call(this)
        }
      }), n(U, this, e.client), n(W, this, e.clock ?? Ne)
    }
    get platform() {
      return l(o(F, this))
    }
    get failed() {
      return l(o(P, this))
    }
    get couponEntry() {
      var e;
      return ((e = a(G, this, Ie).call(this)) == null ? void 0 : e.couponEntry) === !0
    }
    watch(e, t = {}) {
      return c(() => {
        let n = {
          platform: e,
          background: t.background === !0
        };
        o(I, this).push(n), a(G, this, J).call(this, e);
        let r = !0;
        return () => c(() => {
          if (!r) return;
          r = !1;
          let e = o(I, this).indexOf(n);
          e >= 0 && o(I, this).splice(e, 1);
          let t = o(I, this).at(-1);
          t ? t.platform !== l(o(F, this)) && a(G, this, J).call(this, t.platform) : a(G, this, Re).call(this)
        })
      })
    }
    refresh() {
      let t = l(o(F, this));
      if (!t) return Promise.resolve();
      if (o(z, this)) return o(z, this);
      let r = o(R, this),
        i = o(U, this) ?? f;
      n(B, this, o(W, this).call(this)), clearTimeout(o(V, this));
      let s = (async () => {
        let n = null;
        try {
          n = ye(await Me(i.getStoreOffers(t), re))
        } catch {
          n = null
        }
        r === o(R, this) && (n ? (e(o(N, this), {
          offers: n,
          platform: t,
          fetchedAt: o(W, this).call(this)
        }), e(o(P, this), !1)) : e(o(P, this), !0))
      })().finally(() => {
        o(z, this) === s && n(z, this, null), !(r !== o(R, this) || !o(L, this)) && (a(G, this, Q).call(this), a(G, this, Z).call(this))
      });
      return n(z, this, s), s
    }
    promotionFor(e, t, n) {
      var r, i;
      let o = (r = a(G, this, Ie).call(this)) == null ? void 0 : r.products[String(e)],
        s = [n ? o == null || (i = o.rolePromotions) == null ? void 0 : i[n] : void 0, o == null ? void 0 : o.promotion];
      for (let e of s) {
        if (!e || !e.providers.includes(t)) continue;
        let n = Date.parse(e.startsAt),
          r = Date.parse(e.endsAt);
        if (this.now >= n && this.now < r) return e
      }
      return null
    }
    saleSummary(e, t) {
      let n = b(e == null ? void 0 : e.country);
      return D(xe(l(o(F, this))).filter(e => !t || e.currency === t).map(t => {
        var r;
        return (r = this.packPricing({
          productId: t.productId,
          provider: `fastspring`,
          currency: n,
          fallbackMinor: x(t.priceCents, n),
          role: e == null ? void 0 : e.role
        })) == null ? void 0 : r.offer
      }))
    }
    verifiedPrices(e, t) {
      var n;
      return ((n = a(G, this, Le).call(this)) == null || (n = n.products[String(e)]) == null || (n = n.prices) == null ? void 0 : n[t]) ?? []
    }
    verifiedPrice(e, t, n) {
      let r = n.toUpperCase();
      return this.verifiedPrices(e, t).find(e => e.currency === r) ?? null
    }
    packPricing(e) {
      if (l(o(F, this)) !== `web`) return null;
      let t = this.verifiedPrice(e.productId, e.provider, e.currency),
        n = t ? {
          amountMinor: t.amountMinor,
          currency: t.currency,
          verified: !0
        } : {
          amountMinor: e.fallbackMinor,
          currency: e.currency.toUpperCase(),
          verified: !1
        },
        r = this.promotionFor(e.productId, e.provider, e.role),
        i = r ? C(n.amountMinor, n.currency, r) : null,
        s = r && i ? {
          kind: `sale`,
          promotion: r,
          estimate: i,
          verifiedPrice: n.verified,
          endsAt: Date.parse(r.endsAt)
        } : null,
        c = a(G, this, Fe).call(this, e, n);
      return {
        price: n,
        offer: c && (!s || c.estimate.discountMinor >= s.estimate.discountMinor) ? c : s,
        sale: s
      }
    }
  };

function Fe(e, t) {
  let n = e.coupon;
  if (!n || !n.validation.productIds.includes(e.productId)) return null;
  let {
    promotion: r
  } = n.validation, i = Date.parse(r.endsAt);
  if (!Number.isFinite(i) || this.now >= i) return null;
  let a = C(t.amountMinor, t.currency, r);
  return a ? {
    kind: `coupon`,
    code: n.code,
    promotion: r,
    estimate: a,
    verifiedPrice: t.verified,
    endsAt: i
  } : null
}

function q() {
  let e = l(o(N, this));
  return l(o(F, this)) === `web` && (e == null ? void 0 : e.platform) === `web` ? e : null
}

function Ie() {
  let e = a(G, this, q).call(this);
  return !e || l(o(P, this)) || !e.offers.promotionsEnabled ? null : this.now - e.fetchedAt <= 18e4 ? e.offers : null
}

function Le() {
  let e = a(G, this, q).call(this);
  return e && this.now - e.fetchedAt <= 6e5 ? e.offers : null
}

function J(t) {
  if (o(L, this) || (n(L, this, !0), typeof document < `u` && document.addEventListener(`visibilitychange`, o(K, this))), p.load(t), a(G, this, Q).call(this), l(o(F, this)) !== t) {
    var r;
    e(o(F, this), t, !0), n(R, this, (r = o(R, this), r++, r)), n(z, this, null), this.refresh();
    return
  }
  o(W, this).call(this) - o(B, this) >= ie ? this.refresh() : a(G, this, Z).call(this)
}

function Re() {
  n(L, this, !1), clearTimeout(o(V, this)), clearTimeout(o(H, this)), typeof document < `u` && document.removeEventListener(`visibilitychange`, o(K, this))
}

function Y() {
  return o(I, this).some(e => !e.background) ? g : ne
}

function X() {
  return typeof document < `u` && document.visibilityState === `hidden`
}

function Z() {
  if (clearTimeout(o(V, this)), !o(L, this) || a(G, this, X).call(this) || o(z, this)) return;
  let e = Math.max(0, o(B, this) + a(G, this, Y).call(this) - o(W, this).call(this));
  n(V, this, setTimeout(() => void this.refresh(), e))
}

function Q() {
  this.now = o(W, this).call(this), clearTimeout(o(H, this)), !(!o(L, this) || a(G, this, X).call(this)) && n(H, this, setTimeout(() => a(G, this, Q).call(this), a(G, this, ze).call(this)))
}

function ze() {
  var e;
  let t = ae,
    n = ((e = a(G, this, q).call(this)) == null ? void 0 : e.offers.products) ?? {};
  for (let e of Object.values(n)) {
    let n = [e.promotion, ...Object.values(e.rolePromotions ?? {})];
    for (let e of n)
      if (e)
        for (let n of [Date.parse(e.startsAt), Date.parse(e.endsAt)]) {
          let e = n - this.now;
          e > 0 && e + _ < t && (t = e + _)
        }
  }
  return Math.max(t, _)
}
var Be = new Pe,
  $ = new WeakMap,
  Ve = new class {
    constructor() {
      s(this, $, r(null))
    }
    get(e) {
      let t = l(o($, this));
      return t && t.userId === e ? t.coupon : null
    }
    set(t, n) {
      e(o($, this), {
        userId: t,
        coupon: n
      })
    }
    clear() {
      e(o($, this), null)
    }
  };
export {
  Ve as _, x as a, D as b, O as c, Se as d, Ce as f, k as g, Ee as h, j as i, Oe as l, ue as m, ke as n, De as o, we as p, je as r, S as s, de as t, Ae as u, b as v, Be as y
};