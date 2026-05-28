const express =
require("express");

const router =
express.Router();

const Order =
require("../models/Order");


// =======================
// PLACE ORDER
// =======================

router.post(
  "/",
  async (req, res) => {

    try {

      const order =
        new Order(req.body);

      await order.save();

      res.status(201).json(order);

    }

    catch (error) {

      res.status(500).json({
        message: error.message
      });

    }

  }
);


// =======================
// GET ALL ORDERS
// =======================

router.get(
  "/",
  async (req, res) => {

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

  }
);


// =======================
// UPDATE ORDER STATUS
// =======================

router.put(
  "/:id",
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

  }
);


// =======================
// DELETE ORDER
// =======================

router.delete(
  "/:id",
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

  }
);

module.exports = router;