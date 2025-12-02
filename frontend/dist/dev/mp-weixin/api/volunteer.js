"use strict";
const utils_request = require("../utils/request.js");
const getVolunteerInfo = (userId) => {
  return utils_request.get(`/volunteers/user/${userId}`, { skipErrorToast: true });
};
const getVolunteerActivities = (params) => {
  return utils_request.get("/volunteers/activities", params);
};
const registerVolunteer = (userId) => {
  return utils_request.post("/volunteers/register", { userId });
};
const getVolunteerActivity = (id) => {
  return utils_request.get(`/volunteers/activities/${id}`);
};
const checkParticipationStatus = (activityId, userId) => {
  return utils_request.get(`/volunteers/activities/${activityId}/participation`, { userId, skipErrorToast: true });
};
const joinActivity = (activityId, userId) => {
  return utils_request.post(`/volunteers/activities/${activityId}/join`, { userId });
};
const getUserParticipations = (userId) => {
  return utils_request.get(`/volunteers/users/${userId}/participations`);
};
exports.checkParticipationStatus = checkParticipationStatus;
exports.getUserParticipations = getUserParticipations;
exports.getVolunteerActivities = getVolunteerActivities;
exports.getVolunteerActivity = getVolunteerActivity;
exports.getVolunteerInfo = getVolunteerInfo;
exports.joinActivity = joinActivity;
exports.registerVolunteer = registerVolunteer;
