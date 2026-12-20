document.addEventListener("DOMContentLoaded", function () {

    let vehicles = [];

    const vehicleContainer = document.getElementById("ev-container");
    const searchInput = document.getElementById("vehicle-search");
    const budgetFilter = document.getElementById("budget-filter");
    const typeFilter = document.getElementById("type-filter");
    const minRange = document.getElementById("min-range");

    const params = new URLSearchParams(window.location.search);

    searchInput.value = params.get("brand") || "";
    typeFilter.value = params.get("type") || "";
    minRange.value = params.get("range") || "";

    const sortSelect = document.getElementById("sort");
    const resultsMessage = document.getElementById("results-message");
    const comparisonMessage = document.getElementById("comparison-message");
    const comparisonBody = document.getElementById("comparison-body");
    const selectedCount = document.getElementById("selected-count");
    const selectedTotal = document.getElementById("selected-total");

    let selectedVehicles = [];

    function formatPrice(price) {
        return "PKR " + price.toLocaleString("en-PK");
    }

    function getFilteredVehicles() {
        const searchText = searchInput.value.trim().toLowerCase();
        const budget = budgetFilter.value;

        let filteredVehicles = vehicles.filter(vehicle => {

            const matchesName = vehicle.name.toLowerCase()
                .includes(searchText);

            let matchesBudget = true;

            if (budget === "under-5") {
                matchesBudget = vehicle.price < 5000000;
            } else if (budget === "5-to-10") {
                matchesBudget = vehicle.price >= 5000000 &&
                    vehicle.price <= 10000000;
            } else if (budget === "over-10") {
                matchesBudget = vehicle.price > 10000000;
            }

            const matchesType = !typeFilter.value ||
                vehicle.bodyType === typeFilter.value;

            const matchesRange = !minRange.value ||
                vehicle.range >= Number(minRange.value);

            return matchesName && matchesBudget &&
                matchesType && matchesRange;
        });

        const sortChoice = sortSelect.value;

        filteredVehicles.sort((first, second) => {

            if (sortChoice === "price-low") {
                return first.price - second.price;
            }

            if (sortChoice === "price-high") {
                return second.price - first.price;
            }

            if (sortChoice === "range-high") {
                return second.range - first.range;
            }

            if (sortChoice === "name") {
                return first.name.localeCompare(second.name);
            }

            return 0;
        });

        return filteredVehicles;
    }

    function renderVehicles() {

        const displayedVehicles = getFilteredVehicles();

        vehicleContainer.innerHTML = "";

        resultsMessage.textContent = displayedVehicles.length +
            (displayedVehicles.length === 1
                ? " vehicle found."
                : " vehicles found.");

        if (displayedVehicles.length === 0) {

            const emptyMessage = document.createElement("p");
            emptyMessage.className = "no-results";
            emptyMessage.textContent = "No vehicles match your search.";

            vehicleContainer.appendChild(emptyMessage);
            return;
        }

        displayedVehicles.forEach(vehicle => {

            const card = document.createElement("article");
            card.className = "ev-card";
            card.dataset.id = vehicle.id;

            const picture = document.createElement("div");
            picture.className = "ev-picture picture-one";

            const image = document.createElement("img");
            image.dataset.src = vehicle.image;
            image.alt = vehicle.name;

            picture.appendChild(image);

            const heading = document.createElement("h3");
            heading.textContent = vehicle.name;

            const type = document.createElement("p");
            type.className = "ev-type";
            type.textContent = vehicle.type;

            const specifications = document.createElement("ul");
            specifications.className = "spec-list";

            const details = [
                "Price: " + formatPrice(vehicle.price),
                "Driving range: " + vehicle.range + " km",
                "Battery: " + vehicle.battery + " kWh",
                "Seating capacity: " + vehicle.capacity + " seats"
            ];

            details.forEach(detail => {

                const item = document.createElement("li");
                item.textContent = detail;

                specifications.appendChild(item);
            });

            const compareButton = document.createElement("button");
            compareButton.type = "button";
            compareButton.className = "button compare-button";
            compareButton.dataset.action = "compare";
            compareButton.dataset.id = vehicle.id;

            const alreadySelected = selectedVehicles.some(
                selected => selected.id === vehicle.id
            );

            compareButton.textContent = alreadySelected
                ? "Remove from comparison"
                : "Compare";

            compareButton.setAttribute(
                "aria-pressed",
                alreadySelected ? "true" : "false"
            );

            if (alreadySelected) {
                card.classList.add("is-selected");
            }

            card.appendChild(picture);
            card.appendChild(heading);
            card.appendChild(type);
            card.appendChild(specifications);
            card.appendChild(compareButton);

            vehicleContainer.appendChild(card);
        });

        if (typeof window.loadImages === "function") {
            window.loadImages();
        }
    }

    function updateComparison() {

        const firstHeading = document.getElementById("compare-name-1");
        const secondHeading = document.getElementById("compare-name-2");

        firstHeading.textContent = selectedVehicles[0]
            ? selectedVehicles[0].name
            : "Vehicle 1";

        secondHeading.textContent = selectedVehicles[1]
            ? selectedVehicles[1].name
            : "Vehicle 2";

        comparisonBody.innerHTML = "";

        const rows = [
            {
                label: "Price",
                key: "price",
                suffix: "",
                format: value => formatPrice(value)
            },
            { label: "Driving range", key: "range", suffix: " km" },
            { label: "Battery capacity", key: "battery", suffix: " kWh" },
            { label: "Seating capacity", key: "capacity", suffix: " seats" }
        ];

        rows.forEach(row => {

            const tableRow = document.createElement("tr");

            const labelCell = document.createElement("th");
            labelCell.scope = "row";
            labelCell.textContent = row.label;

            tableRow.appendChild(labelCell);

            for (let i = 0; i < 2; i++) {

                const valueCell = document.createElement("td");
                const selectedVehicle = selectedVehicles[i];

                if (selectedVehicle) {

                    if (row.format) {
                        valueCell.textContent = row.format(
                            selectedVehicle[row.key]
                        );
                    } else {
                        valueCell.textContent =
                            selectedVehicle[row.key] + row.suffix;
                    }

                } else {
                    valueCell.textContent = "—";
                }

                tableRow.appendChild(valueCell);
            }

            comparisonBody.appendChild(tableRow);
        });

        if (selectedVehicles.length === 0) {
            comparisonMessage.textContent =
                "No vehicles selected yet.";
        } else {
            comparisonMessage.textContent =
                selectedVehicles.length + " vehicles selected.";
        }

        const combinedPrice = selectedVehicles.reduce(
            (total, vehicle) => {
                return total + vehicle.price;
            }, 0
        );

        selectedCount.textContent = selectedVehicles.length;
        selectedTotal.textContent = formatPrice(combinedPrice);
    }

    vehicleContainer.addEventListener("click", function (event) {

        const compareButton = event.target.closest(
            "[data-action='compare']"
        );

        if (!compareButton || !vehicleContainer.contains(compareButton)) {
            return;
        }

        const clickedVehicle = vehicles.find(
            vehicle => vehicle.id === compareButton.dataset.id
        );

        if (!clickedVehicle) {
            return;
        }

        const selectedIndex = selectedVehicles.findIndex(
            vehicle => vehicle.id === clickedVehicle.id
        );

        if (selectedIndex !== -1) {

            selectedVehicles.splice(selectedIndex, 1);

        } else if (selectedVehicles.length < 2) {

            selectedVehicles.push(clickedVehicle);

        } else {

            comparisonMessage.textContent =
                "You can compare only two vehicles at a time.";

            return;
        }

        renderVehicles();
        updateComparison();
    });

    searchInput.addEventListener("input", renderVehicles);
    budgetFilter.addEventListener("change", renderVehicles);
    sortSelect.addEventListener("change", renderVehicles);
    typeFilter.addEventListener("change", renderVehicles);
    minRange.addEventListener("change", renderVehicles);

    async function loadVehicles() {

        resultsMessage.textContent = "Loading vehicles...";

        try {

            const response = await fetch("/api/vehicles");

            if (!response.ok) {
                throw new Error("Could not load vehicles");
            }

            const data = await response.json();

            vehicles = data.vehicles;

            renderVehicles();
            updateComparison();

        } catch (error) {

            resultsMessage.textContent =
                "Could not load vehicles. Please try again later.";
        }
    }

    loadVehicles();

});