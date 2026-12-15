import {
  findAll,
  findById,
  create,
  updateById,
  deleteById,
} from "../models/products.model.js";

export const getAllProducts = () => findAll();

export const getProductById = (id) => findById(id);

export const addProduct = (productData) => create(productData);

export const updateProduct = (id, productData) =>
  updateById(id, productData);

export const removeProduct = (id) => deleteById(id);