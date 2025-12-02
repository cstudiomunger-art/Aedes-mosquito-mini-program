"use strict";
const utils_request = require("../utils/request.js");
const reportPoint = (data) => {
  return utils_request.post("/community/reports", data);
};
const getNearbyPoints = (latitude, longitude, radius = 1e3) => {
  return utils_request.get("/community/reports/nearby", { latitude, longitude, radius });
};
const getMyReports = (page = 0, size = 10) => {
  return utils_request.get("/community/reports/my", { page, size });
};
const getPointDetail = (id) => {
  return utils_request.get(`/community/reports/${id}`);
};
const getNearestToolPoint = (latitude, longitude, radius = 5e3) => {
  return utils_request.get("/tool-points/nearest", { latitude, longitude, radius });
};
const completeCleaning = (pointId, cleanedPhotoUrl, toolReturnPhotoUrl) => {
  return utils_request.post(`/community/reports/${pointId}/complete`, {
    cleanedPhotoUrl,
    toolReturnPhotoUrl
  });
};
exports.completeCleaning = completeCleaning;
exports.getMyReports = getMyReports;
exports.getNearbyPoints = getNearbyPoints;
exports.getNearestToolPoint = getNearestToolPoint;
exports.getPointDetail = getPointDetail;
exports.reportPoint = reportPoint;
