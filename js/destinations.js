

// ========================================
// Get HTML Elements
// ========================================

const destinationGrid =
    document.getElementById("destinationGrid");

const searchInput =
    document.getElementById("searchInput");

const searchButton =
    document.getElementById("searchButton");

const regionFilter =
    document.getElementById("regionFilter");

const typeFilter =
    document.getElementById("typeFilter");

const resetButton =
    document.getElementById("resetButton");

const resultsCount =
    document.getElementById("resultsCount");

const noResults =
    document.getElementById("noResults");


// ========================================
// Display Destinations
// ========================================

function displayDestinations(destinationList) {

    destinationGrid.innerHTML = "";

    resultsCount.textContent =
        `Showing ${destinationList.length} destination(s)`;

    if (destinationList.length === 0) {

        noResults.hidden = false;

        return;
    }

    noResults.hidden = true;

    destinationList.forEach(function(destination) {

        const card = document.createElement("article");

        card.className = "destination-card";

        card.innerHTML = `

            <img
                src="${destination.image}"
                alt="${destination.city}, ${destination.country}"
                loading="lazy"
            >

            <div class="destination-info">

                <span class="destination-location">
                    ${destination.country}
                </span>

                <h3>${destination.city}</h3>

                <p class="destination-description">
                    ${destination.description}
                </p>

                <span class="destination-type">
                    ${destination.type}
                </span>

                <a
                    href="destination-details.html?id=${destination.id}"
                    class="destination-link"
                >
                    Explore Destination →
                </a>

            </div>

        `;

        destinationGrid.appendChild(card);

    });

}


// ========================================
// Search and Filter
// ========================================

function filterDestinations() {

    const searchValue =
        searchInput.value.toLowerCase().trim();

    const selectedRegion =
        regionFilter.value;

    const selectedType =
        typeFilter.value;


    const filteredDestinations = destinations.filter(
        function(destination) {

            const matchesSearch =
                destination.city.toLowerCase().includes(searchValue) ||
                destination.country.toLowerCase().includes(searchValue);

            const matchesRegion =
                selectedRegion === "all" ||
                destination.region === selectedRegion;

            const matchesType =
                selectedType === "all" ||
                destination.type === selectedType;


            return matchesSearch && matchesRegion && matchesType;

        }
    );


    displayDestinations(filteredDestinations);

}


// ========================================
// Event Listeners
// ========================================

// Search while typing
searchInput.addEventListener(
    "input",
    filterDestinations
);

// Search button
searchButton.addEventListener(
    "click",
    filterDestinations
);

// Region filter
regionFilter.addEventListener(
    "change",
    filterDestinations
);

// Travel type filter
typeFilter.addEventListener(
    "change",
    filterDestinations
);


// ========================================
// Reset Filters
// ========================================

resetButton.addEventListener("click", function() {

    searchInput.value = "";

    regionFilter.value = "all";

    typeFilter.value = "all";

    displayDestinations(destinations);

});


// ========================================
// Initial Display
// ========================================

displayDestinations(destinations);
