const budgets = {
    "under-1m": [0, 1000000],
    "1-3m": [1000000, 3000000],
    "3-6m": [3000000, 6000000],
    "6-10m": [6000000, 10000000],
    "over-10m": [10000000, Infinity]
};

const cities = [
    "Islamabad", "Rawalpindi", "Lahore",
    "Karachi", "Multan", "Peshawar",
    "Abbottabad", "Other"
];

function parseProfile(body) {

    if (!body || typeof body !== "object" || Array.isArray(body)) {
        return null;
    }

    const number = value => {

        if (typeof value !== "number" &&
            (typeof value !== "string" || !value.trim())) {
            return NaN;
        }

        return Number(value);
    };

    const income = number(body.income);
    const distance = number(body.distance);

    if (
        !Number.isFinite(income) || income < 0 ||
        !Number.isFinite(distance) || distance < 0 || distance > 1000 ||
        typeof body.budget !== "string" ||
        !Object.hasOwn(budgets, body.budget) ||
        !cities.includes(body.city) ||
        !["yes", "no"].includes(body.charging)
    ) {
        return null;
    }

    return {
        income,
        budget: body.budget,
        distance,
        city: body.city,
        charging: body.charging
    };
}

function suitableVehicles(profile, vehicles) {

    const [minimum, maximum] = budgets[profile.budget];

    return vehicles.filter(vehicle =>
        typeof vehicle.id === "string" &&
        typeof vehicle.name === "string" &&
        Number.isFinite(vehicle.price) &&
        vehicle.price > 0 &&
        Number.isFinite(vehicle.range) &&
        vehicle.range > 0 &&
        vehicle.price >= minimum &&
        vehicle.price < maximum &&
        vehicle.range >= profile.distance
    );
}

module.exports = {
    parseProfile,
    suitableVehicles
};