const cron = require("node-cron");
const { runAllMonitors } = require("../services/monitorService");

const startMonitoringCron = () => {

    cron.schedule("*/1 * * * *", async () => {

        console.log("Running Monitor Check...");

        await runAllMonitors();

    });

};

module.exports = {
    startMonitoringCron,
};