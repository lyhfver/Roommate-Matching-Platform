import { a as formatRegion, b as genderReqName, f as formatTime, P as POST_STATUS } from "./format-DD1wLH8o.js";
import { _ as _export_sfc, r as resolveComponent, l as openBlock, c as createElementBlock, b as createBaseVNode, d as createVNode, w as withCtx, n as normalizeClass, m as createTextVNode, t as toDisplayString, f as createCommentVNode, g as createBlock, e as unref, F as Fragment, q as renderList, h as computed } from "./index--Yaq72UP.js";
const _hoisted_1 = { class: "cover" };
const _hoisted_2 = ["src", "alt"];
const _hoisted_3 = {
  key: 1,
  class: "cover-empty"
};
const _hoisted_4 = { class: "body" };
const _hoisted_5 = { class: "title-row" };
const _hoisted_6 = { class: "title" };
const _hoisted_7 = { class: "meta" };
const _hoisted_8 = { key: 0 };
const _hoisted_9 = { class: "tags" };
const _hoisted_10 = {
  key: 0,
  class: "chip chip--warn"
};
const _hoisted_11 = { class: "bottom" };
const _hoisted_12 = { class: "rent" };
const _hoisted_13 = { class: "money" };
const _hoisted_14 = { class: "muted" };
const _hoisted_15 = { class: "stats muted" };
const _sfc_main = {
  __name: "PostCard",
  props: {
    post: { type: Object, required: true }
  },
  setup(__props) {
    const props = __props;
    const statusMeta = computed(() => POST_STATUS[props.post.status] || { text: "", type: "info" });
    const posterTags = computed(() => {
      var _a;
      return ((_a = props.post.poster) == null ? void 0 : _a.tags) || [];
    });
    return (_ctx, _cache) => {
      const _component_Picture = resolveComponent("Picture");
      const _component_el_icon = resolveComponent("el-icon");
      const _component_Aim = resolveComponent("Aim");
      const _component_el_tag = resolveComponent("el-tag");
      const _component_Position = resolveComponent("Position");
      const _component_View = resolveComponent("View");
      const _component_Star = resolveComponent("Star");
      return openBlock(), createElementBlock("div", {
        class: "post-card card",
        onClick: _cache[0] || (_cache[0] = ($event) => _ctx.$router.push(`/post/${__props.post.id}`))
      }, [
        createBaseVNode("div", _hoisted_1, [
          __props.post.coverUrl ? (openBlock(), createElementBlock("img", {
            key: 0,
            src: __props.post.coverUrl,
            alt: __props.post.title,
            loading: "lazy"
          }, null, 8, _hoisted_2)) : (openBlock(), createElementBlock("div", _hoisted_3, [
            createVNode(_component_el_icon, null, {
              default: withCtx(() => [
                createVNode(_component_Picture)
              ]),
              _: 1
            })
          ])),
          __props.post.match ? (openBlock(), createElementBlock("span", {
            key: 2,
            class: normalizeClass(["match-badge", { "match-badge--conflict": __props.post.match.genderConflict }])
          }, [
            createVNode(_component_el_icon, null, {
              default: withCtx(() => [
                createVNode(_component_Aim)
              ]),
              _: 1
            }),
            createTextVNode(" " + toDisplayString(__props.post.match.genderConflict ? "性别不符" : `匹配 ${__props.post.match.total}%`), 1)
          ], 2)) : createCommentVNode("", true)
        ]),
        createBaseVNode("div", _hoisted_4, [
          createBaseVNode("div", _hoisted_5, [
            createBaseVNode("h3", _hoisted_6, toDisplayString(__props.post.title), 1),
            __props.post.status !== 1 ? (openBlock(), createBlock(_component_el_tag, {
              key: 0,
              type: statusMeta.value.type,
              size: "small",
              effect: "light"
            }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(statusMeta.value.text), 1)
              ]),
              _: 1
            }, 8, ["type"])) : createCommentVNode("", true)
          ]),
          createBaseVNode("div", _hoisted_7, [
            createBaseVNode("span", null, toDisplayString(unref(formatRegion)(__props.post.province, __props.post.city, __props.post.district)), 1),
            __props.post.metroLine ? (openBlock(), createElementBlock("span", _hoisted_8, [
              createVNode(_component_el_icon, null, {
                default: withCtx(() => [
                  createVNode(_component_Position)
                ]),
                _: 1
              }),
              createTextVNode(toDisplayString(__props.post.metroLine), 1)
            ])) : createCommentVNode("", true),
            createBaseVNode("span", null, toDisplayString(__props.post.houseType), 1),
            createBaseVNode("span", null, "入住：" + toDisplayString(__props.post.moveInTime), 1)
          ]),
          createBaseVNode("div", _hoisted_9, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(posterTags.value, (tag) => {
              return openBlock(), createElementBlock("span", {
                key: tag.id,
                class: "chip chip--brand"
              }, toDisplayString(tag.name), 1);
            }), 128)),
            __props.post.genderRequirement ? (openBlock(), createElementBlock("span", _hoisted_10, toDisplayString(unref(genderReqName)(__props.post.genderRequirement)), 1)) : createCommentVNode("", true)
          ]),
          createBaseVNode("div", _hoisted_11, [
            createBaseVNode("div", _hoisted_12, [
              createBaseVNode("span", _hoisted_13, "¥" + toDisplayString(Number(__props.post.rent).toLocaleString()), 1),
              createBaseVNode("span", _hoisted_14, "/月 · " + toDisplayString(__props.post.depositType), 1)
            ]),
            createBaseVNode("div", _hoisted_15, [
              createBaseVNode("span", null, [
                createVNode(_component_el_icon, null, {
                  default: withCtx(() => [
                    createVNode(_component_View)
                  ]),
                  _: 1
                }),
                createTextVNode(toDisplayString(__props.post.viewCount), 1)
              ]),
              createBaseVNode("span", null, [
                createVNode(_component_el_icon, null, {
                  default: withCtx(() => [
                    createVNode(_component_Star)
                  ]),
                  _: 1
                }),
                createTextVNode(toDisplayString(__props.post.favoriteCount), 1)
              ]),
              createBaseVNode("span", null, toDisplayString(unref(formatTime)(__props.post.createTime)), 1)
            ])
          ])
        ])
      ]);
    };
  }
};
const PostCard = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-01c136fb"]]);
export {
  PostCard as P
};
