require("dotenv").config();
const express = require("express");
const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const productRoutes = require("./routes/productRoutes");

const app = express();

// middleware untuk parse JSON
app.use(express.json());

// koneksi ke MongoDB
connectDB();

// routes
app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);

// error handler global (opsional, menangkap error dari route)
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ msg: err.message });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
