import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import path from "path";
import { fileURLToPath } from "url";

// Fix __dirname in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config();

const app = express();

// Middleware
app.use(express.json());

// Enable CORS for frontend with preflight handling
app.use(cors({
  origin: process.env.CLIENT_URL || "http://localhost:5173",
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));

// Respond to all OPTIONS preflight requests
app.options("*", cors());

// MongoDB connection
mongoose.connect(process.env.MONGO_URI || "mongodb://localhost:27017/udaan")
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

// Schemas & Models
const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
  userType: { type: String, enum: ["athlete", "coach"] },
});
const User = mongoose.model("User", userSchema);

const coachSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  name: String,
  age: Number,
  experience: Number,
  athletesTrained: Number,
  successRate: String,
  coachingStyle: String,
  contactInfo: String,
  philosophy: String,
  certifications: [String],
  specialization: [String],
  achievements: [String],
});
const Coach = mongoose.model("Coach", coachSchema);

const athleteSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  name: String,
  age: Number,
  weight: String,
  sport: String,
  tournaments: [String],
  resources: [String],
  nutrition: [String],
  training: [String],
});
const Athlete = mongoose.model("Athlete", athleteSchema);

const mentorshipRequestSchema = new mongoose.Schema({
  athleteId: { type: mongoose.Schema.Types.ObjectId, ref: "Athlete" },
  coachId: { type: mongoose.Schema.Types.ObjectId, ref: "Coach" },
  message: String,
  status: { type: String, enum: ["pending", "accepted", "rejected"], default: "pending" },
  createdAt: { type: Date, default: Date.now },
});
const MentorshipRequest = mongoose.model("MentorshipRequest", mentorshipRequestSchema);

// JWT helper
const generateToken = (id, userType) =>
  jwt.sign({ id, userType }, process.env.JWT_SECRET || "secret123", { expiresIn: "7d" });

// Routes
app.get("/", (req, res) => res.send("Backend is running!"));

// Register
app.post("/register", async (req, res) => {
  try {
    const { name, email, password, userType } = req.body;
    if (!name || !email || !password || !userType) {
      return res.status(400).json({ message: "All fields required" });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ message: "User already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = await new User({ name, email, password: hashedPassword, userType }).save();

    res.json({
      message: "Registered successfully!",
      token: generateToken(newUser._id, newUser.userType),
      userId: newUser._id,
      userType: newUser.userType,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Login
app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "User not found" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

    res.json({
      message: "Logged in successfully!",
      token: generateToken(user._id, user.userType),
      userId: user._id,
      userType: user.userType,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Save Athlete profile
app.post("/api/athlete-profile", async (req, res) => {
  try {
    const { userId, ...profile } = req.body;
    let athlete = await Athlete.findOneAndUpdate({ userId }, profile, { new: true, upsert: true });
    res.json({ message: "Athlete profile saved successfully!", athlete });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Save Coach profile
app.post("/api/coach-profile", async (req, res) => {
  try {
    const { userId, ...profile } = req.body;
    let coach = await Coach.findOneAndUpdate({ userId }, profile, { new: true, upsert: true });
    res.json({ message: "Coach profile saved successfully!", coach });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get coaches
app.get("/api/coaches", async (req, res) => {
  try {
    const coaches = await Coach.find().populate("userId", "name email");
    res.json(coaches);
  } catch {
    res.status(200).json([]); // fallback
  }
});

// Mentorship request
app.post("/api/mentorship", async (req, res) => {
  try {
    const { athleteId, coachId, message } = req.body;
    const exists = await MentorshipRequest.findOne({ athleteId, coachId, status: "pending" });
    if (exists) return res.status(400).json({ message: "Request already sent" });

    const request = await new MentorshipRequest({ athleteId, coachId, message }).save();
    res.status(201).json(request);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Serve frontend build (React)
if (process.env.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "../my-app/dist")));
  app.get("*", (req, res) =>
    res.sendFile(path.resolve(__dirname, "../my-app/dist/index.html"))
  );
}

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
