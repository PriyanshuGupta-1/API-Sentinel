const express = require("express");

const router = express.Router();

const authMiddleware = require("../middlewares/authMiddleware");

const { getAllIncidents } = require("../controllers/incidentController");

router.get("/", authMiddleware, getAllIncidents);

module.exports = router;