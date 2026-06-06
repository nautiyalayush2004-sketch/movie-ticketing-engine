const express = require("express");

const router = express.Router();

router.get("/", (req, res) => {
  res.json([
    {
      id: 1,
      name: "Avengers Endgame",
      language: "English"
    },
    {
      id: 2,
      name: "Pushpa",
      language: "Telugu"
    },
    {
      id: 3,
      name: "Interstellar",
      language: "English"
    }
  ]);
});
router.post("/", (req, res) => {
  console.log(req.body);

  res.json({
    message: "Movie received successfully",
    movie: req.body
  });
});

module.exports = router;