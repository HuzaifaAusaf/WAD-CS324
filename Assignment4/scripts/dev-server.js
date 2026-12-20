const express = require("express");
const path = require("path");

const vehicles = require("../api/vehicles");
const recommend = require("../api/recommend");

const app = express();

app.use(express.json());

app.get("/api/vehicles", vehicles);

app.post("/api/recommend", recommend);

app.use(
    express.static(path.join(__dirname, "../public"))
);

const port = process.env.PORT || 3000;

app.listen(port, () => {
    console.log("EV Hub is running at http://localhost:" + port);
});