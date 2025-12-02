"use strict";
const utils_request = require("../utils/request.js");
const getAllSopTasks = () => {
  return utils_request.get("/sop-tasks");
};
const executeSopTask = (data) => {
  return utils_request.post("/sop-tasks/logs", data);
};
exports.executeSopTask = executeSopTask;
exports.getAllSopTasks = getAllSopTasks;
