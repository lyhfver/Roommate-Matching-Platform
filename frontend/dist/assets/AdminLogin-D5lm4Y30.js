import { _ as _export_sfc, u as useUserStore, c as createElementBlock, b as createBaseVNode, d as createVNode, w as withCtx, i as ref, r as resolveComponent, k as useRouter, l as openBlock, p as withKeys, m as createTextVNode } from "./index--Yaq72UP.js";
import { _ as _imports_0 } from "./favicon-CllNzN-f.js";
const _hoisted_1 = { class: "admin-login-page" };
const _hoisted_2 = { class: "card admin-login-card" };
const _sfc_main = {
  __name: "AdminLogin",
  setup(__props) {
    const router = useRouter();
    const store = useUserStore();
    const formRef = ref();
    const loading = ref(false);
    const form = ref({ username: "", password: "" });
    const rules = {
      username: [{ required: true, message: "请输入账号", trigger: "blur" }],
      password: [{ required: true, message: "请输入密码", trigger: "blur" }]
    };
    async function submit() {
      await formRef.value.validate();
      loading.value = true;
      try {
        await store.adminLogin(form.value);
        router.push("/admin/dashboard");
      } finally {
        loading.value = false;
      }
    }
    return (_ctx, _cache) => {
      const _component_User = resolveComponent("User");
      const _component_el_icon = resolveComponent("el-icon");
      const _component_el_input = resolveComponent("el-input");
      const _component_el_form_item = resolveComponent("el-form-item");
      const _component_Lock = resolveComponent("Lock");
      const _component_el_button = resolveComponent("el-button");
      const _component_el_form = resolveComponent("el-form");
      const _component_router_link = resolveComponent("router-link");
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createBaseVNode("div", _hoisted_2, [
          _cache[4] || (_cache[4] = createBaseVNode("div", { class: "head" }, [
            createBaseVNode("img", {
              src: _imports_0,
              alt: ""
            }),
            createBaseVNode("h1", null, "室友汇 · 运营后台"),
            createBaseVNode("p", { class: "muted" }, "平台运营者登录")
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
                label: "账号",
                prop: "username"
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_input, {
                    modelValue: form.value.username,
                    "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => form.value.username = $event),
                    placeholder: "管理员账号",
                    clearable: ""
                  }, {
                    prefix: withCtx(() => [
                      createVNode(_component_el_icon, null, {
                        default: withCtx(() => [
                          createVNode(_component_User)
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
                    placeholder: "密码",
                    "show-password": "",
                    onKeyup: withKeys(submit, ["enter"])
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
                size: "large",
                style: { "width": "100%" },
                loading: loading.value,
                onClick: submit
              }, {
                default: withCtx(() => [..._cache[2] || (_cache[2] = [
                  createTextVNode("登 录", -1)
                ])]),
                _: 1
              }, 8, ["loading"])
            ]),
            _: 1
          }, 8, ["model"]),
          createVNode(_component_router_link, {
            to: "/",
            class: "back-link"
          }, {
            default: withCtx(() => [..._cache[3] || (_cache[3] = [
              createTextVNode("← 返回用户端", -1)
            ])]),
            _: 1
          })
        ])
      ]);
    };
  }
};
const AdminLogin = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-b702d2a2"]]);
export {
  AdminLogin as default
};
