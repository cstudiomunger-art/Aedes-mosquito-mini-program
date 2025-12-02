"use strict";
const components_Button_index = require("../Button/index.js");
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {
  name: "ErrorState",
  components: {
    Button: components_Button_index.Component
  },
  props: {
    title: {
      type: String,
      default: "出错了"
    },
    message: {
      type: String,
      default: "抱歉，页面加载失败，请稍后重试"
    },
    icon: {
      type: String,
      default: "⚠️"
    },
    showRetry: {
      type: Boolean,
      default: true
    },
    retryText: {
      type: String,
      default: "重试"
    }
  },
  computed: {
    errorIcon() {
      return this.icon;
    }
  },
  methods: {
    handleRetry() {
      this.$emit("retry");
    }
  }
};
if (!Array) {
  const _easycom_Button2 = common_vendor.resolveComponent("Button");
  _easycom_Button2();
}
const _easycom_Button = () => "../Button/Button.js";
if (!Math) {
  _easycom_Button();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: common_vendor.t($options.errorIcon),
    b: common_vendor.t($props.title),
    c: common_vendor.t($props.message),
    d: $props.showRetry
  }, $props.showRetry ? {
    e: common_vendor.t($props.retryText),
    f: common_vendor.o($options.handleRetry),
    g: common_vendor.p({
      type: "primary"
    })
  } : {});
}
const Component = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-10c9ba45"]]);
exports.Component = Component;
