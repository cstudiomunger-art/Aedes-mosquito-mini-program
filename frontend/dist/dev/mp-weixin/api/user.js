"use strict";
const utils_request = require("../utils/request.js");
const wechatLogin = (code) => {
  return utils_request.post("/auth/login/wechat", { code });
};
const wechatPhoneLogin = (data) => {
  return utils_request.post("/auth/login/wechat-phone", data);
};
const updateUser = (data) => {
  return utils_request.put("/users/me", data);
};
exports.updateUser = updateUser;
exports.wechatLogin = wechatLogin;
exports.wechatPhoneLogin = wechatPhoneLogin;
