const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  date: { type: Date, required: true },
  location: { type: String, required: true },
  category: { type: String, required: true },
  tags: [{ type: String }],
  organizer: { type: String, required: true },
  capacity: { type: Number, required: true },
  registeredUsers: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
  image: { type: String, default: null }
}, { timestamps: true });

// Virtual for available seats
eventSchema.virtual("availableSeats").get(function() {
  return this.capacity - this.registeredUsers.length;
});

module.exports = mongoose.model("Event", eventSchema);
