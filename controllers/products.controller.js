import {
  getAllProducts,
  getProductById as findProductById,
  addProduct,
  removeProduct,
} from "../services/products.service.js";

export const getProducts = (req, res) => {
  res.json(getAllProducts());
};

export const getProductById = (req, res) => {
  const product = findProductById(req.params.id);

  if (!product) {
    return res.status(404).json({ message: "Producto no encontrado" });
  }

  res.json(product);
};

export const createProduct = (req, res) => {
  const { title, price, category } = req.body;

  if (!title || typeof price !== "number" || price <= 0 || !category) {
    return res.status(400).json({
      message: "Se requieren title, price (positivo) y category",
    });
  }

  res.status(201).json(addProduct({ title, price, category }));
};

export const deleteProduct = (req, res) => {
  const deleted = removeProduct(req.params.id);

  if (!deleted) {
    return res.status(404).json({ message: "Producto no encontrado" });
  }

  res.status(204).send();
};