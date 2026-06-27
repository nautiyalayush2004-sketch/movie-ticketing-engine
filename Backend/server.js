const express = require("express");
require("./config/db");

const movieRoutes = require("./routes/movieRoutes");

const app = express();

app.use(express.json());

app.use(movieRoutes);

app.listen(5000, () => {
    console.log("Server running on port 5000");
});