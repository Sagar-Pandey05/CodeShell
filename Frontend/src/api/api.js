import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8000/api",
  headers: {
    "Content-Type": "application/json",
  },
});

export const sendOtp = (email) => {
  return API.post("/otp/send-otp", {
    email,
  });
};

export const verifyOtp = (email, otp) => {
  return API.post("/otp/verify-otp", {
    email,
    otp,
  });
};

export const registerUser = (data) => {
  return API.post("/auth/register", data);
};

export const loginUser = (data) => {
  return API.post("/auth/login", data);
}

export const forgotPassword = (email) =>{
  return API.post("/auth/forgot-password", { email });
}

export const changePassword = (data) =>{
  return API.post("/auth/change-password", data);
} 