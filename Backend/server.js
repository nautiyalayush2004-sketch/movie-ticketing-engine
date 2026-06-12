const express = require("express");
const app = express();

const movieRoutes = require("./routes/movieRoutes");
app.use(movieRoutes);