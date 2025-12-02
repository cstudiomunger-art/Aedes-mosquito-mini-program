"use strict";
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {
  name: "Loading",
  props: {
    // 加载文字
    text: {
      type: String,
      default: "加载中..."
    },
    // 尺寸: small, medium, large
    size: {
      type: String,
      default: "medium",
      validator: (value) => ["small", "medium", "large"].includes(value)
    },
    // 是否全屏显示
    fullscreen: {
      type: Boolean,
      default: false
    },
    // 是否显示遮罩
    overlay: {
      type: Boolean,
      default: false
    }
  },
  computed: {
    containerClass() {
      return {
        "fullscreen": this.fullscreen,
        "with-overlay": this.overlay
      };
    },
    sizeClass() {
      return `size-${this.size}`;
    }
  },
  methods: {
    getLeafStyle(index) {
      const rotation = (index - 1) * 45;
      const delay = (index - 1) * 0.125;
      return {
        transform: `rotate(${rotation}deg) translateY(-150%)`,
        animationDelay: `${delay}s`
      };
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: common_vendor.f(8, (n, k0, i0) => {
      return {
        a: n,
        b: common_vendor.s($options.getLeafStyle(n))
      };
    }),
    b: common_vendor.n($options.sizeClass),
    c: $props.text
  }, $props.text ? {
    d: common_vendor.t($props.text)
  } : {}, {
    e: common_vendor.n($options.containerClass)
  });
}
const Component = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-85c9e8e7"]]);
exports.Component = Component;
