import {
  L as e,
  U as t
} from "./CY4xnHE6.js";
import {
  t as n
} from "./Ch_E3y4B.js";
var r = {
    lat: 84.4825,
    lng: -97.998,
    cell: 72,
    house: 24,
    rings: 79
  },
  {
    tileSize: i,
    zoom: a
  } = t.seasons[e],
  o = new n(i),
  s = r.cell,
  c = r.house,
  l = r.rings,
  [u, d] = o.latLonToPixelsFloor(r.lat, r.lng, a),
  f = {
    x: u - u % i,
    y: d - d % i
  };

function p(e, t) {
  let [n, i] = o.latLonToPixelsFloor(e, t, a), c = Math.floor((n - f.x) / s), l = Math.floor((i - f.y) / s);
  return Math.max(Math.abs(c), Math.abs(l)) > r.rings ? null : {
    x: c,
    y: l
  }
}

function m(e) {
  let t = e.getSource(`pixel-art-layer`);
  return !!t && Math.round(e.getZoom() + Math.log2(512 / t.tileSize)) >= a
}

function h(e) {
  let {
    lat: t,
    lng: n
  } = e.getCenter();
  return m(e) && !!p(t, n)
}
export {
  h as a, l as i, c as n, m as o, f as r, s as t
};