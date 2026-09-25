import { _ as _export_sfc, o as onMounted, c as createElementBlock, b as createBaseVNode, d as createVNode, w as withCtx, p as withKeys, s as withDirectives, i as ref, r as resolveComponent, v as resolveDirective, l as openBlock, m as createTextVNode, t as toDisplayString, e as unref, F as Fragment, g as createBlock, f as createCommentVNode, q as renderList, E as ElMessageBox, x as ElMessage } from "./index--Yaq72UP.js";
import { a as getAdminPosts, b as getAdminPost, c as approvePost, r as rejectPost, d as adminOfflinePost } from "./admin-D6TnXfAK.js";
import { a as formatRegion, P as POST_STATUS, f as formatTime } from "./format-DD1wLH8o.js";
const _hoisted_1 = { class: "toolbar" };
const _hoisted_2 = { class: "card" };
const _hoisted_3 = { class: "pager" };
const _hoisted_4 = {
  key: 0,
  class: "drawer-body"
};
const _hoisted_5 = { style: { "color": "#dc2626" } };
const _hoisted_6 = { class: "tag-box" };
const _hoisted_7 = { class: "img-grid" };
const _hoisted_8 = { class: "img-grid" };
const _hoisted_9 = {
  key: 0,
  class: "drawer-actions"
};
const _hoisted_10 = {
  key: 1,
  class: "drawer-actions"
};
const size = 10;
const _sfc_main = {
  __name: "AdminPosts",
  setup(__props) {
    const posts = ref([]);
    const total = ref(0);
    const page = ref(1);
    const status = ref("all");
    const keyword = ref("");
    const loading = ref(false);
    const drawerVisible = ref(false);
    const detailLoading = ref(false);
    const detail = ref(null);
    async function load() {
      loading.value = true;
      try {
        const res = await getAdminPosts({
          page: page.value,
          size,
          status: status.value === "all" ? void 0 : Number(status.value),
          keyword: keyword.value || void 0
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
    async function openDetail(row) {
      drawerVisible.value = true;
      detailLoading.value = true;
      try {
        const res = await getAdminPost(row.id);
        detail.value = res.data;
      } finally {
        detailLoading.value = false;
      }
    }
    async function approve(row) {
      await ElMessageBox.confirm(`确定审核通过「${row.title}」吗？通过后将对找房人公开展示。`, "审核通过", { type: "info" });
      await approvePost(row.id);
      ElMessage.success("已审核通过");
      drawerVisible.value = false;
      load();
    }
    async function reject(row) {
      const { value } = await ElMessageBox.prompt("请输入驳回原因（将展示给发帖人）", "驳回帖子", {
        confirmButtonText: "确认驳回",
        cancelButtonText: "取消",
        inputType: "textarea",
        inputValidator: (v) => v && v.trim() ? true : "驳回原因不能为空"
      });
      await rejectPost(row.id, value.trim());
      ElMessage.success("已驳回");
      drawerVisible.value = false;
      load();
    }
    async function offline(row) {
      const { value } = await ElMessageBox.prompt("请输入下架原因", "下架帖子", {
        confirmButtonText: "确认下架",
        cancelButtonText: "取消",
        inputType: "textarea",
        inputValidator: (v) => v && v.trim() ? true : "下架原因不能为空"
      });
      await adminOfflinePost(row.id, value.trim());
      ElMessage.success("已下架");
      drawerVisible.value = false;
      load();
    }
    onMounted(load);
    return (_ctx, _cache) => {
      var _a;
      const _component_el_tab_pane = resolveComponent("el-tab-pane");
      const _component_el_tabs = resolveComponent("el-tabs");
      const _component_Search = resolveComponent("Search");
      const _component_el_icon = resolveComponent("el-icon");
      const _component_el_button = resolveComponent("el-button");
      const _component_el_input = resolveComponent("el-input");
      const _component_el_table_column = resolveComponent("el-table-column");
      const _component_el_tag = resolveComponent("el-tag");
      const _component_el_table = resolveComponent("el-table");
      const _component_el_pagination = resolveComponent("el-pagination");
      const _component_el_descriptions_item = resolveComponent("el-descriptions-item");
      const _component_el_descriptions = resolveComponent("el-descriptions");
      const _component_el_image = resolveComponent("el-image");
      const _component_el_drawer = resolveComponent("el-drawer");
      const _directive_loading = resolveDirective("loading");
      return openBlock(), createElementBlock("div", null, [
        createBaseVNode("div", _hoisted_1, [
          createVNode(_component_el_tabs, {
            modelValue: status.value,
            "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => status.value = $event),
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
          createVNode(_component_el_input, {
            modelValue: keyword.value,
            "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => keyword.value = $event),
            placeholder: "搜索标题 / 地址",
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
          }, 8, ["modelValue"])
        ]),
        withDirectives((openBlock(), createElementBlock("div", _hoisted_2, [
          createVNode(_component_el_table, {
            data: posts.value,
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
                "min-width": "220",
                "show-overflow-tooltip": ""
              }),
              createVNode(_component_el_table_column, {
                label: "地区",
                width: "130"
              }, {
                default: withCtx(({ row }) => [
                  createTextVNode(toDisplayString(unref(formatRegion)(row.province, row.city, row.district)), 1)
                ]),
                _: 1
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
                label: "性别要求",
                width: "90"
              }, {
                default: withCtx(({ row }) => [
                  createTextVNode(toDisplayString({ 0: "不限", 1: "仅限男", 2: "仅限女" }[row.genderRequirement]), 1)
                ]),
                _: 1
              }),
              createVNode(_component_el_table_column, {
                label: "发帖人",
                width: "100"
              }, {
                default: withCtx(({ row }) => {
                  var _a2;
                  return [
                    createTextVNode(toDisplayString((_a2 = row.poster) == null ? void 0 : _a2.nickname), 1)
                  ];
                }),
                _: 1
              }),
              createVNode(_component_el_table_column, {
                label: "状态",
                width: "90"
              }, {
                default: withCtx(({ row }) => {
                  var _a2;
                  return [
                    createVNode(_component_el_tag, {
                      type: (_a2 = unref(POST_STATUS)[row.status]) == null ? void 0 : _a2.type,
                      effect: "light",
                      size: "small"
                    }, {
                      default: withCtx(() => {
                        var _a3;
                        return [
                          createTextVNode(toDisplayString((_a3 = unref(POST_STATUS)[row.status]) == null ? void 0 : _a3.text), 1)
                        ];
                      }),
                      _: 2
                    }, 1032, ["type"])
                  ];
                }),
                _: 1
              }),
              createVNode(_component_el_table_column, {
                label: "发布时间",
                width: "160"
              }, {
                default: withCtx(({ row }) => [
                  createTextVNode(toDisplayString(unref(formatTime)(row.createTime)), 1)
                ]),
                _: 1
              }),
              createVNode(_component_el_table_column, {
                label: "操作",
                width: "180",
                fixed: "right"
              }, {
                default: withCtx(({ row }) => [
                  createVNode(_component_el_button, {
                    size: "small",
                    onClick: ($event) => openDetail(row)
                  }, {
                    default: withCtx(() => [..._cache[6] || (_cache[6] = [
                      createTextVNode("详情", -1)
                    ])]),
                    _: 1
                  }, 8, ["onClick"]),
                  row.status === 0 ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                    createVNode(_component_el_button, {
                      size: "small",
                      type: "primary",
                      onClick: ($event) => approve(row)
                    }, {
                      default: withCtx(() => [..._cache[7] || (_cache[7] = [
                        createTextVNode("通过", -1)
                      ])]),
                      _: 1
                    }, 8, ["onClick"]),
                    createVNode(_component_el_button, {
                      size: "small",
                      type: "danger",
                      plain: "",
                      onClick: ($event) => reject(row)
                    }, {
                      default: withCtx(() => [..._cache[8] || (_cache[8] = [
                        createTextVNode("驳回", -1)
                      ])]),
                      _: 1
                    }, 8, ["onClick"])
                  ], 64)) : row.status === 1 ? (openBlock(), createBlock(_component_el_button, {
                    key: 1,
                    size: "small",
                    type: "warning",
                    plain: "",
                    onClick: ($event) => offline(row)
                  }, {
                    default: withCtx(() => [..._cache[9] || (_cache[9] = [
                      createTextVNode(" 下架 ", -1)
                    ])]),
                    _: 1
                  }, 8, ["onClick"])) : createCommentVNode("", true)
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
        ]),
        createVNode(_component_el_drawer, {
          modelValue: drawerVisible.value,
          "onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => drawerVisible.value = $event),
          title: ((_a = detail.value) == null ? void 0 : _a.title) || "帖子详情",
          size: "560px"
        }, {
          default: withCtx(() => {
            var _a2;
            return [
              detail.value ? withDirectives((openBlock(), createElementBlock("div", _hoisted_4, [
                createVNode(_component_el_descriptions, {
                  column: 1,
                  border: "",
                  size: "small"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_descriptions_item, { label: "状态" }, {
                      default: withCtx(() => {
                        var _a3;
                        return [
                          createVNode(_component_el_tag, {
                            type: (_a3 = unref(POST_STATUS)[detail.value.status]) == null ? void 0 : _a3.type,
                            effect: "light",
                            size: "small"
                          }, {
                            default: withCtx(() => {
                              var _a4;
                              return [
                                createTextVNode(toDisplayString((_a4 = unref(POST_STATUS)[detail.value.status]) == null ? void 0 : _a4.text), 1)
                              ];
                            }),
                            _: 1
                          }, 8, ["type"])
                        ];
                      }),
                      _: 1
                    }),
                    createVNode(_component_el_descriptions_item, { label: "发帖人" }, {
                      default: withCtx(() => {
                        var _a3, _b;
                        return [
                          createTextVNode(toDisplayString((_a3 = detail.value.poster) == null ? void 0 : _a3.nickname) + "（ID: " + toDisplayString((_b = detail.value.poster) == null ? void 0 : _b.id) + "）", 1)
                        ];
                      }),
                      _: 1
                    }),
                    createVNode(_component_el_descriptions_item, { label: "地区/地址" }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(unref(formatRegion)(detail.value.province, detail.value.city, detail.value.district)) + " · " + toDisplayString(detail.value.address), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_descriptions_item, { label: "户型/地铁" }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(detail.value.houseType) + " · " + toDisplayString(detail.value.metroLine || "—"), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_descriptions_item, { label: "租金/押金" }, {
                      default: withCtx(() => [
                        createTextVNode("¥" + toDisplayString(Number(detail.value.rent).toLocaleString()) + "/月 · " + toDisplayString(detail.value.depositType), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_descriptions_item, { label: "性别要求" }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString({ 0: "不限", 1: "仅限男", 2: "仅限女" }[detail.value.genderRequirement]), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_descriptions_item, { label: "入住/有效期" }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(detail.value.moveInTime) + " / " + toDisplayString(detail.value.validUntil), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_descriptions_item, { label: "房间描述" }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(detail.value.roomDesc), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_descriptions_item, { label: "室友期望" }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(detail.value.roommateExpectation || "—"), 1)
                      ]),
                      _: 1
                    }),
                    detail.value.rejectReason ? (openBlock(), createBlock(_component_el_descriptions_item, {
                      key: 0,
                      label: "驳回/下架原因"
                    }, {
                      default: withCtx(() => [
                        createBaseVNode("span", _hoisted_5, toDisplayString(detail.value.rejectReason), 1)
                      ]),
                      _: 1
                    })) : createCommentVNode("", true)
                  ]),
                  _: 1
                }),
                _cache[13] || (_cache[13] = createBaseVNode("h4", null, "发帖人标签", -1)),
                createBaseVNode("div", _hoisted_6, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList((_a2 = detail.value.poster) == null ? void 0 : _a2.tags, (tag) => {
                    return openBlock(), createElementBlock("span", {
                      key: tag.id,
                      class: "chip chip--brand"
                    }, toDisplayString(tag.name), 1);
                  }), 128))
                ]),
                _cache[14] || (_cache[14] = createBaseVNode("h4", null, "房源照片", -1)),
                createBaseVNode("div", _hoisted_7, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(detail.value.roomImages, (img) => {
                    return openBlock(), createBlock(_component_el_image, {
                      key: img,
                      src: img,
                      fit: "cover",
                      "preview-src-list": detail.value.roomImages,
                      "preview-teleported": "",
                      style: { "width": "110px", "height": "82px", "border-radius": "8px", "cursor": "zoom-in" }
                    }, null, 8, ["src", "preview-src-list"]);
                  }), 128))
                ]),
                _cache[15] || (_cache[15] = createBaseVNode("h4", null, "合同 / 房东授权证明（审核重点）", -1)),
                createBaseVNode("div", _hoisted_8, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(detail.value.contractImages, (img) => {
                    return openBlock(), createBlock(_component_el_image, {
                      key: img,
                      src: img,
                      fit: "cover",
                      "preview-src-list": detail.value.contractImages,
                      "preview-teleported": "",
                      style: { "width": "110px", "height": "150px", "border-radius": "8px", "cursor": "zoom-in" }
                    }, null, 8, ["src", "preview-src-list"]);
                  }), 128))
                ]),
                detail.value.status === 0 ? (openBlock(), createElementBlock("div", _hoisted_9, [
                  createVNode(_component_el_button, {
                    type: "primary",
                    onClick: _cache[2] || (_cache[2] = ($event) => approve(detail.value))
                  }, {
                    default: withCtx(() => [..._cache[10] || (_cache[10] = [
                      createTextVNode("审核通过", -1)
                    ])]),
                    _: 1
                  }),
                  createVNode(_component_el_button, {
                    type: "danger",
                    plain: "",
                    onClick: _cache[3] || (_cache[3] = ($event) => reject(detail.value))
                  }, {
                    default: withCtx(() => [..._cache[11] || (_cache[11] = [
                      createTextVNode("驳回", -1)
                    ])]),
                    _: 1
                  })
                ])) : detail.value.status === 1 ? (openBlock(), createElementBlock("div", _hoisted_10, [
                  createVNode(_component_el_button, {
                    type: "warning",
                    plain: "",
                    onClick: _cache[4] || (_cache[4] = ($event) => offline(detail.value))
                  }, {
                    default: withCtx(() => [..._cache[12] || (_cache[12] = [
                      createTextVNode("下架", -1)
                    ])]),
                    _: 1
                  })
                ])) : createCommentVNode("", true)
              ])), [
                [_directive_loading, detailLoading.value]
              ]) : createCommentVNode("", true)
            ];
          }),
          _: 1
        }, 8, ["modelValue", "title"])
      ]);
    };
  }
};
const AdminPosts = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-7d89986e"]]);
export {
  AdminPosts as default
};
