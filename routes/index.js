import express from 'express';
import upload from '../utils/multer-xlsx-setup.js';
import { importExcelController } from '../controllers/importExcelData.controller.js';
import { importRateLimiter } from '../middleware/rateLimiter.js';
import { validateProductQuery } from '../validators/validation.js';
import { getProducts } from '../controllers/productController.js';

const router = express.Router();

router.post(
  '/import',
  importRateLimiter,
  upload.single('file'),
  async (req, res, next) => {
    try {
      const results = await importExcelController({ file: req.file });
      return res.status(results.status).json(results);
    } catch (error) {
      next(error);
    }
  }
);

router.get(
  '/products',
  importRateLimiter,
  validateProductQuery,
  async (req, res, next) => {
    try {
      const results = await getProducts(req, res);
      return res.status(results.status).json(results);
    } catch (error) {
      next(error);
    }
  }
);

export default router;

