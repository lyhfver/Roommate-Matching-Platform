import "./index--Yaq72UP.js";
function formatTime(value) {
  if (!value) return "";
  const date = new Date(String(value).replace("T", " ").replace(/-/g, "/"));
  if (isNaN(date.getTime())) return String(value);
  const now = /* @__PURE__ */ new Date();
  const diff = now - date;
  const minute = 60 * 1e3;
  const hour = 60 * minute;
  const day = 24 * hour;
  if (diff < minute) return "刚刚";
  if (diff < hour) return `${Math.floor(diff / minute)} 分钟前`;
  if (diff < day && date.getDate() === now.getDate()) return `${Math.floor(diff / hour)} 小时前`;
  const pad = (n) => String(n).padStart(2, "0");
  if (date.getFullYear() === now.getFullYear()) {
    return `${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}`;
  }
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}
function genderName(gender) {
  return { 0: "保密", 1: "男", 2: "女" }[gender] || "保密";
}
function genderReqName(value) {
  return { 0: "不限", 1: "仅限男", 2: "仅限女" }[value] || "不限";
}
function formatRegion(province, city, district) {
  const p = province || "";
  const c = city || "";
  const d = district || "";
  if (!c && !d) return p;
  if (p === c) return `${p}${d}`;
  return `${p}${c}${d}`;
}
function findRegionPath(tree, province, city, district) {
  var _a, _b;
  const p = tree.find((n) => n.name === province);
  if (!p) return [];
  if (!city) return [p.id];
  const c = (_a = p.children) == null ? void 0 : _a.find((n) => n.name === city);
  if (!c) return [p.id];
  if (!district) return [p.id, c.id];
  const d = (_b = c.children) == null ? void 0 : _b.find((n) => n.name === district);
  return d ? [p.id, c.id, d.id] : [p.id, c.id];
}
const POST_STATUS = {
  0: { text: "待审核", type: "warning" },
  1: { text: "招募中", type: "success" },
  2: { text: "已驳回", type: "danger" },
  3: { text: "已下架", type: "info" },
  4: { text: "已过期", type: "info" }
};
const MATCH_STATUS = {
  MATCH: { text: "匹配", type: "success" },
  PARTIAL: { text: "部分匹配", type: "warning" },
  MISMATCH: { text: "不匹配", type: "danger" },
  UNSET: { text: "未设置", type: "info" }
};
const AVATAR_COLORS = ["#0d9488", "#2563eb", "#d97706", "#dc2626", "#7c3aed", "#059669", "#db2777", "#0891b2"];
function avatarColor(id) {
  return AVATAR_COLORS[Number(id || 0) % AVATAR_COLORS.length];
}
export {
  MATCH_STATUS as M,
  POST_STATUS as P,
  formatRegion as a,
  genderReqName as b,
  findRegionPath as c,
  avatarColor as d,
  formatTime as f,
  genderName as g
};
