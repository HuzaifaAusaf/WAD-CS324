document.addEventListener("DOMContentLoaded", function () {

    // The original six vehicle records are kept in this array.
    const vehicles = [
        {
            id: "V1",
            name: "Kia Test",
            image: "../../Assets/images/ev_kia1.jpeg",
            type: "Electric Vehicle",
            price: 4200000,
            range: 280,
            battery: 38,
            capacity: 5
        },
        {
            id: "V2",
            name: "BYD Seal 4",
            image: "../../Assets/images/BYD.jpg",
            type: "Electric Vehicle",
            price: 6500000,
            range: 350,
            battery: 40,
            capacity: 5
        },
        {
            id: "V3",
            name: "BYD Hybrid & Electric",
            image: "../../Assets/images/byd electric and hybrid.jpeg",
            type: "Electric Vehicle",
            price: 3700000,
            range: 250,
            battery: 30,
            capacity: 4
        },
        {
            id: "V4",
            name: "Audii e-tron",
            image: "../../Assets/images/etron.jpeg",
            type: "Electric Vehicle",
            price: 8900000,
            range: 450,
            battery: 68,
            capacity: 5
        },
        {
            id: "V5",
            name: "Tesla Model 5",
            image: "../../Assets/images/tesla_modely.jpeg",
            type: "Electric Vehicle",
            price: 10900000,
            range: 600,
            battery: 90,
            capacity: 5
        },
        {
            id: "V6",
            name: "Tesla Model 3",
            image: "../../Assets/images/tesla_model3.jpeg",
            type: "Electric Vehicle",
            price: 30700000,
            range: 700,
            battery: 98,
            capacity: 5
        }
    ];

    const vehicleContainer = document.getElementById("ev-container");
    const searchInput = document.getElementById("vehicle-search");
    const budgetFilter = document.getElementById("budget-filter");
    const sortSelect = document.getElementById("sort");
    const resultsMessage = document.getElementById("results-message");
    const comparisonMessage = document.getElementById("comparison-message");
    const comparisonBody = document.getElementById("comparison-body");
    const selectedCount = document.getElementById("selected-count");
    const selectedTotal = document.getElementById("selected-total");

    // Stores the actual vehicle objects selected for comparison.
    let selectedVehicles = [];

    function formatPrice(price) {
        return "PKR " + price.toLocaleString("en-PK");
    }

    function getFilteredVehicles() {
        const searchText = searchInput.value.trim().toLowerCase();
        const budget = budgetFilter.value;

        // Requirement 1: filter() with an arrow function filters the array.
        let filteredVehicles = vehicles.filter(vehicle => {
            const matchesName = vehicle.name.toLowerCase().includes(searchText);
            let matchesBudget = true;

            if (budget === "under-5") {
                matchesBudget = vehicle.price < 5000000;
            } else if (budget === "5-to-10") {
                matchesBudget = vehicle.price >= 5000000 && vehicle.price <= 10000000;
            } else if (budget === "over-10") {
                matchesBudget = vehicle.price > 10000000;
            }

            return matchesName && matchesBudget;
        });

        // Requirement 2: sort() with custom comparator functions.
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
            (displayedVehicles.length === 1 ? " vehicle found." : " vehicles found.");

        if (displayedVehicles.length === 0) {
            const emptyMessage = document.createElement("p");
            emptyMessage.className = "no-results";
            emptyMessage.textContent = "No vehicles match your search. Try another name or price range.";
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

            const alreadySelected = selectedVehicles.some(selected => selected.id === vehicle.id);
            compareButton.textContent = alreadySelected ? "Remove from comparison" : "Compare";
            compareButton.setAttribute("aria-pressed", alreadySelected ? "true" : "false");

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

        // The existing lazy-loading script loads images when they enter the viewport.
        if (typeof window.loadImages === "function") {
            window.loadImages();
        }
    }

    function updateComparison() {
        const firstHeading = document.getElementById("compare-name-1");
        const secondHeading = document.getElementById("compare-name-2");

        firstHeading.textContent = selectedVehicles[0] ? selectedVehicles[0].name : "Vehicle 1";
        secondHeading.textContent = selectedVehicles[1] ? selectedVehicles[1].name : "Vehicle 2";
        comparisonBody.innerHTML = "";

        const rows = [
            { label: "Price", key: "price", suffix: "", format: value => formatPrice(value) },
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
                        valueCell.textContent = row.format(selectedVehicle[row.key]);
                    } else {
                        valueCell.textContent = selectedVehicle[row.key] + row.suffix;
                    }
                } else {
                    valueCell.textContent = "—";
                }
                tableRow.appendChild(valueCell);
            }

            comparisonBody.appendChild(tableRow);
        });

        if (selectedVehicles.length === 0) {
            comparisonMessage.textContent = "No vehicles selected yet. Select up to two vehicles above.";
        } else {
            comparisonMessage.textContent = selectedVehicles.length +
                (selectedVehicles.length === 1 ? " vehicle selected. Select one more to compare." : " vehicles selected for comparison.");
        }

        //  reduce() calculates the combined price of selected vehicles.
        const combinedPrice = selectedVehicles.reduce((total, vehicle) => {
            return total + vehicle.price;
        }, 0);

        selectedCount.textContent = selectedVehicles.length;
        selectedTotal.textContent = formatPrice(combinedPrice);
    }

    //  Event Delegation - only ONE click listener on the parent container.
    vehicleContainer.addEventListener("click", function (event) {
        const compareButton = event.target.closest("[data-action='compare']");

        if (!compareButton || !vehicleContainer.contains(compareButton)) {
            return;
        }

        //  find() gets the matching object from the vehicles array.
        const clickedVehicle = vehicles.find(vehicle => vehicle.id === compareButton.dataset.id);

        if (!clickedVehicle) {
            return;
        }

        const selectedIndex = selectedVehicles.findIndex(vehicle => vehicle.id === clickedVehicle.id);

        if (selectedIndex !== -1) {
            selectedVehicles.splice(selectedIndex, 1);
            comparisonMessage.textContent = clickedVehicle.name + " removed from comparison.";
        } else if (selectedVehicles.length < 2) {
            selectedVehicles.push(clickedVehicle);
            comparisonMessage.textContent = clickedVehicle.name + " added to comparison.";
        } else {
            comparisonMessage.textContent = "You can compare only two vehicles at a time. Remove one first.";
            return;
        }

        renderVehicles();
        updateComparison();
    });

    // Live filtering and sorting: no page reload or Apply button is needed.
    searchInput.addEventListener("input", renderVehicles);
    budgetFilter.addEventListener("change", renderVehicles);
    sortSelect.addEventListener("change", renderVehicles);

    // Initial page rendering.
    renderVehicles();
    updateComparison();
});
