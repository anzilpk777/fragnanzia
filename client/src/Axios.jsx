import axios from "axios";

const backendUrl = import.meta.env.VITE_BACKEND_URL?.trim();
export const apiUrl = backendUrl
  ? `${backendUrl.replace(/\/$/, "")}/api`
  : "/api";



export const BASE_URL = apiUrl;
export const MEDIA_URL = "";

export default axios.create({
  baseURL: BASE_URL,
  // headers: {
  //   "Content-Type": "application/json",
  // },
});

export const axiosPrivate = axios.create({
  baseURL: BASE_URL,
  // headers: {
  //   "Content-Type": "application/json",
  // },
  //   headers: {
  //     "Content-Type": "multipart/form-data",
  // },
});