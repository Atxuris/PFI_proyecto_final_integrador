import {
  getAllProducts,
  getProductById as findProductById,
  updateProduct as saveProduct,
  addProduct,
  removeProduct,
} from "../services/products.service.js";

export const getProducts = async (req, res) => {
  const products = await getAllProducts();
  res.json(products);
};

export const getProductById = async (req, res) => {
  const product = await findProductById(req.params.id);

  if (!product) {
    return res.status(404).json({ message: "Producto no encontrado" });
  }

  res.json(product);
};

export const createProduct = async (req, res) => {
  const { title, price, category } = req.body ?? {};

  if (
    typeof title !== "string" ||
    !title.trim() ||
    typeof price !== "number" ||
    !Number.isFinite(price) ||
    price <= 0 ||
    typeof category !== "string" ||
    !category.trim()
  ) {
    return res.status(400).json({
      message: "Se requieren title, price positivo y category",
    });
  }

  const product = await addProduct({
    title: title.trim(),
    price,
    category: category.trim(),
  });

  res.status(201).json(product);
};

export const updateProduct = async (req, res) => {
  const { title, price, category } = req.body ?? {};

  if (
    typeof title !== "string" ||
    !title.trim() ||
    typeof price !== "number" ||
    !Number.isFinite(price) ||
    price <= 0 ||
    typeof category !== "string" ||
    !category.trim()
  ) {
    return res.status(400).json({
      message: "Se requieren title, price positivo y category",
    });
  }

  const product = await saveProduct(req.params.id, {
    title: title.trim(),
    price,
    category: category.trim(),
  });

  if (!product) {
    return res.status(404).json({ message: "Producto no encontrado" });
  }

  res.status(200).json(product);
};


export const deleteProduct = async (req, res) => {
  const deleted = await removeProduct(req.params.id);

  if (!deleted) {
    return res.status(404).json({ message: "Producto no encontrado" });
  }

  res.status(204).send();
};