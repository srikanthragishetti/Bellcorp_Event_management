const express = require("express");
const protect = require("../middleware/protect");
const Event = require("../models/Event");
const Registration = require("../models/Registration");
const User = require("../models/User");

const router = express.Router();

// Register user for event
router.post("/:eventId", protect, async (req, res) => {
  try {
    const event = await Event.findById(req.params.eventId);

    if (!event) return res.status(404).json({ message: "Event not found" });

    const already = await Registration.findOne({
      userId: req.user._id,
      eventId: event._id
    });

    if (already)
      return res.status(400).json({ message: "Already registered" });

    if (event.registeredUsers.length >= event.capacity)
      return res.status(400).json({ message: "Event Full" });

    await Registration.create({
      userId: req.user._id,
      eventId: event._id
    });

    event.registeredUsers.push(req.user._id);
    await event.save();

    res.json({ message: "User is registered", event });
  } catch (error) {
    res.status(500).json({ message: "Registration failed", error: error.message });
  }
});

// Cancel registration
router.delete("/:eventId", protect, async (req, res) => {
  try {
    const event = await Event.findById(req.params.eventId);

    if (!event) return res.status(404).json({ message: "Event not found" });

    const registration = await Registration.findOneAndDelete({
      userId: req.user._id,
      eventId: event._id
    });

    if (!registration)
      return res.status(400).json({ message: "Not registered for this event" });

    // Remove user from event's registered users
    event.registeredUsers = event.registeredUsers.filter(
      id => id.toString() !== req.user._id.toString()
    );
    await event.save();

    res.json({ message: "Registration cancelled successfully" });
  } catch (error) {
    res.status(500).json({ message: "Cancellation failed", error: error.message });
  }
});

// Get user's registrations
router.get("/my", protect, async (req, res) => {
  try {
    const registrations = await Registration.find({ userId: req.user._id })
      .populate("eventId");
    
    // Map eventId to name for frontend compatibility
    const eventsWithName = registrations.map(reg => ({
      ...reg.toObject(),
      name: reg.eventId?.title
    }));

    res.json(eventsWithName);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch registrations", error: error.message });
  }
});

// Check if user is registered for an event
router.get("/check/:eventId", protect, async (req, res) => {
  try {
    const registration = await Registration.findOne({
      userId: req.user._id,
      eventId: req.params.eventId
    });

    res.json({ isRegistered: !!registration });
  } catch (error) {
    res.status(500).json({ message: "Failed to check registration", error: error.message });
  }
});

module.exports = router;
