import {
  L as e,
  U as t
} from "./CRMKdo6B.js";
import {
  t as n
} from "./C6dCZsqP.js";
import {
  t as r
} from "./DLPpYcjh.js";
var i = {
    lat: 84.4825,
    lng: -97.998,
    cell: 72,
    house: 24,
    rings: 79
  },
  {
    tileSize: a,
    zoom: o
  } = t.seasons[e],
  s = new n(a),
  c = i.cell,
  l = i.house,
  u = i.rings,
  [d, f] = s.latLonToPixelsFloor(i.lat, i.lng, o),
  p = {
    x: d - d % a,
    y: f - f % a
  };

function m(e, t) {
  let [n, r] = s.latLonToPixelsFloor(e, t, o), a = Math.floor((n - p.x) / c), l = Math.floor((r - p.y) / c);
  return Math.max(Math.abs(a), Math.abs(l)) > i.rings ? null : {
    x: a,
    y: l
  }
}

function h(e) {
  let t = e.getSource(`pixel-art-layer`);
  return !!t && Math.round(e.getZoom() + Math.log2(512 / t.tileSize)) >= o
}

function g(e) {
  let {
    lat: t,
    lng: n
  } = e.getCenter();
  return h(e) && !!m(t, n)
}
var _ = r.PUBLIC_ALBUM_URL || `https://backend.wplace.live/album`;
export {
  u as a, p as i, c as n, g as o, l as r, h as s, _ as t
};