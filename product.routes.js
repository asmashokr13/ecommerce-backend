import express from "express";

import {addProduct,getProducts,getSingleProduct,updateProduct,deleteProduct}from "./product.controller.js";

import { verifyToken } from "../../middleware/verifyToken.js";
export const productRoutes = express.Router();
productRoutes.use(express.json());
productRoutes.post("/products", verifyToken, addProduct);
productRoutes.get("/products", getProducts);
productRoutes.get("/products/:id", getSingleProduct);
productRoutes.put("/products/:id", verifyToken, updateProduct);
productRoutes.delete("/products/:id", verifyToken, deleteProduct);