import { _ as _export_sfc, o as onMounted, G as getUserBrief, c as createElementBlock, b as createBaseVNode, d as createVNode, t as toDisplayString, s as withDirectives, F as Fragment, q as renderList, g as createBlock, w as withCtx, f as createCommentVNode, j as useRoute, i as ref, I as getUserPosts, v as resolveDirective, r as resolveComponent, l as openBlock, m as createTextVNode } from "./index--Yaq72UP.js";
import { P as PostCard } from "./PostCard-CIoLA38f.js";
import { _ as _sfc_main$1 } from "./UserAvatar-BnO3GsIY.js";
import "./format-DD1wLH8o.js";
const _hoisted_1 = { class: "page-container" };
const _hoisted_2 = { class: "page-title user-title" };
const _hoisted_3 = { class: "muted title-sub" };
const _hoisted_4 = { class: "grid" };
const _hoisted_5 = {
  key: 1,
  class: "pager"
};
const size = 9;
const _sfc_main = {
  __name: "UserPosts",
  setup(__props) {
    const route = useRoute();
    const userId = Number(route.params.id);
    const user = ref(null);
    const posts = ref([]);
    const total = ref(0);
    const page = ref(1);
    const loading = ref(false);
    async function load() {
      loading.value = true;
      try {
        const res = await getUserPosts(userId, { page: page.value, size });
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
    onMounted(async () => {
      const [userRes] = await Promise.all([getUserBrief(userId)]);
      user.value = userRes.data;
      load();
    });
    return (_ctx, _cache) => {
      var _a;
      const _component_el_button = resolveComponent("el-button");
      const _component_el_empty = resolveComponent("el-empty");
      const _component_el_pagination = resolveComponent("el-pagination");
      const _directive_loading = resolveDirective("loading");
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createBaseVNode("div", _hoisted_2, [
          createVNode(_sfc_main$1, {
            user: user.value,
            size: 34
          }, null, 8, ["user"]),
          createBaseVNode("span", null, toDisplayString((_a = user.value) == null ? void 0 : _a.nickname) + " 的帖子", 1),
          createBaseVNode("span", _hoisted_3, "（" + toDisplayString(total.value) + " 条招募中）", 1)
        ]),
        withDirectives((openBlock(), createElementBlock("div", _hoisted_4, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(posts.value, (post) => {
            return openBlock(), createBlock(PostCard, {
              key: post.id,
              post
            }, null, 8, ["post"]);
          }), 128))
        ])), [
          [_directive_loading, loading.value]
        ]),
        !loading.value && posts.value.length === 0 ? (openBlock(), createBlock(_component_el_empty, {
          key: 0,
          description: "TA 暂时没有正在招募的帖子"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_button, {
              onClick: _cache[0] || (_cache[0] = ($event) => _ctx.$router.push("/"))
            }, {
              default: withCtx(() => [..._cache[1] || (_cache[1] = [
                createTextVNode("去看看其他房源", -1)
              ])]),
              _: 1
            })
          ]),
          _: 1
        })) : createCommentVNode("", true),
        total.value > size ? (openBlock(), createElementBlock("div", _hoisted_5, [
          createVNode(_component_el_pagination, {
            background: "",
            layout: "prev, pager, next",
            total: total.value,
            "page-size": size,
            "current-page": page.value,
            onCurrentChange: onPageChange
          }, null, 8, ["total", "current-page"])
        ])) : createCommentVNode("", true)
      ]);
    };
  }
};
const UserPosts = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-7dd3bc0b"]]);
export {
  UserPosts as default
};
