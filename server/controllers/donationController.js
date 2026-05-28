const Donation =
require("../models/Donation");

// ADD DONATION

exports.addDonation =
async (req, res) => {

  try {

    const donation =
      await Donation.create(req.body);

    res.status(201).json(donation);

  }

  catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};

// GET DONATIONS

exports.getDonations =
async (req, res) => {

  try {

    const donations =
      await Donation.find()
      .sort({ createdAt: -1 });

    res.json(donations);

  }

  catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};

// UPDATE DONATION

exports.updateDonation =
async (req, res) => {

  try {

    const updated =
      await Donation.findByIdAndUpdate(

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

// DELETE DONATION

exports.deleteDonation =
async (req, res) => {

  try {

    await Donation.findByIdAndDelete(
      req.params.id
    );

    res.json({
      message: "Donation Deleted"
    });

  }

  catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};