import express from "express";
import { protect, admin } from '../middleware/auth.middleware.js';
import { getProducts, createProduct, getProductById, updateProduct, deleteProduct } from '../controllers/product.controller.js';
import multer from 'multer';

// const upload = multer({ dest: 'uploads/' }); 
const upload = multer({ storage: multer.memoryStorage() });

const router = express.Router();

router.get('/', getProducts);
router.post('/', protect, admin, upload.single('image'), createProduct);
router.get('/:id', getProductById);
router.put('/:id', protect, admin, upload.single('image'), updateProduct);
router.delete('/:id', protect, admin, deleteProduct);

export default router;