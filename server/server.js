require("dotenv").config();

const express = require("express");
const cors = require("cors");

const connectDB =
require("./config/db");

const app = express();


// DB CONNECT

connectDB();


// MIDDLEWARE

app.use(cors());

app.use(express.json());


// ================= ROUTES =================

// AUTH

app.use(
  "/api/auth",
  require("./routes/authRoutes")
);

// PRODUCTS

app.use(
  "/api/products",
  require("./routes/productRoutes")
);

// ORDERS

app.use(
  "/api/orders",
  require("./routes/orderRoutes")
);

// APPOINTMENTS

app.use(
  "/api/appointments",
  require("./routes/appointmentRoutes")
);

// DONATIONS

app.use(
  "/api/donations",
  require("./routes/donationRoutes")
);

// CATEGORY

app.use(
  "/api/categories",
  require("./routes/categoryRoutes")
);


// TEST ROUTE

app.get("/", (req, res) => {

  res.send(
    "PetKart API Running 🐾"
  );

});


// SERVER START

const PORT =
process.env.PORT || 5000;

app.listen(PORT, () => {

  console.log(
    `Server running on ${PORT}`
  );

});