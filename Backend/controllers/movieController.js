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

module.exports = { getMovies };