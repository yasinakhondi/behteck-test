import multer from 'multer';

const upload = multer({
  storage: multer.memoryStorage(),

  limits: {
    fileSize: 10 * 1024 * 1024,
  },

  fileFilter: (req, file, cb) => {
    if (!file) {
      return cb(new Error('Excel file is required'));
    }

    const allowedTypes = [
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      'application/vnd.ms-excel',
    ];

    if (!allowedTypes.includes(file.mimetype)) {
      return cb(new Error('Only Excel files (.xlsx, .xls) are allowed'));
    }

    cb(null, true);
  },
});

export default upload;
