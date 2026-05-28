const express = require("express");

const router = express.Router();

const Appointment =
require("../models/Appointment");


// ==========================
// ADD APPOINTMENT
// ==========================

router.post("/", async (req, res) => {

  try {

    const appointment =
      new Appointment(req.body);

    await appointment.save();

    res.status(201).json(appointment);

  }

  catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

});


// ==========================
// GET ALL APPOINTMENTS
// ==========================

router.get("/", async (req, res) => {

  try {

    const appointments =
      await Appointment.find()
      .sort({ createdAt: -1 });

    res.json(appointments);

  }

  catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

});


// ==========================
// UPDATE STATUS
// ==========================

router.put("/:id", async (req, res) => {

  try {

    const updated =
      await Appointment.findByIdAndUpdate(

        req.params.id,

        {
          status: req.body.status
        },

        {
          new: true
        }

      );

    res.json(updated);

  }

  catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

});


// ==========================
// DELETE APPOINTMENT
// ==========================

router.delete("/:id", async (req, res) => {

  try {

    await Appointment.findByIdAndDelete(
      req.params.id
    );

    res.json({
      message: "Appointment Deleted"
    });

  }

  catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

});

module.exports = router;