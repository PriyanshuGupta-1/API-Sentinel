require('dotenv').config();

const express = require('express');
const { connectToMongoDB } = require('./config/db');
const authRoutes = require("./routes/authRoutes");
const monitorRoutes = require("./routes/monitorRoutes");
const {startMonitoringCron} = require("./cron/monitorCron");
const cors = require("cors");
const logRoutes = require("./routes/logRoutes");
const incidentRoutes = require("./routes/incidentRoutes");
const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/auth", authRoutes);
app.use("/api/monitors", monitorRoutes);
app.use("/api/monitors", logRoutes);
app.use("/api/incidents", incidentRoutes);
const PORT = process.env.PORT || 3000;

connectToMongoDB(process.env.MONGO_URI)
.then(() => {
    console.log("MongoDB Connected...");

    app.listen(PORT, () => {
        console.log(`Server is running on PORT:${PORT}`);
    });

    startMonitoringCron();
    console.log("Monitoring Scheduler Started...");
})
.catch((err) => {
    console.log("Mongo Error: ", err);
});

app.get('/', (req, res) => {
    res.send("Api Sentinel is running");
});