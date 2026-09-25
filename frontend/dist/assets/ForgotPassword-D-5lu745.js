import { _ as _export_sfc, c as createElementBlock, b as createBaseVNode, d as createVNode, w as withCtx, g as createBlock, i as ref, r as resolveComponent, k as useRouter, l as openBlock, m as createTextVNode, t as toDisplayString, p as withKeys, L as getSecurityQuestion, M as verifySecurityAnswer, N as resetPassword, x as ElMessage } from "./index--Yaq72UP.js";
import { _ as _imports_0 } from "./favicon-CllNzN-f.js";
const _hoisted_1 = { class: "auth-page" };
const _hoisted_2 = { class: "auth-card card" };
const _hoisted_3 = { class: "question-text" };
const _hoisted_4 = { class: "auth-links" };
const _sfc_main = {
  __name: "ForgotPassword",
  setup(__props) {
    const router = useRouter();
    const step = ref(1);
    const question = ref("");
    const loadingQuestion = ref(false);
    const verifying = ref(false);
    const loading = ref(false);
    const formRef1 = ref();
    const formRef2 = ref();
    const formRef3 = ref();
    const form = ref({ phone: "", securityAnswer: "", newPassword: "", confirmPassword: "" });
    const rules1 = {
      phone: [
        { required: true, message: "请输入手机号", trigger: "blur" },
        { pattern: /^1[3-9]\d{9}$/, message: "手机号格式不正确", trigger: "blur" }
      ]
    };
    const rules2 = {
      securityAnswer: [{ required: true, message: "请输入密保答案", trigger: "blur" }]
    };
    const validateConfirm = (rule, value, callback) => {
      if (value !== form.value.newPassword) callback(new Error("两次输入的密码不一致"));
      else callback();
    };
    const rules3 = {
      newPassword: [
        { required: true, message: "请输入新密码", trigger: "blur" },
        { min: 6, max: 20, message: "密码长度需为 6-20 位", trigger: "blur" }
      ],
      confirmPassword: [{ required: true, validator: validateConfirm, trigger: "blur" }]
    };
    async function nextStep1() {
      await formRef1.value.validate();
      loadingQuestion.value = true;
      try {
        const res = await getSecurityQuestion(form.value.phone);
        question.value = res.data;
        step.value = 2;
      } finally {
        loadingQuestion.value = false;
      }
    }
    async function nextStep2() {
      await formRef2.value.validate();
      verifying.value = true;
      try {
        await verifySecurityAnswer({
          phone: form.value.phone,
          securityAnswer: form.value.securityAnswer
        });
        step.value = 3;
      } finally {
        verifying.value = false;
      }
    }
    async function submit() {
      await formRef3.value.validate();
      loading.value = true;
      try {
        await resetPassword({
          phone: form.value.phone,
          securityAnswer: form.value.securityAnswer,
          newPassword: form.value.newPassword
        });
        ElMessage.success("密码重置成功，请使用新密码登录");
        router.push("/login");
      } finally {
        loading.value = false;
      }
    }
    return (_ctx, _cache) => {
      const _component_el_step = resolveComponent("el-step");
      const _component_el_steps = resolveComponent("el-steps");
      const _component_Iphone = resolveComponent("Iphone");
      const _component_el_icon = resolveComponent("el-icon");
      const _component_el_input = resolveComponent("el-input");
      const _component_el_form_item = resolveComponent("el-form-item");
      const _component_el_button = resolveComponent("el-button");
      const _component_el_form = resolveComponent("el-form");
      const _component_router_link = resolveComponent("router-link");
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createBaseVNode("div", _hoisted_2, [
          _cache[8] || (_cache[8] = createBaseVNode("div", { class: "auth-head" }, [
            createBaseVNode("img", {
              src: _imports_0,
              alt: "",
              class: "auth-logo"
            }),
            createBaseVNode("h1", null, "找回密码"),
            createBaseVNode("p", { class: "muted" }, "验证手机号与密保答案后即可重置密码")
          ], -1)),
          createVNode(_component_el_steps, {
            active: step.value,
            "align-center": "",
            "finish-status": "success",
            style: { "margin-bottom": "24px" }
          }, {
            default: withCtx(() => [
              createVNode(_component_el_step, { title: "验证身份" }),
              createVNode(_component_el_step, { title: "密保验证" }),
              createVNode(_component_el_step, { title: "重置密码" })
            ]),
            _: 1
          }, 8, ["active"]),
          step.value === 1 ? (openBlock(), createBlock(_component_el_form, {
            key: 0,
            model: form.value,
            rules: rules1,
            ref_key: "formRef1",
            ref: formRef1,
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
                    placeholder: "请输入注册手机号",
                    maxlength: "11",
                    clearable: ""
                  }, {
                    prefix: withCtx(() => [
                      createVNode(_component_el_icon, null, {
                        default: withCtx(() => [
                          createVNode(_component_Iphone)
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }, 8, ["modelValue"])
                ]),
                _: 1
              }),
              createVNode(_component_el_button, {
                type: "primary",
                class: "submit-btn",
                size: "large",
                loading: loadingQuestion.value,
                onClick: nextStep1
              }, {
                default: withCtx(() => [..._cache[4] || (_cache[4] = [
                  createTextVNode(" 下一步 ", -1)
                ])]),
                _: 1
              }, 8, ["loading"])
            ]),
            _: 1
          }, 8, ["model"])) : step.value === 2 ? (openBlock(), createBlock(_component_el_form, {
            key: 1,
            model: form.value,
            rules: rules2,
            ref_key: "formRef2",
            ref: formRef2,
            "label-position": "top",
            size: "large"
          }, {
            default: withCtx(() => [
              createVNode(_component_el_form_item, { label: "密保问题" }, {
                default: withCtx(() => [
                  createBaseVNode("div", _hoisted_3, toDisplayString(question.value), 1)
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
                    "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => form.value.securityAnswer = $event),
                    placeholder: "请输入密保答案",
                    maxlength: "50",
                    clearable: "",
                    onKeyup: withKeys(nextStep2, ["enter"])
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              }),
              createVNode(_component_el_button, {
                type: "primary",
                class: "submit-btn",
                size: "large",
                loading: verifying.value,
                onClick: nextStep2
              }, {
                default: withCtx(() => [..._cache[5] || (_cache[5] = [
                  createTextVNode(" 下一步 ", -1)
                ])]),
                _: 1
              }, 8, ["loading"])
            ]),
            _: 1
          }, 8, ["model"])) : (openBlock(), createBlock(_component_el_form, {
            key: 2,
            model: form.value,
            rules: rules3,
            ref_key: "formRef3",
            ref: formRef3,
            "label-position": "top",
            size: "large"
          }, {
            default: withCtx(() => [
              createVNode(_component_el_form_item, {
                label: "新密码",
                prop: "newPassword"
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_input, {
                    modelValue: form.value.newPassword,
                    "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => form.value.newPassword = $event),
                    type: "password",
                    placeholder: "6-20 位",
                    "show-password": ""
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              }),
              createVNode(_component_el_form_item, {
                label: "确认新密码",
                prop: "confirmPassword"
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_input, {
                    modelValue: form.value.confirmPassword,
                    "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => form.value.confirmPassword = $event),
                    type: "password",
                    placeholder: "再次输入新密码",
                    "show-password": "",
                    onKeyup: withKeys(submit, ["enter"])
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
                default: withCtx(() => [..._cache[6] || (_cache[6] = [
                  createTextVNode(" 重置密码 ", -1)
                ])]),
                _: 1
              }, 8, ["loading"])
            ]),
            _: 1
          }, 8, ["model"])),
          createBaseVNode("div", _hoisted_4, [
            createVNode(_component_router_link, { to: "/login" }, {
              default: withCtx(() => [..._cache[7] || (_cache[7] = [
                createTextVNode("返回登录", -1)
              ])]),
              _: 1
            })
          ])
        ])
      ]);
    };
  }
};
const ForgotPassword = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-2f479a65"]]);
export {
  ForgotPassword as default
};
