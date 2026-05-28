const express = require("express");

const router = express.Router();

const Donation =
require("../models/Donation");


// =======================
// ADD DONATION
// =======================

router.post("/", async (req, res) => {

  try {

    const donation =
      new Donation(req.body);

    await donation.save();

    res.status(201).json(donation);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

});


// =======================
// GET ALL DONATIONS
// =======================

router.get("/", async (req, res) => {

  try {

    const donations =
      await Donation.find()
      .sort({ createdAt: -1 });

    res.json(donations);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

});


// =======================
// UPDATE DONATION
// =======================

router.put("/:id", async (req, res) => {

  try {

    const updated =
      await Donation.findByIdAndUpdate(

        req.params.id,

        req.body,

        { new: true }

      );

    res.json(updated);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

});


// =======================
// DELETE DONATION
// =======================

router.delete("/:id", async (req, res) => {

  try {

    await Donation.findByIdAndDelete(
      req.params.id
    );

    res.json({
      message: "Donation Deleted"
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

});

module.exports = router;