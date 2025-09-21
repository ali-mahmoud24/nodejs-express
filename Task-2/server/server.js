const express = require('express');
const app = express();

const apiRouter = require('./routes');
const globalErrorHandler = require('./middlewares/errorMiddleware');

// parse request body
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Register all routes
app.use('/', apiRouter);

// Global error handling middleware
app.use(globalErrorHandler);

const PORT = process.env.PORT || 7000;

app.listen(PORT, () => {
  console.log(`Server listening at http://localhost:${PORT}`);
});
