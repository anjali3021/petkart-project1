const User = require("../models/User");
const jwt = require("jsonwebtoken");


// GENERATE TOKEN

const generateToken = (id) => {

  return jwt.sign(

    { id },

    process.env.JWT_SECRET,

    {
      expiresIn: "30d"
    }

  );

};


// ==========================
// REGISTER
// ==========================

exports.register = async (req, res) => {

  try {

    const {

      name,
      email,
      password

    } = req.body;

    // CHECK USER

    const userExists =
      await User.findOne({ email });

    if (userExists) {

      return res.status(400).json({
        message: "User already exists"
      });

    }

    // CREATE USER

    const user =
      await User.create({

        name,
        email,
        password

      });

    res.status(201).json({

      _id: user._id,
      name: user.name,
      email: user.email,
      isAdmin: user.isAdmin,

      token:
        generateToken(user._id)

    });

  }

  catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};


// ==========================
// LOGIN
// ==========================

exports.login = async (req, res) => {

  try {

    const {

      email,
      password

    } = req.body;

    // FIND USER

    const user =
      await User.findOne({ email });

    // MATCH PASSWORD

    if (
      user &&
      await user.matchPassword(password)
    ) {

      res.json({

        _id: user._id,
        name: user.name,
        email: user.email,
        isAdmin: user.isAdmin,

        token:
          generateToken(user._id)

      });

    }

    else {

      res.status(401).json({
        message: "Invalid email or password"
      });

    }

  }

  catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};


// ==========================
// GET PROFILE
// ==========================

exports.getProfile = async (req, res) => {

  try {

    const user =
      await User.findById(req.user.id)
      .select("-password");

    res.json(user);

  }

  catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};


// ==========================
// GET ALL USERS (ADMIN)
// ==========================

exports.getAllUsers = async (req, res) => {

  try {

    const users =
      await User.find()
      .select("-password");

    res.json(users);

  }

  catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};


// ==========================
// UPDATE USER
// ==========================

exports.updateUser = async (req, res) => {

  try {

    const user =
      await User.findById(req.params.id);

    if (!user) {

      return res.status(404).json({
        message: "User not found"
      });

    }

    user.name =
      req.body.name || user.name;

    user.email =
      req.body.email || user.email;

    user.isAdmin =
      req.body.isAdmin ?? user.isAdmin;

    const updatedUser =
      await user.save();

    res.json(updatedUser);

  }

  catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};


// ==========================
// DELETE USER
// ==========================

exports.deleteUser = async (req, res) => {

  try {

    const user =
      await User.findById(req.params.id);

    if (!user) {

      return res.status(404).json({
        message: "User not found"
      });

    }

    await user.deleteOne();

    res.json({
      message: "User deleted"
    });

  }

  catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};