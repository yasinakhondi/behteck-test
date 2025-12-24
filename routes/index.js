import express from 'express';
import upload from '../utils/multer-xlsx-setup.js';
import { importExcelController } from '../controllers/importExcelData.controller.js';
import { importRateLimiter } from '../middleware/rateLimiter.js';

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

export default router;
