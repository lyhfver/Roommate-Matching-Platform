import { _ as _export_sfc, l as openBlock, c as createElementBlock, t as toDisplayString, F as Fragment, b as createBaseVNode, d as createVNode, w as withCtx, m as createTextVNode, f as createCommentVNode, q as renderList, n as normalizeClass, e as unref, h as computed, r as resolveComponent, u as useUserStore, o as onMounted, s as withDirectives, g as createBlock, v as resolveDirective, i as ref, j as useRoute, k as useRouter, x as ElMessage, E as ElMessageBox } from "./index--Yaq72UP.js";
import { b as getPost, o as offlinePost } from "./post-B9ffZDKx.js";
import { r as removeFavorite, a as addFavorite, c as createReport } from "./collect-BdL8UzVK.js";
import { M as MATCH_STATUS, f as formatTime, g as genderName, a as formatRegion, b as genderReqName, P as POST_STATUS } from "./format-DD1wLH8o.js";
import { _ as _sfc_main$2 } from "./UserAvatar-BnO3GsIY.js";
const _hoisted_1$1 = { class: "match-panel" };
const _hoisted_2$1 = {
  key: 0,
  class: "empty"
};
const _hoisted_3$1 = { class: "total-row" };
const _hoisted_4$1 = { class: "total-info" };
const _hoisted_5$1 = {
  key: 0,
  class: "conflict-tip"
};
const _hoisted_6$1 = { class: "dims" };
const _hoisted_7$1 = { class: "dim-head" };
const _hoisted_8$1 = { class: "dim-name" };
const _hoisted_9$1 = { class: "dim-score" };
const _hoisted_10$1 = {
  key: 0,
  class: "dim-tags"
};
const _hoisted_11$1 = { class: "chip" };
const _hoisted_12$1 = { class: "chip" };
const _hoisted_13$1 = {
  key: 1,
  class: "dim-tags"
};
const _hoisted_14$1 = { class: "weights-note" };
const _sfc_main$1 = {
  __name: "MatchPanel",
  props: {
    match: { type: Object, default: null },
    /** 是否查看者自己发布的帖子（自己的帖子不计算匹配度） */
    isOwner: { type: Boolean, default: false }
  },
  setup(__props) {
    const props = __props;
    const totalColor = computed(() => {
      if (!props.match) return "#0d9488";
      const t = props.match.total;
      if (t >= 80) return "#0d9488";
      if (t >= 50) return "#f59e0b";
      return "#ef4444";
    });
    function dimColor(status) {
      return { MATCH: "#0d9488", PARTIAL: "#f59e0b", MISMATCH: "#ef4444", UNSET: "#d1d5db" }[status];
    }
    const weightText = computed(() => {
      var _a, _b;
      if (!((_b = (_a = props.match) == null ? void 0 : _a.dimensions) == null ? void 0 : _b.length)) return "";
      return props.match.dimensions.map((d) => `${d.dimensionName}${d.weight}`).join(" · ");
    });
    return (_ctx, _cache) => {
      const _component_el_progress = resolveComponent("el-progress");
      const _component_WarningFilled = resolveComponent("WarningFilled");
      const _component_el_icon = resolveComponent("el-icon");
      return openBlock(), createElementBlock("div", _hoisted_1$1, [
        !__props.match ? (openBlock(), createElementBlock("div", _hoisted_2$1, toDisplayString(__props.isOwner ? "这是你发布的帖子，匹配度仅对找房人展示" : "登录后可见匹配度"), 1)) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
          createBaseVNode("div", _hoisted_3$1, [
            createVNode(_component_el_progress, {
              type: "dashboard",
              percentage: __props.match.total,
              width: 110,
              "stroke-width": 10,
              color: totalColor.value,
              format: () => `${__props.match.total}%`
            }, null, 8, ["percentage", "color", "format"]),
            createBaseVNode("div", _hoisted_4$1, [
              _cache[1] || (_cache[1] = createBaseVNode("div", { class: "total-title" }, "生活方式匹配度", -1)),
              _cache[2] || (_cache[2] = createBaseVNode("div", { class: "total-desc" }, "基于双方标签的规则引擎计算", -1)),
              __props.match.genderConflict ? (openBlock(), createElementBlock("div", _hoisted_5$1, [
                createVNode(_component_el_icon, null, {
                  default: withCtx(() => [
                    createVNode(_component_WarningFilled)
                  ]),
                  _: 1
                }),
                _cache[0] || (_cache[0] = createTextVNode(" 该帖对性别有要求，你可能不符合 ", -1))
              ])) : createCommentVNode("", true)
            ])
          ]),
          createBaseVNode("div", _hoisted_6$1, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(__props.match.dimensions, (dim) => {
              return openBlock(), createElementBlock("div", {
                key: dim.dimension,
                class: "dim-row"
              }, [
                createBaseVNode("div", _hoisted_7$1, [
                  createBaseVNode("span", _hoisted_8$1, toDisplayString(dim.dimensionName), 1),
                  createBaseVNode("span", {
                    class: normalizeClass(["dim-status", "dim-status--" + dim.status])
                  }, toDisplayString(unref(MATCH_STATUS)[dim.status].text), 3),
                  createBaseVNode("span", _hoisted_9$1, toDisplayString(dim.status === "UNSET" ? "—" : dim.score + "%"), 1)
                ]),
                createVNode(_component_el_progress, {
                  percentage: dim.status === "UNSET" ? 0 : dim.score,
                  "stroke-width": 6,
                  "show-text": false,
                  color: dimColor(dim.status)
                }, null, 8, ["percentage", "color"]),
                dim.status !== "UNSET" ? (openBlock(), createElementBlock("div", _hoisted_10$1, [
                  createBaseVNode("span", _hoisted_11$1, toDisplayString(dim.viewerTag) + "（我）", 1),
                  _cache[3] || (_cache[3] = createBaseVNode("span", { class: "muted" }, "×", -1)),
                  createBaseVNode("span", _hoisted_12$1, toDisplayString(dim.posterTag) + "（TA）", 1)
                ])) : (openBlock(), createElementBlock("div", _hoisted_13$1, [..._cache[4] || (_cache[4] = [
                  createBaseVNode("span", { class: "muted" }, "任一方未设置该维度标签", -1)
                ])]))
              ]);
            }), 128))
          ]),
          createBaseVNode("div", _hoisted_14$1, " 维度权重：" + toDisplayString(weightText.value), 1)
        ], 64))
      ]);
    };
  }
};
const MatchPanel = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["__scopeId", "data-v-1c04f813"]]);
const _hoisted_1 = { class: "page-container detail-page" };
const _hoisted_2 = { class: "crumb" };
const _hoisted_3 = { class: "muted" };
const _hoisted_4 = { class: "detail-grid" };
const _hoisted_5 = { class: "main-col" };
const _hoisted_6 = { class: "card head-card" };
const _hoisted_7 = { class: "post-title" };
const _hoisted_8 = { class: "post-meta" };
const _hoisted_9 = { class: "muted" };
const _hoisted_10 = { class: "muted" };
const _hoisted_11 = { class: "muted" };
const _hoisted_12 = { class: "rent-row" };
const _hoisted_13 = { class: "money" };
const _hoisted_14 = { class: "muted" };
const _hoisted_15 = {
  key: 0,
  class: "reject-tip"
};
const _hoisted_16 = { class: "card" };
const _hoisted_17 = { class: "photo-grid" };
const _hoisted_18 = ["onClick"];
const _hoisted_19 = { class: "img-error" };
const _hoisted_20 = { class: "card" };
const _hoisted_21 = { class: "card" };
const _hoisted_22 = { class: "desc-text" };
const _hoisted_23 = { class: "desc-text" };
const _hoisted_24 = { class: "card" };
const _hoisted_25 = { class: "section-title" };
const _hoisted_26 = { class: "photo-grid" };
const _hoisted_27 = ["onClick"];
const _hoisted_28 = { class: "img-error" };
const _hoisted_29 = { class: "side-col" };
const _hoisted_30 = { class: "card poster-card" };
const _hoisted_31 = { class: "poster-head" };
const _hoisted_32 = { class: "poster-info" };
const _hoisted_33 = { class: "poster-name" };
const _hoisted_34 = { class: "muted" };
const _hoisted_35 = { class: "poster-tags" };
const _hoisted_36 = {
  key: 0,
  class: "poster-bio muted"
};
const _hoisted_37 = { class: "card" };
const _hoisted_38 = { class: "card action-card" };
const _sfc_main = {
  __name: "PostDetail",
  setup(__props) {
    const route = useRoute();
    const router = useRouter();
    const store = useUserStore();
    const loading = ref(false);
    const post = ref(null);
    const previewVisible = ref(false);
    const previewIndex = ref(0);
    const previewList = ref([]);
    const statusMeta = computed(() => {
      var _a;
      return POST_STATUS[(_a = post.value) == null ? void 0 : _a.status] || { text: "", type: "info" };
    });
    async function load() {
      loading.value = true;
      try {
        const res = await getPost(route.params.id);
        post.value = res.data;
      } finally {
        loading.value = false;
      }
    }
    function preview(i) {
      var _a;
      previewList.value = ((_a = post.value) == null ? void 0 : _a.roomImages) || [];
      previewIndex.value = i;
      previewVisible.value = true;
    }
    function previewContract(i) {
      var _a;
      previewList.value = ((_a = post.value) == null ? void 0 : _a.contractImages) || [];
      previewIndex.value = i;
      previewVisible.value = true;
    }
    async function toggleFavorite() {
      if (post.value.favorited) {
        await removeFavorite(post.value.id);
        post.value.favorited = false;
        post.value.favoriteCount = Math.max(0, post.value.favoriteCount - 1);
        ElMessage.success("已取消收藏");
      } else {
        await addFavorite(post.value.id);
        post.value.favorited = true;
        post.value.favoriteCount += 1;
        ElMessage.success("收藏成功");
      }
    }
    function openChat() {
      router.push({ path: "/messages", query: { peerId: post.value.poster.id, postId: post.value.id } });
    }
    async function openReport() {
      const { value } = await ElMessageBox.prompt("请描述举报原因（虚假房源 / 诈骗信息等）", "举报帖子", {
        confirmButtonText: "提交举报",
        cancelButtonText: "取消",
        inputType: "textarea",
        inputPlaceholder: "例如：照片与实际情况不符，疑似虚假房源",
        inputValidator: (v) => v && v.trim().length >= 2 ? true : "请填写至少 2 个字的举报原因"
      });
      await createReport({ type: 1, targetId: post.value.id, reason: value.trim() });
    }
    async function offlineMyPost() {
      await ElMessageBox.confirm("下架后帖子将不再公开展示，确定下架吗？", "下架帖子", { type: "warning" });
      await offlinePost(post.value.id);
      ElMessage.success("帖子已下架");
      load();
    }
    onMounted(load);
    return (_ctx, _cache) => {
      const _component_router_link = resolveComponent("router-link");
      const _component_el_tag = resolveComponent("el-tag");
      const _component_WarningFilled = resolveComponent("WarningFilled");
      const _component_el_icon = resolveComponent("el-icon");
      const _component_Picture = resolveComponent("Picture");
      const _component_el_image = resolveComponent("el-image");
      const _component_el_descriptions_item = resolveComponent("el-descriptions-item");
      const _component_el_descriptions = resolveComponent("el-descriptions");
      const _component_QuestionFilled = resolveComponent("QuestionFilled");
      const _component_el_tooltip = resolveComponent("el-tooltip");
      const _component_Document = resolveComponent("Document");
      const _component_CircleCheckFilled = resolveComponent("CircleCheckFilled");
      const _component_ChatDotRound = resolveComponent("ChatDotRound");
      const _component_el_button = resolveComponent("el-button");
      const _component_StarFilled = resolveComponent("StarFilled");
      const _component_Star = resolveComponent("Star");
      const _component_Warning = resolveComponent("Warning");
      const _component_el_image_viewer = resolveComponent("el-image-viewer");
      const _directive_loading = resolveDirective("loading");
      return withDirectives((openBlock(), createElementBlock("div", _hoisted_1, [
        post.value ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
          createBaseVNode("div", _hoisted_2, [
            createVNode(_component_router_link, { to: "/" }, {
              default: withCtx(() => [..._cache[3] || (_cache[3] = [
                createTextVNode("找室友", -1)
              ])]),
              _: 1
            }),
            _cache[4] || (_cache[4] = createBaseVNode("span", { class: "sep" }, "/", -1)),
            createBaseVNode("span", _hoisted_3, toDisplayString(post.value.title), 1)
          ]),
          createBaseVNode("div", _hoisted_4, [
            createBaseVNode("div", _hoisted_5, [
              createBaseVNode("div", _hoisted_6, [
                createBaseVNode("h1", _hoisted_7, toDisplayString(post.value.title), 1),
                createBaseVNode("div", _hoisted_8, [
                  createVNode(_component_el_tag, {
                    type: statusMeta.value.type,
                    effect: "light"
                  }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(post.value.statusName), 1)
                    ]),
                    _: 1
                  }, 8, ["type"]),
                  createBaseVNode("span", _hoisted_9, "发布于 " + toDisplayString(unref(formatTime)(post.value.createTime)), 1),
                  createBaseVNode("span", _hoisted_10, "浏览 " + toDisplayString(post.value.viewCount), 1),
                  createBaseVNode("span", _hoisted_11, "收藏 " + toDisplayString(post.value.favoriteCount), 1)
                ]),
                createBaseVNode("div", _hoisted_12, [
                  createBaseVNode("span", _hoisted_13, "¥" + toDisplayString(Number(post.value.rent).toLocaleString()), 1),
                  createBaseVNode("span", _hoisted_14, "/月 · " + toDisplayString(post.value.depositType), 1)
                ]),
                post.value.rejectReason ? (openBlock(), createElementBlock("div", _hoisted_15, [
                  createVNode(_component_el_icon, null, {
                    default: withCtx(() => [
                      createVNode(_component_WarningFilled)
                    ]),
                    _: 1
                  }),
                  createTextVNode(" " + toDisplayString(post.value.rejectReason), 1)
                ])) : createCommentVNode("", true)
              ]),
              createBaseVNode("div", _hoisted_16, [
                _cache[5] || (_cache[5] = createBaseVNode("h3", { class: "section-title" }, "房源照片", -1)),
                createBaseVNode("div", _hoisted_17, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(post.value.roomImages, (img, i) => {
                    return openBlock(), createElementBlock("div", {
                      key: img,
                      class: "photo-item",
                      onClick: ($event) => preview(i)
                    }, [
                      createVNode(_component_el_image, {
                        src: img,
                        fit: "cover",
                        lazy: ""
                      }, {
                        error: withCtx(() => [
                          createBaseVNode("div", _hoisted_19, [
                            createVNode(_component_el_icon, null, {
                              default: withCtx(() => [
                                createVNode(_component_Picture)
                              ]),
                              _: 1
                            })
                          ])
                        ]),
                        _: 1
                      }, 8, ["src"])
                    ], 8, _hoisted_18);
                  }), 128))
                ])
              ]),
              createBaseVNode("div", _hoisted_20, [
                _cache[6] || (_cache[6] = createBaseVNode("h3", { class: "section-title" }, "房源信息", -1)),
                createVNode(_component_el_descriptions, {
                  column: 2,
                  border: ""
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_descriptions_item, { label: "所在地区" }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(unref(formatRegion)(post.value.province, post.value.city, post.value.district)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_descriptions_item, { label: "详细地址" }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(post.value.address), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_descriptions_item, { label: "户型" }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(post.value.houseType), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_descriptions_item, { label: "地铁" }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(post.value.metroLine || "—"), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_descriptions_item, { label: "性别要求" }, {
                      default: withCtx(() => [
                        createVNode(_component_el_tag, {
                          size: "small",
                          type: post.value.genderRequirement ? "warning" : "info",
                          effect: "light"
                        }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(unref(genderReqName)(post.value.genderRequirement)), 1)
                          ]),
                          _: 1
                        }, 8, ["type"])
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_descriptions_item, { label: "入住时间" }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(post.value.moveInTime), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_descriptions_item, { label: "帖子有效期至" }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(post.value.validUntil), 1)
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                })
              ]),
              createBaseVNode("div", _hoisted_21, [
                _cache[7] || (_cache[7] = createBaseVNode("h3", { class: "section-title" }, "出租房间", -1)),
                createBaseVNode("p", _hoisted_22, toDisplayString(post.value.roomDesc), 1),
                _cache[8] || (_cache[8] = createBaseVNode("h3", {
                  class: "section-title",
                  style: { "margin-top": "20px" }
                }, "室友期望", -1)),
                createBaseVNode("p", _hoisted_23, toDisplayString(post.value.roommateExpectation || "暂无特别说明"), 1)
              ]),
              createBaseVNode("div", _hoisted_24, [
                createBaseVNode("h3", _hoisted_25, [
                  _cache[9] || (_cache[9] = createTextVNode(" 合租合法性证明 ", -1)),
                  createVNode(_component_el_tooltip, {
                    content: "为保障合租合法合规，发帖人已上传租赁合同或房东书面授权，平台已审核",
                    placement: "top"
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_el_icon, { class: "legal-icon" }, {
                        default: withCtx(() => [
                          createVNode(_component_QuestionFilled)
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  })
                ]),
                createBaseVNode("div", _hoisted_26, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(post.value.contractImages, (img, i) => {
                    return openBlock(), createElementBlock("div", {
                      key: img,
                      class: "photo-item contract-item",
                      onClick: ($event) => previewContract(i)
                    }, [
                      createVNode(_component_el_image, {
                        src: img,
                        fit: "cover",
                        lazy: ""
                      }, {
                        error: withCtx(() => [
                          createBaseVNode("div", _hoisted_28, [
                            createVNode(_component_el_icon, null, {
                              default: withCtx(() => [
                                createVNode(_component_Document)
                              ]),
                              _: 1
                            })
                          ])
                        ]),
                        _: 1
                      }, 8, ["src"]),
                      _cache[10] || (_cache[10] = createBaseVNode("span", { class: "watermark-tip" }, "已加水印 · 点击查看", -1))
                    ], 8, _hoisted_27);
                  }), 128))
                ])
              ])
            ]),
            createBaseVNode("div", _hoisted_29, [
              createBaseVNode("div", _hoisted_30, [
                createBaseVNode("div", _hoisted_31, [
                  createVNode(_sfc_main$2, {
                    user: post.value.poster,
                    size: 44
                  }, null, 8, ["user"]),
                  createBaseVNode("div", _hoisted_32, [
                    createBaseVNode("div", _hoisted_33, [
                      createTextVNode(toDisplayString(post.value.poster.nickname) + " ", 1),
                      post.value.poster.realNameVerified === 1 ? (openBlock(), createBlock(_component_el_tooltip, {
                        key: 0,
                        content: "已实名认证",
                        placement: "top"
                      }, {
                        default: withCtx(() => [
                          createVNode(_component_el_icon, { class: "verified" }, {
                            default: withCtx(() => [
                              createVNode(_component_CircleCheckFilled)
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      })) : createCommentVNode("", true)
                    ]),
                    createBaseVNode("div", _hoisted_34, "性别：" + toDisplayString(unref(genderName)(post.value.poster.gender)), 1)
                  ])
                ]),
                createBaseVNode("div", _hoisted_35, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(post.value.poster.tags, (tag) => {
                    return openBlock(), createElementBlock("span", {
                      key: tag.id,
                      class: "chip chip--brand"
                    }, toDisplayString(tag.name), 1);
                  }), 128))
                ]),
                post.value.poster.bio ? (openBlock(), createElementBlock("div", _hoisted_36, toDisplayString(post.value.poster.bio), 1)) : createCommentVNode("", true)
              ]),
              createBaseVNode("div", _hoisted_37, [
                _cache[11] || (_cache[11] = createBaseVNode("h3", { class: "section-title" }, "匹配度", -1)),
                createVNode(MatchPanel, {
                  match: post.value.match,
                  "is-owner": post.value.isOwner
                }, null, 8, ["match", "is-owner"])
              ]),
              createBaseVNode("div", _hoisted_38, [
                unref(store).isLogin && !post.value.isOwner ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                  createVNode(_component_el_button, {
                    type: "primary",
                    size: "large",
                    style: { "width": "100%" },
                    onClick: openChat
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_el_icon, null, {
                        default: withCtx(() => [
                          createVNode(_component_ChatDotRound)
                        ]),
                        _: 1
                      }),
                      _cache[12] || (_cache[12] = createTextVNode("私信 TA ", -1))
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_button, {
                    size: "large",
                    style: { "width": "100%", "margin": "10px 0 0" },
                    type: post.value.favorited ? "warning" : "default",
                    onClick: toggleFavorite
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_el_icon, null, {
                        default: withCtx(() => [
                          post.value.favorited ? (openBlock(), createBlock(_component_StarFilled, { key: 0 })) : (openBlock(), createBlock(_component_Star, { key: 1 }))
                        ]),
                        _: 1
                      }),
                      createTextVNode(" " + toDisplayString(post.value.favorited ? "已收藏" : "收藏帖子"), 1)
                    ]),
                    _: 1
                  }, 8, ["type"]),
                  createVNode(_component_el_button, {
                    size: "large",
                    style: { "width": "100%", "margin": "10px 0 0" },
                    onClick: openReport
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_el_icon, null, {
                        default: withCtx(() => [
                          createVNode(_component_Warning)
                        ]),
                        _: 1
                      }),
                      _cache[13] || (_cache[13] = createTextVNode("举报 ", -1))
                    ]),
                    _: 1
                  })
                ], 64)) : !unref(store).isLogin ? (openBlock(), createBlock(_component_el_button, {
                  key: 1,
                  type: "primary",
                  size: "large",
                  style: { "width": "100%" },
                  onClick: _cache[0] || (_cache[0] = ($event) => _ctx.$router.push("/login"))
                }, {
                  default: withCtx(() => [..._cache[14] || (_cache[14] = [
                    createTextVNode(" 登录后私信 / 收藏 ", -1)
                  ])]),
                  _: 1
                })) : (openBlock(), createElementBlock(Fragment, { key: 2 }, [
                  _cache[17] || (_cache[17] = createBaseVNode("div", { class: "owner-tip" }, "这是你发布的帖子", -1)),
                  createVNode(_component_el_button, {
                    size: "large",
                    style: { "width": "100%", "margin-top": "10px" },
                    onClick: _cache[1] || (_cache[1] = ($event) => _ctx.$router.push(`/post/edit/${post.value.id}`))
                  }, {
                    default: withCtx(() => [..._cache[15] || (_cache[15] = [
                      createTextVNode("编辑帖子", -1)
                    ])]),
                    _: 1
                  }),
                  [0, 1].includes(post.value.status) ? (openBlock(), createBlock(_component_el_button, {
                    key: 0,
                    size: "large",
                    style: { "width": "100%", "margin-top": "10px" },
                    onClick: offlineMyPost
                  }, {
                    default: withCtx(() => [..._cache[16] || (_cache[16] = [
                      createTextVNode("下架帖子", -1)
                    ])]),
                    _: 1
                  })) : createCommentVNode("", true)
                ], 64))
              ])
            ])
          ])
        ], 64)) : createCommentVNode("", true),
        previewVisible.value ? (openBlock(), createBlock(_component_el_image_viewer, {
          key: 1,
          "url-list": previewList.value,
          "initial-index": previewIndex.value,
          onClose: _cache[2] || (_cache[2] = ($event) => previewVisible.value = false)
        }, null, 8, ["url-list", "initial-index"])) : createCommentVNode("", true)
      ])), [
        [_directive_loading, loading.value]
      ]);
    };
  }
};
const PostDetail = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-22971c88"]]);
export {
  PostDetail as default
};
