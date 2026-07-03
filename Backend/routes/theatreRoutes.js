const express = require("express");

const router = express.Router();

const {
    getTheatres,
    getTheatreById,
    addTheatre,
    updateTheatre,
    deleteTheatre
} = require("../controllers/theatreController");

router.get("/theatres", getTheatres);
router.get("/theatres/:id", getTheatreById);
router.post("/theatres",addTheatre);
router.put("/theatres/:id",updateTheatre);
router.delete("/theatres/:id",deleteTheatre);

module.exports = router;