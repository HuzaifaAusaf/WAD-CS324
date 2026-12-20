const { getDatabase } = require("../lib/db");

module.exports = async function vehiclesHandler(req, res) {

    if (req.method !== "GET") {

        res.setHeader("Allow", "GET");

        return res.status(405).json({
            error: "Method not allowed."
        });
    }

    try {

        const db = await getDatabase();

        const vehicles = await db.collection("vehicles")
            .find({}, { projection: { _id: 0 } })
            .toArray();

        return res.status(200).json({
            vehicles
        });

    } catch (error) {

        console.error(
            "Vehicle database request failed:",
            error.name
        );

        return res.status(503).json({
            error: "Could not load vehicles from the database."
        });
    }

};