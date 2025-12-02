"use strict";
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {
  name: "Skeleton",
  props: {
    // 骨架屏数量
    count: {
      type: Number,
      default: 3
    },
    // 是否显示图片骨架
    showImage: {
      type: Boolean,
      default: true
    },
    // 是否显示描述骨架
    showDescription: {
      type: Boolean,
      default: true
    },
    // 是否显示底部信息骨架
    showFooter: {
      type: Boolean,
      default: true
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_vendor.f($props.count, (n, k0, i0) => {
      return common_vendor.e($props.showImage ? {} : {}, $props.showDescription ? {} : {}, $props.showFooter ? {} : {}, {
        a: n
      });
    }),
    b: $props.showImage,
    c: $props.showDescription,
    d: $props.showFooter,
    e: $props.showImage ? 1 : ""
  };
}
const Component = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-fff79f5a"]]);
exports.Component = Component;
