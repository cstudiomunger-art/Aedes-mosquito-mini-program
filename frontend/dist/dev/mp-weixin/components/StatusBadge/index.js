"use strict";
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {
  name: "StatusBadge",
  props: {
    // 状态类型: success(成功) | warning(警告) | info(信息) | pending(待处理)
    type: {
      type: String,
      default: "info",
      validator: (value) => ["success", "warning", "info", "pending"].includes(value)
    },
    // 显示文本
    text: {
      type: String,
      default: ""
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_vendor.t($props.text),
    b: common_vendor.n(`status-badge--${$props.type}`)
  };
}
const Component = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-4e347214"]]);
exports.Component = Component;
