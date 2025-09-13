import axios from "axios";

const baseURL = import.meta.env?.PARCEL_BASE_URL || "http://localhost:5000";

export const AxiosInstance = axios.create({
  baseURL,
  // withCredentials: true
});
