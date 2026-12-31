import axios from "axios";

const API_URL  = import.meta.env.VITE_API_URL      as string;
const USERNAME = import.meta.env.VITE_API_USERNAME  as string;
const PASSWORD = import.meta.env.VITE_API_PASSWORD  as string;

export const apiClient = axios.create({
  baseURL: API_URL,
  headers: {
    Authorization: "Basic " + btoa(`${USERNAME}:${PASSWORD}`),
  },
});
