import API from "./api";

export const getAdminOverview = () =>
  API.get("/admin/overview");