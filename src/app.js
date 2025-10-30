const express = require('express');
const path = require('path');
const app = express();
const pool = require('./config/db');
const mysql = require('mysql');

// Middleware phải đặt trước routes
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(express.static(path.join(__dirname, '..', 'public')));
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Routes
const thongbaoRoutes = require('./routes/thongbao');
app.use('/admin/thongbao', thongbaoRoutes);

const adminRoutes = require('./routes/admin');
app.use('/admin', adminRoutes);

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server chạy tại: http://localhost:${PORT}/admin/dashboard`);
});
