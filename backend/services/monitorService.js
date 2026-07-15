const axios = require("axios");
const Monitor = require("../models/Monitor");
const MonitoringLog = require("../models/MonitoringLog");
const Incident = require("../models/Incident");

const runAllMonitors = async () => {
    const monitors = await Monitor.find({ isActive: true });
    for (const monitor of monitors) {

        const start = Date.now();

        try {

            const response = await axios({
                method: monitor.method,
                url: monitor.url,
                timeout: 5000,
            });

            const isHealthy = response.status === monitor.expectedStatus;

            if (!isHealthy) {

                const activeIncident = await Incident.findOne({
                    monitor: monitor._id,
                    isResolved: false,
                });

                if (!activeIncident) {
                    await Incident.create({
                        monitor: monitor._id,
                    });
                }

            } else {

                const activeIncident = await Incident.findOne({
                    monitor: monitor._id,
                    isResolved: false,
                });

                if (activeIncident) {
                    activeIncident.isResolved = true;
                    activeIncident.resolvedAt = new Date();

                    await activeIncident.save();
                }
            }

            await MonitoringLog.create({
                monitor: monitor._id,
                statusCode: response.status,
                responseTime: Date.now() - start,
                isHealthy,
            });

        } catch (err) {

            const activeIncident = await Incident.findOne({
                monitor: monitor._id,
                isResolved: false,
            });

            if (!activeIncident) {
                await Incident.create({
                    monitor: monitor._id,
                });
            }

            await MonitoringLog.create({
                monitor: monitor._id,
                statusCode: err.response?.status || 500,
                responseTime: Date.now() - start,
                isHealthy: false,
            });

        }

    }

};

module.exports = {
    runAllMonitors,
};