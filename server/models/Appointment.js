const mongoose = require("mongoose");

const appointmentSchema = new mongoose.Schema({

  name: String,

  email: String,

  petType: String,

  problem: String,

  date: String,

  status: {
    type: String,
    default: "Pending"
  }

},
{
  timestamps: true
});

module.exports =
mongoose.model("Appointment", appointmentSchema);