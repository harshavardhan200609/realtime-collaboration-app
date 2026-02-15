const connectDB = require("./config/db");
const express = require("express");
const cors = require("cors");
const http = require("http");
const { Server } = require("socket.io");

// Import routes
const authRoutes = require("./routes/auth");
const boardRoutes = require("./routes/board");
const listRoutes = require("./routes/list");  // ADD THIS LINE
const taskRoutes = require("./routes/task");

require("dotenv").config();

const app = express();
const server = http.createServer(app);

// Connect MongoDB
connectDB();

// Socket.io setup
const io = new Server(server, {
    cors: {
        origin: "*",
        methods: ["GET", "POST"]
    }
});
// make io accessible globally
app.set("io", io);


// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/boards", boardRoutes);
app.use("/api/lists", listRoutes);   // ADD THIS LINE
app.use("/api/tasks", taskRoutes);


// Test route
app.get("/", (req, res) => {
    res.send("Backend running successfully");
});

// Socket connection
io.on("connection", (socket) => {
    console.log("User connected:", socket.id);

    socket.on("disconnect", () => {
        console.log("User disconnected:", socket.id);
    });
});

// Start server
const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
    console.log("MongoDB Connected");
    console.log(`Server running on port ${PORT}`);
});
