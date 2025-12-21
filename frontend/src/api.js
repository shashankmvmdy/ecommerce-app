import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000"
});

export default API;

export const createOrder = (amount) =>
  API.post("/orders/create", { amount });

