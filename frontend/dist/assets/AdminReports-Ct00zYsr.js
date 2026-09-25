import { _ as _export_sfc, o as onMounted, c as createElementBlock, b as createBaseVNode, d as createVNode, w as withCtx, s as withDirectives, i as ref, r as resolveComponent, v as resolveDirective, l as openBlock, m as createTextVNode, t as toDisplayString, e as unref, F as Fragment, g as createBlock, E as ElMessageBox, x as ElMessage } from "./index--Yaq72UP.js";
import { h as getAdminReports, i as handleReport, j as ignoreReport } from "./admin-D6TnXfAK.js";
import { f as formatTime } from "./format-DD1wLH8o.js";
const _hoisted_1 = { class: "toolbar" };
const _hoisted_2 = { class: "card" };
const _hoisted_3 = { class: "pager" };
const size = 10;
const _sfc_main = {
  __name: "AdminReports",
  setup(__props) {
    const reports = ref([]);
    const total = ref(0);
    const page = ref(1);
    const status = ref("all");
    const type = ref("all");
    const loading = ref(false);
    async function load() {
      loading.value = true;
      try {
        const res = await getAdminReports({
          page: page.value,
          size,
          status: status.value === "all" ? void 0 : status.value,
          type: type.value === "all" ? void 0 : type.value
        });
        reports.value = res.data.records;
        total.value = res.data.total;
      } finally {
        loading.value = false;
      }
    }
    function onPageChange(p) {
      page.value = p;
      load();
    }
    async function handle(row) {
      const { value } = await ElMessageBox.prompt(
        `处理「${row.reason}」
请填写处理结果（如：核实后已下架帖子 / 已封禁用户）：`,
        "处理举报",
        {
          confirmButtonText: "确认处理",
          cancelButtonText: "取消",
          inputType: "textarea",
          inputValidator: (v) => v && v.trim() ? true : "处理结果不能为空"
        }
      );
      await handleReport(row.id, value.trim());
      ElMessage.success("已处理");
      load();
    }
    async function ignore(row) {
      const { value } = await ElMessageBox.prompt("请填写忽略原因：", "忽略举报", {
        confirmButtonText: "确认忽略",
        cancelButtonText: "取消",
        inputType: "textarea",
        inputValidator: (v) => v && v.trim() ? true : "忽略原因不能为空"
      });
      await ignoreReport(row.id, value.trim());
      ElMessage.success("已忽略");
      load();
    }
    function viewDetail(row) {
      ElMessageBox.alert(
        `处理结果：${row.handleResult || "—"}
处理时间：${formatTime(row.handleTime)}`,
        `举报 #${row.id} 处理详情`,
        { confirmButtonText: "知道了" }
      );
    }
    onMounted(load);
    return (_ctx, _cache) => {
      const _component_el_option = resolveComponent("el-option");
      const _component_el_select = resolveComponent("el-select");
      const _component_el_table_column = resolveComponent("el-table-column");
      const _component_el_tag = resolveComponent("el-tag");
      const _component_el_button = resolveComponent("el-button");
      const _component_el_table = resolveComponent("el-table");
      const _component_el_pagination = resolveComponent("el-pagination");
      const _directive_loading = resolveDirective("loading");
      return openBlock(), createElementBlock("div", null, [
        createBaseVNode("div", _hoisted_1, [
          createVNode(_component_el_select, {
            modelValue: status.value,
            "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => status.value = $event),
            style: { "width": "140px" },
            onChange: load
          }, {
            default: withCtx(() => [
              createVNode(_component_el_option, {
                label: "全部状态",
                value: "all"
              }),
              createVNode(_component_el_option, {
                label: "待处理",
                value: 0
              }),
              createVNode(_component_el_option, {
                label: "已处理",
                value: 1
              }),
              createVNode(_component_el_option, {
                label: "已忽略",
                value: 2
              })
            ]),
            _: 1
          }, 8, ["modelValue"]),
          createVNode(_component_el_select, {
            modelValue: type.value,
            "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => type.value = $event),
            style: { "width": "140px" },
            onChange: load
          }, {
            default: withCtx(() => [
              createVNode(_component_el_option, {
                label: "全部类型",
                value: "all"
              }),
              createVNode(_component_el_option, {
                label: "帖子举报",
                value: 1
              }),
              createVNode(_component_el_option, {
                label: "用户投诉",
                value: 2
              }),
              createVNode(_component_el_option, {
                label: "意见建议",
                value: 3
              })
            ]),
            _: 1
          }, 8, ["modelValue"])
        ]),
        withDirectives((openBlock(), createElementBlock("div", _hoisted_2, [
          createVNode(_component_el_table, {
            data: reports.value,
            style: { "width": "100%" }
          }, {
            default: withCtx(() => [
              createVNode(_component_el_table_column, {
                prop: "id",
                label: "ID",
                width: "70"
              }),
              createVNode(_component_el_table_column, {
                label: "类型",
                width: "100"
              }, {
                default: withCtx(({ row }) => [
                  createVNode(_component_el_tag, {
                    type: { 1: "danger", 2: "warning", 3: "info" }[row.type],
                    size: "small",
                    effect: "light"
                  }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString({ 1: "帖子举报", 2: "用户投诉", 3: "意见建议" }[row.type]), 1)
                    ]),
                    _: 2
                  }, 1032, ["type"])
                ]),
                _: 1
              }),
              createVNode(_component_el_table_column, {
                prop: "targetSummary",
                label: "目标",
                "min-width": "160",
                "show-overflow-tooltip": ""
              }),
              createVNode(_component_el_table_column, {
                prop: "reporterNickname",
                label: "举报人",
                width: "100"
              }),
              createVNode(_component_el_table_column, {
                prop: "reason",
                label: "原因",
                "min-width": "160",
                "show-overflow-tooltip": ""
              }),
              createVNode(_component_el_table_column, {
                label: "状态",
                width: "90"
              }, {
                default: withCtx(({ row }) => [
                  createVNode(_component_el_tag, {
                    type: { 0: "warning", 1: "success", 2: "info" }[row.status],
                    size: "small",
                    effect: "light"
                  }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString({ 0: "待处理", 1: "已处理", 2: "已忽略" }[row.status]), 1)
                    ]),
                    _: 2
                  }, 1032, ["type"])
                ]),
                _: 1
              }),
              createVNode(_component_el_table_column, {
                label: "提交时间",
                width: "150"
              }, {
                default: withCtx(({ row }) => [
                  createTextVNode(toDisplayString(unref(formatTime)(row.createTime)), 1)
                ]),
                _: 1
              }),
              createVNode(_component_el_table_column, {
                label: "操作",
                width: "160",
                fixed: "right"
              }, {
                default: withCtx(({ row }) => [
                  row.status === 0 ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                    createVNode(_component_el_button, {
                      size: "small",
                      type: "primary",
                      onClick: ($event) => handle(row)
                    }, {
                      default: withCtx(() => [..._cache[2] || (_cache[2] = [
                        createTextVNode("处理", -1)
                      ])]),
                      _: 1
                    }, 8, ["onClick"]),
                    createVNode(_component_el_button, {
                      size: "small",
                      plain: "",
                      onClick: ($event) => ignore(row)
                    }, {
                      default: withCtx(() => [..._cache[3] || (_cache[3] = [
                        createTextVNode("忽略", -1)
                      ])]),
                      _: 1
                    }, 8, ["onClick"])
                  ], 64)) : (openBlock(), createBlock(_component_el_button, {
                    key: 1,
                    size: "small",
                    text: "",
                    onClick: ($event) => viewDetail(row)
                  }, {
                    default: withCtx(() => [..._cache[4] || (_cache[4] = [
                      createTextVNode("查看结果", -1)
                    ])]),
                    _: 1
                  }, 8, ["onClick"]))
                ]),
                _: 1
              })
            ]),
            _: 1
          }, 8, ["data"]),
          createBaseVNode("div", _hoisted_3, [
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
        ])
      ]);
    };
  }
};
const AdminReports = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-91bef4f2"]]);
export {
  AdminReports as default
};
