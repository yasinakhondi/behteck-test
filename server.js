import 'dotenv/config';
import express from 'express';

import connectDB from './config/database.js';
import indexRoutes from './routes/index.js';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'hiiii behteckk tesssst',
    message: 'Server is running',
    timestamp: new Date().toISOString(),
  });
});

app.use('/api', indexRoutes);

app.use((req, res) => {
  res.status(404).json({
    error: 'Not Found',
    message: `Route ${req.originalUrl} not found`,
  });
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({
    error: err.message || 'Internal Server Error',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  });
});

const initServer = async () => {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(
        `*************Server is running on port ${PORT} *************`
      );
    });
  } catch (err) {
    console.error(
      'Failed to start server (mooooongooDB connection error):',
      err
    );
    process.exit(1);
  }
};

initServer();

export default app;
