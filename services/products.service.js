const products = [
  { id: "1", title: "Producto de prueba", price: 10, category: "prueba" },
];

export const getAllProducts = () => products;

export const getProductById = (id) =>
  products.find((product) => product.id === id) ?? null;

export const addProduct = (productData) => {
  const newProduct = {
    id: String(Date.now()),
    ...productData,
  };

  products.push(newProduct);
  return newProduct;
};

export const removeProduct = (id) => {
  const index = products.findIndex((product) => product.id === id);

  if (index === -1) return false;

  products.splice(index, 1);
  return true;
};