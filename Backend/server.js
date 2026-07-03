const express = require("express");
require("./config/db");

const movieRoutes = require("./routes/movieRoutes");
const theatreRoutes = require("./routes/theatreRoutes");

const app = express();

app.use(express.json());

app.use(movieRoutes);
app.use(theatreRoutes);

app.listen(5000, () => {
    console.log("Server running on port 5000");
});