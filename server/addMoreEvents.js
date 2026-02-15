const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Event = require("./models/Event");

dotenv.config();

const moreEvents = [
  {
    title: "Blockchain for Developers",
    description: "Hands-on workshop covering blockchain fundamentals, smart contracts, and building a simple dApp.",
    date: new Date("2026-05-05T10:00:00"),
    location: "Tech Hub, San Francisco",
    category: "Workshop",
    tags: ["Blockchain", "Web3", "Smart Contracts"],
    organizer: "Blockchain Labs",
    capacity: 60
  },
  {
    title: "Accessibility in Web Development",
    description: "Learn accessibility fundamentals, ARIA, and practical techniques to make inclusive web applications.",
    date: new Date("2026-05-12T14:00:00"),
    location: "Online",
    category: "Course",
    tags: ["Accessibility", "A11y", "Frontend"],
    organizer: "Inclusive Web",
    capacity: 80
  },
  {
    title: "Kubernetes Hands-on Lab",
    description: "Practical Kubernetes workshop covering pods, deployments, services, and basic cluster management.",
    date: new Date("2026-05-20T09:30:00"),
    location: "Tech Hub, Seattle",
    category: "Workshop",
    tags: ["Kubernetes", "DevOps", "Containers"],
    organizer: "Cloud Experts",
    capacity: 40
  }
];

async function add() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Connected");

    const created = await Event.insertMany(moreEvents);
    console.log(`✓ ${created.length} additional events created!`);
    created.forEach((e, i) => console.log(`${i + 1}. ${e.title} (${e.category}) - ${e.capacity} seats`));

    console.log(`Total events now: ${await Event.countDocuments()}`);
    process.exit(0);
  } catch (err) {
    console.error("Failed to add events:", err.message);
    process.exit(1);
  }
}

add();
