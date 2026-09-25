import { _ as _export_sfc, u as useUserStore, o as onMounted, c as createElementBlock, b as createBaseVNode, d as createVNode, e as unref, m as createTextVNode, t as toDisplayString, g as createBlock, w as withCtx, f as createCommentVNode, F as Fragment, q as renderList, i as ref, r as resolveComponent, l as openBlock, n as normalizeClass, h as computed, z as updateProfile, x as ElMessage, A as updateMyTags, B as realNameVerify, C as changePassword } from "./index--Yaq72UP.js";
import { g as getTagGroups } from "./post-B9ffZDKx.js";
import { u as uploadImage } from "./upload-DNPHB22S.js";
import { g as genderName } from "./format-DD1wLH8o.js";
import { _ as _sfc_main$1 } from "./UserAvatar-BnO3GsIY.js";
const _hoisted_1 = { class: "page-container" };
const _hoisted_2 = { class: "profile-layout" };
const _hoisted_3 = { class: "side card" };
const _hoisted_4 = { class: "me-head" };
const _hoisted_5 = { class: "me-info" };
const _hoisted_6 = { class: "me-name" };
const _hoisted_7 = { class: "muted" };
const _hoisted_8 = { class: "muted" };
const _hoisted_9 = { class: "my-tags" };
const _hoisted_10 = {
  key: 0,
  class: "muted"
};
const _hoisted_11 = { class: "me-actions" };
const _hoisted_12 = { class: "main card" };
const _hoisted_13 = { class: "avatar-upload" };
const _hoisted_14 = { class: "tag-group-name" };
const _hoisted_15 = { class: "tag-group-body" };
const _hoisted_16 = ["onClick"];
const _sfc_main = {
  __name: "Profile",
  setup(__props) {
    const store = useUserStore();
    const activeTab = ref("profile");
    const profileRef = ref();
    const savingProfile = ref(false);
    const profileForm = ref({ nickname: "", gender: 0, bio: "" });
    const profileRules = {
      nickname: [
        { required: true, message: "请输入昵称", trigger: "blur" },
        { min: 2, max: 20, message: "昵称长度需为 2-20 个字符", trigger: "blur" }
      ]
    };
    const avatarUser = computed(() => {
      var _a, _b, _c;
      return {
        id: (_a = store.userInfo) == null ? void 0 : _a.id,
        nickname: (_b = store.userInfo) == null ? void 0 : _b.nickname,
        avatar: profileForm.value.avatar || ((_c = store.userInfo) == null ? void 0 : _c.avatar)
      };
    });
    const tagGroups = ref([]);
    const selectedTagIds = ref([]);
    const savingTags = ref(false);
    const realNameRef = ref();
    const savingRealName = ref(false);
    const realNameForm = ref({ realName: "", idCard: "" });
    const realNameRules = {
      realName: [{ required: true, message: "请输入真实姓名", trigger: "blur" }],
      idCard: [
        { required: true, message: "请输入身份证号", trigger: "blur" },
        { pattern: /^\d{17}[0-9Xx]$/, message: "身份证号格式不正确", trigger: "blur" }
      ]
    };
    const pwdRef = ref();
    const savingPwd = ref(false);
    const pwdForm = ref({ oldPassword: "", newPassword: "", confirmPassword: "" });
    const validateConfirm = (rule, value, callback) => {
      if (value !== pwdForm.value.newPassword) callback(new Error("两次输入的密码不一致"));
      else callback();
    };
    const pwdRules = {
      oldPassword: [{ required: true, message: "请输入原密码", trigger: "blur" }],
      newPassword: [
        { required: true, message: "请输入新密码", trigger: "blur" },
        { min: 6, max: 20, message: "密码长度需为 6-20 位", trigger: "blur" }
      ],
      confirmPassword: [{ required: true, validator: validateConfirm, trigger: "blur" }]
    };
    function maskPhone(phone) {
      if (!phone) return "";
      return phone.replace(/^(\d{3})\d{4}(\d{4})$/, "$1****$2");
    }
    function maskIdCard(id) {
      if (!id) return "";
      return id.replace(/^(\d{4})\d{10}(\w{4})$/, "$1**********$2");
    }
    function toggleTag(id) {
      const idx = selectedTagIds.value.indexOf(id);
      if (idx >= 0) selectedTagIds.value.splice(idx, 1);
      else selectedTagIds.value.push(id);
    }
    async function saveProfile() {
      await profileRef.value.validate();
      savingProfile.value = true;
      try {
        const res = await updateProfile(profileForm.value);
        store.setUser(res.data);
        ElMessage.success("资料已保存");
      } finally {
        savingProfile.value = false;
      }
    }
    async function uploadAvatar(option) {
      const res = await uploadImage(option.file, "avatar");
      profileForm.value.avatar = res.data.url;
    }
    async function saveTags() {
      if (!selectedTagIds.value.length) {
        ElMessage.warning("请至少选择一个标签");
        return;
      }
      savingTags.value = true;
      try {
        await updateMyTags(selectedTagIds.value);
        await store.fetchTags();
        ElMessage.success("标签已保存，匹配度将按新标签计算");
      } finally {
        savingTags.value = false;
      }
    }
    async function saveRealName() {
      await realNameRef.value.validate();
      savingRealName.value = true;
      try {
        const res = await realNameVerify(realNameForm.value);
        store.setUser(res.data);
        ElMessage.success("实名认证成功");
      } finally {
        savingRealName.value = false;
      }
    }
    async function savePassword() {
      await pwdRef.value.validate();
      savingPwd.value = true;
      try {
        await changePassword(pwdForm.value);
        ElMessage.success("密码修改成功，下次登录请使用新密码");
        pwdForm.value = { oldPassword: "", newPassword: "", confirmPassword: "" };
      } finally {
        savingPwd.value = false;
      }
    }
    onMounted(async () => {
      var _a, _b, _c, _d;
      if (!store.userInfo) await store.fetchMe();
      profileForm.value = {
        nickname: ((_a = store.userInfo) == null ? void 0 : _a.nickname) || "",
        gender: ((_b = store.userInfo) == null ? void 0 : _b.gender) ?? 0,
        bio: ((_c = store.userInfo) == null ? void 0 : _c.bio) || "",
        avatar: ((_d = store.userInfo) == null ? void 0 : _d.avatar) || ""
      };
      await store.fetchTags();
      selectedTagIds.value = store.tags.map((t) => t.id);
      const res = await getTagGroups();
      tagGroups.value = res.data;
    });
    return (_ctx, _cache) => {
      var _a, _b, _c, _d;
      const _component_CircleCheckFilled = resolveComponent("CircleCheckFilled");
      const _component_el_icon = resolveComponent("el-icon");
      const _component_el_tooltip = resolveComponent("el-tooltip");
      const _component_el_divider = resolveComponent("el-divider");
      const _component_Document = resolveComponent("Document");
      const _component_el_button = resolveComponent("el-button");
      const _component_Star = resolveComponent("Star");
      const _component_el_upload = resolveComponent("el-upload");
      const _component_el_form_item = resolveComponent("el-form-item");
      const _component_el_input = resolveComponent("el-input");
      const _component_el_radio_button = resolveComponent("el-radio-button");
      const _component_el_radio_group = resolveComponent("el-radio-group");
      const _component_el_form = resolveComponent("el-form");
      const _component_el_tab_pane = resolveComponent("el-tab-pane");
      const _component_el_result = resolveComponent("el-result");
      const _component_el_alert = resolveComponent("el-alert");
      const _component_el_tabs = resolveComponent("el-tabs");
      return openBlock(), createElementBlock("div", _hoisted_1, [
        _cache[25] || (_cache[25] = createBaseVNode("div", { class: "page-title" }, "个人中心", -1)),
        createBaseVNode("div", _hoisted_2, [
          createBaseVNode("div", _hoisted_3, [
            createBaseVNode("div", _hoisted_4, [
              createVNode(_sfc_main$1, {
                user: unref(store).userInfo,
                size: 64
              }, null, 8, ["user"]),
              createBaseVNode("div", _hoisted_5, [
                createBaseVNode("div", _hoisted_6, [
                  createTextVNode(toDisplayString((_a = unref(store).userInfo) == null ? void 0 : _a.nickname) + " ", 1),
                  ((_b = unref(store).userInfo) == null ? void 0 : _b.realNameVerified) === 1 ? (openBlock(), createBlock(_component_el_tooltip, {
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
                createBaseVNode("div", _hoisted_7, "手机号：" + toDisplayString(maskPhone((_c = unref(store).userInfo) == null ? void 0 : _c.phone)), 1),
                createBaseVNode("div", _hoisted_8, "性别：" + toDisplayString(unref(genderName)((_d = unref(store).userInfo) == null ? void 0 : _d.gender)), 1)
              ])
            ]),
            createVNode(_component_el_divider),
            _cache[13] || (_cache[13] = createBaseVNode("div", { class: "tag-title" }, "我的生活方式标签", -1)),
            createBaseVNode("div", _hoisted_9, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(unref(store).tags, (tag) => {
                return openBlock(), createElementBlock("span", {
                  key: tag.id,
                  class: "chip chip--brand"
                }, toDisplayString(tag.name), 1);
              }), 128)),
              !unref(store).tags.length ? (openBlock(), createElementBlock("span", _hoisted_10, "未设置")) : createCommentVNode("", true)
            ]),
            createBaseVNode("div", _hoisted_11, [
              createVNode(_component_el_button, {
                size: "small",
                onClick: _cache[0] || (_cache[0] = ($event) => _ctx.$router.push("/my-posts"))
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_icon, null, {
                    default: withCtx(() => [
                      createVNode(_component_Document)
                    ]),
                    _: 1
                  }),
                  _cache[11] || (_cache[11] = createTextVNode("我的帖子", -1))
                ]),
                _: 1
              }),
              createVNode(_component_el_button, {
                size: "small",
                onClick: _cache[1] || (_cache[1] = ($event) => _ctx.$router.push("/favorites"))
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_icon, null, {
                    default: withCtx(() => [
                      createVNode(_component_Star)
                    ]),
                    _: 1
                  }),
                  _cache[12] || (_cache[12] = createTextVNode("我的收藏", -1))
                ]),
                _: 1
              })
            ])
          ]),
          createBaseVNode("div", _hoisted_12, [
            createVNode(_component_el_tabs, {
              modelValue: activeTab.value,
              "onUpdate:modelValue": _cache[10] || (_cache[10] = ($event) => activeTab.value = $event)
            }, {
              default: withCtx(() => [
                createVNode(_component_el_tab_pane, {
                  label: "基本资料",
                  name: "profile"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_form, {
                      model: profileForm.value,
                      rules: profileRules,
                      ref_key: "profileRef",
                      ref: profileRef,
                      "label-width": "90px",
                      style: { "max-width": "520px" }
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_el_form_item, { label: "头像" }, {
                          default: withCtx(() => [
                            createBaseVNode("div", _hoisted_13, [
                              createVNode(_sfc_main$1, {
                                user: avatarUser.value,
                                size: 64
                              }, null, 8, ["user"]),
                              createBaseVNode("div", null, [
                                createVNode(_component_el_upload, {
                                  "show-file-list": false,
                                  "http-request": (opt) => uploadAvatar(opt),
                                  accept: "image/*"
                                }, {
                                  default: withCtx(() => [
                                    createVNode(_component_el_button, { size: "small" }, {
                                      default: withCtx(() => [..._cache[14] || (_cache[14] = [
                                        createTextVNode("更换头像", -1)
                                      ])]),
                                      _: 1
                                    })
                                  ]),
                                  _: 1
                                }, 8, ["http-request"]),
                                _cache[15] || (_cache[15] = createBaseVNode("div", { class: "muted upload-tip" }, "支持 jpg/png/webp，≤5MB", -1))
                              ])
                            ])
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_form_item, {
                          label: "昵称",
                          prop: "nickname"
                        }, {
                          default: withCtx(() => [
                            createVNode(_component_el_input, {
                              modelValue: profileForm.value.nickname,
                              "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => profileForm.value.nickname = $event),
                              maxlength: "20"
                            }, null, 8, ["modelValue"])
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_form_item, { label: "性别" }, {
                          default: withCtx(() => [
                            createVNode(_component_el_radio_group, {
                              modelValue: profileForm.value.gender,
                              "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => profileForm.value.gender = $event)
                            }, {
                              default: withCtx(() => [
                                createVNode(_component_el_radio_button, { value: 1 }, {
                                  default: withCtx(() => [..._cache[16] || (_cache[16] = [
                                    createTextVNode("男", -1)
                                  ])]),
                                  _: 1
                                }),
                                createVNode(_component_el_radio_button, { value: 2 }, {
                                  default: withCtx(() => [..._cache[17] || (_cache[17] = [
                                    createTextVNode("女", -1)
                                  ])]),
                                  _: 1
                                }),
                                createVNode(_component_el_radio_button, { value: 0 }, {
                                  default: withCtx(() => [..._cache[18] || (_cache[18] = [
                                    createTextVNode("保密", -1)
                                  ])]),
                                  _: 1
                                })
                              ]),
                              _: 1
                            }, 8, ["modelValue"])
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_form_item, { label: "个人简介" }, {
                          default: withCtx(() => [
                            createVNode(_component_el_input, {
                              modelValue: profileForm.value.bio,
                              "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => profileForm.value.bio = $event),
                              type: "textarea",
                              rows: 3,
                              maxlength: "200",
                              "show-word-limit": "",
                              placeholder: "介绍一下自己，帮助室友了解你"
                            }, null, 8, ["modelValue"])
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_form_item, null, {
                          default: withCtx(() => [
                            createVNode(_component_el_button, {
                              type: "primary",
                              loading: savingProfile.value,
                              onClick: saveProfile
                            }, {
                              default: withCtx(() => [..._cache[19] || (_cache[19] = [
                                createTextVNode("保存资料", -1)
                              ])]),
                              _: 1
                            }, 8, ["loading"])
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }, 8, ["model"])
                  ]),
                  _: 1
                }),
                createVNode(_component_el_tab_pane, {
                  label: "生活方式标签",
                  name: "tags"
                }, {
                  default: withCtx(() => [
                    _cache[21] || (_cache[21] = createBaseVNode("div", { class: "tag-edit-intro" }, " 标签是室友匹配的核心数据，建议如实填写。每个维度选择一个，可随时修改。 ", -1)),
                    (openBlock(true), createElementBlock(Fragment, null, renderList(tagGroups.value, (group) => {
                      return openBlock(), createElementBlock("div", {
                        key: group.dimension,
                        class: "tag-group"
                      }, [
                        createBaseVNode("div", _hoisted_14, toDisplayString(group.dimensionName), 1),
                        createBaseVNode("div", _hoisted_15, [
                          (openBlock(true), createElementBlock(Fragment, null, renderList(group.tags, (tag) => {
                            return openBlock(), createElementBlock("span", {
                              key: tag.id,
                              class: normalizeClass(["chip chip--clickable chip--lg", { "chip--active": selectedTagIds.value.includes(tag.id) }]),
                              onClick: ($event) => toggleTag(tag.id)
                            }, toDisplayString(tag.name), 11, _hoisted_16);
                          }), 128))
                        ])
                      ]);
                    }), 128)),
                    createVNode(_component_el_button, {
                      type: "primary",
                      loading: savingTags.value,
                      onClick: saveTags
                    }, {
                      default: withCtx(() => [..._cache[20] || (_cache[20] = [
                        createTextVNode("保存标签", -1)
                      ])]),
                      _: 1
                    }, 8, ["loading"])
                  ]),
                  _: 1
                }),
                createVNode(_component_el_tab_pane, {
                  label: "实名认证",
                  name: "realname"
                }, {
                  default: withCtx(() => {
                    var _a2;
                    return [
                      ((_a2 = unref(store).userInfo) == null ? void 0 : _a2.realNameVerified) === 1 ? (openBlock(), createBlock(_component_el_result, {
                        key: 0,
                        icon: "success",
                        title: "已完成实名认证"
                      }, {
                        "sub-title": withCtx(() => [
                          createBaseVNode("div", null, "姓名：" + toDisplayString(unref(store).userInfo.realName), 1),
                          createBaseVNode("div", null, "身份证号：" + toDisplayString(maskIdCard(unref(store).userInfo.idCard)), 1)
                        ]),
                        _: 1
                      })) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                        createVNode(_component_el_alert, {
                          type: "warning",
                          closable: false,
                          "show-icon": "",
                          style: { "margin-bottom": "16px" }
                        }, {
                          default: withCtx(() => [..._cache[22] || (_cache[22] = [
                            createTextVNode(" 实名认证信息仅用于平台风控，验证通过后不可修改 ", -1)
                          ])]),
                          _: 1
                        }),
                        createVNode(_component_el_form, {
                          model: realNameForm.value,
                          rules: realNameRules,
                          ref_key: "realNameRef",
                          ref: realNameRef,
                          "label-width": "90px",
                          style: { "max-width": "520px" }
                        }, {
                          default: withCtx(() => [
                            createVNode(_component_el_form_item, {
                              label: "真实姓名",
                              prop: "realName"
                            }, {
                              default: withCtx(() => [
                                createVNode(_component_el_input, {
                                  modelValue: realNameForm.value.realName,
                                  "onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => realNameForm.value.realName = $event),
                                  placeholder: "与身份证一致",
                                  maxlength: "30"
                                }, null, 8, ["modelValue"])
                              ]),
                              _: 1
                            }),
                            createVNode(_component_el_form_item, {
                              label: "身份证号",
                              prop: "idCard"
                            }, {
                              default: withCtx(() => [
                                createVNode(_component_el_input, {
                                  modelValue: realNameForm.value.idCard,
                                  "onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => realNameForm.value.idCard = $event),
                                  placeholder: "18 位身份证号",
                                  maxlength: "18"
                                }, null, 8, ["modelValue"])
                              ]),
                              _: 1
                            }),
                            createVNode(_component_el_form_item, null, {
                              default: withCtx(() => [
                                createVNode(_component_el_button, {
                                  type: "primary",
                                  loading: savingRealName.value,
                                  onClick: saveRealName
                                }, {
                                  default: withCtx(() => [..._cache[23] || (_cache[23] = [
                                    createTextVNode("提交认证", -1)
                                  ])]),
                                  _: 1
                                }, 8, ["loading"])
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }, 8, ["model"])
                      ], 64))
                    ];
                  }),
                  _: 1
                }),
                createVNode(_component_el_tab_pane, {
                  label: "修改密码",
                  name: "password"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_form, {
                      model: pwdForm.value,
                      rules: pwdRules,
                      ref_key: "pwdRef",
                      ref: pwdRef,
                      "label-width": "90px",
                      style: { "max-width": "520px" }
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_el_form_item, {
                          label: "原密码",
                          prop: "oldPassword"
                        }, {
                          default: withCtx(() => [
                            createVNode(_component_el_input, {
                              modelValue: pwdForm.value.oldPassword,
                              "onUpdate:modelValue": _cache[7] || (_cache[7] = ($event) => pwdForm.value.oldPassword = $event),
                              type: "password",
                              "show-password": ""
                            }, null, 8, ["modelValue"])
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_form_item, {
                          label: "新密码",
                          prop: "newPassword"
                        }, {
                          default: withCtx(() => [
                            createVNode(_component_el_input, {
                              modelValue: pwdForm.value.newPassword,
                              "onUpdate:modelValue": _cache[8] || (_cache[8] = ($event) => pwdForm.value.newPassword = $event),
                              type: "password",
                              "show-password": "",
                              placeholder: "6-20 位"
                            }, null, 8, ["modelValue"])
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_form_item, {
                          label: "确认密码",
                          prop: "confirmPassword"
                        }, {
                          default: withCtx(() => [
                            createVNode(_component_el_input, {
                              modelValue: pwdForm.value.confirmPassword,
                              "onUpdate:modelValue": _cache[9] || (_cache[9] = ($event) => pwdForm.value.confirmPassword = $event),
                              type: "password",
                              "show-password": ""
                            }, null, 8, ["modelValue"])
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_form_item, null, {
                          default: withCtx(() => [
                            createVNode(_component_el_button, {
                              type: "primary",
                              loading: savingPwd.value,
                              onClick: savePassword
                            }, {
                              default: withCtx(() => [..._cache[24] || (_cache[24] = [
                                createTextVNode("修改密码", -1)
                              ])]),
                              _: 1
                            }, 8, ["loading"])
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }, 8, ["model"])
                  ]),
                  _: 1
                })
              ]),
              _: 1
            }, 8, ["modelValue"])
          ])
        ])
      ]);
    };
  }
};
const Profile = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-2c3cf590"]]);
export {
  Profile as default
};
