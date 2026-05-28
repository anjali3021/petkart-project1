const Appointment = require('../models/Appointment');

// create appointment
exports.createAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.create(req.body);
    res.json({ message: "Appointment booked successfully ✅", appointment });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// get all appointments (admin use)
exports.getAppointments = async (req, res) => {
  const data = await Appointment.find();
  res.json(data);
};