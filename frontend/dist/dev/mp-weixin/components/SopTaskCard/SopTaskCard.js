"use strict";
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {
  __name: "SopTaskCard",
  props: {
    task: {
      type: Object,
      required: true
    }
  },
  emits: ["check-in", "ar-photo"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const isLoading = common_vendor.ref(false);
    const handleCheckIn = () => {
      isLoading.value = true;
      emit("check-in", props.task);
      setTimeout(() => {
        isLoading.value = false;
      }, 1e3);
    };
    const handleArPhoto = () => {
      isLoading.value = true;
      emit("ar-photo", props.task);
      setTimeout(() => {
        isLoading.value = false;
      }, 1e3);
    };
    return (_ctx, _cache) => {
      return common_vendor.e({
        a: common_vendor.t(__props.task.area),
        b: __props.task.isCompletedToday
      }, __props.task.isCompletedToday ? {} : {}, {
        c: common_vendor.t(__props.task.title),
        d: common_vendor.t(__props.task.description),
        e: common_vendor.t(__props.task.pointsReward),
        f: !__props.task.isCompletedToday
      }, !__props.task.isCompletedToday ? {
        g: isLoading.value,
        h: common_vendor.o(handleCheckIn)
      } : {}, {
        i: !__props.task.isCompletedToday
      }, !__props.task.isCompletedToday ? {
        j: isLoading.value,
        k: common_vendor.o(handleArPhoto)
      } : {});
    };
  }
};
const Component = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-9c0b29c6"]]);
wx.createComponent(Component);
