"use strict";
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {
  data() {
    return {
      currentSwiperIndex: 0,
      bannerList: [
        { image: "https://picsum.photos/750/500?random=10" },
        { image: "https://picsum.photos/750/500?random=11" },
        { image: "https://picsum.photos/750/500?random=12" }
      ],
      navIcons: [
        { label: "种子商城", icon: "🌱", color: "#E8F5E9", path: "/pages/shop/index" },
        { label: "志愿者", icon: "🙋", color: "#FFF3E0", path: "/pages/volunteer/index" },
        { label: "活动报名", icon: "🚩", color: "#E3F2FD", path: "/pages/event/index" },
        { label: "伊蚊科普", icon: "📖", color: "#F3E5F5", path: "/pages/encyclopedia/index" }
      ],
      waterfallData: [
        {
          id: 1,
          title: "除了看动物，国庆来红山还能做什么？",
          image: "https://picsum.photos/300/400?random=1",
          tags: ["热门", "活动"]
        },
        {
          id: 2,
          title: "致敬珍·古道尔博士：与自然共生",
          image: "https://picsum.photos/300/350?random=2",
          tags: ["人物"]
        },
        {
          id: 3,
          title: "社区防蚊大作战启动仪式圆满举行",
          image: "https://picsum.photos/300/300?random=3",
          tags: ["新闻"]
        },
        {
          id: 4,
          title: "如何正确使用驱蚊液？专家来支招",
          image: "https://picsum.photos/300/450?random=4",
          tags: ["科普"]
        }
      ]
    };
  },
  computed: {
    leftColumnData() {
      return this.waterfallData.filter((_, index) => index % 2 === 0);
    },
    rightColumnData() {
      return this.waterfallData.filter((_, index) => index % 2 !== 0);
    }
  },
  methods: {
    onSwiperChange(e) {
      this.currentSwiperIndex = e.detail.current;
    },
    navigateTo(url) {
      common_vendor.index.navigateTo({ url });
    },
    handleNavClick(item) {
      if (item.path) {
        if (item.path.includes("/pages/profile/index")) {
          common_vendor.index.switchTab({ url: item.path });
        } else {
          common_vendor.index.navigateTo({ url: item.path });
        }
      } else {
        common_vendor.index.showToast({ title: "功能开发中", icon: "none" });
      }
    },
    handleContentClick(item) {
      if (item.id) {
        common_vendor.index.navigateTo({
          url: `/pages/article/detail?id=${item.id}`
        });
      } else {
        console.log("Clicked content:", item.title);
      }
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_vendor.f($data.bannerList, (item, index, i0) => {
      return {
        a: item.image,
        b: index
      };
    }),
    b: common_vendor.o((...args) => $options.onSwiperChange && $options.onSwiperChange(...args)),
    c: common_vendor.t($data.currentSwiperIndex + 1),
    d: common_vendor.t($data.bannerList.length),
    e: common_vendor.o(($event) => $options.navigateTo("/pages/household/index")),
    f: common_vendor.o(($event) => $options.navigateTo("/pages/patrol/index")),
    g: common_vendor.f($data.navIcons, (item, index, i0) => {
      return {
        a: common_vendor.t(item.icon),
        b: item.color,
        c: common_vendor.t(item.label),
        d: index,
        e: common_vendor.o(($event) => $options.handleNavClick(item), index)
      };
    }),
    h: common_vendor.f($options.leftColumnData, (item, index, i0) => {
      return common_vendor.e({
        a: item.image,
        b: common_vendor.t(item.title),
        c: item.tags
      }, item.tags ? {
        d: common_vendor.f(item.tags, (tag, tIndex, i1) => {
          return {
            a: common_vendor.t(tag),
            b: tIndex
          };
        })
      } : {}, {
        e: index,
        f: common_vendor.o(($event) => $options.handleContentClick(item), index)
      });
    }),
    i: common_vendor.f($options.rightColumnData, (item, index, i0) => {
      return common_vendor.e({
        a: item.image,
        b: common_vendor.t(item.title),
        c: item.tags
      }, item.tags ? {
        d: common_vendor.f(item.tags, (tag, tIndex, i1) => {
          return {
            a: common_vendor.t(tag),
            b: tIndex
          };
        })
      } : {}, {
        e: index,
        f: common_vendor.o(($event) => $options.handleContentClick(item), index)
      });
    })
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-83a5a03c"]]);
wx.createPage(MiniProgramPage);
