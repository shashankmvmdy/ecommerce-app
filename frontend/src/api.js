import axios from "axios";

const API = axios.create({
  baseURL: "https://ecommerce-app-epmv.onrender.com/"
});

export default API;


export const createOrder = (amount) =>
  API.post("/orders/create", { amount });

