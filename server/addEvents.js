const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Event = require("./models/Event");

dotenv.config();

const newEvents = [
  {
    title: "Web Design Trends 2026",
    description: "Explore the latest web design trends and best practices. Learn about modern UI/UX principles and create beautiful interfaces.",
    date: new Date("2026-04-10T13:00:00"),
    location: "Tech Hub, Chicago",
    category: "Workshop",
    tags: ["Design", "UI/UX", "Web Design", "Frontend"],
    organizer: "Design Masters",
    capacity: 35
  },
  {
    title: "TypeScript Advanced Patterns",
    description: "Master advanced TypeScript patterns including generics, decorators, and type manipulation. Perfect for professional developers.",
    date: new Date("2026-04-15T10:00:00"),
    location: "Online",
    category: "Course",
    tags: ["TypeScript", "JavaScript", "OOP", "Programming"],
    organizer: "Code Excellence",
    capacity: 50
  },
  {
    title: "API Security Best Practices",
    description: "Learn how to secure your APIs. Topics include authentication, authorization, rate limiting, and common vulnerabilities.",
    date: new Date("2026-04-18T15:30:00"),
    location: "Tech Hub, Miami",
    category: "Workshop",
    tags: ["Security", "API", "Backend", "DevOps"],
    organizer: "Security Experts",
    capacity: 40
  },
  {
    title: "Machine Learning Basics",
    description: "Introduction to machine learning. Learn about supervised and unsupervised learning, and build your first ML models with scikit-learn.",
    date: new Date("2026-04-22T09:00:00"),
    location: "Online",
    category: "Course",
    tags: ["Machine Learning", "Python", "AI", "Data Science"],
    organizer: "AI Academy",
    capacity: 75
  },
  {
    title: "CSS Mastery Workshop",
    description: "Go beyond basics with CSS. Learn Grid, Flexbox, animations, and modern CSS features for responsive design.",
    date: new Date("2026-04-25T14:00:00"),
    location: "Tech Hub, Portland",
    category: "Workshop",
    tags: ["CSS", "Web Design", "Frontend", "HTML"],
    organizer: "Web Dev Pro",
    capacity: 45
  }
];

async function addEvents() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Connected");

    const createdEvents = await Event.insertMany(newEvents);
    console.log(`✓ ${createdEvents.length} new events created successfully!`);

    console.log("\nNew Events Added:");
    createdEvents.forEach((event, index) => {
      console.log(`${index + 1}. ${event.title} (${event.category}) - ${event.capacity} seats`);
    });

    console.log(`\nTotal events in database: ${await Event.countDocuments()}`);

    process.exit(0);
  } catch (error) {
    console.error("✗ Failed to add events:", error.message);
    process.exit(1);
  }
}

addEvents();
