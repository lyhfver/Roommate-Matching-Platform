import { _ as _export_sfc, o as onMounted, c as createElementBlock, b as createBaseVNode, d as createVNode, w as withCtx, p as withKeys, s as withDirectives, i as ref, r as resolveComponent, v as resolveDirective, l as openBlock, m as createTextVNode, t as toDisplayString, g as createBlock, e as unref, E as ElMessageBox, x as ElMessage } from "./index--Yaq72UP.js";
import { e as getAdminUsers, f as banUser, u as unbanUser } from "./admin-D6TnXfAK.js";
import { f as formatTime } from "./format-DD1wLH8o.js";
const _hoisted_1 = { class: "toolbar" };
const _hoisted_2 = { class: "card" };
const _hoisted_3 = { class: "pager" };
const size = 10;
const _sfc_main = {
  __name: "AdminUsers",
  setup(__props) {
    const users = ref([]);
    const total = ref(0);
    const page = ref(1);
    const keyword = ref("");
    const status = ref("all");
    const loading = ref(false);
    async function load() {
      loading.value = true;
      try {
        const res = await getAdminUsers({
          page: page.value,
          size,
          keyword: keyword.value || void 0,
          status: status.value === "all" ? void 0 : status.value
        });
        users.value = res.data.records;
        total.value = res.data.total;
      } finally {
        loading.value = false;
      }
    }
    function onPageChange(p) {
      page.value = p;
      load();
    }
    async function ban(row) {
      const { value } = await ElMessageBox.prompt(
        `确定封禁用户「${row.nickname}」吗？封禁后其账号无法登录，招募中帖子将同步下架。
请输入封禁原因：`,
        "封禁用户",
        {
          confirmButtonText: "确认封禁",
          cancelButtonText: "取消",
          inputType: "textarea",
          inputValidator: (v) => v && v.trim() ? true : "封禁原因不能为空"
        }
      );
      await banUser(row.id, value.trim());
      ElMessage.success("已封禁");
      load();
    }
    async function unban(row) {
      await ElMessageBox.confirm(`确定解除「${row.nickname}」的封禁吗？`, "解除封禁", { type: "info" });
      await unbanUser(row.id);
      ElMessage.success("已解除封禁");
      load();
    }
    onMounted(load);
    return (_ctx, _cache) => {
      const _component_Search = resolveComponent("Search");
      const _component_el_icon = resolveComponent("el-icon");
      const _component_el_button = resolveComponent("el-button");
      const _component_el_input = resolveComponent("el-input");
      const _component_el_option = resolveComponent("el-option");
      const _component_el_select = resolveComponent("el-select");
      const _component_el_table_column = resolveComponent("el-table-column");
      const _component_el_tag = resolveComponent("el-tag");
      const _component_el_table = resolveComponent("el-table");
      const _component_el_pagination = resolveComponent("el-pagination");
      const _directive_loading = resolveDirective("loading");
      return openBlock(), createElementBlock("div", null, [
        createBaseVNode("div", _hoisted_1, [
          createVNode(_component_el_input, {
            modelValue: keyword.value,
            "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => keyword.value = $event),
            placeholder: "搜索手机号 / 昵称",
            style: { "width": "240px" },
            clearable: "",
            onKeyup: withKeys(load, ["enter"]),
            onClear: load
          }, {
            append: withCtx(() => [
              createVNode(_component_el_button, { onClick: load }, {
                default: withCtx(() => [
                  createVNode(_component_el_icon, null, {
                    default: withCtx(() => [
                      createVNode(_component_Search)
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              })
            ]),
            _: 1
          }, 8, ["modelValue"]),
          createVNode(_component_el_select, {
            modelValue: status.value,
            "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => status.value = $event),
            style: { "width": "130px" },
            onChange: load
          }, {
            default: withCtx(() => [
              createVNode(_component_el_option, {
                label: "全部状态",
                value: "all"
              }),
              createVNode(_component_el_option, {
                label: "正常",
                value: 1
              }),
              createVNode(_component_el_option, {
                label: "已封禁",
                value: 0
              })
            ]),
            _: 1
          }, 8, ["modelValue"])
        ]),
        withDirectives((openBlock(), createElementBlock("div", _hoisted_2, [
          createVNode(_component_el_table, {
            data: users.value,
            style: { "width": "100%" }
          }, {
            default: withCtx(() => [
              createVNode(_component_el_table_column, {
                prop: "id",
                label: "ID",
                width: "70"
              }),
              createVNode(_component_el_table_column, {
                prop: "phone",
                label: "手机号",
                width: "130"
              }),
              createVNode(_component_el_table_column, {
                prop: "nickname",
                label: "昵称",
                width: "120"
              }),
              createVNode(_component_el_table_column, {
                label: "性别",
                width: "70"
              }, {
                default: withCtx(({ row }) => [
                  createTextVNode(toDisplayString({ 0: "保密", 1: "男", 2: "女" }[row.gender]), 1)
                ]),
                _: 1
              }),
              createVNode(_component_el_table_column, {
                label: "实名认证",
                width: "90"
              }, {
                default: withCtx(({ row }) => [
                  row.realNameVerified === 1 ? (openBlock(), createBlock(_component_el_tag, {
                    key: 0,
                    type: "success",
                    size: "small",
                    effect: "light"
                  }, {
                    default: withCtx(() => [..._cache[2] || (_cache[2] = [
                      createTextVNode("已认证", -1)
                    ])]),
                    _: 1
                  })) : (openBlock(), createBlock(_component_el_tag, {
                    key: 1,
                    type: "info",
                    size: "small",
                    effect: "light"
                  }, {
                    default: withCtx(() => [..._cache[3] || (_cache[3] = [
                      createTextVNode("未认证", -1)
                    ])]),
                    _: 1
                  }))
                ]),
                _: 1
              }),
              createVNode(_component_el_table_column, {
                label: "状态",
                width: "80"
              }, {
                default: withCtx(({ row }) => [
                  createVNode(_component_el_tag, {
                    type: row.status === 1 ? "success" : "danger",
                    size: "small",
                    effect: "light"
                  }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(row.status === 1 ? "正常" : "封禁"), 1)
                    ]),
                    _: 2
                  }, 1032, ["type"])
                ]),
                _: 1
              }),
              createVNode(_component_el_table_column, {
                label: "注册时间",
                width: "160"
              }, {
                default: withCtx(({ row }) => [
                  createTextVNode(toDisplayString(unref(formatTime)(row.createTime)), 1)
                ]),
                _: 1
              }),
              createVNode(_component_el_table_column, {
                label: "操作",
                width: "140",
                fixed: "right"
              }, {
                default: withCtx(({ row }) => [
                  row.status === 1 ? (openBlock(), createBlock(_component_el_button, {
                    key: 0,
                    size: "small",
                    type: "danger",
                    plain: "",
                    onClick: ($event) => ban(row)
                  }, {
                    default: withCtx(() => [..._cache[4] || (_cache[4] = [
                      createTextVNode("封禁", -1)
                    ])]),
                    _: 1
                  }, 8, ["onClick"])) : (openBlock(), createBlock(_component_el_button, {
                    key: 1,
                    size: "small",
                    type: "success",
                    plain: "",
                    onClick: ($event) => unban(row)
                  }, {
                    default: withCtx(() => [..._cache[5] || (_cache[5] = [
                      createTextVNode("解封", -1)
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
const AdminUsers = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-e6db2a4f"]]);
export {
  AdminUsers as default
};
