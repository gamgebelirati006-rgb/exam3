const express = require('express');
const app = express();
require('dotenv').config();
const { sequelize } = require('./utils/db');

// Middlewares
app.use(express.json());

// Routes
const parfumeRouter = require('./routes/perfume.routes');
const userRouter = require('./routes/user.routes');

app.use('/v1/products', parfumeRouter);
app.use('/v1/users', userRouter);

// DB sync
sequelize
  .sync({ alter: true }) // create/update tables automatically
  .then(() => console.log('DB synced'))
  .catch(err => console.error('DB sync error:', err));

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));