import { _ as _export_sfc, u as useUserStore, o as onMounted, s as withDirectives, c as createElementBlock, b as createBaseVNode, t as toDisplayString, g as createBlock, w as withCtx, f as createCommentVNode, d as createVNode, i as ref, h as computed, x as ElMessage, v as resolveDirective, r as resolveComponent, j as useRoute, k as useRouter, l as openBlock, m as createTextVNode, F as Fragment, q as renderList, e as unref } from "./index--Yaq72UP.js";
import { b as getPost, u as updatePost, c as createPost } from "./post-B9ffZDKx.js";
import { g as getRegionTree } from "./region-Mq9joTLw.js";
import { u as uploadImage } from "./upload-DNPHB22S.js";
import { c as findRegionPath } from "./format-DD1wLH8o.js";
const _hoisted_1 = { class: "page-container" };
const _hoisted_2 = { class: "page-title" };
const _hoisted_3 = { class: "form-card card" };
const _hoisted_4 = { class: "form-grid-3" };
const _hoisted_5 = { class: "form-grid-2" };
const _hoisted_6 = { class: "form-grid-3" };
const _hoisted_7 = { class: "tag-preview" };
const _hoisted_8 = { class: "upload-list" };
const _hoisted_9 = ["onClick"];
const _hoisted_10 = { class: "upload-trigger" };
const _hoisted_11 = { class: "upload-list" };
const _hoisted_12 = ["onClick"];
const _hoisted_13 = { class: "upload-trigger contract-trigger" };
const _hoisted_14 = { class: "muted form-tip" };
const _hoisted_15 = { class: "form-actions" };
const _sfc_main = {
  __name: "PostCreate",
  setup(__props) {
    const route = useRoute();
    const router = useRouter();
    const store = useUserStore();
    const isEdit = computed(() => !!route.params.id);
    const formRef = ref();
    const loading = ref(false);
    const submitting = ref(false);
    const uploadings = ref(0);
    const houseTypes = ["一室一厅", "两室一厅", "两室两厅", "三室一厅", "三室两厅", "四室一厅", "开间", "复式"];
    const depositTypes = ["押一付一", "押一付二", "押一付三", "押二付一", "半年付", "年付"];
    const nextMonths = [];
    {
      const now = /* @__PURE__ */ new Date();
      for (let i = 1; i <= 6; i++) {
        const d = new Date(now.getFullYear(), now.getMonth() + i, 1);
        nextMonths.push(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`);
      }
    }
    const regionTree = ref([]);
    const regionCascaderRef = ref();
    const regionProps = { value: "id", label: "name", children: "children", checkStrictly: false, emitPath: true };
    const form = ref({
      title: "",
      regionPath: [],
      province: "",
      city: "",
      district: "",
      address: "",
      metroLine: "",
      houseType: "",
      roomDesc: "",
      rent: 2e3,
      depositType: "押一付三",
      genderRequirement: 0,
      roommateExpectation: "",
      moveInTime: "随时",
      validDays: 30,
      roomImages: [],
      contractImages: []
    });
    const rules = {
      title: [
        { required: true, message: "请输入标题", trigger: "blur" },
        { min: 5, max: 60, message: "标题长度需为 5-60 个字符", trigger: "blur" }
      ],
      district: [{ required: true, message: "请选择省 / 市 / 区", trigger: "change" }],
      address: [{ required: true, message: "请输入详细地址", trigger: "blur" }],
      houseType: [{ required: true, message: "请选择户型", trigger: "change" }],
      roomDesc: [{ required: true, message: "请输入房间描述", trigger: "blur" }],
      rent: [{ required: true, message: "请设置月租金", trigger: "change" }],
      depositType: [{ required: true, message: "请选择押金方式", trigger: "change" }],
      validDays: [{ required: true, message: "请选择有效期", trigger: "change" }],
      roomImages: [{ required: true, type: "array", min: 1, message: "请至少上传一张房源照片", trigger: "change" }],
      contractImages: [{ required: true, type: "array", min: 1, message: "请上传租赁合同或房东授权证明", trigger: "change" }]
    };
    function onRegionChange() {
      var _a, _b;
      const nodes = (_a = regionCascaderRef.value) == null ? void 0 : _a.getCheckedNodes();
      const labels = (nodes == null ? void 0 : nodes.length) ? nodes[0].pathLabels : [];
      form.value.province = labels[0] || "";
      form.value.city = labels[1] || "";
      form.value.district = labels[2] || "";
      (_b = formRef.value) == null ? void 0 : _b.validateField("district").catch(() => {
      });
    }
    async function doUpload(option, purpose) {
      uploadings.value++;
      try {
        const res = await uploadImage(option.file, purpose);
        form.value[purpose === "room" ? "roomImages" : "contractImages"].push(res.data.url);
        ElMessage.success("上传成功");
      } finally {
        uploadings.value--;
      }
    }
    async function loadForEdit() {
      loading.value = true;
      try {
        const [postRes, regionRes] = await Promise.all([getPost(route.params.id), getRegionTree()]);
        const p = postRes.data;
        if (p.isOwner !== true) {
          ElMessage.error("只能编辑自己的帖子");
          router.replace("/");
          return;
        }
        regionTree.value = regionRes.data;
        const regionPath = findRegionPath(regionTree.value, p.province, p.city, p.district);
        form.value = {
          title: p.title,
          regionPath,
          province: p.province,
          city: p.city,
          district: p.district,
          address: p.address,
          metroLine: p.metroLine || "",
          houseType: p.houseType,
          roomDesc: p.roomDesc,
          rent: Number(p.rent),
          depositType: p.depositType,
          genderRequirement: p.genderRequirement,
          roommateExpectation: p.roommateExpectation || "",
          moveInTime: p.moveInTime,
          validDays: 30,
          roomImages: p.roomImages || [],
          contractImages: p.contractImages || []
        };
        const diff = new Date(p.validUntil) - /* @__PURE__ */ new Date();
        const days = Math.round(diff / 864e5);
        if ([7, 30, 60, 90].includes(days)) form.value.validDays = days;
      } finally {
        loading.value = false;
      }
    }
    async function submit() {
      await formRef.value.validate();
      if (uploadings.value > 0) {
        ElMessage.warning("图片正在上传中，请稍候");
        return;
      }
      submitting.value = true;
      try {
        if (isEdit.value) {
          await updatePost(route.params.id, form.value);
          ElMessage.success("修改已提交，等待平台重新审核");
        } else {
          await createPost(form.value);
          ElMessage.success("发布成功，等待平台审核");
        }
        router.push("/my-posts");
      } finally {
        submitting.value = false;
      }
    }
    onMounted(async () => {
      store.fetchTags();
      const regionRes = await getRegionTree();
      regionTree.value = regionRes.data;
      if (isEdit.value) loadForEdit();
    });
    return (_ctx, _cache) => {
      const _component_el_alert = resolveComponent("el-alert");
      const _component_el_input = resolveComponent("el-input");
      const _component_el_form_item = resolveComponent("el-form-item");
      const _component_el_cascader = resolveComponent("el-cascader");
      const _component_el_option = resolveComponent("el-option");
      const _component_el_select = resolveComponent("el-select");
      const _component_el_input_number = resolveComponent("el-input-number");
      const _component_el_radio_button = resolveComponent("el-radio-button");
      const _component_el_radio_group = resolveComponent("el-radio-group");
      const _component_router_link = resolveComponent("router-link");
      const _component_el_image = resolveComponent("el-image");
      const _component_Close = resolveComponent("Close");
      const _component_el_icon = resolveComponent("el-icon");
      const _component_Plus = resolveComponent("Plus");
      const _component_el_upload = resolveComponent("el-upload");
      const _component_InfoFilled = resolveComponent("InfoFilled");
      const _component_el_button = resolveComponent("el-button");
      const _component_el_form = resolveComponent("el-form");
      const _directive_loading = resolveDirective("loading");
      return withDirectives((openBlock(), createElementBlock("div", _hoisted_1, [
        createBaseVNode("div", _hoisted_2, toDisplayString(isEdit.value ? "编辑帖子" : "发布合租招募"), 1),
        !isEdit.value ? (openBlock(), createBlock(_component_el_alert, {
          key: 0,
          type: "info",
          closable: false,
          "show-icon": "",
          style: { "margin-bottom": "16px" }
        }, {
          title: withCtx(() => [..._cache[13] || (_cache[13] = [
            createTextVNode(" 发布流程：填写房源信息 → 上传房源照片与", -1),
            createBaseVNode("strong", null, "租赁合同/房东授权证明", -1),
            createTextVNode(" → 提交后由平台审核，审核通过后公开展示 ", -1)
          ])]),
          _: 1
        })) : createCommentVNode("", true),
        createBaseVNode("div", _hoisted_3, [
          createVNode(_component_el_form, {
            model: form.value,
            rules,
            ref_key: "formRef",
            ref: formRef,
            "label-position": "top",
            size: "large"
          }, {
            default: withCtx(() => [
              _cache[29] || (_cache[29] = createBaseVNode("h3", { class: "form-section" }, "基本信息", -1)),
              createVNode(_component_el_form_item, {
                label: "标题",
                prop: "title"
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_input, {
                    modelValue: form.value.title,
                    "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => form.value.title = $event),
                    placeholder: "例如：朝阳十里堡两室一厅找女室友，近6号线",
                    maxlength: "60",
                    "show-word-limit": ""
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              }),
              createBaseVNode("div", _hoisted_4, [
                createVNode(_component_el_form_item, {
                  label: "所在地区（省/市/区）",
                  prop: "district"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_cascader, {
                      ref_key: "regionCascaderRef",
                      ref: regionCascaderRef,
                      modelValue: form.value.regionPath,
                      "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => form.value.regionPath = $event),
                      options: regionTree.value,
                      props: regionProps,
                      placeholder: "请选择省 / 市 / 区",
                      style: { "width": "100%" },
                      onChange: onRegionChange
                    }, null, 8, ["modelValue", "options"])
                  ]),
                  _: 1
                }),
                createVNode(_component_el_form_item, {
                  label: "户型",
                  prop: "houseType"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_select, {
                      modelValue: form.value.houseType,
                      "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => form.value.houseType = $event),
                      placeholder: "选择户型",
                      style: { "width": "100%" }
                    }, {
                      default: withCtx(() => [
                        (openBlock(), createElementBlock(Fragment, null, renderList(houseTypes, (t) => {
                          return createVNode(_component_el_option, {
                            key: t,
                            label: t,
                            value: t
                          }, null, 8, ["label", "value"]);
                        }), 64))
                      ]),
                      _: 1
                    }, 8, ["modelValue"])
                  ]),
                  _: 1
                })
              ]),
              createVNode(_component_el_form_item, {
                label: "详细地址",
                prop: "address"
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_input, {
                    modelValue: form.value.address,
                    "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => form.value.address = $event),
                    placeholder: "小区名 + 楼栋门牌（如：十里堡北里12号楼3单元502）",
                    maxlength: "120"
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              }),
              createBaseVNode("div", _hoisted_5, [
                createVNode(_component_el_form_item, {
                  label: "附近地铁",
                  prop: "metroLine"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_input, {
                      modelValue: form.value.metroLine,
                      "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => form.value.metroLine = $event),
                      placeholder: "如：6号线 十里堡",
                      maxlength: "50"
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }),
                createVNode(_component_el_form_item, {
                  label: "入住时间",
                  prop: "moveInTime"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_select, {
                      modelValue: form.value.moveInTime,
                      "onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => form.value.moveInTime = $event),
                      placeholder: "选择入住时间",
                      style: { "width": "100%" },
                      "allow-create": "",
                      filterable: ""
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_el_option, {
                          label: "随时入住",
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
                  ]),
                  _: 1
                })
              ]),
              _cache[30] || (_cache[30] = createBaseVNode("h3", { class: "form-section" }, "价格与要求", -1)),
              createBaseVNode("div", _hoisted_6, [
                createVNode(_component_el_form_item, {
                  label: "月租金（元）",
                  prop: "rent"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_input_number, {
                      modelValue: form.value.rent,
                      "onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => form.value.rent = $event),
                      min: 100,
                      max: 2e5,
                      step: 100,
                      style: { "width": "100%" }
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }),
                createVNode(_component_el_form_item, {
                  label: "押金方式",
                  prop: "depositType"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_select, {
                      modelValue: form.value.depositType,
                      "onUpdate:modelValue": _cache[7] || (_cache[7] = ($event) => form.value.depositType = $event),
                      style: { "width": "100%" }
                    }, {
                      default: withCtx(() => [
                        (openBlock(), createElementBlock(Fragment, null, renderList(depositTypes, (d) => {
                          return createVNode(_component_el_option, {
                            key: d,
                            label: d,
                            value: d
                          }, null, 8, ["label", "value"]);
                        }), 64))
                      ]),
                      _: 1
                    }, 8, ["modelValue"])
                  ]),
                  _: 1
                }),
                createVNode(_component_el_form_item, {
                  label: "性别要求",
                  prop: "genderRequirement"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_radio_group, {
                      modelValue: form.value.genderRequirement,
                      "onUpdate:modelValue": _cache[8] || (_cache[8] = ($event) => form.value.genderRequirement = $event)
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_el_radio_button, { value: 0 }, {
                          default: withCtx(() => [..._cache[14] || (_cache[14] = [
                            createTextVNode("不限", -1)
                          ])]),
                          _: 1
                        }),
                        createVNode(_component_el_radio_button, { value: 1 }, {
                          default: withCtx(() => [..._cache[15] || (_cache[15] = [
                            createTextVNode("仅限男", -1)
                          ])]),
                          _: 1
                        }),
                        createVNode(_component_el_radio_button, { value: 2 }, {
                          default: withCtx(() => [..._cache[16] || (_cache[16] = [
                            createTextVNode("仅限女", -1)
                          ])]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }, 8, ["modelValue"])
                  ]),
                  _: 1
                })
              ]),
              createVNode(_component_el_form_item, {
                label: "帖子有效期",
                prop: "validDays"
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_radio_group, {
                    modelValue: form.value.validDays,
                    "onUpdate:modelValue": _cache[9] || (_cache[9] = ($event) => form.value.validDays = $event)
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_el_radio_button, { value: 7 }, {
                        default: withCtx(() => [..._cache[17] || (_cache[17] = [
                          createTextVNode("7 天", -1)
                        ])]),
                        _: 1
                      }),
                      createVNode(_component_el_radio_button, { value: 30 }, {
                        default: withCtx(() => [..._cache[18] || (_cache[18] = [
                          createTextVNode("30 天", -1)
                        ])]),
                        _: 1
                      }),
                      createVNode(_component_el_radio_button, { value: 60 }, {
                        default: withCtx(() => [..._cache[19] || (_cache[19] = [
                          createTextVNode("60 天", -1)
                        ])]),
                        _: 1
                      }),
                      createVNode(_component_el_radio_button, { value: 90 }, {
                        default: withCtx(() => [..._cache[20] || (_cache[20] = [
                          createTextVNode("90 天", -1)
                        ])]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }, 8, ["modelValue"]),
                  _cache[21] || (_cache[21] = createBaseVNode("div", { class: "muted form-tip" }, "到期后帖子自动转为「已过期」", -1))
                ]),
                _: 1
              }),
              _cache[31] || (_cache[31] = createBaseVNode("h3", { class: "form-section" }, "房间与室友", -1)),
              createVNode(_component_el_form_item, {
                label: "出租房间描述",
                prop: "roomDesc"
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_input, {
                    modelValue: form.value.roomDesc,
                    "onUpdate:modelValue": _cache[10] || (_cache[10] = ($event) => form.value.roomDesc = $event),
                    type: "textarea",
                    rows: 3,
                    maxlength: "200",
                    "show-word-limit": "",
                    placeholder: "房间大小、朝向、家具配置、公共区域情况等"
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              }),
              createVNode(_component_el_form_item, { label: "室友期望描述" }, {
                default: withCtx(() => [
                  createVNode(_component_el_input, {
                    modelValue: form.value.roommateExpectation,
                    "onUpdate:modelValue": _cache[11] || (_cache[11] = ($event) => form.value.roommateExpectation = $event),
                    type: "textarea",
                    rows: 3,
                    maxlength: "500",
                    "show-word-limit": "",
                    placeholder: "对室友的期望，如：作息规律、爱干净、接受宠物等"
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              }),
              createVNode(_component_el_form_item, { label: "我的生活方式标签" }, {
                default: withCtx(() => [
                  createBaseVNode("div", _hoisted_7, [
                    unref(store).tags.length ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                      (openBlock(true), createElementBlock(Fragment, null, renderList(unref(store).tags, (tag) => {
                        return openBlock(), createElementBlock("span", {
                          key: tag.id,
                          class: "chip chip--brand"
                        }, toDisplayString(tag.name), 1);
                      }), 128)),
                      createVNode(_component_router_link, {
                        to: "/profile",
                        class: "tag-edit-link"
                      }, {
                        default: withCtx(() => [..._cache[22] || (_cache[22] = [
                          createTextVNode("去调整标签", -1)
                        ])]),
                        _: 1
                      })
                    ], 64)) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                      _cache[24] || (_cache[24] = createBaseVNode("span", { class: "muted" }, "尚未设置生活方式标签", -1)),
                      createVNode(_component_router_link, {
                        to: "/profile",
                        class: "tag-edit-link"
                      }, {
                        default: withCtx(() => [..._cache[23] || (_cache[23] = [
                          createTextVNode("去设置（影响匹配度计算）", -1)
                        ])]),
                        _: 1
                      })
                    ], 64))
                  ])
                ]),
                _: 1
              }),
              _cache[32] || (_cache[32] = createBaseVNode("h3", { class: "form-section" }, "图片上传", -1)),
              createVNode(_component_el_form_item, {
                label: "房源照片（至少 1 张，最多 9 张）",
                prop: "roomImages"
              }, {
                default: withCtx(() => [
                  createBaseVNode("div", _hoisted_8, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(form.value.roomImages, (img, i) => {
                      return openBlock(), createElementBlock("div", {
                        key: img,
                        class: "upload-item"
                      }, [
                        createVNode(_component_el_image, {
                          src: img,
                          fit: "cover"
                        }, null, 8, ["src"]),
                        createBaseVNode("div", {
                          class: "upload-remove",
                          onClick: ($event) => form.value.roomImages.splice(i, 1)
                        }, [
                          createVNode(_component_el_icon, null, {
                            default: withCtx(() => [
                              createVNode(_component_Close)
                            ]),
                            _: 1
                          })
                        ], 8, _hoisted_9)
                      ]);
                    }), 128)),
                    createVNode(_component_el_upload, {
                      "show-file-list": false,
                      "http-request": (opt) => doUpload(opt, "room"),
                      accept: "image/*",
                      disabled: form.value.roomImages.length >= 9
                    }, {
                      default: withCtx(() => [
                        createBaseVNode("div", _hoisted_10, [
                          createVNode(_component_el_icon, null, {
                            default: withCtx(() => [
                              createVNode(_component_Plus)
                            ]),
                            _: 1
                          }),
                          _cache[25] || (_cache[25] = createBaseVNode("span", null, "上传照片", -1))
                        ])
                      ]),
                      _: 1
                    }, 8, ["http-request", "disabled"])
                  ])
                ]),
                _: 1
              }),
              createVNode(_component_el_form_item, {
                label: "租赁合同 / 房东授权证明（至少 1 张，最多 3 张）",
                prop: "contractImages"
              }, {
                default: withCtx(() => [
                  createBaseVNode("div", _hoisted_11, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(form.value.contractImages, (img, i) => {
                      return openBlock(), createElementBlock("div", {
                        key: img,
                        class: "upload-item"
                      }, [
                        createVNode(_component_el_image, {
                          src: img,
                          fit: "cover"
                        }, null, 8, ["src"]),
                        createBaseVNode("div", {
                          class: "upload-remove",
                          onClick: ($event) => form.value.contractImages.splice(i, 1)
                        }, [
                          createVNode(_component_el_icon, null, {
                            default: withCtx(() => [
                              createVNode(_component_Close)
                            ]),
                            _: 1
                          })
                        ], 8, _hoisted_12)
                      ]);
                    }), 128)),
                    createVNode(_component_el_upload, {
                      "show-file-list": false,
                      "http-request": (opt) => doUpload(opt, "contract"),
                      accept: "image/*",
                      disabled: form.value.contractImages.length >= 3
                    }, {
                      default: withCtx(() => [
                        createBaseVNode("div", _hoisted_13, [
                          createVNode(_component_el_icon, null, {
                            default: withCtx(() => [
                              createVNode(_component_Plus)
                            ]),
                            _: 1
                          }),
                          _cache[26] || (_cache[26] = createBaseVNode("span", null, "上传证明", -1))
                        ])
                      ]),
                      _: 1
                    }, 8, ["http-request", "disabled"])
                  ]),
                  createBaseVNode("div", _hoisted_14, [
                    createVNode(_component_el_icon, null, {
                      default: withCtx(() => [
                        createVNode(_component_InfoFilled)
                      ]),
                      _: 1
                    }),
                    _cache[27] || (_cache[27] = createTextVNode(" 上传后自动添加「仅供合租验证使用」水印，仅用于平台审核与找房人核验 ", -1))
                  ])
                ]),
                _: 1
              }),
              createBaseVNode("div", _hoisted_15, [
                createVNode(_component_el_button, {
                  size: "large",
                  onClick: _cache[12] || (_cache[12] = ($event) => _ctx.$router.back())
                }, {
                  default: withCtx(() => [..._cache[28] || (_cache[28] = [
                    createTextVNode("取消", -1)
                  ])]),
                  _: 1
                }),
                createVNode(_component_el_button, {
                  type: "primary",
                  size: "large",
                  loading: submitting.value,
                  onClick: submit
                }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(isEdit.value ? "保存修改" : "提交审核"), 1)
                  ]),
                  _: 1
                }, 8, ["loading"])
              ])
            ]),
            _: 1
          }, 8, ["model"])
        ])
      ])), [
        [_directive_loading, loading.value]
      ]);
    };
  }
};
const PostCreate = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-4880507b"]]);
export {
  PostCreate as default
};
