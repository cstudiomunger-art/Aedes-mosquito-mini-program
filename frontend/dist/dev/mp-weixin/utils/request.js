"use strict";
const common_vendor = require("../common/vendor.js");
const BASE_URL = "http://localhost:8080/api/v1";
const requestInterceptor = (config) => {
  const token = common_vendor.index.getStorageSync("token");
  if (token) {
    config.header = config.header || {};
    config.header["Authorization"] = `Bearer ${token}`;
  }
  config.header = {
    "Content-Type": "application/json",
    ...config.header
  };
  return config;
};
const responseInterceptor = (response) => {
  var _a;
  const { statusCode, data } = response;
  if (statusCode !== 200) {
    if (statusCode !== 403 && !((_a = response.config) == null ? void 0 : _a.skipErrorToast)) {
      common_vendor.index.showToast({
        title: `请求失败: ${statusCode}`,
        icon: "none"
      });
    }
    return Promise.reject(new Error(`HTTP Error: ${statusCode}`));
  }
  if (data && typeof data === "object" && "code" in data) {
    if (data.code !== 0) {
      if (data.code === 41001 || data.code === 41002) {
        common_vendor.index.removeStorageSync("token");
        common_vendor.index.removeStorageSync("userInfo");
        common_vendor.index.reLaunch({
          url: "/pages/index/index"
        });
      }
      common_vendor.index.showToast({
        title: data.message || "请求失败",
        icon: "none"
      });
      return Promise.reject(new Error(data.message || "请求失败"));
    }
    return data.data;
  }
  return data;
};
const request = (options) => {
  return new Promise((resolve, reject) => {
    const config = requestInterceptor({
      url: options.url.startsWith("http") ? options.url : `${BASE_URL}${options.url}`,
      method: options.method || "GET",
      data: options.data,
      header: options.header || {},
      timeout: options.timeout || 1e4,
      skipErrorToast: options.skipErrorToast
      // 透传自定义配置
    });
    common_vendor.index.request({
      ...config,
      success: (res) => {
        try {
          const data = responseInterceptor(res);
          resolve(data);
        } catch (error) {
          reject(error);
        }
      },
      fail: (error) => {
        common_vendor.index.showToast({
          title: "网络请求失败",
          icon: "none"
        });
        reject(error);
      }
    });
  });
};
const get = (url, params = {}) => {
  const { skipErrorToast, ...queryParams } = params;
  const queryString = Object.keys(queryParams).map((key) => `${encodeURIComponent(key)}=${encodeURIComponent(queryParams[key])}`).join("&");
  const fullUrl = queryString ? `${url}?${queryString}` : url;
  return request({
    url: fullUrl,
    method: "GET",
    skipErrorToast
    // 传递配置选项
  });
};
const post = (url, data = {}) => {
  return request({ url, method: "POST", data });
};
const put = (url, data = {}) => {
  return request({ url, method: "PUT", data });
};
exports.get = get;
exports.post = post;
exports.put = put;
