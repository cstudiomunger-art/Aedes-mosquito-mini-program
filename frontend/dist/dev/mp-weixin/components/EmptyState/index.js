"use strict";
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {
  name: "EmptyState",
  props: {
    // 插图 (emoji或图标)
    illustration: {
      type: String,
      default: "📭"
    },
    // 标题
    title: {
      type: String,
      default: "暂无数据"
    },
    // 描述文字
    description: {
      type: String,
      default: ""
    },
    // 按钮文字
    buttonText: {
      type: String,
      default: ""
    }
  },
  methods: {
    handleAction() {
      this.$emit("action");
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: common_vendor.t($props.illustration),
    b: common_vendor.t($props.title),
    c: $props.description
  }, $props.description ? {
    d: common_vendor.t($props.description)
  } : {}, {
    e: $props.buttonText
  }, $props.buttonText ? {
    f: common_vendor.t($props.buttonText),
    g: common_vendor.o((...args) => $options.handleAction && $options.handleAction(...args))
  } : {});
}
const Component = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-00c0c74e"]]);
exports.Component = Component;
