import {
  t as e
} from "./DaUf80iM.js";
import {
  t
} from "./DTN_EnJ_.js";
var n = [{
    key: `dashboard`,
    href: `/dashboard/home`,
    label: () => e.home(),
    permissions: t.dashboard.summary
  }, {
    key: `support`,
    href: `/dashboard/support`,
    label: () => e.support_title(),
    permissions: [...t.support.view, t.support.config, t.support.manage_levels]
  }, {
    key: `mods`,
    href: `/dashboard/team`,
    label: () => e.team(),
    permissions: t.dashboard.team
  }, {
    key: `appeals`,
    href: `/dashboard/appeals`,
    label: () => e.appeals(),
    permissions: t.dashboard.banAppeals
  }, {
    key: `tickets`,
    href: `/dashboard/tickets`,
    label: () => e.tickets(),
    permissions: t.dashboard.allTickets
  }, {
    key: `my-tickets`,
    href: `/dashboard/my-tickets`,
    label: () => e.my_tickets_title(),
    permissions: t.tickets.only(`setStatus`, `revert`)
  }, {
    key: `metrics`,
    href: `/dashboard/metrics`,
    label: () => e.metrics(),
    permissions: t.dashboard.metrics.but(`playersList`, `playersDashboardsShare`)
  }, {
    key: `users`,
    href: `/dashboard/users`,
    label: () => e.users(),
    permissions: t.dashboard.users
  }, {
    key: `businesses`,
    href: `/dashboard/businesses`,
    label: () => e.businesses(),
    permissions: t.dashboard.businesses
  }, {
    key: `staff`,
    href: `/dashboard/staff`,
    label: () => e.staff(),
    permissions: [...t.dashboard.roles.only(`set`), ...t.dashboard.permissions]
  }, {
    key: `view-logs`,
    href: `/dashboard/view-logs`,
    label: () => e.view_logs_title(),
    permissions: t.dashboard.viewLogs
  }, {
    key: `alliances`,
    href: `/dashboard/alliances`,
    label: () => e.alliances(),
    permissions: t.dashboard.alliances
  }, {
    key: `protections`,
    href: `/dashboard/protections`,
    label: () => e.protection_title(),
    permissions: t.dashboard.protections
  }, {
    key: `audit-logs`,
    href: `/dashboard/audit-logs`,
    label: () => e.audit_logs(),
    permissions: t.dashboard.auditLogs.only(`see`)
  }, {
    key: `ticket-reversals`,
    href: `/dashboard/ticket-reversals`,
    label: () => e.ticket_reversals_title(),
    permissions: t.tickets.only(`revertReview`)
  }, {
    key: `store-manager`,
    href: `/dashboard/store-manager`,
    label: () => e.store_manager(),
    permissions: t.dashboard.storeManager
  }, {
    key: `punishment-analysis`,
    href: `/dashboard/punishment-analysis`,
    label: () => e.punishment_analysis_tab(),
    permissions: t.dashboard.punishmentAnalysis
  }, {
    key: `anticheat`,
    href: `/dashboard/anticheat`,
    label: () => `Anticheat`,
    permissions: t.dashboard.anticheat
  }, {
    key: `commerce`,
    href: `/dashboard/commerce`,
    label: () => e.commerce_title(),
    permissions: t.commerce.only(`viewCatalog`, `viewSync`, `viewFinancials`, `viewPurchases`, `viewAudit`)
  }],
  r = [{
    key: `metrics-tickets`,
    href: `/dashboard/metrics/tickets`,
    label: () => e.tickets(),
    permissions: t.dashboard.metrics.only(`tickets`)
  }, {
    key: `metrics-onboarding`,
    href: `/dashboard/metrics/onboarding`,
    label: () => e.metrics_onboarding(),
    permissions: t.dashboard.metrics.only(`onboarding`)
  }, {
    key: `metrics-notices`,
    href: `/dashboard/metrics/notices`,
    label: () => e.metrics_notices(),
    permissions: t.dashboard.metrics.only(`notices`)
  }, {
    key: `metrics-players`,
    href: `/dashboard/metrics/players`,
    label: () => e.players(),
    permissions: t.dashboard.metrics.only(`players`)
  }, {
    key: `metrics-revenue`,
    href: `/dashboard/metrics/revenue`,
    label: () => e.metrics_revenue(),
    permissions: t.dashboard.metrics.only(`revenue`)
  }],
  i = [{
    key: `team-tickets`,
    href: `/dashboard/team/leaderboard-tickets`,
    label: () => `${e.leaderboard()} (${e.tickets()})`,
    permissions: t.dashboard.team.only(`tickets`)
  }, {
    key: `team-reports`,
    href: `/dashboard/team/leaderboard-reports`,
    label: () => `${e.leaderboard()} (${e.reports()})`,
    permissions: t.dashboard.team.only(`reports`)
  }],
  a = [{
    key: `staff-roles`,
    href: `/dashboard/staff/roles`,
    label: () => e.staff_roles_title(),
    permissions: t.dashboard.roles.only(`set`)
  }, {
    key: `staff-permissions`,
    href: `/dashboard/staff/permissions`,
    label: () => e.permissions(),
    permissions: t.dashboard.permissions
  }];

function o(...e) {
  return e.map(e => n.find(t => t.key === e))
}
var s = [{
  key: `home`,
  label: () => e.home(),
  pages: o(`dashboard`)
}, {
  key: `support`,
  label: () => e.support_title(),
  pages: o(`support`)
}, {
  key: `moderation`,
  label: () => e.moderation(),
  pages: o(`tickets`, `my-tickets`, `appeals`, `ticket-reversals`, `punishment-analysis`, `anticheat`, `protections`, `mods`)
}, {
  key: `community`,
  label: () => e.dashboard_group_community(),
  pages: o(`users`, `alliances`, `businesses`)
}, {
  key: `metrics`,
  label: () => e.metrics(),
  pages: r
}, {
  key: `store`,
  label: () => e.store(),
  pages: o(`store-manager`, `commerce`)
}, {
  key: `admin`,
  label: () => e.admin(),
  pages: o(`staff`, `audit-logs`, `view-logs`)
}];

function c(e, t) {
  return e === t || e.startsWith(t + `/`)
}
var l = n.filter(e => e.key === `commerce` || e.key === `metrics`);

function u(e) {
  return l.some(t => c(e, t.href))
}

function d(e) {
  return s.map(t => ({
    ...t,
    pages: t.pages.filter(t => e.hasAnyPermission(t.permissions))
  })).filter(e => e.pages.length > 0)
}
var f = [{
  key: `commerce-overview`,
  href: `/dashboard/commerce`,
  label: () => e.commerce_tab_overview(),
  permissions: t.commerce.only(`viewCatalog`, `viewSync`, `viewFinancials`)
}, {
  key: `commerce-catalog`,
  href: `/dashboard/commerce/catalog`,
  label: () => e.commerce_tab_catalog(),
  permissions: t.commerce.only(`viewCatalog`)
}, {
  key: `commerce-products`,
  href: `/dashboard/commerce/products`,
  label: () => e.commerce_tab_products(),
  permissions: t.commerce.only(`viewCatalog`)
}, {
  key: `commerce-changes`,
  href: `/dashboard/commerce/changes`,
  label: () => e.commerce_tab_changes(),
  permissions: t.commerce.only(`viewCatalog`)
}, {
  key: `commerce-promotions`,
  href: `/dashboard/commerce/promotions`,
  label: () => e.commerce_tab_promotions(),
  permissions: t.commerce.only(`viewCatalog`)
}, {
  key: `commerce-sales`,
  href: `/dashboard/commerce/sales`,
  label: () => e.commerce_tab_sales(),
  permissions: t.commerce.only(`viewFinancials`)
}, {
  key: `commerce-purchases`,
  href: `/dashboard/commerce/purchases`,
  label: () => e.commerce_tab_purchases(),
  permissions: t.commerce.only(`viewPurchases`)
}, {
  key: `commerce-providers`,
  href: `/dashboard/commerce/providers`,
  label: () => e.commerce_tab_providers(),
  permissions: t.commerce.only(`viewSync`)
}, {
  key: `commerce-history`,
  href: `/dashboard/commerce/history`,
  label: () => e.commerce_tab_history(),
  permissions: t.commerce.only(`viewAudit`)
}];

function p(e) {
  if (e === `/dashboard/commerce`) {
    var r;
    return (r = n.find(e => e.key === `commerce`)) == null ? void 0 : r.permissions
  }
  if (!e.startsWith(`/dashboard/commerce/`)) return;
  let i = [...f].filter(e => e.href !== `/dashboard/commerce`).find(t => e === t.href || e.startsWith(t.href + `/`));
  return i ? /^\/dashboard\/commerce\/changes\/new$/.test(e) ? t.commerce.only(`draftChanges`) : /^\/dashboard\/commerce\/promotions\/new$/.test(e) ? t.commerce.only(`managePromotions`) : /^\/dashboard\/commerce\/products\/(new|[^/]+\/edit)$/.test(e) ? t.commerce.only(`manageProducts`) : i.permissions : []
}

function m(e) {
  var o;
  let s = e.replace(/\/$/, ``),
    c = p(s);
  if (c) return c;
  let l = [...i, ...a].find(e => e.href === s);
  if (l) return l.permissions;
  if (/^\/dashboard\/ticket-reversals\/[^/]+$/.test(s)) return t.tickets.only(`revertReview`);
  let u = r.find(e => e.href === s);
  return u ? u.permissions : ((o = n.find(e => e.href === s)) == null ? void 0 : o.permissions) ?? []
}

function h(e) {
  return n.find(t => e.hasAnyPermission(t.permissions))
}
export {
  a,
  h as c,
  d,
  l as i,
  c as l,
  n,
  i as o,
  r,
  m as s,
  f as t,
  u
};