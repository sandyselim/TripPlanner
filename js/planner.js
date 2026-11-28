

document.addEventListener("DOMContentLoaded", function () {

    // HTML Elements
    const destinationSelect = document.getElementById("destinationSelect");
    const durationInput = document.getElementById("durationInput");
    const travelStyle = document.getElementById("travelStyle");
    const budgetLevel = document.getElementById("budgetLevel");
    const tripPlannerForm = document.getElementById("tripPlannerForm");

    const tripResult = document.getElementById("tripResult");
    const resultTitle = document.getElementById("resultTitle");
    const resultSummary = document.getElementById("resultSummary");
    const itineraryDays = document.getElementById("itineraryDays");
    const editTripButton = document.getElementById("editTripButton");

    // Populate destinations dropdown
    function populateDestinations() {

        destinations.forEach(function (destination) {

            const option = document.createElement("option");

            option.value = destination.id;
            option.textContent =
                destination.city + ", " + destination.country;

            destinationSelect.appendChild(option);

        });

    }

    populateDestinations();

    // Read destination from URL
    const urlParams = new URLSearchParams(window.location.search);
    const selectedDestination = urlParams.get("destination");

    if (selectedDestination) {

        const destinationExists = destinations.some(function (item) {
            return item.id === selectedDestination;
        });

        if (destinationExists) {
            destinationSelect.value = selectedDestination;
        }

    }

    // Activity descriptions
    const styleDescriptions = {

        historical:
            "Explore the history and heritage of this destination.",

        cultural:
            "Experience local traditions, culture and lifestyle.",

        adventure:
            "Discover new places and enjoy an exciting experience.",

        relaxation:
            "Enjoy a relaxing experience and take your time exploring."
    };

    // Generate itinerary data
    function generateItineraryData(destination, days, style, budget) {

        const activityPool = [
            ...destination.attractions,
            ...destination.activities
        ];

        const itinerary = [];

        for (let day = 1; day <= days; day++) {

            const dayActivities = [];

            for (let slot = 0; slot < 3; slot++) {

                const activityIndex =
                    ((day - 1) * 2 + slot) % activityPool.length;

                let title;
                let description;

                if (slot === 0) {

                    title = "Morning";
                    description = activityPool[activityIndex];

                } else if (slot === 1) {

                    title = "Afternoon";
                    description = activityPool[
                        (activityIndex + 1) % activityPool.length
                    ];

                } else {

                    title = "Evening";
                    description =
                        "Enjoy the local atmosphere of " +
                        destination.city +
                        " and discover nearby restaurants or cafés.";

                }

                dayActivities.push({

                    id: Date.now() + day * 100 + slot,
                    time: title,
                    title: description,
                    description: styleDescriptions[style]

                });

            }

            itinerary.push({

                day: day,
                activities: dayActivities

            });

        }

        return {

            destinationId: destination.id,
            city: destination.city,
            country: destination.country,
            duration: days,
            travelStyle: style,
            budgetLevel: budget,
            days: itinerary

        };

    }

    // Display generated itinerary
    function displayGeneratedTrip(trip) {

        itineraryDays.innerHTML = "";

        trip.days.forEach(function (day) {

            const dayCard = document.createElement("article");
            dayCard.className = "day-card";

            const dayHeader = document.createElement("div");
            dayHeader.className = "day-header";

            const dayTitle = document.createElement("h3");
            dayTitle.textContent = "Day " + day.day;

            const daySubtitle = document.createElement("p");
            daySubtitle.textContent = "Explore " + trip.city;

            dayHeader.appendChild(dayTitle);
            dayHeader.appendChild(daySubtitle);

            const dayContent = document.createElement("div");
            dayContent.className = "day-content";

            day.activities.forEach(function (activity) {

                const activityItem = document.createElement("div");
                activityItem.className = "activity-item";

                const activityTitle = document.createElement("h4");
                activityTitle.textContent = activity.time;

                const activityText = document.createElement("p");
                activityText.textContent = activity.title;

                const activityDescription = document.createElement("p");
                activityDescription.textContent = activity.description;

                activityItem.appendChild(activityTitle);
                activityItem.appendChild(activityText);
                activityItem.appendChild(activityDescription);

                dayContent.appendChild(activityItem);

            });

            dayCard.appendChild(dayHeader);
            dayCard.appendChild(dayContent);

            itineraryDays.appendChild(dayCard);

        });

    }

    // Form Submit
    tripPlannerForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const destinationId = destinationSelect.value;
        const days = Number(durationInput.value);
        const style = travelStyle.value;
        const budget = budgetLevel.value;

        if (!destinationId || !style || !budget) {
            alert("Please complete all fields.");
            return;
        }

        if (!Number.isInteger(days) || days < 1 || days > 14) {
            alert("Please enter a duration between 1 and 14 days.");
            return;
        }

        const destination = destinations.find(function (item) {
            return item.id === destinationId;
        });

        if (!destination) {
            alert("Destination not found.");
            return;
        }

        // Generate complete trip object
        const trip = generateItineraryData(
            destination,
            days,
            style,
            budget
        );

        // Save generated trip
        localStorage.setItem(
            "tripPlannerData",
            JSON.stringify(trip)
        );

        // Display result
        displayGeneratedTrip(trip);

        resultTitle.textContent =
            days + "-Day Trip to " + destination.city;

        resultSummary.textContent =
            "Your " + style + " journey in " +
            destination.city + ", " + destination.country +
            " is ready! Your selected budget level is " +
            budget + ".";

        tripResult.classList.remove("hidden");

        tripResult.scrollIntoView({
            behavior: "smooth"
        });

    });

    // Edit preferences
    editTripButton.addEventListener("click", function () {

        tripResult.classList.add("hidden");

        tripPlannerForm.scrollIntoView({
            behavior: "smooth"
        });

    });

});
