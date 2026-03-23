import axios from "axios";

const BASE_URL = "https://dev-api.stratsync.ai";
const TOKEN = "bc692627-a271-4d55-a8a8-02ffede5f708";

const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    "accept": "application/json",
    "x-token-stratsync": TOKEN,
  },
});

export default api;
