const MonitoringLog = require("../models/MonitoringLog");

const getMonitorLogs = async (req, res) => {
    try {

        const logs = await MonitoringLog.find({
    monitor: req.params.id,
})
.select("statusCode responseTime isHealthy checkedAt")
.sort({ checkedAt: -1 })
.limit(20);

        res.status(200).json(logs);

    } catch (err) {

        res.status(500).json({
            message: err.message,
        });

    }
};

module.exports = {
    getMonitorLogs,
};