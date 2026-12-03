const __vite__mapDeps = (i, m = __vite__mapDeps, d = (m.f || (m.f = ["./NdKaZy1g.js", "./DXDHrD2o.js", "./BDWbPbSm.js", "./BWhVOXNT.js", "./DaUf80iM.js", "./DgQwqhaR.js", "./C2uvvXt3.js", "./a7QZC4SB.js", "./pKOrQQBa.js", "./Dh9u78hW.js", "./DJf9i38S.js", "./CNLmQ5eR.js", "./DzedHffB.js", "./BrohplP5.js", "./3-tqpL5j.js", "./Ci7aC_vl.js", "./DCEagYC0.js"]))) => i.map(i => d[i]);
import {
  Xt as e,
  Yt as t
} from "./DXDHrD2o.js";
import "./BDWbPbSm.js";
import {
  o as n
} from "./DgQwqhaR.js";
import {
  Ct as r,
  Kt as i
} from "./C2uvvXt3.js";
import {
  t as a
} from "./nQkFOs4V.js";
import {
  s as o
} from "./BGL3fwXZ.js";
import {
  t as s
} from "./DCEagYC0.js";
var c = e({
  status: `unavailable`
});
async function l() {
  let e = t(c);
  if (e.status === `available`) {
    c.set({
      status: `prompting`
    });
    try {
      return await e.event.prompt()
    } finally {
      t(c).status === `prompting` && c.set({
        status: `unavailable`
      })
    }
  }
}

function u() {
  return window.matchMedia(`(display-mode: standalone)`).matches || `standalone` in window.navigator && window.navigator.standalone === !0
}
var d = new s(`twa:force_twa`, void 0, {
  syncTabs: !1,
  storage: `session`
});

function f() {
  return a.isIOSApp() ? `ios` : !u() || d.current === !1 ? `web` : d.current || document.referrer.startsWith(`android-app://`) ? `android` : `web`
}

function p() {
  let e = `last-unfocus`,
    t = new AbortController,
    s = window.pwaInstallPrompt;
  if (window.pwaInstallPrompt = void 0, s && c.set({
      status: `available`,
      event: s
    }), window.addEventListener(`beforeinstallprompt`, e => {
      e.preventDefault(), window.pwaInstallPrompt === e && (window.pwaInstallPrompt = void 0), c.set({
        status: `available`,
        event: e
      })
    }, {
      signal: t.signal
    }), window.addEventListener(`appinstalled`, () => {
      c.set({
        status: `installed`
      })
    }, {
      signal: t.signal
    }), u() && queueMicrotask(async () => {
      let {
        TWAServices: e
      } = await n(async () => {
        let {
          TWAServices: e
        } = await import(`./NdKaZy1g.js`).then(e => e.i);
        return {
          TWAServices: e
        }
      }, __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16]), import.meta.url);
      await e.onInit(t)
    }), u() || a.isIOSApp()) {
    let n = () => {
        let t = localStorage.getItem(e);
        if (t) {
          let e = parseInt(t, 10);
          Date.now() - e > 5 * r.minute && window.location.reload()
        }
      },
      a = () => {
        localStorage.setItem(e, Date.now().toString());
        let t = i.map;
        if (t) {
          let e = t.getCenter(),
            n = t.getZoom();
          o(e, n)
        }
      };
    document.addEventListener(`visibilitychange`, () => {
      document.visibilityState === `visible` ? n() : a()
    }, {
      signal: t.signal
    }), window.addEventListener(`pageshow`, n, {
      signal: t.signal
    }), window.addEventListener(`pagehide`, a, {
      signal: t.signal
    })
  }
  return () => {
    t.abort(), c.set({
      status: `unavailable`
    })
  }
}
export {
  f as a, c as i, u as n, p as o, l as r, d as t
};