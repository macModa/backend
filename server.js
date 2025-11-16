require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/database');

const authRoutes = require('./routes/auth');
const habitRoutes = require('./routes/habits');
const progressRoutes = require('./routes/progress');
const statsRoutes = require('./routes/stats');

const app = express();
const PORT = process.env.PORT || 5000;

connectDB();

app.use(cors());
app.use(express.json());

app.use('/auth', authRoutes);
app.use('/habits', habitRoutes);
app.use('/progress', progressRoutes);
app.use('/stats', statsRoutes);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});