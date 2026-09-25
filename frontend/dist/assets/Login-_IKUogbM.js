import { _ as _export_sfc, u as useUserStore, c as createElementBlock, b as createBaseVNode, d as createVNode, w as withCtx, p as withKeys, i as ref, r as resolveComponent, j as useRoute, k as useRouter, l as openBlock, m as createTextVNode, x as ElMessage } from "./index--Yaq72UP.js";
import { _ as _imports_0 } from "./favicon-CllNzN-f.js";
const _hoisted_1 = { class: "auth-page" };
const _hoisted_2 = { class: "auth-card card" };
const _hoisted_3 = { class: "auth-links" };
const _sfc_main = {
  __name: "Login",
  setup(__props) {
    const route = useRoute();
    const router = useRouter();
    const store = useUserStore();
    const formRef = ref();
    const loading = ref(false);
    const form = ref({ phone: "", password: "" });
    const rules = {
      phone: [{ required: true, message: "请输入手机号", trigger: "blur" }],
      password: [{ required: true, message: "请输入密码", trigger: "blur" }]
    };
    async function submit() {
      await formRef.value.validate();
      loading.value = true;
      try {
        await store.login(form.value);
        ElMessage.success("登录成功");
        router.push(route.query.redirect || "/");
      } finally {
        loading.value = false;
      }
    }
    return (_ctx, _cache) => {
      const _component_Iphone = resolveComponent("Iphone");
      const _component_el_icon = resolveComponent("el-icon");
      const _component_el_input = resolveComponent("el-input");
      const _component_el_form_item = resolveComponent("el-form-item");
      const _component_Lock = resolveComponent("Lock");
      const _component_el_button = resolveComponent("el-button");
      const _component_el_form = resolveComponent("el-form");
      const _component_router_link = resolveComponent("router-link");
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createBaseVNode("div", _hoisted_2, [
          _cache[5] || (_cache[5] = createBaseVNode("div", { class: "auth-head" }, [
            createBaseVNode("img", {
              src: _imports_0,
              alt: "",
              class: "auth-logo"
            }),
            createBaseVNode("h1", null, "室友汇"),
            createBaseVNode("p", { class: "muted" }, "登录后解锁匹配度、收藏与消息")
          ], -1)),
          createVNode(_component_el_form, {
            model: form.value,
            rules,
            ref_key: "formRef",
            ref: formRef,
            "label-position": "top",
            size: "large",
            onKeyup: withKeys(submit, ["enter"])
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
              createVNode(_component_el_form_item, {
                label: "密码",
                prop: "password"
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_input, {
                    modelValue: form.value.password,
                    "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => form.value.password = $event),
                    type: "password",
                    placeholder: "请输入密码",
                    "show-password": ""
                  }, {
                    prefix: withCtx(() => [
                      createVNode(_component_el_icon, null, {
                        default: withCtx(() => [
                          createVNode(_component_Lock)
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
                loading: loading.value,
                onClick: submit
              }, {
                default: withCtx(() => [..._cache[2] || (_cache[2] = [
                  createTextVNode(" 登 录 ", -1)
                ])]),
                _: 1
              }, 8, ["loading"])
            ]),
            _: 1
          }, 8, ["model"]),
          createBaseVNode("div", _hoisted_3, [
            createVNode(_component_router_link, { to: "/forgot" }, {
              default: withCtx(() => [..._cache[3] || (_cache[3] = [
                createTextVNode("忘记密码？", -1)
              ])]),
              _: 1
            }),
            createVNode(_component_router_link, { to: "/register" }, {
              default: withCtx(() => [..._cache[4] || (_cache[4] = [
                createTextVNode("没有账号？立即注册", -1)
              ])]),
              _: 1
            })
          ])
        ])
      ]);
    };
  }
};
const Login = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-21aa6cb9"]]);
export {
  Login as default
};
