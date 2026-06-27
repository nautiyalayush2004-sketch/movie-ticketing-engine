const express = require("express");

const router = express.Router();

const { getMovies,getMovieById,addMovie } = require("../controllers/movieController");

router.get("/movies", getMovies);
router.get("/movies/:id", getMovieById);
router.post("/movies",addMovie);

module.exports = router;