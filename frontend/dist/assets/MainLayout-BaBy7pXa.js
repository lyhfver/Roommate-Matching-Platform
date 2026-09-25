import { _ as _imports_0 } from "./favicon-CllNzN-f.js";
import { _ as _export_sfc, u as useUserStore, o as onMounted, a as onUnmounted, c as createElementBlock, b as createBaseVNode, d as createVNode, w as withCtx, n as normalizeClass, e as unref, F as Fragment, f as createCommentVNode, g as createBlock, r as resolveComponent, h as computed, i as ref, j as useRoute, k as useRouter, l as openBlock, m as createTextVNode, t as toDisplayString, E as ElMessageBox } from "./index--Yaq72UP.js";
import { g as getUnreadCount } from "./message-P7sCqwFZ.js";
import { _ as _sfc_main$1 } from "./UserAvatar-BnO3GsIY.js";
import "./format-DD1wLH8o.js";
const _hoisted_1 = { class: "main-layout" };
const _hoisted_2 = { class: "topbar" };
const _hoisted_3 = { class: "topbar-inner" };
const _hoisted_4 = { class: "nav" };
const _hoisted_5 = {
  key: 0,
  class: "unread-badge"
};
const _hoisted_6 = { class: "topbar-right" };
const _hoisted_7 = { class: "user-entry" };
const _hoisted_8 = { class: "nickname" };
const _hoisted_9 = { class: "main-content" };
const _sfc_main = {
  __name: "MainLayout",
  setup(__props) {
    const route = useRoute();
    const router = useRouter();
    const store = useUserStore();
    const unread = ref(0);
    const isHome = computed(() => route.path === "/");
    async function loadUnread() {
      if (!store.isLogin) return;
      try {
        const res = await getUnreadCount();
        unread.value = res.data;
      } catch {
      }
    }
    let timer = null;
    onMounted(() => {
      loadUnread();
      timer = setInterval(loadUnread, 3e4);
    });
    onUnmounted(() => clearInterval(timer));
    async function onCommand(command) {
      if (command === "logout") {
        await ElMessageBox.confirm("确定退出登录吗？", "提示", { type: "warning" });
        store.logout();
        router.push("/");
      } else {
        router.push({ name: command });
      }
    }
    return (_ctx, _cache) => {
      const _component_router_link = resolveComponent("router-link");
      const _component_User = resolveComponent("User");
      const _component_el_icon = resolveComponent("el-icon");
      const _component_el_dropdown_item = resolveComponent("el-dropdown-item");
      const _component_Document = resolveComponent("Document");
      const _component_SwitchButton = resolveComponent("SwitchButton");
      const _component_el_dropdown_menu = resolveComponent("el-dropdown-menu");
      const _component_el_dropdown = resolveComponent("el-dropdown");
      const _component_el_button = resolveComponent("el-button");
      const _component_router_view = resolveComponent("router-view");
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createBaseVNode("header", _hoisted_2, [
          createBaseVNode("div", _hoisted_3, [
            createVNode(_component_router_link, {
              to: "/",
              class: "logo"
            }, {
              default: withCtx(() => [..._cache[0] || (_cache[0] = [
                createBaseVNode("img", {
                  src: _imports_0,
                  alt: "室友汇",
                  class: "logo-icon"
                }, null, -1),
                createBaseVNode("span", { class: "logo-text" }, "室友汇", -1),
                createBaseVNode("span", { class: "logo-sub" }, "合租室友招募平台", -1)
              ])]),
              _: 1
            }),
            createBaseVNode("nav", _hoisted_4, [
              createVNode(_component_router_link, {
                to: "/",
                class: normalizeClass(["nav-item", { active: isHome.value }])
              }, {
                default: withCtx(() => [..._cache[1] || (_cache[1] = [
                  createTextVNode("找室友", -1)
                ])]),
                _: 1
              }, 8, ["class"]),
              unref(store).isLogin ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                createVNode(_component_router_link, {
                  to: "/post/new",
                  class: "nav-item"
                }, {
                  default: withCtx(() => [..._cache[2] || (_cache[2] = [
                    createTextVNode("发布招募", -1)
                  ])]),
                  _: 1
                }),
                createVNode(_component_router_link, {
                  to: "/my-posts",
                  class: "nav-item"
                }, {
                  default: withCtx(() => [..._cache[3] || (_cache[3] = [
                    createTextVNode("我的帖子", -1)
                  ])]),
                  _: 1
                }),
                createVNode(_component_router_link, {
                  to: "/favorites",
                  class: "nav-item"
                }, {
                  default: withCtx(() => [..._cache[4] || (_cache[4] = [
                    createTextVNode("收藏", -1)
                  ])]),
                  _: 1
                }),
                createVNode(_component_router_link, {
                  to: "/history",
                  class: "nav-item"
                }, {
                  default: withCtx(() => [..._cache[5] || (_cache[5] = [
                    createTextVNode("浏览记录", -1)
                  ])]),
                  _: 1
                }),
                createVNode(_component_router_link, {
                  to: "/messages",
                  class: "nav-item"
                }, {
                  default: withCtx(() => [
                    _cache[6] || (_cache[6] = createTextVNode(" 消息 ", -1)),
                    unread.value > 0 ? (openBlock(), createElementBlock("span", _hoisted_5, toDisplayString(unread.value > 99 ? "99+" : unread.value), 1)) : createCommentVNode("", true)
                  ]),
                  _: 1
                })
              ], 64)) : createCommentVNode("", true)
            ]),
            createBaseVNode("div", _hoisted_6, [
              unref(store).isLogin ? (openBlock(), createBlock(_component_el_dropdown, {
                key: 0,
                trigger: "click",
                onCommand
              }, {
                dropdown: withCtx(() => [
                  createVNode(_component_el_dropdown_menu, null, {
                    default: withCtx(() => [
                      createVNode(_component_el_dropdown_item, { command: "profile" }, {
                        default: withCtx(() => [
                          createVNode(_component_el_icon, null, {
                            default: withCtx(() => [
                              createVNode(_component_User)
                            ]),
                            _: 1
                          }),
                          _cache[7] || (_cache[7] = createTextVNode("个人中心 ", -1))
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_dropdown_item, { command: "my-posts" }, {
                        default: withCtx(() => [
                          createVNode(_component_el_icon, null, {
                            default: withCtx(() => [
                              createVNode(_component_Document)
                            ]),
                            _: 1
                          }),
                          _cache[8] || (_cache[8] = createTextVNode("我的帖子 ", -1))
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_dropdown_item, {
                        command: "logout",
                        divided: ""
                      }, {
                        default: withCtx(() => [
                          createVNode(_component_el_icon, null, {
                            default: withCtx(() => [
                              createVNode(_component_SwitchButton)
                            ]),
                            _: 1
                          }),
                          _cache[9] || (_cache[9] = createTextVNode("退出登录 ", -1))
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  })
                ]),
                default: withCtx(() => {
                  var _a;
                  return [
                    createBaseVNode("div", _hoisted_7, [
                      createVNode(_sfc_main$1, {
                        user: unref(store).userInfo,
                        size: 30
                      }, null, 8, ["user"]),
                      createBaseVNode("span", _hoisted_8, toDisplayString((_a = unref(store).userInfo) == null ? void 0 : _a.nickname), 1)
                    ])
                  ];
                }),
                _: 1
              })) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                createVNode(_component_router_link, { to: "/login" }, {
                  default: withCtx(() => [
                    createVNode(_component_el_button, { plain: "" }, {
                      default: withCtx(() => [..._cache[10] || (_cache[10] = [
                        createTextVNode("登录", -1)
                      ])]),
                      _: 1
                    })
                  ]),
                  _: 1
                }),
                createVNode(_component_router_link, { to: "/register" }, {
                  default: withCtx(() => [
                    createVNode(_component_el_button, { type: "primary" }, {
                      default: withCtx(() => [..._cache[11] || (_cache[11] = [
                        createTextVNode("免费注册", -1)
                      ])]),
                      _: 1
                    })
                  ]),
                  _: 1
                })
              ], 64))
            ])
          ])
        ]),
        createBaseVNode("main", _hoisted_9, [
          createVNode(_component_router_view)
        ]),
        _cache[12] || (_cache[12] = createBaseVNode("footer", { class: "footer" }, " 室友汇 · 以人为中心的合租室友匹配平台 — 发帖需上传租赁合同/房东授权，平台审核后展示 ", -1))
      ]);
    };
  }
};
const MainLayout = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-8ab75d03"]]);
export {
  MainLayout as default
};
