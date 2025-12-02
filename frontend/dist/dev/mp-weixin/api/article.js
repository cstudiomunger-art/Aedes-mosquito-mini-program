"use strict";
const utils_request = require("../utils/request.js");
const getArticles = (params) => {
  return utils_request.get("/articles", params);
};
const getArticleDetail = (id) => {
  return utils_request.get(`/articles/${id}`);
};
const getRelatedArticles = (currentId) => {
  return utils_request.get("/articles", {
    status: "published",
    pageSize: 3
  }).then((res) => {
    const list = res.content || [];
    return list.filter((item) => String(item.id) !== String(currentId)).slice(0, 2);
  });
};
exports.getArticleDetail = getArticleDetail;
exports.getArticles = getArticles;
exports.getRelatedArticles = getRelatedArticles;
