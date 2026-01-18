import { defineComponent as l, computed as u, createElementBlock as d, openBlock as c, normalizeClass as r, renderSlot as i } from "vue";
const p = ["disabled"], f = /* @__PURE__ */ l({
  name: "RuButton",
  __name: "Button",
  props: {
    type: { default: "default" },
    size: { default: "default" },
    plain: { type: Boolean, default: !1 },
    round: { type: Boolean, default: !1 },
    disabled: { type: Boolean, default: !1 }
  },
  setup(e) {
    const t = e, o = u(() => [
      `ru-button--${t.type}`,
      t.size !== "default" ? `ru-button--${t.size}` : "",
      {
        "is-plain": t.plain,
        "is-round": t.round,
        "is-disabled": t.disabled
      }
    ]);
    return (n, a) => (c(), d("button", {
      class: r(["ru-button", o.value]),
      disabled: e.disabled
    }, [
      i(n.$slots, "default", {}, void 0, !0)
    ], 10, p));
  }
}), b = (e, t) => {
  const o = e.__vccOpts || e;
  for (const [n, a] of t)
    o[n] = a;
  return o;
}, s = /* @__PURE__ */ b(f, [["__scopeId", "data-v-48755bc6"]]), m = Object.assign(s, {
  install(e) {
    e.component(s.name, s);
  }
}), _ = [m], B = (e) => {
  _.forEach((t) => {
    e.use(t);
  });
}, v = {
  install: B
};
export {
  m as RuButton,
  v as default
};
