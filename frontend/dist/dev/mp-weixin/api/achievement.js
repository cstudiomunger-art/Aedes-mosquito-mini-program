"use strict";
const utils_request = require("../utils/request.js");
const getActiveAchievements = () => {
  return utils_request.get("/achievements/active");
};
exports.getActiveAchievements = getActiveAchievements;
