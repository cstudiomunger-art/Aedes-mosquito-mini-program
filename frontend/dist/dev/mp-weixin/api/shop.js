"use strict";
const utils_request = require("../utils/request.js");
const getProducts = (params) => {
  return utils_request.get("/products", params);
};
const exchangeProduct = (data) => {
  return utils_request.post("/products/exchange", data);
};
exports.exchangeProduct = exchangeProduct;
exports.getProducts = getProducts;
