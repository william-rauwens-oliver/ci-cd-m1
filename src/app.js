import express from 'express';

const app = express();

app.get('/', (req, res) => {
  res.json({
    message: 'Projet CI/CD M1',
    environment: process.env.NODE_ENV || 'development',
  });
});

export default app;
