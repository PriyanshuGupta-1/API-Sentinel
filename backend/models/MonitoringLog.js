const mongoose = require("mongoose");

const monitoringLogSchema = new mongoose.Schema(
    {
        monitor: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Monitor",
            required: true,
        },

        statusCode: {
            type: Number,
            required: true,
        },

        responseTime: {
            type: Number,
            required: true,
        },

        isHealthy: {
            type: Boolean,
            required: true,
        },

        checkedAt: {
            type: Date,
            default: Date.now,
        },
    }
);

module.exports = mongoose.model("MonitoringLog", monitoringLogSchema);