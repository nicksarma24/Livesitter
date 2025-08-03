const express = require("express");
const { MongoClient, ObjectId } = require("mongodb");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const client = new MongoClient("mongodb://localhost:27017");
let db;

// Function to initialize database
async function initializeDB() {
  try {
    await client.connect();
    db = client.db("jobtracker");
    console.log("✅ MongoDB connected successfully");
    
    // Initialize with sample data if collection is empty
    const count = await db.collection("jobs").countDocuments();
    if (count === 0) {
      const sampleJobs = [
        {
          role: "Frontend Developer",
          status: "Applied",
          history: [
            { status: "Applied", timestamp: new Date() }
          ]
        },
        {
          role: "Backend Developer", 
          status: "Reviewed",
          history: [
            { status: "Applied", timestamp: new Date(Date.now() - 86400000) },
            { status: "Reviewed", timestamp: new Date() }
          ]
        },
        {
          role: "Full Stack Developer",
          status: "Arrived",
          history: [
            { status: "Applied", timestamp: new Date(Date.now() - 172800000) },
            { status: "Reviewed", timestamp: new Date(Date.now() - 86400000) },
            { status: "Arrived", timestamp: new Date() }
          ]
        }
      ];
      
      await db.collection("jobs").insertMany(sampleJobs);
      console.log("✅ Sample data initialized");
    }
  } catch (error) {
    console.error("❌ MongoDB connection failed:", error.message);
    console.log("💡 Please make sure MongoDB is running on localhost:27017");
    console.log("💡 You can install MongoDB from: https://www.mongodb.com/try/download/community");
    console.log("💡 Or use Docker: docker run -d -p 27017:27017 --name mongodb mongo:latest");
    process.exit(1);
  }
}

// API Routes
app.get("/jobs", async (req, res) => {
  try {
    const jobs = await db.collection("jobs").find().toArray();
    res.send(jobs);
  } catch (error) {
    res.status(500).send("Error fetching jobs");
  }
});

app.post("/jobs", async (req, res) => {
  try {
    const { role } = req.body;
    const newJob = {
      role,
      status: "Applied",
      history: [{ status: "Applied", timestamp: new Date() }]
    };
    const result = await db.collection("jobs").insertOne(newJob);
    res.status(201).send(result);
  } catch (error) {
    res.status(500).send("Error creating job");
  }
});

app.post("/jobs/:id/status", async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const job = await db.collection("jobs").findOne({ _id: new ObjectId(id) });
    if (!job) return res.status(404).send("Job not found");

    await db.collection("jobs").updateOne(
      { _id: new ObjectId(id) },
      {
        $set: { status },
        $push: { history: { status, timestamp: new Date() } }
      }
    );
    res.send("Status updated");
  } catch (error) {
    res.status(500).send("Error updating job status");
  }
});

// Health check endpoint
app.get("/health", (req, res) => {
  res.send({ status: "OK", message: "Server is running" });
});

// Start server
async function startServer() {
  await initializeDB();
  
  app.listen(3001, () => {
    console.log("🚀 Server running on http://localhost:3001");
    console.log("📊 Health check: http://localhost:3001/health");
    console.log("📋 Jobs API: http://localhost:3001/jobs");
  });
}

startServer().catch(console.error); 