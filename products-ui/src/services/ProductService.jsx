import axios from "axios"

const REST_BASE_URL = "http://localhost:8080/api/products"

export const listProducts = () => axios.get(REST_BASE_URL);

export const createProduct = (product) => axios.post(REST_BASE_URL, product)