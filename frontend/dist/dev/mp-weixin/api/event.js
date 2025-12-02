"use strict";
const utils_request = require("../utils/request.js");
const getEvents = (params) => {
  return utils_request.get("/events", params);
};
const getEvent = (id) => {
  return utils_request.get(`/events/${id}`);
};
const registerEvent = (eventId) => {
  return utils_request.post("/events/registrations", { eventId });
};
const checkRegistrationStatus = (eventId) => {
  return utils_request.get("/events/registrations/check", { eventId });
};
const getMyRegistrations = (userId) => {
  return utils_request.get(`/events/registrations/user/${userId}`);
};
const cancelRegistration = (registrationId) => {
  return utils_request.put(`/events/registrations/${registrationId}/cancel`);
};
exports.cancelRegistration = cancelRegistration;
exports.checkRegistrationStatus = checkRegistrationStatus;
exports.getEvent = getEvent;
exports.getEvents = getEvents;
exports.getMyRegistrations = getMyRegistrations;
exports.registerEvent = registerEvent;
