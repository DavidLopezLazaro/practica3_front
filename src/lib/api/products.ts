import axios from "axios";
import { Product } from "@/types";

const api = axios.create({
  baseURL: "https://dummyjson.com",
});

export const getAllProducts = async () => {
  return await api.get<{ products: Product[] }>("/products");
};

export const getProductById = async (id: string | number) => {
  return await api.get<Product>(`/products/${id}`);
};