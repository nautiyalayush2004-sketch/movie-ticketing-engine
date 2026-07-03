const express = require("express");

const router = express.Router();

const {
    getScreens,
    getScreenById,
    addScreen,
    updateScreen,
    deleteScreen
} = require("../controllers/screenController");

module.exports = router;