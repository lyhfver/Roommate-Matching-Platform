import { _ as _imports_0 } from "./favicon-CllNzN-f.js";
import { _ as _export_sfc, u as useUserStore, c as createElementBlock, b as createBaseVNode, d as createVNode, w as withCtx, i as ref, r as resolveComponent, k as useRouter, l as openBlock, m as createTextVNode, K as register, x as ElMessage } from "./index--Yaq72UP.js";
const _hoisted_1 = { class: "auth-page" };
const _hoisted_2 = { class: "auth-card card" };
const _hoisted_3 = { class: "auth-links" };
const _sfc_main = {
  __name: "Register",
  setup(__props) {
    const router = useRouter();
    const store = useUserStore();
    const formRef = ref();
    const loading = ref(false);
    const form = ref({
      phone: "",
      nickname: "",
      gender: 0,
      password: "",
      confirmPassword: "",
      securityQuestion: "",
      securityAnswer: ""
    });
    const validateConfirm = (rule, value, callback) => {
      if (value !== form.value.password) callback(new Error("两次输入的密码不一致"));
      else callback();
    };
    const rules = {
      phone: [
        { required: true, message: "请输入手机号", trigger: "blur" },
        { pattern: /^1[3-9]\d{9}$/, message: "手机号格式不正确", trigger: "blur" }
      ],
      nickname: [
        { required: true, message: "请输入昵称", trigger: "blur" },
        { min: 2, max: 20, message: "昵称长度需为 2-20 个字符", trigger: "blur" }
      ],
      password: [
        { required: true, message: "请输入密码", trigger: "blur" },
        { min: 6, max: 20, message: "密码长度需为 6-20 位", trigger: "blur" }
      ],
      confirmPassword: [{ required: true, validator: validateConfirm, trigger: "blur" }],
      securityQuestion: [{ required: true, message: "请选择密保问题", trigger: "change" }],
      securityAnswer: [{ required: true, message: "请填写密保答案", trigger: "blur" }]
    };
    async function submit() {
      await formRef.value.validate();
      loading.value = true;
      try {
        const res = await register({
          phone: form.value.phone,
          nickname: form.value.nickname,
          gender: form.value.gender,
          password: form.value.password,
          securityQuestion: form.value.securityQuestion,
          securityAnswer: form.value.securityAnswer
        });
        store.token = res.data.token;
        store.userInfo = res.data.user;
        localStorage.setItem("rm_token", res.data.token);
        localStorage.setItem("rm_user", JSON.stringify(res.data.user));
        ElMessage.success("注册成功，欢迎加入室友汇！");
        router.push("/");
      } finally {
        loading.value = false;
      }
    }
    return (_ctx, _cache) => {
      const _component_el_input = resolveComponent("el-input");
      const _component_el_form_item = resolveComponent("el-form-item");
      const _component_el_radio_button = resolveComponent("el-radio-button");
      const _component_el_radio_group = resolveComponent("el-radio-group");
      const _component_el_option = resolveComponent("el-option");
      const _component_el_select = resolveComponent("el-select");
      const _component_el_button = resolveComponent("el-button");
      const _component_el_form = resolveComponent("el-form");
      const _component_router_link = resolveComponent("router-link");
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createBaseVNode("div", _hoisted_2, [
          _cache[13] || (_cache[13] = createBaseVNode("div", { class: "auth-head" }, [
            createBaseVNode("img", {
              src: _imports_0,
              alt: "",
              class: "auth-logo"
            }),
            createBaseVNode("h1", null, "注册账号"),
            createBaseVNode("p", { class: "muted" }, "手机号注册 · 设置密保便于找回密码")
          ], -1)),
          createVNode(_component_el_form, {
            model: form.value,
            rules,
            ref_key: "formRef",
            ref: formRef,
            "label-position": "top",
            size: "large"
          }, {
            default: withCtx(() => [
              createVNode(_component_el_form_item, {
                label: "手机号",
                prop: "phone"
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_input, {
                    modelValue: form.value.phone,
                    "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => form.value.phone = $event),
                    placeholder: "请输入手机号",
                    maxlength: "11",
                    clearable: ""
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              }),
              createVNode(_component_el_form_item, {
                label: "昵称",
                prop: "nickname"
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_input, {
                    modelValue: form.value.nickname,
                    "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => form.value.nickname = $event),
                    placeholder: "2-20 个字符",
                    maxlength: "20",
                    clearable: ""
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              }),
              createVNode(_component_el_form_item, {
                label: "性别",
                prop: "gender"
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_radio_group, {
                    modelValue: form.value.gender,
                    "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => form.value.gender = $event)
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_el_radio_button, { value: 1 }, {
                        default: withCtx(() => [..._cache[7] || (_cache[7] = [
                          createTextVNode("男", -1)
                        ])]),
                        _: 1
                      }),
                      createVNode(_component_el_radio_button, { value: 2 }, {
                        default: withCtx(() => [..._cache[8] || (_cache[8] = [
                          createTextVNode("女", -1)
                        ])]),
                        _: 1
                      }),
                      createVNode(_component_el_radio_button, { value: 0 }, {
                        default: withCtx(() => [..._cache[9] || (_cache[9] = [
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
              createVNode(_component_el_form_item, {
                label: "密码",
                prop: "password"
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_input, {
                    modelValue: form.value.password,
                    "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => form.value.password = $event),
                    type: "password",
                    placeholder: "6-20 位",
                    "show-password": ""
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
                    modelValue: form.value.confirmPassword,
                    "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => form.value.confirmPassword = $event),
                    type: "password",
                    placeholder: "再次输入密码",
                    "show-password": ""
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              }),
              createVNode(_component_el_form_item, {
                label: "密保问题",
                prop: "securityQuestion"
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_select, {
                    modelValue: form.value.securityQuestion,
                    "onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => form.value.securityQuestion = $event),
                    placeholder: "选择密保问题",
                    style: { "width": "100%" }
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_el_option, {
                        label: "你母亲的姓名是？",
                        value: "你母亲的姓名是？"
                      }),
                      createVNode(_component_el_option, {
                        label: "你父亲的姓名是？",
                        value: "你父亲的姓名是？"
                      }),
                      createVNode(_component_el_option, {
                        label: "你最喜欢的城市是？",
                        value: "你最喜欢的城市是？"
                      }),
                      createVNode(_component_el_option, {
                        label: "你的小学名称是？",
                        value: "你的小学名称是？"
                      })
                    ]),
                    _: 1
                  }, 8, ["modelValue"])
                ]),
                _: 1
              }),
              createVNode(_component_el_form_item, {
                label: "密保答案",
                prop: "securityAnswer"
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_input, {
                    modelValue: form.value.securityAnswer,
                    "onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => form.value.securityAnswer = $event),
                    placeholder: "用于找回密码，请牢记",
                    maxlength: "50",
                    clearable: ""
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              }),
              createVNode(_component_el_button, {
                type: "primary",
                class: "submit-btn",
                size: "large",
                loading: loading.value,
                onClick: submit
              }, {
                default: withCtx(() => [..._cache[10] || (_cache[10] = [
                  createTextVNode(" 注 册 ", -1)
                ])]),
                _: 1
              }, 8, ["loading"])
            ]),
            _: 1
          }, 8, ["model"]),
          createBaseVNode("div", _hoisted_3, [
            _cache[12] || (_cache[12] = createBaseVNode("span", { class: "muted" }, "已有账号？", -1)),
            createVNode(_component_router_link, { to: "/login" }, {
              default: withCtx(() => [..._cache[11] || (_cache[11] = [
                createTextVNode("去登录", -1)
              ])]),
              _: 1
            })
          ])
        ])
      ]);
    };
  }
};
const Register = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-7f769b91"]]);
export {
  Register as default
};
