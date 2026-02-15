const express = require("express");
const Event = require("../models/Event");

const router = express.Router();

// Get all events with filters and pagination
router.get("/", async (req, res) => {
  try {
    const { search, category, location, page = 1, limit = 10, sortBy = "date" } = req.query;
    let query = {};

    if (search) query.title = { $regex: search, $options: "i" };
    if (category) query.category = category;
    if (location) query.location = { $regex: location, $options: "i" };

    const pageNum = parseInt(page) || 1;
    const limitNum = parseInt(limit) || 10;
    const skip = (pageNum - 1) * limitNum;

    // Build sort object
    let sortObj = {};
    if (sortBy === "date") sortObj.date = 1;
    else if (sortBy === "newest") sortObj.createdAt = -1;
    else if (sortBy === "popular") sortObj.registeredUsers = -1;

    const total = await Event.countDocuments(query);
    const events = await Event.find(query)
      .populate("registeredUsers", "name email")
      .sort(sortObj)
      .skip(skip)
      .limit(limitNum);

    res.json({
      events,
      pagination: {
        total,
        page: pageNum,
        limit: limitNum,
        pages: Math.ceil(total / limitNum)
      }
    });
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch events", error: error.message });
  }
});

//Get single event by ID
router.get("/:id", async (req, res) => {
  try {
    const event = await Event.findById(req.params.id).populate("registeredUsers", "name email");
    if (!event) {
      return res.status(404).json({ message: "Event not found" });
    }
    res.json(event);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch event", error: error.message });
  }
});

// Create new event (for testing)
router.post("/", async (req, res) => {
  try {
    const { title, description, date, location, category, organizer, capacity, tags, image } = req.body;
    
    if (!title || !description || !date || !location || !organizer || !capacity) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const event = await Event.create({
      title,
      description,
      date,
      location,
      category: category || "General",
      tags: tags || [],
      organizer,
      capacity,
      image
    });

    res.status(201).json(event);
  } catch (error) {
    res.status(500).json({ message: "Failed to create event", error: error.message });
  }
});

// Delete event
router.delete("/:id", async (req, res) => {
  try {
    const event = await Event.findByIdAndDelete(req.params.id);
    if (!event) {
      return res.status(404).json({ message: "Event not found" });
    }
    res.json({ message: "Event deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete event", error: error.message });
  }
});

//Get event categories
router.get("/categories/all", async (req, res) => {
  try {
    const categories = await Event.distinct("category");
    res.json(categories);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch categories", error: error.message });
  }
});

// Get event locations
router.get("/locations/all", async (req, res) => {
  try {
    const locations = await Event.distinct("location");
    res.json(locations);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch locations", error: error.message });
  }
});

module.exports = router;
