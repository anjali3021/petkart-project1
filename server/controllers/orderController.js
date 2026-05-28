const Order = require("../models/Order");

// PLACE ORDER

exports.placeOrder = async (req, res) => {

  try {

    const order =
      await Order.create(req.body);

    res.status(201).json(order);

  }

  catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};

// GET ALL ORDERS

exports.getOrders = async (req, res) => {

  try {

    const orders =
      await Order.find()
      .sort({ createdAt: -1 });

    res.json(orders);

  }

  catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};

// UPDATE ORDER

exports.updateOrder =
async (req, res) => {

  try {

    const updated =
      await Order.findByIdAndUpdate(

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

// DELETE ORDER

exports.deleteOrder =
async (req, res) => {

  try {

    await Order.findByIdAndDelete(
      req.params.id
    );

    res.json({
      message: "Order Deleted"
    });

  }

  catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};