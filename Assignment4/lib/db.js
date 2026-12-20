const { MongoClient } = require("mongodb");

let connection;

async function getDatabase() {

    if (!process.env.MONGODB_URI) {
        throw new Error("MONGODB_URI is missing");
    }

    if (!connection) {

        const client = new MongoClient(
            process.env.MONGODB_URI,
            {
                serverSelectionTimeoutMS: 10000
            }
        );

        connection = client.connect().catch(error => {
            connection = undefined;
            throw error;
        });
    }

    const client = await connection;

    return client.db(
        process.env.MONGODB_DB || "ev_hub"
    );
}

async function closeDatabase() {

    if (connection) {

        const client = await connection;

        await client.close();

        connection = undefined;
    }
}

module.exports = {
    getDatabase,
    closeDatabase
};