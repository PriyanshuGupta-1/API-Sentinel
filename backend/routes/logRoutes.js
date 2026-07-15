const express = require("express");

const router = express.Router();

const authMiddleware = require("../middlewares/authMiddleware");

const { getMonitorLogs } = require("../controllers/logController");

router.get("/:id/logs", authMiddleware, getMonitorLogs);

module.exports = router;