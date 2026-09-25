import { _ as _export_sfc, o as onMounted, c as createElementBlock, b as createBaseVNode, d as createVNode, w as withCtx, s as withDirectives, F as Fragment, q as renderList, g as createBlock, f as createCommentVNode, i as ref, r as resolveComponent, v as resolveDirective, l as openBlock, t as toDisplayString, m as createTextVNode, e as unref, E as ElMessageBox, x as ElMessage } from "./index--Yaq72UP.js";
import { d as getMyPosts, o as offlinePost } from "./post-B9ffZDKx.js";
import { P as POST_STATUS, a as formatRegion, f as formatTime } from "./format-DD1wLH8o.js";
const _hoisted_1 = { class: "page-container" };
const _hoisted_2 = { class: "mine-list" };
const _hoisted_3 = ["onClick"];
const _hoisted_4 = ["src"];
const _hoisted_5 = {
  key: 1,
  class: "cover-empty"
};
const _hoisted_6 = ["onClick"];
const _hoisted_7 = { class: "mine-title-row" };
const _hoisted_8 = { class: "mine-title" };
const _hoisted_9 = { class: "mine-meta muted" };
const _hoisted_10 = {
  key: 0,
  class: "reject-reason"
};
const _hoisted_11 = { class: "mine-actions" };
const _hoisted_12 = {
  key: 1,
  class: "pager"
};
const size = 10;
const _sfc_main = {
  __name: "MyPosts",
  setup(__props) {
    const activeStatus = ref("all");
    const posts = ref([]);
    const total = ref(0);
    const page = ref(1);
    const loading = ref(false);
    async function load() {
      loading.value = true;
      try {
        const res = await getMyPosts({
          page: page.value,
          size,
          status: activeStatus.value === "all" ? void 0 : Number(activeStatus.value)
        });
        posts.value = res.data.records;
        total.value = res.data.total;
      } finally {
        loading.value = false;
      }
    }
    function onPageChange(p) {
      page.value = p;
      load();
    }
    async function offline(post) {
      await ElMessageBox.confirm("下架后帖子将不再公开展示，确定下架吗？", "下架帖子", { type: "warning" });
      await offlinePost(post.id);
      ElMessage.success("已下架");
      load();
    }
    onMounted(load);
    return (_ctx, _cache) => {
      const _component_el_tab_pane = resolveComponent("el-tab-pane");
      const _component_el_tabs = resolveComponent("el-tabs");
      const _component_Picture = resolveComponent("Picture");
      const _component_el_icon = resolveComponent("el-icon");
      const _component_el_tag = resolveComponent("el-tag");
      const _component_WarningFilled = resolveComponent("WarningFilled");
      const _component_el_button = resolveComponent("el-button");
      const _component_el_empty = resolveComponent("el-empty");
      const _component_el_pagination = resolveComponent("el-pagination");
      const _directive_loading = resolveDirective("loading");
      return openBlock(), createElementBlock("div", _hoisted_1, [
        _cache[6] || (_cache[6] = createBaseVNode("div", { class: "page-title" }, "我的帖子", -1)),
        createVNode(_component_el_tabs, {
          modelValue: activeStatus.value,
          "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => activeStatus.value = $event),
          onTabChange: load
        }, {
          default: withCtx(() => [
            createVNode(_component_el_tab_pane, {
              label: "全部",
              name: "all"
            }),
            createVNode(_component_el_tab_pane, {
              label: "待审核",
              name: "0"
            }),
            createVNode(_component_el_tab_pane, {
              label: "招募中",
              name: "1"
            }),
            createVNode(_component_el_tab_pane, {
              label: "已驳回",
              name: "2"
            }),
            createVNode(_component_el_tab_pane, {
              label: "已下架",
              name: "3"
            }),
            createVNode(_component_el_tab_pane, {
              label: "已过期",
              name: "4"
            })
          ]),
          _: 1
        }, 8, ["modelValue"]),
        withDirectives((openBlock(), createElementBlock("div", null, [
          createBaseVNode("div", _hoisted_2, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(posts.value, (post) => {
              return openBlock(), createElementBlock("div", {
                key: post.id,
                class: "mine-item card"
              }, [
                createBaseVNode("div", {
                  class: "mine-cover",
                  onClick: ($event) => _ctx.$router.push(`/post/${post.id}`)
                }, [
                  post.coverUrl ? (openBlock(), createElementBlock("img", {
                    key: 0,
                    src: post.coverUrl,
                    alt: ""
                  }, null, 8, _hoisted_4)) : (openBlock(), createElementBlock("div", _hoisted_5, [
                    createVNode(_component_el_icon, null, {
                      default: withCtx(() => [
                        createVNode(_component_Picture)
                      ]),
                      _: 1
                    })
                  ]))
                ], 8, _hoisted_3),
                createBaseVNode("div", {
                  class: "mine-body",
                  onClick: ($event) => _ctx.$router.push(`/post/${post.id}`)
                }, [
                  createBaseVNode("div", _hoisted_7, [
                    createBaseVNode("span", _hoisted_8, toDisplayString(post.title), 1),
                    createVNode(_component_el_tag, {
                      type: unref(POST_STATUS)[post.status].type,
                      effect: "light",
                      size: "small"
                    }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(unref(POST_STATUS)[post.status].text), 1)
                      ]),
                      _: 2
                    }, 1032, ["type"])
                  ]),
                  createBaseVNode("div", _hoisted_9, " ¥" + toDisplayString(Number(post.rent).toLocaleString()) + "/月 · " + toDisplayString(unref(formatRegion)(post.province, post.city, post.district)) + " · " + toDisplayString(post.houseType) + " · " + toDisplayString(unref(formatTime)(post.createTime)), 1),
                  post.rejectReason ? (openBlock(), createElementBlock("div", _hoisted_10, [
                    createVNode(_component_el_icon, null, {
                      default: withCtx(() => [
                        createVNode(_component_WarningFilled)
                      ]),
                      _: 1
                    }),
                    createTextVNode(" " + toDisplayString(post.rejectReason), 1)
                  ])) : createCommentVNode("", true)
                ], 8, _hoisted_6),
                createBaseVNode("div", _hoisted_11, [
                  createVNode(_component_el_button, {
                    size: "small",
                    onClick: ($event) => _ctx.$router.push(`/post/${post.id}`)
                  }, {
                    default: withCtx(() => [..._cache[2] || (_cache[2] = [
                      createTextVNode("查看", -1)
                    ])]),
                    _: 1
                  }, 8, ["onClick"]),
                  [0, 1, 2].includes(post.status) ? (openBlock(), createBlock(_component_el_button, {
                    key: 0,
                    size: "small",
                    type: "primary",
                    plain: "",
                    onClick: ($event) => _ctx.$router.push(`/post/edit/${post.id}`)
                  }, {
                    default: withCtx(() => [..._cache[3] || (_cache[3] = [
                      createTextVNode("编辑", -1)
                    ])]),
                    _: 1
                  }, 8, ["onClick"])) : createCommentVNode("", true),
                  [0, 1].includes(post.status) ? (openBlock(), createBlock(_component_el_button, {
                    key: 1,
                    size: "small",
                    type: "danger",
                    plain: "",
                    onClick: ($event) => offline(post)
                  }, {
                    default: withCtx(() => [..._cache[4] || (_cache[4] = [
                      createTextVNode("下架", -1)
                    ])]),
                    _: 1
                  }, 8, ["onClick"])) : createCommentVNode("", true)
                ])
              ]);
            }), 128))
          ]),
          !loading.value && posts.value.length === 0 ? (openBlock(), createBlock(_component_el_empty, {
            key: 0,
            description: "暂无帖子"
          }, {
            default: withCtx(() => [
              createVNode(_component_el_button, {
                type: "primary",
                onClick: _cache[1] || (_cache[1] = ($event) => _ctx.$router.push("/post/new"))
              }, {
                default: withCtx(() => [..._cache[5] || (_cache[5] = [
                  createTextVNode("发布招募", -1)
                ])]),
                _: 1
              })
            ]),
            _: 1
          })) : createCommentVNode("", true),
          total.value > size ? (openBlock(), createElementBlock("div", _hoisted_12, [
            createVNode(_component_el_pagination, {
              background: "",
              layout: "prev, pager, next",
              total: total.value,
              "page-size": size,
              "current-page": page.value,
              onCurrentChange: onPageChange
            }, null, 8, ["total", "current-page"])
          ])) : createCommentVNode("", true)
        ])), [
          [_directive_loading, loading.value]
        ])
      ]);
    };
  }
};
const MyPosts = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-d34e8904"]]);
export {
  MyPosts as default
};
