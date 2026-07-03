const express = require("express");

const router = express.Router();

const { getMovies,getMovieById,addMovie,updateMovie, deleteMovie } = require("../controllers/movieController");

router.get("/movies", getMovies);
router.get("/movies/:id", getMovieById);
router.post("/movies",addMovie);
router.put("/movies/:id",updateMovie);
router.delete("/movies/:id",deleteMovie);
module.exports = router;