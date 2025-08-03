
const express = require("express");
const { MongoClient, ObjectId } = require("mongodb");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const client = new MongoClient("mongodb://localhost:27017");
let db;

client.connect().then(() => {
  db = client.db("jobtracker");
  console.log("DB connected");
  
  // Initialize with sample data if collection is empty
  db.collection("jobs").countDocuments().then((count) => {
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
      
      db.collection("jobs").insertMany(sampleJobs).then(() => {
        console.log("Sample data initialized");
      });
    }
  });
});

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

app.listen(3001, () => console.log("Server running on port 3001"));
