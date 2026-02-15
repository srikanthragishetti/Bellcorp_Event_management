const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Event = require("./models/Event");

dotenv.config();

const seedEvents = [
  {
    title: "React Workshop",
    description: "Learn advanced React concepts including hooks, context API, and performance optimization. Perfect for intermediate JavaScript developers.",
    date: new Date("2026-02-20T10:00:00"),
    location: "Tech Hub, San Francisco",
    category: "Workshop",
    tags: ["React", "JavaScript", "Frontend", "Web Development"],
    organizer: "Tech Academy",
    capacity: 30
  },
  {
    title: "Web Development Meetup",
    description: "Monthly meetup for web developers to network and share their latest projects. Great opportunity to connect with the community.",
    date: new Date("2026-02-25T18:00:00"),
    location: "Innovation Center, NYC",
    category: "Meetup",
    tags: ["Networking", "Web Development", "Community"],
    organizer: "Dev Community",
    capacity: 50
  },
  {
    title: "JavaScript Masterclass",
    description: "Deep dive into modern JavaScript ES6+, async/await, and best practices. Ideal for developers wanting to master JavaScript.",
    date: new Date("2026-03-01T09:00:00"),
    location: "Online",
    category: "Course",
    tags: ["JavaScript", "ES6", "Programming", "Online"],
    organizer: "Code Academy",
    capacity: 100
  },
  {
    title: "NodeJS Backend Development",
    description: "Build scalable backend applications using Node.js and Express framework. Learn best practices for production-ready applications.",
    date: new Date("2026-03-05T14:00:00"),
    location: "Tech Hub, Austin",
    category: "Workshop",
    tags: ["Node.js", "Backend", "Express", "Server-Side"],
    organizer: "Backend Masters",
    capacity: 25
  },
  {
    title: "Database Design & SQL",
    description: "Learn database design patterns, normalization, and advanced SQL queries. Essential skills for backend developers.",
    date: new Date("2026-03-10T10:00:00"),
    location: "Online",
    category: "Tutorial",
    tags: ["Database", "SQL", "Data Management", "Online"],
    organizer: "Data Academy",
    capacity: 40
  },
  {
    title: "Vue.js Fundamentals",
    description: "Introduction to Vue.js framework. Learn components, routing, and state management with Vuex.",
    date: new Date("2026-03-12T16:00:00"),
    location: "Tech Hub, Boston",
    category: "Workshop",
    tags: ["Vue.js", "Frontend", "JavaScript", "Framework"],
    organizer: "Web Dev Pro",
    capacity: 35
  },
  {
    title: "Python Data Science",
    description: "Explore data science with Python. Learn numpy, pandas, and matplotlib for data visualization.",
    date: new Date("2026-03-15T13:00:00"),
    location: "Online",
    category: "Course",
    tags: ["Python", "Data Science", "Machine Learning", "Analytics"],
    organizer: "AI Academy",
    capacity: 60
  },
  {
    title: "AWS Cloud Architecture",
    description: "Design and deploy applications on AWS. Learn about EC2, S3, RDS, and Lambda services.",
    date: new Date("2026-03-20T11:00:00"),
    location: "Tech Hub, Seattle",
    category: "Workshop",
    tags: ["AWS", "Cloud", "DevOps", "Infrastructure"],
    organizer: "Cloud Experts",
    capacity: 45
  },
  {
    title: "Mobile Development with React Native",
    description: "Build cross-platform mobile apps using React Native. Learn to deploy to iOS and Android.",
    date: new Date("2026-03-22T09:30:00"),
    location: "Online",
    category: "Workshop",
    tags: ["React Native", "Mobile", "Cross-Platform", "JavaScript"],
    organizer: "Mobile Masters",
    capacity: 40
  },
  {
    title: "GraphQL API Development",
    description: "Learn GraphQL fundamentals and build efficient APIs. Compare with REST and understand when to use GraphQL.",
    date: new Date("2026-03-25T14:30:00"),
    location: "Tech Hub, Denver",
    category: "Tutorial",
    tags: ["GraphQL", "API", "Backend", "Web Development"],
    organizer: "API Developers",
    capacity: 30
  },
  {
    title: "DevOps and Docker",
    description: "Containerize your applications with Docker. Learn Docker, Docker Compose, and Kubernetes basics.",
    date: new Date("2026-04-01T10:00:00"),
    location: "Online",
    category: "Course",
    tags: ["Docker", "DevOps", "Containers", "Kubernetes"],
    organizer: "DevOps Academy",
    capacity: 55
  },
  {
    title: "Angular Advanced Techniques",
    description: "Master advanced Angular patterns. Learn dependency injection, RxJS, and performance optimization.",
    date: new Date("2026-04-05T15:00:00"),
    location: "Tech Hub, Los Angeles",
    category: "Workshop",
    tags: ["Angular", "Frontend", "TypeScript", "Web Framework"],
    organizer: "Angular Experts",
    capacity: 28
  }
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Connected");

    // Clear existing events
    await Event.deleteMany({});
    console.log("Cleared existing events");

    // Insert seed events
    const createdEvents = await Event.insertMany(seedEvents);
    console.log(`✓ ${createdEvents.length} sample events created successfully!`);

    console.log("\nSample Events:");
    createdEvents.forEach((event, index) => {
      console.log(`${index + 1}. ${event.title} (${event.category}) - ${event.capacity} seats`);
    });

    process.exit(0);
  } catch (error) {
    console.error("✗ Seeding failed:", error.message);
    process.exit(1);
  }
}

seed();
