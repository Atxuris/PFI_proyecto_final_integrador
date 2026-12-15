import { Router } from "express";
import { authenticateToken } from "../middlewares/auth.middleware.js";
import {
    getProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct,
} from "../controllers/products.controller.js";

const router = Router();
router.use(authenticateToken);

router.get("/", getProducts);
router.get("/:id", getProductById);
router.post("/create", createProduct);
router.delete("/:id", deleteProduct);
router.put("/:id", updateProduct);

export default router;