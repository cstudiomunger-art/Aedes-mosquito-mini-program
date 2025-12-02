"use strict";
const utils_responsive = require("../../utils/responsive.js");
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {
  name: "PageHeader",
  props: {
    // 主标题
    title: {
      type: String,
      default: ""
    },
    // 副标题
    subtitle: {
      type: String,
      default: ""
    },
    // 自定义样式
    customStyle: {
      type: Object,
      default: () => ({})
    },
    // 装饰性插图 (emoji或图标)
    illustration: {
      type: String,
      default: ""
    }
  },
  data() {
    return {
      statusBarHeight: 20
    };
  },
  computed: {
    headerStyle() {
      return {
        paddingTop: `${this.statusBarHeight + 16}px`,
        ...this.customStyle
      };
    }
  },
  mounted() {
    this.statusBarHeight = utils_responsive.getStatusBarHeight();
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: $props.title
  }, $props.title ? {
    b: common_vendor.t($props.title)
  } : {}, {
    c: $props.subtitle
  }, $props.subtitle ? {
    d: common_vendor.t($props.subtitle)
  } : {}, {
    e: _ctx.$slots.default
  }, _ctx.$slots.default ? {} : {}, {
    f: $props.illustration
  }, $props.illustration ? {
    g: common_vendor.t($props.illustration)
  } : {}, {
    h: common_vendor.s($options.headerStyle)
  });
}
const Component = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-40300573"]]);
exports.Component = Component;
