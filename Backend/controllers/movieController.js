const db = require("../config/db");

function getMovies(req, res) {

    const query = "SELECT * FROM movies";

    db.query(query, (err, results) => {

        if (err) {
            console.log(err);
            return res.status(500).json({
                message: "Database Error"
            });
        }

        res.json(results);
    });
}

function getMovieById(req, res) {

    const movieId = req.params.id;

    const query = "SELECT * FROM movies WHERE id = ?";

    db.query(query, [movieId], (err, results) => {

        if (err) {
            return res.status(500).json({
                message: "Database Error"
            });
        }

        if (results.length === 0) {
            return res.status(404).json({
                message: "Movie not found"
            });
        }

        res.json(results[0]);
    });
}

function addMovie(req, res) {

    console.log("BODY =", req.body);

    const { title, genre, duration } = req.body;

    const query =
        "INSERT INTO movies (title, genre, duration) VALUES (?, ?, ?)";

    db.query(
        query,
        [title, genre, duration],
        (err, result) => {

            if (err) {
                console.log(err);
                return res.status(500).json({
                    message: "Database Error"
                });
            }

            res.status(201).json({
                message: "Movie added successfully",
                movieId: result.insertId
            });
        }
    );
}

function updateMovie(req, res) {

    const movieId = req.params.id;

    const { title, genre, duration } = req.body;

    const query =
        "UPDATE movies SET title=?, genre=?, duration=? WHERE id=?";

    db.query(
        query,
        [title, genre, duration, movieId],
        (err, result) => {

            if (err) {
                console.log(err);
                return res.status(500).json({
                    message: "Database Error"
                });
            }

            if (result.affectedRows === 0) {
                return res.status(404).json({
                    message: "Movie not found"
                });
            }

            res.status(200).json({
                message: "Movie Updated Successfully",
                affectedRows: result.affectedRows
            });
        }
    );
}

function deleteMovie(req,res)
{
    const movieId=req.params.id;

    const query="DELETE FROM movies WHERE id=?";

    db.query(
        query,
        [movieId],
        (err,result)=>{
            if(err)
            {
                console.log(err);
                return res.status(500).json({
                    message:"Database error"
                });
            }

            if(result.affectedRows === 0){
                return res.status(404).json({
                    message:"Movie Not Found"
                });
            }
            res.status(200).json({
                message:"Movie Deleted Successfully",
                affectedRows:result.affectedRows
            });
        }
    );
}

module.exports = { getMovies,getMovieById,addMovie,updateMovie,deleteMovie };