import API from "./api";

export const markFaceAttendance = () =>
  API.post("/attendance/face");

export const markMobileAttendance = (device_ip) =>
  API.post("/attendance/mobile", { device_ip });

export const getMyAttendance = () =>
  API.get("/attendance/my");