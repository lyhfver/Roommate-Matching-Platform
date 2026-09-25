import { _ as _imports_0 } from "./favicon-CllNzN-f.js";
import { _ as _export_sfc, u as useUserStore, c as createElementBlock, b as createBaseVNode, d as createVNode, w as withCtx, t as toDisplayString, e as unref, r as resolveComponent, j as useRoute, k as useRouter, l as openBlock, m as createTextVNode, E as ElMessageBox } from "./index--Yaq72UP.js";
const _hoisted_1 = { class: "admin-layout" };
const _hoisted_2 = { class: "admin-side" };
const _hoisted_3 = { class: "admin-nav" };
const _hoisted_4 = { class: "admin-main" };
const _hoisted_5 = { class: "admin-topbar" };
const _hoisted_6 = { class: "admin-title" };
const _hoisted_7 = { class: "admin-user" };
const _hoisted_8 = { class: "admin-nickname" };
const _hoisted_9 = { class: "admin-content" };
const _sfc_main = {
  __name: "AdminLayout",
  setup(__props) {
    const route = useRoute();
    const router = useRouter();
    const store = useUserStore();
    async function logout() {
      await ElMessageBox.confirm("确定退出运营后台吗？", "提示", { type: "warning" });
      store.adminLogout();
      router.push("/admin/login");
    }
    return (_ctx, _cache) => {
      var _a;
      const _component_DataAnalysis = resolveComponent("DataAnalysis");
      const _component_el_icon = resolveComponent("el-icon");
      const _component_router_link = resolveComponent("router-link");
      const _component_DocumentChecked = resolveComponent("DocumentChecked");
      const _component_User = resolveComponent("User");
      const _component_Warning = resolveComponent("Warning");
      const _component_Tickets = resolveComponent("Tickets");
      const _component_el_button = resolveComponent("el-button");
      const _component_router_view = resolveComponent("router-view");
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createBaseVNode("aside", _hoisted_2, [
          _cache[5] || (_cache[5] = createBaseVNode("div", { class: "admin-logo" }, [
            createBaseVNode("img", {
              src: _imports_0,
              alt: ""
            }),
            createBaseVNode("span", null, "运营后台")
          ], -1)),
          createBaseVNode("nav", _hoisted_3, [
            createVNode(_component_router_link, {
              to: "/admin/dashboard",
              class: "nav-link"
            }, {
              default: withCtx(() => [
                createVNode(_component_el_icon, null, {
                  default: withCtx(() => [
                    createVNode(_component_DataAnalysis)
                  ]),
                  _: 1
                }),
                _cache[0] || (_cache[0] = createTextVNode("数据概览 ", -1))
              ]),
              _: 1
            }),
            createVNode(_component_router_link, {
              to: "/admin/posts",
              class: "nav-link"
            }, {
              default: withCtx(() => [
                createVNode(_component_el_icon, null, {
                  default: withCtx(() => [
                    createVNode(_component_DocumentChecked)
                  ]),
                  _: 1
                }),
                _cache[1] || (_cache[1] = createTextVNode("帖子审核 ", -1))
              ]),
              _: 1
            }),
            createVNode(_component_router_link, {
              to: "/admin/users",
              class: "nav-link"
            }, {
              default: withCtx(() => [
                createVNode(_component_el_icon, null, {
                  default: withCtx(() => [
                    createVNode(_component_User)
                  ]),
                  _: 1
                }),
                _cache[2] || (_cache[2] = createTextVNode("用户管理 ", -1))
              ]),
              _: 1
            }),
            createVNode(_component_router_link, {
              to: "/admin/reports",
              class: "nav-link"
            }, {
              default: withCtx(() => [
                createVNode(_component_el_icon, null, {
                  default: withCtx(() => [
                    createVNode(_component_Warning)
                  ]),
                  _: 1
                }),
                _cache[3] || (_cache[3] = createTextVNode("举报处理 ", -1))
              ]),
              _: 1
            }),
            createVNode(_component_router_link, {
              to: "/admin/logs",
              class: "nav-link"
            }, {
              default: withCtx(() => [
                createVNode(_component_el_icon, null, {
                  default: withCtx(() => [
                    createVNode(_component_Tickets)
                  ]),
                  _: 1
                }),
                _cache[4] || (_cache[4] = createTextVNode("操作日志 ", -1))
              ]),
              _: 1
            })
          ])
        ]),
        createBaseVNode("div", _hoisted_4, [
          createBaseVNode("header", _hoisted_5, [
            createBaseVNode("span", _hoisted_6, toDisplayString(unref(route).meta.title), 1),
            createBaseVNode("div", _hoisted_7, [
              createBaseVNode("span", _hoisted_8, toDisplayString((_a = unref(store).adminInfo) == null ? void 0 : _a.nickname), 1),
              createVNode(_component_el_button, {
                size: "small",
                plain: "",
                onClick: logout
              }, {
                default: withCtx(() => [..._cache[6] || (_cache[6] = [
                  createTextVNode("退出", -1)
                ])]),
                _: 1
              })
            ])
          ]),
          createBaseVNode("main", _hoisted_9, [
            createVNode(_component_router_view)
          ])
        ])
      ]);
    };
  }
};
const AdminLayout = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-ccf00fa0"]]);
export {
  AdminLayout as default
};
