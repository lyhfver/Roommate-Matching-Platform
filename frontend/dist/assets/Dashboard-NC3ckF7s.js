import { g as getStats } from "./admin-D6TnXfAK.js";
import { _ as _export_sfc, o as onMounted, s as withDirectives, c as createElementBlock, b as createBaseVNode, F as Fragment, q as renderList, t as toDisplayString, d as createVNode, w as withCtx, v as resolveDirective, i as ref, h as computed, r as resolveComponent, l as openBlock, J as normalizeStyle, m as createTextVNode } from "./index--Yaq72UP.js";
const _hoisted_1 = { class: "stat-grid" };
const _hoisted_2 = { class: "stat-label" };
const _hoisted_3 = { class: "chart-grid" };
const _hoisted_4 = { class: "card" };
const _hoisted_5 = { class: "bars" };
const _hoisted_6 = { class: "bar-value" };
const _hoisted_7 = { class: "bar-track" };
const _hoisted_8 = { class: "bar-date" };
const _hoisted_9 = { class: "card" };
const _hoisted_10 = { class: "weight-name" };
const _hoisted_11 = { class: "weight-num" };
const _hoisted_12 = { class: "card" };
const days = 7;
const _sfc_main = {
  __name: "Dashboard",
  setup(__props) {
    const DIM_NAMES = { SLEEP: "作息", HYGIENE: "卫生", SMOKING: "吸烟", SOCIAL: "社交", PET: "宠物" };
    const loading = ref(false);
    const stats = ref({ trend: [], matchWeights: {}, topPosts: [] });
    const statCards = computed(() => [
      { label: "帖子总数", value: stats.value.postTotal ?? "—", color: "#0d9488" },
      { label: "待审核帖子", value: stats.value.postPending ?? "—", color: "#f59e0b" },
      { label: "招募中帖子", value: stats.value.postActive ?? "—", color: "#2563eb" },
      { label: "注册用户", value: stats.value.userTotal ?? "—", color: "#7c3aed" },
      { label: "封禁用户", value: stats.value.userBanned ?? "—", color: "#ef4444" },
      { label: "待处理举报", value: stats.value.reportPending ?? "—", color: "#dc2626" },
      { label: "今日新帖", value: stats.value.todayNewPosts ?? "—", color: "#059669" },
      { label: "今日新用户", value: stats.value.todayNewUsers ?? "—", color: "#0891b2" }
    ]);
    function barHeight(count) {
      const max = Math.max(1, ...stats.value.trend.map((t) => t.count));
      return Math.max(4, Math.round(count / max * 120)) + "px";
    }
    async function load() {
      loading.value = true;
      try {
        const res = await getStats(days);
        stats.value = res.data;
      } finally {
        loading.value = false;
      }
    }
    onMounted(load);
    return (_ctx, _cache) => {
      const _component_el_progress = resolveComponent("el-progress");
      const _component_el_table_column = resolveComponent("el-table-column");
      const _component_el_table = resolveComponent("el-table");
      const _directive_loading = resolveDirective("loading");
      return withDirectives((openBlock(), createElementBlock("div", null, [
        createBaseVNode("div", _hoisted_1, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(statCards.value, (s) => {
            return openBlock(), createElementBlock("div", {
              key: s.label,
              class: "stat-card card"
            }, [
              createBaseVNode("div", {
                class: "stat-value",
                style: normalizeStyle({ color: s.color })
              }, toDisplayString(s.value), 5),
              createBaseVNode("div", _hoisted_2, toDisplayString(s.label), 1)
            ]);
          }), 128))
        ]),
        createBaseVNode("div", _hoisted_3, [
          createBaseVNode("div", _hoisted_4, [
            createBaseVNode("h3", { class: "section-title" }, "近 " + toDisplayString(days) + " 天发帖趋势"),
            createBaseVNode("div", _hoisted_5, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(stats.value.trend, (item) => {
                return openBlock(), createElementBlock("div", {
                  key: item.date,
                  class: "bar-col"
                }, [
                  createBaseVNode("div", _hoisted_6, toDisplayString(item.count), 1),
                  createBaseVNode("div", _hoisted_7, [
                    createBaseVNode("div", {
                      class: "bar-fill",
                      style: normalizeStyle({ height: barHeight(item.count) })
                    }, null, 4)
                  ]),
                  createBaseVNode("div", _hoisted_8, toDisplayString(item.date), 1)
                ]);
              }), 128))
            ])
          ]),
          createBaseVNode("div", _hoisted_9, [
            _cache[0] || (_cache[0] = createBaseVNode("h3", { class: "section-title" }, "匹配维度权重", -1)),
            _cache[1] || (_cache[1] = createBaseVNode("p", { class: "muted weight-desc" }, "来自系统配置 match.weights，匹配引擎按此加权计算", -1)),
            (openBlock(true), createElementBlock(Fragment, null, renderList(stats.value.matchWeights, (weight, dim) => {
              return openBlock(), createElementBlock("div", {
                key: dim,
                class: "weight-row"
              }, [
                createBaseVNode("span", _hoisted_10, toDisplayString(DIM_NAMES[dim] || dim), 1),
                createVNode(_component_el_progress, {
                  percentage: weight,
                  "stroke-width": 8,
                  color: "#0d9488"
                }, null, 8, ["percentage"]),
                createBaseVNode("span", _hoisted_11, toDisplayString(weight) + "%", 1)
              ]);
            }), 128))
          ])
        ]),
        createBaseVNode("div", _hoisted_12, [
          _cache[2] || (_cache[2] = createBaseVNode("h3", { class: "section-title" }, "活跃帖子 Top5（按浏览量）", -1)),
          createVNode(_component_el_table, {
            data: stats.value.topPosts,
            style: { "width": "100%" }
          }, {
            default: withCtx(() => [
              createVNode(_component_el_table_column, {
                prop: "id",
                label: "ID",
                width: "70"
              }),
              createVNode(_component_el_table_column, {
                prop: "title",
                label: "标题",
                "min-width": "240",
                "show-overflow-tooltip": ""
              }),
              createVNode(_component_el_table_column, {
                prop: "district",
                label: "区域",
                width: "90"
              }),
              createVNode(_component_el_table_column, {
                label: "租金",
                width: "110"
              }, {
                default: withCtx(({ row }) => [
                  createTextVNode("¥" + toDisplayString(Number(row.rent).toLocaleString()) + "/月", 1)
                ]),
                _: 1
              }),
              createVNode(_component_el_table_column, {
                prop: "viewCount",
                label: "浏览量",
                width: "90",
                sortable: ""
              }),
              createVNode(_component_el_table_column, {
                prop: "favoriteCount",
                label: "收藏数",
                width: "90",
                sortable: ""
              }),
              createVNode(_component_el_table_column, {
                label: "发帖人",
                width: "110"
              }, {
                default: withCtx(({ row }) => {
                  var _a;
                  return [
                    createTextVNode(toDisplayString((_a = row.poster) == null ? void 0 : _a.nickname), 1)
                  ];
                }),
                _: 1
              })
            ]),
            _: 1
          }, 8, ["data"])
        ])
      ])), [
        [_directive_loading, loading.value]
      ]);
    };
  }
};
const Dashboard = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-4155d786"]]);
export {
  Dashboard as default
};
