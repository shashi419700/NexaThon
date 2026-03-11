import axios from "axios";

const axiosClient = axios.create({
  baseURL: "http://YOUR_SERVER_IP:5000/api",
  timeout: 10000,
});

export default axiosClient;