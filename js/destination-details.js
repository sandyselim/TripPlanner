
document.addEventListener("DOMContentLoaded", function () {

    // Get destination ID from the URL
    const urlParams = new URLSearchParams(window.location.search);
    const destinationId = urlParams.get("id");

    // Find the selected destination
    const destination = destinations.find(function (item) {
        return item.id === destinationId;
    });

    // Get HTML elements
    const destinationName = document.getElementById("destinationName");
    const destinationLocation = document.getElementById("destinationLocation");
    const destinationDescription = document.getElementById("destinationDescription");
    const detailsHero = document.getElementById("detailsHero");
    const attractionsList = document.getElementById("attractionsList");
    const activitiesList = document.getElementById("activitiesList");
    const planTripButton = document.getElementById("planTripButton");

    // Check if destination exists
    if (!destination) {
        document.querySelector(".details-container").innerHTML = `
            <div class="about-destination">
                <h2>Destination Not Found</h2>
                <p>Sorry, we couldn't find the destination you're looking for.</p>
                <a href="destinations.html">Browse Destinations</a>
            </div>
        `;

        document.title = "Destination Not Found | TripPlanner";
        return;
    }

    // Update page title
    document.title = destination.city + " | TripPlanner";

    // Display destination information
    destinationName.textContent = destination.city;
    destinationLocation.textContent =
        destination.country + " | " + destination.region.toUpperCase();

    destinationDescription.textContent = destination.longDescription;

    // Set hero background image
    detailsHero.style.backgroundImage =
        `url("${destination.image}")`;

    // Display attractions
    attractionsList.innerHTML = "";

    destination.attractions.forEach(function (attraction) {
        const item = document.createElement("div");

        item.className = "detail-item";
        item.textContent = attraction;

        attractionsList.appendChild(item);
    });

    // Display activities
    activitiesList.innerHTML = "";

    destination.activities.forEach(function (activity) {
        const item = document.createElement("div");

        item.className = "detail-item";
        item.textContent = activity;

        activitiesList.appendChild(item);
    });

    // Send selected destination to the trip planner
    planTripButton.href =
        `plan-trip.html?destination=${destination.id}`;

});
