import axios from "axios";
import { API_URL } from "@env";

export const apiClient = axios.create({
  baseURL: API_URL,
  timeout: 1000,
  headers: {'content-type': 'application/json'},
});
