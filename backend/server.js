const path = require('path');
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

const authRoutes = require('./routes/authRoutes');
const petRoutes = require('./routes/petRoutes');

const app = express();
const PORT = 5000;


connectDB();


app.use(express.json({ limit: '50mb' }));


app.use(cors());


app.use(express.static(path.join(__dirname, '../frontend')));


app.use('/api/auth', authRoutes);
app.use('/api/pets', petRoutes);
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));


app.get('/api/test', (req, res) => {
  res.json({ message: 'Server is running successfully' });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
