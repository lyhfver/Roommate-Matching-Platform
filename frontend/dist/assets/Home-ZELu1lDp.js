import { _ as _export_sfc, u as useUserStore, o as onMounted, c as createElementBlock, b as createBaseVNode, d as createVNode, w as withCtx, p as withKeys, e as unref, f as createCommentVNode, F as Fragment, q as renderList, m as createTextVNode, t as toDisplayString, s as withDirectives, g as createBlock, i as ref, r as resolveComponent, v as resolveDirective, l as openBlock, n as normalizeClass } from "./index--Yaq72UP.js";
import { g as getTagGroups, a as getPosts } from "./post-B9ffZDKx.js";
import { g as getRegionTree } from "./region-Mq9joTLw.js";
import { P as PostCard } from "./PostCard-CIoLA38f.js";
import "./format-DD1wLH8o.js";
const _hoisted_1 = { class: "page-container" };
const _hoisted_2 = { class: "filter card" };
const _hoisted_3 = { class: "filter-row" };
const _hoisted_4 = { class: "filter-body" };
const _hoisted_5 = { class: "filter-body" };
const _hoisted_6 = { class: "filter-body" };
const _hoisted_7 = { class: "filter-body" };
const _hoisted_8 = { class: "filter-row" };
const _hoisted_9 = { class: "filter-body" };
const _hoisted_10 = { class: "filter-body" };
const _hoisted_11 = {
  key: 0,
  class: "muted sort-tip"
};
const _hoisted_12 = { class: "filter-label" };
const _hoisted_13 = { class: "filter-body" };
const _hoisted_14 = ["onClick"];
const _hoisted_15 = { class: "result-bar" };
const _hoisted_16 = {
  key: 0,
  class: "muted"
};
const _hoisted_17 = { class: "post-grid" };
const _hoisted_18 = {
  key: 1,
  class: "pager"
};
const size = 9;
const _sfc_main = {
  __name: "Home",
  setup(__props) {
    const store = useUserStore();
    const loading = ref(false);
    const posts = ref([]);
    const total = ref(0);
    const page = ref(1);
    const tagGroups = ref([]);
    const selectedTagIds = ref([]);
    const regionTree = ref([]);
    const regionPath = ref([]);
    const regionCascaderRef = ref();
    const regionProps = { value: "id", label: "name", children: "children", checkStrictly: true, emitPath: true };
    const nextMonths = [];
    {
      const now = /* @__PURE__ */ new Date();
      for (let i = 1; i <= 6; i++) {
        const d = new Date(now.getFullYear(), now.getMonth() + i, 1);
        nextMonths.push(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`);
      }
    }
    const filters = ref({
      priceRange: "",
      province: "",
      city: "",
      district: "",
      genderReq: 0,
      moveInTime: "",
      keyword: "",
      sort: "time"
    });
    function onRegionChange() {
      var _a;
      const nodes = (_a = regionCascaderRef.value) == null ? void 0 : _a.getCheckedNodes();
      const labels = (nodes == null ? void 0 : nodes.length) ? nodes[0].pathLabels : [];
      filters.value.province = labels[0] || "";
      filters.value.city = labels[1] || "";
      filters.value.district = labels[2] || "";
      page.value = 1;
      search();
    }
    function onRegionClear() {
      filters.value.province = "";
      filters.value.city = "";
      filters.value.district = "";
      page.value = 1;
      search();
    }
    function toggleTag(tagId) {
      const idx = selectedTagIds.value.indexOf(tagId);
      if (idx >= 0) selectedTagIds.value.splice(idx, 1);
      else selectedTagIds.value.push(tagId);
      page.value = 1;
      search();
    }
    function clearTags() {
      selectedTagIds.value = [];
      page.value = 1;
      search();
    }
    function onPageChange(p) {
      page.value = p;
      search();
    }
    async function search() {
      loading.value = true;
      try {
        const [minRent, maxRent] = (filters.value.priceRange || "").split("-").map(Number);
        const res = await getPosts({
          page: page.value,
          size,
          keyword: filters.value.keyword || void 0,
          minRent: minRent || void 0,
          maxRent: maxRent || void 0,
          province: filters.value.province || void 0,
          city: filters.value.city || void 0,
          district: filters.value.district || void 0,
          genderReq: filters.value.genderReq === 0 ? void 0 : filters.value.genderReq,
          moveInTime: filters.value.moveInTime || void 0,
          tagIds: selectedTagIds.value.length ? selectedTagIds.value.join(",") : void 0,
          sort: filters.value.sort
        });
        posts.value = res.data.records;
        total.value = res.data.total;
      } finally {
        loading.value = false;
      }
    }
    onMounted(async () => {
      const [tagsRes, regionRes] = await Promise.all([getTagGroups(), getRegionTree()]);
      tagGroups.value = tagsRes.data;
      regionTree.value = regionRes.data;
      search();
    });
    return (_ctx, _cache) => {
      const _component_el_option = resolveComponent("el-option");
      const _component_el_select = resolveComponent("el-select");
      const _component_el_cascader = resolveComponent("el-cascader");
      const _component_Search = resolveComponent("Search");
      const _component_el_icon = resolveComponent("el-icon");
      const _component_el_button = resolveComponent("el-button");
      const _component_el_input = resolveComponent("el-input");
      const _component_el_radio_button = resolveComponent("el-radio-button");
      const _component_el_radio_group = resolveComponent("el-radio-group");
      const _component_el_empty = resolveComponent("el-empty");
      const _component_el_pagination = resolveComponent("el-pagination");
      const _directive_loading = resolveDirective("loading");
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createBaseVNode("div", _hoisted_2, [
          createBaseVNode("div", _hoisted_3, [
            _cache[6] || (_cache[6] = createBaseVNode("span", { class: "filter-label" }, "价格", -1)),
            createBaseVNode("div", _hoisted_4, [
              createVNode(_component_el_select, {
                modelValue: filters.value.priceRange,
                "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => filters.value.priceRange = $event),
                placeholder: "不限",
                class: "fill",
                onChange: search
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_option, {
                    label: "不限",
                    value: ""
                  }),
                  createVNode(_component_el_option, {
                    label: "1500 元以下",
                    value: "0-1500"
                  }),
                  createVNode(_component_el_option, {
                    label: "1500 - 2500 元",
                    value: "1500-2500"
                  }),
                  createVNode(_component_el_option, {
                    label: "2500 - 3500 元",
                    value: "2500-3500"
                  }),
                  createVNode(_component_el_option, {
                    label: "3500 元以上",
                    value: "3500-999999"
                  })
                ]),
                _: 1
              }, 8, ["modelValue"])
            ]),
            _cache[7] || (_cache[7] = createBaseVNode("span", { class: "filter-label" }, "地区", -1)),
            createBaseVNode("div", _hoisted_5, [
              createVNode(_component_el_cascader, {
                ref_key: "regionCascaderRef",
                ref: regionCascaderRef,
                modelValue: regionPath.value,
                "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => regionPath.value = $event),
                options: regionTree.value,
                props: regionProps,
                placeholder: "省 / 市 / 区",
                clearable: "",
                class: "fill",
                onChange: onRegionChange,
                onClear: onRegionClear
              }, null, 8, ["modelValue", "options"])
            ]),
            _cache[8] || (_cache[8] = createBaseVNode("span", { class: "filter-label" }, "性别要求", -1)),
            createBaseVNode("div", _hoisted_6, [
              createVNode(_component_el_select, {
                modelValue: filters.value.genderReq,
                "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => filters.value.genderReq = $event),
                class: "fill",
                onChange: search
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_option, {
                    label: "不限",
                    value: 0
                  }),
                  createVNode(_component_el_option, {
                    label: "仅限男",
                    value: 1
                  }),
                  createVNode(_component_el_option, {
                    label: "仅限女",
                    value: 2
                  })
                ]),
                _: 1
              }, 8, ["modelValue"])
            ]),
            _cache[9] || (_cache[9] = createBaseVNode("span", { class: "filter-label" }, "入住时间", -1)),
            createBaseVNode("div", _hoisted_7, [
              createVNode(_component_el_select, {
                modelValue: filters.value.moveInTime,
                "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => filters.value.moveInTime = $event),
                placeholder: "不限",
                class: "fill",
                clearable: "",
                onChange: search
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_option, {
                    label: "随时",
                    value: "随时"
                  }),
                  (openBlock(), createElementBlock(Fragment, null, renderList(nextMonths, (m) => {
                    return createVNode(_component_el_option, {
                      key: m,
                      label: m,
                      value: m
                    }, null, 8, ["label", "value"]);
                  }), 64))
                ]),
                _: 1
              }, 8, ["modelValue"])
            ])
          ]),
          createBaseVNode("div", _hoisted_8, [
            _cache[12] || (_cache[12] = createBaseVNode("span", { class: "filter-label" }, "关键词", -1)),
            createBaseVNode("div", _hoisted_9, [
              createVNode(_component_el_input, {
                modelValue: filters.value.keyword,
                "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => filters.value.keyword = $event),
                placeholder: "搜索标题 / 区域 / 地址",
                style: { "width": "260px" },
                clearable: "",
                onKeyup: withKeys(search, ["enter"]),
                onClear: search
              }, {
                append: withCtx(() => [
                  createVNode(_component_el_button, { onClick: search }, {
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
            _cache[13] || (_cache[13] = createBaseVNode("span", { class: "filter-label" }, "排序", -1)),
            createBaseVNode("div", _hoisted_10, [
              createVNode(_component_el_radio_group, {
                modelValue: filters.value.sort,
                "onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => filters.value.sort = $event),
                onChange: search
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_radio_button, { value: "time" }, {
                    default: withCtx(() => [..._cache[10] || (_cache[10] = [
                      createTextVNode("最新发布", -1)
                    ])]),
                    _: 1
                  }),
                  createVNode(_component_el_radio_button, {
                    value: "match",
                    disabled: !unref(store).isLogin
                  }, {
                    default: withCtx(() => [..._cache[11] || (_cache[11] = [
                      createTextVNode("按匹配度", -1)
                    ])]),
                    _: 1
                  }, 8, ["disabled"])
                ]),
                _: 1
              }, 8, ["modelValue"]),
              !unref(store).isLogin ? (openBlock(), createElementBlock("span", _hoisted_11, "登录后可按匹配度排序")) : createCommentVNode("", true)
            ])
          ]),
          (openBlock(true), createElementBlock(Fragment, null, renderList(tagGroups.value, (group) => {
            return openBlock(), createElementBlock("div", {
              key: group.dimension,
              class: "filter-row tag-row"
            }, [
              createBaseVNode("span", _hoisted_12, toDisplayString(group.dimensionName), 1),
              createBaseVNode("div", _hoisted_13, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(group.tags, (tag) => {
                  return openBlock(), createElementBlock("span", {
                    key: tag.id,
                    class: normalizeClass(["chip chip--clickable", { "chip--active": selectedTagIds.value.includes(tag.id) }]),
                    onClick: ($event) => toggleTag(tag.id)
                  }, toDisplayString(tag.name), 11, _hoisted_14);
                }), 128)),
                selectedTagIds.value.length ? (openBlock(), createElementBlock("span", {
                  key: 0,
                  class: "clear-tags",
                  onClick: clearTags
                }, "清除")) : createCommentVNode("", true)
              ])
            ]);
          }), 128))
        ]),
        createBaseVNode("div", _hoisted_15, [
          createBaseVNode("span", null, [
            _cache[14] || (_cache[14] = createTextVNode("共 ", -1)),
            createBaseVNode("b", null, toDisplayString(total.value), 1),
            _cache[15] || (_cache[15] = createTextVNode(" 条招募信息", -1))
          ]),
          selectedTagIds.value.length ? (openBlock(), createElementBlock("span", _hoisted_16, " 已选 " + toDisplayString(selectedTagIds.value.length) + " 个标签（同时满足） ", 1)) : createCommentVNode("", true)
        ]),
        withDirectives((openBlock(), createElementBlock("div", _hoisted_17, [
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
          description: "没有符合条件的招募信息，试试放宽筛选条件"
        })) : createCommentVNode("", true),
        total.value > size ? (openBlock(), createElementBlock("div", _hoisted_18, [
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
const Home = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-3c653570"]]);
export {
  Home as default
};
