import api from "../utils/api";

export const registerCustomer = (data) => {
  return api.post("/auth/register", data);
};

export const loginCustomer = (data) => {
  return api.post("/auth/login", data);
};

export const getProfile = (token) => {
  return api.get("/auth/profile", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};