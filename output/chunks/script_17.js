import {
  Ft as e,
  Gt as t,
  Ht as n,
  Lt as r,
  Nt as i,
  Ut as a,
  Vt as o,
  Wt as s,
  pt as c
} from "./DXDHrD2o.js";
var l = [`none`, `protanopia`, `deuteranopia`, `tritanopia`],
  u = {
    protanopia: [.152286, 1.052583, -.204868, .114503, .786281, .099216, -.003882, -.048116, 1.051998],
    deuteranopia: [.367322, .860646, -.227968, .280085, .672501, .047413, -.01182, .04294, .968881],
    tritanopia: [1.255528, -.076749, -.178779, -.078411, .930809, .147602, .004733, .691367, .3039]
  };

function d(e, t) {
  let n = Number.isFinite(t) ? Math.min(100, Math.max(0, t)) / 100 : 0,
    r = [1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0];
  if (e === `none` || n === 0) return r;
  let i = u[e],
    a = {
      protanopia: 0,
      deuteranopia: 1,
      tritanopia: 2
    } [e];
  for (let e = 0; e < 3; e++)
    if (e !== a)
      for (let t = 0; t < 3; t++) {
        let o = Number(e === t) - i[e * 3 + t],
          s = Number(a === t) - i[a * 3 + t];
        r[e * 5 + t] += n * (o + .7 * s)
      }
  return r
}
var f = [`plop`, `smallPlop`, `bigPlop`, `smallDropplet`, `droppletAndPlop`, `notification1`, `playerNotification`, `purchaseSuccess`, `purchaseFail`],
  p = `wplace:settings:v1`,
  m = [`charges`, `flagRefund`, `events`, `updates`, `patchNotes`, `dismissHint`],
  h = 800;

function g(e, t) {
  return typeof e == `number` && Number.isFinite(e) ? Math.round(Math.min(100, Math.max(0, e))) : t
}
var _ = new WeakMap,
  v = new WeakMap,
  y = new WeakMap,
  b = new WeakMap,
  x = new WeakMap,
  S = new WeakMap,
  C = new WeakMap,
  w = new WeakMap,
  T = new WeakMap,
  E = new WeakMap,
  D = new WeakMap,
  O = new WeakMap,
  k = new WeakMap,
  A = new WeakMap,
  j = new WeakMap,
  M = new WeakMap,
  N = new WeakMap,
  P = new WeakSet,
  F = class {
    get alerts() {
      return c(o(_, this))
    }
    set alerts(t) {
      e(o(_, this), t, !0)
    }
    get artOpacity() {
      return c(o(v, this))
    }
    set artOpacity(t) {
      e(o(v, this), t, !0)
    }
    get colorblindMode() {
      return c(o(y, this))
    }
    set colorblindMode(t) {
      e(o(y, this), t, !0)
    }
    get colorblindStrength() {
      return c(o(b, this))
    }
    set colorblindStrength(t) {
      e(o(b, this), t, !0)
    }
    get oldUi() {
      return c(o(x, this))
    }
    set oldUi(t) {
      e(o(x, this), t, !0)
    }
    get nativeCursor() {
      return c(o(S, this))
    }
    set nativeCursor(t) {
      e(o(S, this), t, !0), document.documentElement.toggleAttribute(`data-native-cursor`, t)
    }
    get showStoreWhilePainting() {
      return c(o(C, this))
    }
    set showStoreWhilePainting(t) {
      e(o(C, this), t, !0)
    }
    get showZoomWhilePaintingOverlay() {
      return c(o(w, this))
    }
    set showZoomWhilePaintingOverlay(t) {
      e(o(w, this), t, !0)
    }
    get showHotspots() {
      return c(o(T, this))
    }
    set showHotspots(t) {
      e(o(T, this), t, !0)
    }
    get showAllianceHqPins() {
      return c(o(E, this))
    }
    set showAllianceHqPins(t) {
      e(o(E, this), t, !0)
    }
    get dashboardPrivacy() {
      return c(o(D, this))
    }
    set dashboardPrivacy(t) {
      e(o(D, this), t, !0)
    }
    get sounds() {
      return c(o(O, this))
    }
    set sounds(t) {
      e(o(O, this), t, !0)
    }
    constructor() {
      t(this, P), s(this, _, r(i({
        charges: !0,
        flagRefund: !0,
        events: !0,
        updates: !0,
        patchNotes: !0,
        dismissHint: !0
      }))), s(this, v, r(100)), s(this, y, r(`none`)), s(this, b, r(100)), s(this, x, r(!1)), s(this, S, r(!1)), s(this, C, r(!0)), s(this, w, r(!1)), s(this, T, r(!0)), s(this, E, r(!0)), s(this, D, r(!1)), s(this, O, r(i(Object.fromEntries(f.map(e => [e, 50]))))), s(this, k, void 0), s(this, A, null), s(this, j, !1), s(this, M, 0), s(this, N, void 0), this.nativeCursor = !1;
      let e = a(P, this, I).call(this);
      e && (a(P, this, L).call(this, e), n(j, this, e.dirty === !0))
    }
    save() {
      var e;
      n(M, this, (e = o(M, this), e++, e)), n(j, this, !0);
      let t = a(P, this, z).call(this);
      return o(A, this) !== null && (clearTimeout(o(N, this)), n(N, this, setTimeout(() => void a(P, this, B).call(this), h))), t
    }
    async useAccount(e, t) {
      if (clearTimeout(o(N, this)), n(A, this, e), n(k, this, t), e === null) return;
      let r = a(P, this, I).call(this),
        i = o(M, this),
        s;
      try {
        s = (await t.getPlayerSettings()).settings
      } catch {
        return
      }
      o(A, this) === e && (o(M, this) !== i || (r == null ? void 0 : r.dirty) === !0 && r.userId === e ? n(j, this, !0) : s && typeof s == `object` ? (a(P, this, L).call(this, s), n(j, this, !1)) : n(j, this, r !== null), a(P, this, z).call(this), await a(P, this, B).call(this))
    }
    start() {
      window.addEventListener(`wplace:online`, () => void a(P, this, B).call(this)), window.addEventListener(`pagehide`, () => void a(P, this, B).call(this, !0))
    }
  };

function I() {
  try {
    let e = JSON.parse(localStorage.getItem(p) ?? `null`);
    return e && typeof e == `object` ? e : null
  } catch {
    return null
  }
}

function L(e) {
  var t, n;
  for (let t of m) {
    var r;
    typeof((r = e.alerts) == null ? void 0 : r[t]) == `boolean` && (this.alerts[t] = e.alerts[t])
  }
  typeof((t = e.alerts) == null ? void 0 : t.patchNotes) != `boolean` && (this.alerts.patchNotes = this.alerts.updates), this.artOpacity = g(e.artOpacity, 100), l.includes(e.colorblindMode) && (this.colorblindMode = e.colorblindMode), this.colorblindStrength = g(e.colorblindStrength, 100), typeof e.oldUi == `boolean` && (this.oldUi = e.oldUi), typeof e.nativeCursor == `boolean` && (this.nativeCursor = e.nativeCursor), typeof e.showStoreWhilePainting == `boolean` && (this.showStoreWhilePainting = e.showStoreWhilePainting), typeof e.showZoomWhilePaintingOverlay == `boolean` && (this.showZoomWhilePaintingOverlay = e.showZoomWhilePaintingOverlay), typeof e.showHotspots == `boolean` && (this.showHotspots = e.showHotspots), typeof e.showAllianceHqPins == `boolean` && (this.showAllianceHqPins = e.showAllianceHqPins), typeof e.dashboardPrivacy == `boolean` && (this.dashboardPrivacy = e.dashboardPrivacy);
  for (let t of f) this.sounds[t] = g((n = e.sounds) == null ? void 0 : n[t], 50)
}

function R() {
  return {
    alerts: {
      ...this.alerts
    },
    artOpacity: this.artOpacity,
    colorblindMode: this.colorblindMode,
    colorblindStrength: this.colorblindStrength,
    oldUi: this.oldUi,
    nativeCursor: this.nativeCursor,
    showStoreWhilePainting: this.showStoreWhilePainting,
    showZoomWhilePaintingOverlay: this.showZoomWhilePaintingOverlay,
    showHotspots: this.showHotspots,
    showAllianceHqPins: this.showAllianceHqPins,
    dashboardPrivacy: this.dashboardPrivacy,
    sounds: {
      ...this.sounds
    }
  }
}

function z() {
  try {
    return localStorage.setItem(p, JSON.stringify({
      ...a(P, this, R).call(this),
      userId: o(A, this),
      dirty: o(j, this)
    })), !0
  } catch {
    return !1
  }
}
async function B(e = !1) {
  clearTimeout(o(N, this));
  let t = o(A, this);
  if (t === null || !o(j, this) || !o(k, this)) return;
  let r = o(M, this);
  try {
    if (await o(k, this).savePlayerSettings(a(P, this, R).call(this), e), o(A, this) !== t || o(M, this) !== r) return;
    n(j, this, !1), a(P, this, z).call(this)
  } catch {}
}
var V = new F;
V.start();
export {
  d as i, V as n, l as r, f as t
};