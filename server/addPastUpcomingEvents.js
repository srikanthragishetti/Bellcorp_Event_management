const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Event = require("./models/Event");

dotenv.config();

// Create 3 past events and 3 upcoming events relative to 2026-02-14
const events = [
  // Past events
  {
    title: "Frontend Year-in-Review 2025",
    description: "A retrospective of frontend technologies and trends from 2025.",
    date: new Date("2025-12-10T10:00:00"),
    location: "Online",
    category: "Meetup",
    tags: ["Frontend", "Retrospective"],
    organizer: "Web Community",
    capacity: 120
  },
  {
    title: "Intro to Docker - Jan Session",
    description: "Hands-on intro to Docker and container basics.",
    date: new Date("2026-01-15T14:00:00"),
    location: "Tech Hub, Boston",
    category: "Workshop",
    tags: ["Docker", "DevOps"],
    organizer: "DevOps Academy",
    capacity: 40
  },
  {
    title: "Hackathon: Build for Good",
    description: "One-day hackathon focused on social good projects.",
    date: new Date("2026-02-01T09:00:00"),
    location: "Innovation Center, NYC",
    category: "Hackathon",
    tags: ["Hackathon", "Community"],
    organizer: "Hack for Good",
    capacity: 200
  },

  // Upcoming events
  {
    title: "Progressive Web Apps Workshop",
    description: "Build fast, reliable PWAs and learn service workers in depth.",
    date: new Date("2026-03-10T11:00:00"),
    location: "Tech Hub, Austin",
    category: "Workshop",
    tags: ["PWA", "Frontend", "Performance"],
    organizer: "Web Performance Inc",
    capacity: 50
  },
  {
    title: "Data Engineering Bootcamp",
    description: "A multi-day bootcamp covering ETL, streaming, and data pipelines.",
    date: new Date("2026-04-08T09:30:00"),
    location: "Online",
    category: "Course",
    tags: ["Data", "ETL", "Pipelines"],
    organizer: "DataWorks",
    capacity: 80
  },
  {
    title: "Serverless Architectures",
    description: "Learn to design and deploy serverless apps on major cloud providers.",
    date: new Date("2026-05-20T13:00:00"),
    location: "Tech Hub, Seattle",
    category: "Tutorial",
    tags: ["Serverless", "Cloud", "Architecture"],
    organizer: "Cloud Experts",
    capacity: 60
  }
];

async function add() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Connected");

    const created = await Event.insertMany(events);
    console.log(`✓ ${created.length} events created (past + upcoming)`);
    created.forEach((e, i) => console.log(`${i + 1}. ${e.title} - ${e.date.toISOString().slice(0,10)} - ${e.capacity} seats`));

    const total = await Event.countDocuments();
    console.log(`Total events in DB: ${total}`);

    process.exit(0);
  } catch (err) {
    console.error("Failed to add events:", err.message);
    process.exit(1);
  }
}

add();
