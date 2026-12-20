document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("predictor-form");
    const button = document.getElementById("submit-button");
    const message = document.getElementById("result-message");
    const recommendation = document.getElementById("recommendation");

    if (!form || !button || !message || !recommendation) return;

    function showRecommendation({ vehicle, reason }) {

        const card = document.createElement("article");
        card.className = "recommendation-card";

        const heading = document.createElement("h3");
        heading.textContent = vehicle.name;

        const details = document.createElement("p");
        details.textContent =
            "PKR " + vehicle.price.toLocaleString("en-PK") +
            " | Range: " + vehicle.range + " km";

        const explanation = document.createElement("p");
        explanation.textContent = reason;

        card.append(heading, details, explanation);
        recommendation.appendChild(card);
    }

    form.addEventListener("submit", async function (event) {

        event.preventDefault();

        if (button.disabled) return;

        if (window.location.protocol === "file:") {
            message.textContent = "Open this page from the EV Hub server using the localhost URL shown in the terminal.";
            return;
        }

        const answers = Object.fromEntries(
            new FormData(form).entries()
        );

        button.disabled = true;
        message.textContent = "Preparing your recommendation...";
        recommendation.textContent = "";

        try {

            const response = await fetch("/api/recommend", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(answers)
            });

            if (!response.headers.get("content-type")?.includes("application/json")) {
                throw new Error("The API was not reached. Open the page using the EV Hub server URL shown in the terminal.");
            }

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || "Request failed.");
            }

            message.textContent =
                data.message || "AI recommendations";

            data.recommendations.forEach(showRecommendation);

        } catch (error) {

            message.textContent = error instanceof TypeError
                ? "Cannot reach the server. Start EV Hub and open its localhost URL from the terminal."
                : error.message || "Could not get a recommendation.";

        } finally {

            button.disabled = false;

        }

    });

});
