const express = require("express");

const moviesRoutes = require("./routes/moviesRoutes");

const app = express();

app.use("/movies", moviesRoutes);

app.get("/", (req, res) => {
  res.send("BookMyShow Backend Running");
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});