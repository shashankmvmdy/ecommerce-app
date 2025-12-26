import axios from "axios";

const API = axios.create({
  baseURL: "https://your-backend.onrender.com/api"
});

export default API;


export const createOrder = (amount) =>
  API.post("/orders/create", { amount });

