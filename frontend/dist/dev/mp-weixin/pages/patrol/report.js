"use strict";
const common_vendor = require("../../common/vendor.js");
const api_patrol = require("../../api/patrol.js");
const store_user = require("../../store/user.js");
require("../../components/Button/index.js");
require("../../components/Card/index.js");
const components_PageHeader_index = require("../../components/PageHeader/index.js");
require("../../components/StatusBadge/index.js");
require("../../components/Banner/index.js");
require("../../components/EmptyState/index.js");
require("../../components/ErrorState/index.js");
require("../../components/Loading/index.js");
require("../../components/Skeleton/index.js");
require("../../components/Toast/index.js");
require("../../components/OptimizedImage/index.js");
const _sfc_main = {
  components: {
    PageHeader: components_PageHeader_index.Component
  },
  data() {
    return {
      photoUrl: "",
      latitude: 0,
      longitude: 0,
      addressText: "",
      description: "",
      mapMarkers: [],
      nearestToolPoint: null,
      isSubmitting: false,
      isMapDragging: false,
      mapCenterLat: 0,
      mapCenterLng: 0
    };
  },
  computed: {
    canSubmit() {
      return this.photoUrl && this.latitude && this.longitude && !this.isSubmitting;
    },
    // 所有标记点（包括当前选择位置和其他孳生地）
    allMarkers() {
      const markers = [];
      if (this.latitude && this.longitude) {
        markers.push({
          id: "current-location",
          latitude: this.latitude,
          longitude: this.longitude,
          title: "选择的位置",
          // 不显示marker图标，只显示标签
          width: 0,
          height: 0,
          anchor: { x: 0.5, y: 0.5 },
          zIndex: 999,
          alpha: 0,
          callout: {
            content: "📍 当前位置",
            color: "#333333",
            fontSize: 13,
            borderRadius: 8,
            bgColor: "#ffffff",
            padding: 10,
            display: "ALWAYS",
            borderWidth: 0,
            borderColor: "transparent",
            boxShadow: "0 2rpx 8rpx rgba(0, 0, 0, 0.15)",
            textAlign: "center"
          }
        });
      }
      markers.push(...this.mapMarkers);
      return markers;
    },
    userStore() {
      return store_user.useUserStore();
    }
  },
  onLoad() {
    if (!this.userStore.isLoggedIn) {
      common_vendor.index.showModal({
        title: "提示",
        content: "请先登录后再上报孳生地",
        showCancel: false,
        success: () => {
          common_vendor.index.navigateBack();
        }
      });
      return;
    }
    this.loadLocation();
  },
  methods: {
    // 加载位置信息
    loadLocation() {
      common_vendor.index.getLocation({
        type: "gcj02",
        success: (res) => {
          this.latitude = res.latitude;
          this.longitude = res.longitude;
          this.mapCenterLat = res.latitude;
          this.mapCenterLng = res.longitude;
          this.reverseGeocode(res.latitude, res.longitude);
          this.loadNearbyPoints();
          this.loadNearestToolPoint();
        },
        fail: () => {
          common_vendor.index.showToast({
            title: "获取位置失败",
            icon: "none"
          });
        }
      });
    },
    // 逆地理编码：将经纬度转换为地址
    reverseGeocode(lat, lng) {
      common_vendor.index.request({
        url: `https://apis.map.qq.com/ws/geocoder/v1/?location=${lat},${lng}&key=OB4BZ-D4W3U-B7VVO-4PJWW-6TKDJ-WPB77&get_poi=1`,
        success: (res) => {
          var _a;
          if (res.data && res.data.status === 0 && res.data.result) {
            const result = res.data.result;
            this.addressText = result.address || ((_a = result.formatted_addresses) == null ? void 0 : _a.recommend) || `${lat.toFixed(6)}, ${lng.toFixed(6)}`;
          } else {
            this.addressText = `${lat.toFixed(6)}, ${lng.toFixed(6)}`;
          }
        },
        fail: () => {
          this.addressText = `${lat.toFixed(6)}, ${lng.toFixed(6)}`;
        }
      });
    },
    // 选择位置
    chooseLocation() {
      common_vendor.index.chooseLocation({
        success: (res) => {
          this.latitude = res.latitude;
          this.longitude = res.longitude;
          this.mapCenterLat = res.latitude;
          this.mapCenterLng = res.longitude;
          this.addressText = res.address || res.name;
          this.reverseGeocode(res.latitude, res.longitude);
          this.loadNearbyPoints();
          this.loadNearestToolPoint();
        },
        fail: () => {
          common_vendor.index.showToast({
            title: "选择位置失败",
            icon: "none"
          });
        }
      });
    },
    // 选择照片
    choosePhoto() {
      common_vendor.index.chooseImage({
        count: 1,
        sizeType: ["compressed"],
        sourceType: ["camera", "album"],
        success: (res) => {
          this.photoUrl = res.tempFilePaths[0];
        },
        fail: () => {
          common_vendor.index.showToast({
            title: "选择照片失败",
            icon: "none"
          });
        }
      });
    },
    // 移除照片
    removePhoto() {
      this.photoUrl = "";
    },
    // 加载附近孳生地
    async loadNearbyPoints() {
      try {
        const points = await api_patrol.getNearbyPoints(this.latitude, this.longitude, 2e3);
        this.mapMarkers = points.map((point) => ({
          id: `point-${point.id}`,
          latitude: point.latitude,
          longitude: point.longitude,
          title: point.description || "孳生地",
          // 使用默认marker，不指定iconPath（微信小程序会显示为蓝色标记）
          width: 28,
          height: 28,
          alpha: 0.9,
          callout: {
            content: point.description || "孳生地",
            color: "#333333",
            fontSize: 12,
            borderRadius: 6,
            bgColor: "#ffffff",
            padding: 8,
            display: "BYCLICK",
            boxShadow: "0 2rpx 6rpx rgba(0, 0, 0, 0.1)"
          }
        }));
      } catch (error) {
        console.error("加载附近孳生地失败:", error);
      }
    },
    // 加载最近工具投放点
    async loadNearestToolPoint() {
      try {
        const point = await api_patrol.getNearestToolPoint(this.latitude, this.longitude, 5e3);
        if (point) {
          this.nearestToolPoint = point;
        } else {
          this.nearestToolPoint = null;
        }
      } catch (error) {
        if (error.message && error.message.includes("404")) {
          console.log("工具投放点接口暂不可用（后端可能需要重启）");
        } else {
          console.error("加载工具投放点失败:", error);
        }
        this.nearestToolPoint = null;
      }
    },
    // 地图区域变化（拖动）
    handleRegionChange(e) {
      if (e.type === "begin") {
        this.isMapDragging = true;
      } else if (e.type === "end") {
        this.isMapDragging = false;
        setTimeout(() => {
          this.getMapCenterLocation();
        }, 500);
      }
    },
    // 地图更新完成
    handleMapUpdated() {
      if (!this.isMapDragging) {
        setTimeout(() => {
          this.getMapCenterLocation();
        }, 300);
      }
    },
    // 获取地图中心点位置
    getMapCenterLocation() {
      const mapCtx = common_vendor.index.createMapContext("reportMap", this);
      mapCtx.getCenterLocation({
        success: (res) => {
          if (res.latitude && res.longitude) {
            const latDiff = Math.abs(res.latitude - this.latitude);
            const lngDiff = Math.abs(res.longitude - this.longitude);
            if (latDiff > 1e-4 || lngDiff > 1e-4) {
              this.updateLocationFromMap(res.latitude, res.longitude);
            }
          }
        },
        fail: () => {
          console.warn("获取地图中心点失败");
        }
      });
    },
    // 从地图更新位置信息
    updateLocationFromMap(lat, lng) {
      this.latitude = lat;
      this.longitude = lng;
      this.reverseGeocode(lat, lng);
      this.loadNearbyPoints();
      this.loadNearestToolPoint();
    },
    // 地图点击
    handleMapTap(e) {
      if (e.detail && e.detail.latitude && e.detail.longitude) {
        this.updateLocationFromMap(e.detail.latitude, e.detail.longitude);
      }
    },
    // 提交上报
    async handleSubmit() {
      if (!this.canSubmit) {
        return;
      }
      this.isSubmitting = true;
      common_vendor.index.showLoading({
        title: "提交中..."
      });
      try {
        const result = await api_patrol.reportPoint({
          latitude: this.latitude,
          longitude: this.longitude,
          description: this.description,
          photoUrl: this.photoUrl,
          address: this.addressText
        });
        common_vendor.index.hideLoading();
        common_vendor.index.showToast({
          title: `上报成功，获得${result.pointsEarned}积分！`,
          icon: "success",
          duration: 2e3
        });
        this.userStore.addPoints(result.pointsEarned);
        setTimeout(() => {
          common_vendor.index.navigateBack();
        }, 2e3);
      } catch (error) {
        console.error("上报失败:", error);
        common_vendor.index.hideLoading();
        common_vendor.index.showToast({
          title: error.message || "上报失败，请重试",
          icon: "none"
        });
      } finally {
        this.isSubmitting = false;
      }
    }
  }
};
if (!Array) {
  const _easycom_PageHeader2 = common_vendor.resolveComponent("PageHeader");
  _easycom_PageHeader2();
}
const _easycom_PageHeader = () => "../../components/PageHeader/PageHeader.js";
if (!Math) {
  _easycom_PageHeader();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: common_vendor.p({
      title: "上报孳生地",
      illustration: "📷"
    }),
    b: $data.photoUrl
  }, $data.photoUrl ? {
    c: $data.photoUrl,
    d: common_vendor.o((...args) => $options.removePhoto && $options.removePhoto(...args))
  } : {
    e: common_vendor.o((...args) => $options.choosePhoto && $options.choosePhoto(...args))
  }, {
    f: common_vendor.t($data.addressText || "点击选择位置"),
    g: common_vendor.o((...args) => $options.chooseLocation && $options.chooseLocation(...args)),
    h: common_vendor.t($data.latitude),
    i: common_vendor.t($data.longitude),
    j: $data.description,
    k: common_vendor.o(($event) => $data.description = $event.detail.value),
    l: common_vendor.t($data.description.length),
    m: $data.latitude,
    n: $data.longitude,
    o: $options.allMarkers,
    p: common_vendor.o((...args) => $options.handleMapTap && $options.handleMapTap(...args)),
    q: common_vendor.o((...args) => $options.handleRegionChange && $options.handleRegionChange(...args)),
    r: common_vendor.o((...args) => $options.handleMapUpdated && $options.handleMapUpdated(...args)),
    s: $data.isMapDragging
  }, $data.isMapDragging ? {} : {}, {
    t: $data.nearestToolPoint
  }, $data.nearestToolPoint ? {
    v: common_vendor.t($data.nearestToolPoint.name),
    w: common_vendor.t($data.nearestToolPoint.address),
    x: common_vendor.t($data.nearestToolPoint.distance)
  } : {}, {
    y: common_vendor.t($data.isSubmitting ? "提交中..." : "提交上报"),
    z: !$options.canSubmit,
    A: common_vendor.o((...args) => $options.handleSubmit && $options.handleSubmit(...args))
  });
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-ee1f7e86"]]);
wx.createPage(MiniProgramPage);
