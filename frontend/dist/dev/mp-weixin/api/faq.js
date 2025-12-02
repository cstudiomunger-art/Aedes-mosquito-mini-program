"use strict";
const utils_request = require("../utils/request.js");
const getActiveFaqs = () => {
  return utils_request.get("/faqs/active");
};
exports.getActiveFaqs = getActiveFaqs;
