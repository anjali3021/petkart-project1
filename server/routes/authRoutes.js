const express = require("express");

const router = express.Router();

const {

  register,
  login,
  getProfile,
  getAllUsers,
  updateUser,
  deleteUser

} = require("../controllers/authController");

const {

  protect,
  admin

} = require("../middleware/authMiddleware");


// ===============================
// AUTH ROUTES
// ===============================

// REGISTER

router.post(
  "/register",
  register
);

// LOGIN

router.post(
  "/login",
  login
);


// ===============================
// USER PROFILE
// ===============================

// GET LOGGED IN USER PROFILE

router.get(
  "/profile",
  protect,
  getProfile
);


// ===============================
// ADMIN ROUTES
// ===============================

// GET ALL USERS

router.get(
  "/users",
  protect,
  admin,
  getAllUsers
);

// UPDATE USER

router.put(
  "/users/:id",
  protect,
  admin,
  updateUser
);

// DELETE USER

router.delete(
  "/users/:id",
  protect,
  admin,
  deleteUser
);


module.exports = router;