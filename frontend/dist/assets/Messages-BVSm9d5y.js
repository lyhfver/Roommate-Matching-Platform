import { _ as _export_sfc, u as useUserStore, o as onMounted, a as onUnmounted, c as createElementBlock, b as createBaseVNode, F as Fragment, q as renderList, g as createBlock, f as createCommentVNode, d as createVNode, t as toDisplayString, w as withCtx, s as withDirectives, p as withKeys, D as withModifiers, G as getUserBrief, i as ref, r as resolveComponent, v as resolveDirective, j as useRoute, H as nextTick, l as openBlock, n as normalizeClass, m as createTextVNode, e as unref } from "./index--Yaq72UP.js";
import { a as getConversations, b as getConversation, s as sendMessage } from "./message-P7sCqwFZ.js";
import { f as formatTime } from "./format-DD1wLH8o.js";
import { _ as _sfc_main$1 } from "./UserAvatar-BnO3GsIY.js";
const _hoisted_1 = { class: "page-container messages-page" };
const _hoisted_2 = { class: "messages-layout card" };
const _hoisted_3 = { class: "conv-list" };
const _hoisted_4 = ["onClick"];
const _hoisted_5 = { class: "conv-info" };
const _hoisted_6 = { class: "conv-name" };
const _hoisted_7 = {
  key: 0,
  class: "unread"
};
const _hoisted_8 = { class: "conv-last muted" };
const _hoisted_9 = { class: "conv-time muted" };
const _hoisted_10 = { class: "chat-panel" };
const _hoisted_11 = { class: "chat-head" };
const _hoisted_12 = { class: "chat-name" };
const _hoisted_13 = { class: "bubble" };
const _hoisted_14 = { class: "bubble" };
const _hoisted_15 = { class: "chat-input" };
const _hoisted_16 = {
  key: 1,
  class: "chat-empty"
};
const _sfc_main = {
  __name: "Messages",
  setup(__props) {
    const route = useRoute();
    const store = useUserStore();
    const conversations = ref([]);
    const messages = ref([]);
    const peer = ref(null);
    const currentPeerId = ref(null);
    const draft = ref("");
    const loadingMessages = ref(false);
    const sending = ref(false);
    const chatBody = ref(null);
    const pendingPeer = ref(null);
    let timer = null;
    async function loadConversations() {
      const res = await getConversations();
      let list = res.data;
      const peerId = Number(route.query.peerId);
      if (peerId && !list.some((c) => c.peer.id === peerId)) {
        if (!pendingPeer.value) {
          try {
            const userRes = await getUserBrief(peerId);
            pendingPeer.value = userRes.data;
          } catch {
            pendingPeer.value = null;
          }
        }
        if (pendingPeer.value) {
          list = [{ peer: pendingPeer.value, lastMessage: "", lastTime: null, unreadCount: 0 }, ...list];
        }
      }
      conversations.value = list;
      if (peerId && !currentPeerId.value) {
        const target = conversations.value.find((c) => c.peer.id === peerId);
        if (target) openConv(target.peer.id);
      }
    }
    async function openConv(peerId) {
      currentPeerId.value = peerId;
      const conv = conversations.value.find((c) => c.peer.id === peerId);
      peer.value = conv ? { ...conv.peer } : { id: peerId, nickname: "" };
      await loadMessages();
    }
    async function loadMessages() {
      loadingMessages.value = true;
      try {
        const res = await getConversation(currentPeerId.value, { page: 1, size: 50 });
        messages.value = res.data.records;
        const conv = conversations.value.find((c) => c.peer.id === currentPeerId.value);
        if (conv) conv.unreadCount = 0;
        scrollBottom();
      } finally {
        loadingMessages.value = false;
      }
    }
    function scrollBottom() {
      nextTick(() => {
        if (chatBody.value) chatBody.value.scrollTop = chatBody.value.scrollHeight;
      });
    }
    async function send() {
      const content = draft.value.trim();
      if (!content) return;
      sending.value = true;
      try {
        const res = await sendMessage({ receiverId: currentPeerId.value, content });
        messages.value.push(res.data);
        draft.value = "";
        scrollBottom();
        loadConversations();
      } finally {
        sending.value = false;
      }
    }
    onMounted(async () => {
      await loadConversations();
      timer = setInterval(() => {
        loadConversations();
        if (currentPeerId.value) loadMessages();
      }, 8e3);
    });
    onUnmounted(() => clearInterval(timer));
    return (_ctx, _cache) => {
      const _component_el_empty = resolveComponent("el-empty");
      const _component_el_button = resolveComponent("el-button");
      const _component_el_input = resolveComponent("el-input");
      const _component_ChatDotRound = resolveComponent("ChatDotRound");
      const _component_el_icon = resolveComponent("el-icon");
      const _directive_loading = resolveDirective("loading");
      return openBlock(), createElementBlock("div", _hoisted_1, [
        _cache[6] || (_cache[6] = createBaseVNode("div", { class: "page-title" }, "消息", -1)),
        createBaseVNode("div", _hoisted_2, [
          createBaseVNode("div", _hoisted_3, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(conversations.value, (conv) => {
              return openBlock(), createElementBlock("div", {
                key: conv.peer.id,
                class: normalizeClass(["conv-item", { active: currentPeerId.value === conv.peer.id }]),
                onClick: ($event) => openConv(conv.peer.id)
              }, [
                createVNode(_sfc_main$1, {
                  user: conv.peer,
                  size: 42
                }, null, 8, ["user"]),
                createBaseVNode("div", _hoisted_5, [
                  createBaseVNode("div", _hoisted_6, [
                    createTextVNode(toDisplayString(conv.peer.nickname) + " ", 1),
                    conv.unreadCount > 0 ? (openBlock(), createElementBlock("span", _hoisted_7, toDisplayString(conv.unreadCount), 1)) : createCommentVNode("", true)
                  ]),
                  createBaseVNode("div", _hoisted_8, toDisplayString(conv.lastMessage), 1)
                ]),
                createBaseVNode("div", _hoisted_9, toDisplayString(unref(formatTime)(conv.lastTime)), 1)
              ], 10, _hoisted_4);
            }), 128)),
            !conversations.value.length ? (openBlock(), createBlock(_component_el_empty, {
              key: 0,
              description: "暂无消息，去帖子详情页私信发帖人吧",
              "image-size": 70
            })) : createCommentVNode("", true)
          ]),
          createBaseVNode("div", _hoisted_10, [
            peer.value ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
              createBaseVNode("div", _hoisted_11, [
                createVNode(_sfc_main$1, {
                  user: peer.value,
                  size: 36
                }, null, 8, ["user"]),
                createBaseVNode("div", null, [
                  createBaseVNode("div", _hoisted_12, toDisplayString(peer.value.nickname), 1),
                  _cache[2] || (_cache[2] = createBaseVNode("div", {
                    class: "muted",
                    style: { "font-size": "12px" }
                  }, "站内消息 · 双方可自行交换联系方式", -1))
                ]),
                createVNode(_component_el_button, {
                  size: "small",
                  style: { "margin-left": "auto" },
                  onClick: _cache[0] || (_cache[0] = ($event) => _ctx.$router.push(`/user/${peer.value.id}/posts`))
                }, {
                  default: withCtx(() => [..._cache[3] || (_cache[3] = [
                    createTextVNode(" 查看 TA 的帖子 ", -1)
                  ])]),
                  _: 1
                })
              ]),
              withDirectives((openBlock(), createElementBlock("div", {
                ref_key: "chatBody",
                ref: chatBody,
                class: "chat-body"
              }, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(messages.value, (msg) => {
                  var _a, _b;
                  return openBlock(), createElementBlock("div", {
                    key: msg.id,
                    class: normalizeClass(["msg-row", { mine: msg.senderId === ((_a = unref(store).userInfo) == null ? void 0 : _a.id) }])
                  }, [
                    msg.senderId === ((_b = unref(store).userInfo) == null ? void 0 : _b.id) ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                      createBaseVNode("div", _hoisted_13, toDisplayString(msg.content), 1),
                      createVNode(_sfc_main$1, {
                        user: unref(store).userInfo,
                        size: 32
                      }, null, 8, ["user"])
                    ], 64)) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                      createVNode(_sfc_main$1, {
                        user: peer.value,
                        size: 32
                      }, null, 8, ["user"]),
                      createBaseVNode("div", _hoisted_14, toDisplayString(msg.content), 1)
                    ], 64))
                  ], 2);
                }), 128)),
                !loadingMessages.value && !messages.value.length ? (openBlock(), createBlock(_component_el_empty, {
                  key: 0,
                  description: "打个招呼，开启聊天吧",
                  "image-size": 60
                })) : createCommentVNode("", true)
              ])), [
                [_directive_loading, loadingMessages.value]
              ]),
              createBaseVNode("div", _hoisted_15, [
                createVNode(_component_el_input, {
                  modelValue: draft.value,
                  "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => draft.value = $event),
                  type: "textarea",
                  rows: 2,
                  maxlength: "500",
                  placeholder: "输入消息内容，Enter 发送",
                  onKeydown: withKeys(withModifiers(send, ["exact", "prevent"]), ["enter"])
                }, null, 8, ["modelValue", "onKeydown"]),
                createVNode(_component_el_button, {
                  type: "primary",
                  loading: sending.value,
                  onClick: send
                }, {
                  default: withCtx(() => [..._cache[4] || (_cache[4] = [
                    createTextVNode("发送", -1)
                  ])]),
                  _: 1
                }, 8, ["loading"])
              ])
            ], 64)) : (openBlock(), createElementBlock("div", _hoisted_16, [
              createVNode(_component_el_icon, null, {
                default: withCtx(() => [
                  createVNode(_component_ChatDotRound)
                ]),
                _: 1
              }),
              _cache[5] || (_cache[5] = createBaseVNode("div", { class: "muted" }, "选择一个会话开始聊天", -1))
            ]))
          ])
        ])
      ]);
    };
  }
};
const Messages = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-7bda7d74"]]);
export {
  Messages as default
};
