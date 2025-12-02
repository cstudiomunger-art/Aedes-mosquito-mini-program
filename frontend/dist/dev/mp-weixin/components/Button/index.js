"use strict";
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {
  name: "Button",
  props: {
    // 按钮类型: primary(主要按钮) | secondary(次要按钮)
    type: {
      type: String,
      default: "primary",
      validator: (value) => ["primary", "secondary"].includes(value)
    },
    // 是否禁用
    disabled: {
      type: Boolean,
      default: false
    },
    // 是否为块级按钮（占满宽度）
    block: {
      type: Boolean,
      default: false
    }
  },
  methods: {
    handleClick(event) {
      if (!this.disabled) {
        this.$emit("click", event);
      }
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_vendor.n(`ui-button--${$props.type}`),
    b: common_vendor.n({
      "ui-button--disabled": $props.disabled
    }),
    c: common_vendor.n({
      "ui-button--block": $props.block
    }),
    d: $props.disabled,
    e: common_vendor.o((...args) => $options.handleClick && $options.handleClick(...args))
  };
}
const Component = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-ceff2a60"]]);
exports.Component = Component;
