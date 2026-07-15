const Monitor = require("../models/Monitor");
const MonitoringLog = require("../models/MonitoringLog");

const createMonitor = async (req, res) => {
    try {

        const { name, url, method, expectedStatus, interval } = req.body;

        const monitor = await Monitor.create({
            user: req.user.id,
            name,
            url,
            method,
            expectedStatus,
            interval,
        });

        res.status(201).json(monitor);

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

const getAllMonitors = async (req, res) => {
    try {

        const monitors = await Monitor.find({ user: req.user.id });

        res.status(200).json(monitors);

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

const getMonitor = async (req, res) => {
    try {

        const monitor = await Monitor.findOne({
            _id: req.params.id,
            user: req.user.id,
        });

        if (!monitor)
            return res.status(404).json({ message: "Monitor not found" });

        res.status(200).json(monitor);

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

const updateMonitor = async (req, res) => {
    try {

        const monitor = await Monitor.findOneAndUpdate(
            {
                _id: req.params.id,
                user: req.user.id,
            },
            req.body,
            {
                new: true,
            }
        );

        if (!monitor)
            return res.status(404).json({ message: "Monitor not found" });

        res.status(200).json(monitor);

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

const deleteMonitor = async (req, res) => {
    try {

        const monitor = await Monitor.findOneAndDelete({
            _id: req.params.id,
            user: req.user.id,
        });

        if (!monitor)
            return res.status(404).json({ message: "Monitor not found" });

        res.status(200).json({
            message: "Monitor Deleted Successfully",
        });

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};


const getAnalytics = async (req, res) => {
    try {

        const logs = await MonitoringLog.find({
            monitor: req.params.id,
        });

        if (logs.length === 0) {
            return res.status(404).json({
                message: "No monitoring data found",
            });
        }

        const totalChecks = logs.length;

        const healthyChecks = logs.filter(log => log.isHealthy).length;

        const failedChecks = totalChecks - healthyChecks;

        const averageResponseTime = Math.round(
            logs.reduce((sum, log) => sum + log.responseTime, 0) / totalChecks
        );

        const uptime = Number(
            ((healthyChecks / totalChecks) * 100).toFixed(2)
        );

        const lastChecked = logs[logs.length - 1].checkedAt;

        res.status(200).json({
            totalChecks,
            healthyChecks,
            failedChecks,
            averageResponseTime,
            uptime,
            lastChecked,
        });

    } catch (err) {

        res.status(500).json({
            message: err.message,
        });

    }
};
const getDashboard = async (req, res) => {
    console.log("Dashboard Route Hit");
    try {

        const monitors = await Monitor.find({
            user: req.user.id,
        });

        const MonitoringLog = require("../models/MonitoringLog");

        let totalMonitors = monitors.length;
        let activeMonitors = 0;
        let downMonitors = 0;
        let totalResponseTime = 0;
        let totalLogs = 0;
        let healthyLogs = 0;

        for (const monitor of monitors) {

            const latestLog = await MonitoringLog
                .findOne({ monitor: monitor._id })
                .sort({ checkedAt: -1 });

            if (latestLog) {

                totalLogs++;
                totalResponseTime += latestLog.responseTime;

                if (latestLog.isHealthy) {
                    activeMonitors++;
                    healthyLogs++;
                } else {
                    downMonitors++;
                }

            }

        }

        const averageResponseTime =
            totalLogs === 0
                ? 0
                : Math.round(totalResponseTime / totalLogs);

        const overallUptime =
            totalLogs === 0
                ? 0
                : Number(((healthyLogs / totalLogs) * 100).toFixed(2));

        res.status(200).json({
            totalMonitors,
            activeMonitors,
            downMonitors,
            averageResponseTime,
            overallUptime,
        });

    } catch (err) {

        res.status(500).json({
            message: err.message,
        });

    }
};

module.exports = {
    createMonitor,
    getAllMonitors,
    getMonitor,
    updateMonitor,
    deleteMonitor,
    getAnalytics,
    getDashboard,
};