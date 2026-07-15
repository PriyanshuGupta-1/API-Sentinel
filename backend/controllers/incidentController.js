const Incident = require("../models/Incident");

const getAllIncidents = async (req, res) => {
    try {

        const incidents = await Incident.find()
            .populate("monitor", "name url")
            .sort({ startedAt: -1 });

        res.status(200).json(incidents);

    } catch (err) {

        res.status(500).json({
            message: err.message,
        });

    }
};

module.exports = {
    getAllIncidents,
};