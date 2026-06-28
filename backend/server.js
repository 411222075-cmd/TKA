const express = require('express');
const cors = require('cors');
const db = require('./config/db');
const path = require('path');

const app = express();

const authRoutes = require('./routes/authRoutes');

// middleware
app.use(cors());
app.use(express.json());

// FIX PATH ABSOLUTE (INI PENTING)
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// HANDLE ERROR MYSQL
db.on('error', (err) => {
  console.log('MySQL Error:', err);
});

// routes
app.use('/api', authRoutes);

// test route
app.get('/', (req, res) => {
  res.send('Server TKA berjalan');
});

// jalankan server
app.listen(5000, () => {
  console.log('Server jalan di http://localhost:5000');
});