const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const fileUpload = require('express-fileupload');

dotenv.config({ path: './config/config.env' });

const app = express();

app.use(express.json({ limit: '10mb' }));
app.use(cors({ origin: "*", credentials: true }));
app.use(fileUpload());

// Routes
const User = require('./routes/UserRoutes');
const Job = require('./routes/JobRoutes');
const Application = require('./routes/ApplicationRoutes');
const Admin = require('./routes/AdminRoutes');
const AiRoutes = require('./routes/AiRoutes');
const { errorMiddleware } = require('./middlewares/error');

app.use("/api/v1", User);
app.use("/api/v1", Job);
app.use("/api/v1", Application);
app.use("/api/v1", Admin);
app.use("/api/v1", AiRoutes); // Keep AI routes under /ai

app.get("/", (req, res) => {
  res.json("Server is running");
});

app.use(errorMiddleware);

module.exports = app;
