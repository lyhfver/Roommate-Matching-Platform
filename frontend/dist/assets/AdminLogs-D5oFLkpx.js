import { k as getAdminLogs } from "./admin-D6TnXfAK.js";
import { f as formatTime } from "./format-DD1wLH8o.js";
import { _ as _export_sfc, o as onMounted, s as withDirectives, c as createElementBlock, d as createVNode, w as withCtx, b as createBaseVNode, v as resolveDirective, i as ref, r as resolveComponent, l as openBlock, m as createTextVNode, t as toDisplayString, e as unref } from "./index--Yaq72UP.js";
const _hoisted_1 = { class: "card" };
const _hoisted_2 = { class: "pager" };
const size = 20;
const _sfc_main = {
  __name: "AdminLogs",
  setup(__props) {
    const ACTION_TEXT = {
      POST_APPROVE: "审核通过",
      POST_REJECT: "审核驳回",
      POST_OFFLINE: "帖子下架",
      USER_BAN: "封禁用户",
      USER_UNBAN: "解除封禁",
      REPORT_HANDLE: "处理举报",
      REPORT_IGNORE: "忽略举报"
    };
    const ACTION_TYPE = {
      POST_APPROVE: "success",
      POST_REJECT: "danger",
      POST_OFFLINE: "warning",
      USER_BAN: "danger",
      USER_UNBAN: "success",
      REPORT_HANDLE: "primary",
      REPORT_IGNORE: "info"
    };
    const logs = ref([]);
    const total = ref(0);
    const page = ref(1);
    const loading = ref(false);
    async function load() {
      loading.value = true;
      try {
        const res = await getAdminLogs({ page: page.value, size });
        logs.value = res.data.records;
        total.value = res.data.total;
      } finally {
        loading.value = false;
      }
    }
    function onPageChange(p) {
      page.value = p;
      load();
    }
    onMounted(load);
    return (_ctx, _cache) => {
      const _component_el_table_column = resolveComponent("el-table-column");
      const _component_el_tag = resolveComponent("el-tag");
      const _component_el_table = resolveComponent("el-table");
      const _component_el_pagination = resolveComponent("el-pagination");
      const _directive_loading = resolveDirective("loading");
      return withDirectives((openBlock(), createElementBlock("div", _hoisted_1, [
        createVNode(_component_el_table, {
          data: logs.value,
          style: { "width": "100%" }
        }, {
          default: withCtx(() => [
            createVNode(_component_el_table_column, {
              prop: "id",
              label: "ID",
              width: "70"
            }),
            createVNode(_component_el_table_column, {
              prop: "adminName",
              label: "操作管理员",
              width: "120"
            }),
            createVNode(_component_el_table_column, {
              label: "操作",
              width: "150"
            }, {
              default: withCtx(({ row }) => [
                createVNode(_component_el_tag, {
                  size: "small",
                  effect: "light",
                  type: ACTION_TYPE[row.action] || "info"
                }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(ACTION_TEXT[row.action] || row.action), 1)
                  ]),
                  _: 2
                }, 1032, ["type"])
              ]),
              _: 1
            }),
            createVNode(_component_el_table_column, {
              prop: "targetType",
              label: "目标类型",
              width: "90"
            }),
            createVNode(_component_el_table_column, {
              prop: "targetId",
              label: "目标ID",
              width: "90"
            }),
            createVNode(_component_el_table_column, {
              prop: "detail",
              label: "说明",
              "min-width": "220",
              "show-overflow-tooltip": ""
            }),
            createVNode(_component_el_table_column, {
              label: "时间",
              width: "160"
            }, {
              default: withCtx(({ row }) => [
                createTextVNode(toDisplayString(unref(formatTime)(row.createTime)), 1)
              ]),
              _: 1
            })
          ]),
          _: 1
        }, 8, ["data"]),
        createBaseVNode("div", _hoisted_2, [
          createVNode(_component_el_pagination, {
            background: "",
            layout: "prev, pager, next",
            total: total.value,
            "page-size": size,
            "current-page": page.value,
            onCurrentChange: onPageChange
          }, null, 8, ["total", "current-page"])
        ])
      ])), [
        [_directive_loading, loading.value]
      ]);
    };
  }
};
const AdminLogs = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-95e7c5ea"]]);
export {
  AdminLogs as default
};
