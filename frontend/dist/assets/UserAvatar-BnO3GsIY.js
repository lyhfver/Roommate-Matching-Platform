import { d as avatarColor } from "./format-DD1wLH8o.js";
import { l as openBlock, c as createElementBlock, t as toDisplayString, J as normalizeStyle, h as computed } from "./index--Yaq72UP.js";
const _hoisted_1 = ["src"];
const _hoisted_2 = { key: 1 };
const _sfc_main = {
  __name: "UserAvatar",
  props: {
    user: { type: Object, default: null },
    size: { type: Number, default: 36 }
  },
  setup(__props) {
    const props = __props;
    const bgColor = computed(() => {
      var _a;
      return avatarColor((_a = props.user) == null ? void 0 : _a.id);
    });
    return (_ctx, _cache) => {
      var _a, _b;
      return openBlock(), createElementBlock("div", {
        class: "avatar",
        style: normalizeStyle({ width: __props.size + "px", height: __props.size + "px", background: bgColor.value, fontSize: __props.size * 0.42 + "px" })
      }, [
        ((_a = __props.user) == null ? void 0 : _a.avatar) ? (openBlock(), createElementBlock("img", {
          key: 0,
          src: __props.user.avatar,
          style: { width: "100%", height: "100%", objectFit: "cover" },
          alt: ""
        }, null, 8, _hoisted_1)) : (openBlock(), createElementBlock("span", _hoisted_2, toDisplayString((((_b = __props.user) == null ? void 0 : _b.nickname) || "客")[0]), 1))
      ], 4);
    };
  }
};
export {
  _sfc_main as _
};
