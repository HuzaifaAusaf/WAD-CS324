const { getDatabase } = require("../lib/db");
const { parseProfile, suitableVehicles } = require("../lib/profile");
const { recommendVehicle } = require("../lib/agent");

module.exports = async function recommendHandler(req, res) {

    if (req.method !== "POST") {
        res.setHeader("Allow", "POST");

        return res.status(405).json({
            error: "Method not allowed."
        });
    }

    const profile = parseProfile(req.body);

    if (!profile) {
        return res.status(400).json({
            error: "Please check your form values."
        });
    }

    let db;
    let vehicles;

    try {

        db = await getDatabase();

        vehicles = await db.collection("vehicles")
            .find({}, { projection: { _id: 0 } })
            .toArray();

    } catch (error) {

        console.error("Database request failed:", error.name);

        return res.status(503).json({
            error: "Could not load vehicles from the database."
        });
    }

    if (!vehicles.length) {
        return res.status(503).json({
            error: "Vehicle data has not been added yet."
        });
    }

    const eligible = suitableVehicles(profile, vehicles);

    if (!eligible.length) {
        return res.status(200).json({
            recommendations: [],
            message: "No vehicle fits your budget and daily distance."
        });
    }

    let recommendations;

    try {

        recommendations = await recommendVehicle(
            profile,
            eligible
        );

    } catch (error) {

        console.error("AI request failed:", error.message);

        return res.status(502).json({
            error: "AI recommendations are unavailable. Try again later."
        });
    }

    // Save recommendation history without storing income
    try {

        const {
            budget,
            distance,
            charging,
            city
        } = profile;

        await db.collection("recommendations").insertOne({
            profile: {
                budget,
                distance,
                charging,
                city
            },
            recommendations,
            createdAt: new Date()
        });

    } catch (error) {

        console.error(
            "Recommendation history save failed:",
            error.name
        );
    }

    return res.status(200).json({
        recommendations
    });
};