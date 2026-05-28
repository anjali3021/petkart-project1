const Product =
require("../models/Product");


// =======================
// GET PRODUCTS
// =======================

exports.getProducts =
async (req, res) => {

  try {

    const products =
      await Product.find()
      .sort({ createdAt: -1 });

    res.json(products);

  }

  catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};


// =======================
// ADD PRODUCT
// =======================

exports.addProduct =
async (req, res) => {

  try {

    const {
      name,
      price,
      image,
      category,
      description,
      stock
    } = req.body;

    const product =
      new Product({

        name,
        price,
        image,
        category,
        description,
        stock

      });

    await product.save();

    res.status(201).json(product);

  }

  catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};


// =======================
// UPDATE PRODUCT
// =======================

exports.updateProduct =
async (req, res) => {

  try {

    const updated =
      await Product.findByIdAndUpdate(

        req.params.id,

        req.body,

        { new: true }

      );

    res.json(updated);

  }

  catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};


// =======================
// DELETE PRODUCT
// =======================

exports.deleteProduct =
async (req, res) => {

  try {

    await Product.findByIdAndDelete(
      req.params.id
    );

    res.json({
      message: "Product Deleted"
    });

  }

  catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};