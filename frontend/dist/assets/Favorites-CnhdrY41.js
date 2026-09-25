import { g as getFavorites } from "./collect-BdL8UzVK.js";
import { P as PostCard } from "./PostCard-CIoLA38f.js";
import { _ as _export_sfc, o as onMounted, c as createElementBlock, b as createBaseVNode, s as withDirectives, F as Fragment, q as renderList, g as createBlock, w as withCtx, f as createCommentVNode, d as createVNode, v as resolveDirective, i as ref, r as resolveComponent, l as openBlock, m as createTextVNode } from "./index--Yaq72UP.js";
import "./format-DD1wLH8o.js";
const _hoisted_1 = { class: "page-container" };
const _hoisted_2 = { class: "grid" };
const _hoisted_3 = {
  key: 1,
  class: "pager"
};
const size = 9;
const _sfc_main = {
  __name: "Favorites",
  setup(__props) {
    const posts = ref([]);
    const total = ref(0);
    const page = ref(1);
    const loading = ref(false);
    async function load() {
      loading.value = true;
      try {
        const res = await getFavorites({ page: page.value, size });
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
    onMounted(load);
    return (_ctx, _cache) => {
      const _component_el_button = resolveComponent("el-button");
      const _component_el_empty = resolveComponent("el-empty");
      const _component_el_pagination = resolveComponent("el-pagination");
      const _directive_loading = resolveDirective("loading");
      return openBlock(), createElementBlock("div", _hoisted_1, [
        _cache[2] || (_cache[2] = createBaseVNode("div", { class: "page-title" }, "我的收藏", -1)),
        withDirectives((openBlock(), createElementBlock("div", null, [
          createBaseVNode("div", _hoisted_2, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(posts.value, (post) => {
              return openBlock(), createBlock(PostCard, {
                key: post.id,
                post
              }, null, 8, ["post"]);
            }), 128))
          ]),
          !loading.value && posts.value.length === 0 ? (openBlock(), createBlock(_component_el_empty, {
            key: 0,
            description: "还没有收藏，去首页看看感兴趣的房源吧"
          }, {
            default: withCtx(() => [
              createVNode(_component_el_button, {
                type: "primary",
                onClick: _cache[0] || (_cache[0] = ($event) => _ctx.$router.push("/"))
              }, {
                default: withCtx(() => [..._cache[1] || (_cache[1] = [
                  createTextVNode("去找室友", -1)
                ])]),
                _: 1
              })
            ]),
            _: 1
          })) : createCommentVNode("", true),
          total.value > size ? (openBlock(), createElementBlock("div", _hoisted_3, [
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
const Favorites = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-810f1a84"]]);
export {
  Favorites as default
};
