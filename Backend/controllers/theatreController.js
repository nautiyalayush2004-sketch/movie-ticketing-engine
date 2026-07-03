const db = require("../config/db");

function getTheatres(req, res) {

const query="SELECT *FROM theatres";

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

function getTheatreById(req, res) {

        const theatreId = req.params.id;

    const query = "SELECT * FROM theatres WHERE id = ?";

    db.query(query, [theatreId], (err, results) => {

        if (err) {
            return res.status(500).json({
                message: "Database Error"
            });
        }

        if (results.length === 0) {
            return res.status(404).json({
                message: "Theatre not found"
            });
        }

        res.json(results[0]);
    });
}


function addTheatre(req, res) {

        console.log("BODY =", req.body);

    const { name, city, address } = req.body;

    const query =
        "INSERT INTO theatres (name, city, address) VALUES (?, ?, ?)";

    db.query(
        query,
        [name, city, address],
        (err, result) => {

            if (err) {
                console.log(err);
                return res.status(500).json({
                    message: "Database Error"
                });
            }

            res.status(201).json({
                message: "Theatre added successfully",
                theatreId: result.insertId
            });
        }
    );
}

function updateTheatre(req, res) {

        const theatreId = req.params.id;

    const { name, city, address } = req.body;

    const query =
        "UPDATE theatres SET name=?, city=?, address=? WHERE id=?";

    db.query(
        query,
        [name, city, address, theatreId],
        (err, result) => {

            if (err) {
                console.log(err);
                return res.status(500).json({
                    message: "Database Error"
                });
            }

            if (result.affectedRows === 0) {
                return res.status(404).json({
                    message: "Theatre not found"
                });
            }

            res.status(200).json({
                message: "Theatre Updated Successfully",
                affectedRows: result.affectedRows
            });
        }
    );
}

function deleteTheatre(req, res) {

        const theatreId=req.params.id;

    const query="DELETE FROM theatres WHERE id=?";

    db.query(
        query,
        [theatreId],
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
                    message:"Theatre Not Found"
                });
            }
            res.status(200).json({
                message:"Theatre Deleted Successfully",
                affectedRows:result.affectedRows
            });
        }
    );
}

module.exports = {
    getTheatres,
    getTheatreById,
    addTheatre,
    updateTheatre,
    deleteTheatre
};