const { getDatabase, closeDatabase } = require("../lib/db");
const vehicles = require("../data/vehicles.json");

async function seedVehicles() {
    try {
        const db = await getDatabase();

        const operations = vehicles.map(vehicle => ({
            updateOne: {
                filter: { id: vehicle.id },
                update: { $set: vehicle },
                upsert: true
            }
        }));

        await db.collection("vehicles").bulkWrite(operations);

        console.log("Sample vehicles added or updated.");

    } catch (error) {
        console.error("Error type:", error.name);
        console.error("Could not add vehicles. Check the database settings.");

        process.exitCode = 1;

    } finally {
        await closeDatabase();
    }
}

seedVehicles();