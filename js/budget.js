
document.addEventListener("DOMContentLoaded", () => {

    // =========================
    // DOM Elements
    // =========================

    const emptyState = document.getElementById("emptyBudgetState");
    const budgetSection = document.getElementById("budgetSection");

    const destinationTitle = document.getElementById("budgetDestination");
    const tripDetails = document.getElementById("budgetTripDetails");
    const nightLabel = document.getElementById("nightLabel");

    const budgetForm = document.getElementById("budgetForm");
    const resetButton = document.getElementById("resetBudgetButton");
    const budgetMessage = document.getElementById("budgetMessage");

    const accommodationInput = document.getElementById("accommodation");
    const foodInput = document.getElementById("food");
    const transportationInput = document.getElementById("transportation");
    const activitiesInput = document.getElementById("activities");
    const otherInput = document.getElementById("other");

    const totalBudgetElement = document.getElementById("totalBudget");
    const dailyBudgetElement = document.getElementById("dailyBudget");

    const accommodationTotalElement =
        document.getElementById("accommodationTotal");

    const foodTotalElement =
        document.getElementById("foodTotal");

    const transportationTotalElement =
        document.getElementById("transportationTotal");

    const activitiesTotalElement =
        document.getElementById("activitiesTotal");

    const otherTotalElement =
        document.getElementById("otherTotal");

    const accommodationBar = document.getElementById("accommodationBar");
    const foodBar = document.getElementById("foodBar");
    const transportationBar = document.getElementById("transportationBar");
    const activitiesBar = document.getElementById("activitiesBar");
    const otherBar = document.getElementById("otherBar");


    // =========================
    // Load Trip Data
    // =========================

    let tripData;

    try {
        tripData = JSON.parse(
            localStorage.getItem("tripPlannerData")
        );
    } catch (error) {
        tripData = null;
    }

    // If no trip exists
    if (!tripData || !tripData.destinationId || !tripData.duration) {
        emptyState.hidden = false;
        budgetSection.hidden = true;
        return;
    }

    emptyState.hidden = true;
    budgetSection.hidden = false;

    const destination = destinations.find(
        item => item.id === tripData.destinationId
    );

    const duration = Number(tripData.duration);

    if (!destination || !Number.isInteger(duration) || duration < 1) {
        emptyState.hidden = false;
        budgetSection.hidden = true;
        return;
    }

    // Number of nights = days - 1
    const nights = Math.max(duration - 1, 0);

    destinationTitle.textContent =
        `${destination.city}, ${destination.country}`;

    tripDetails.textContent =
        `${duration} Days • ${nights} Nights`;

    nightLabel.textContent = `(${nights} nights)`;


    // =========================
    // Budget Storage
    // =========================

    const budgetStorageKey = "tripBudgetData";

    let savedBudget = null;

    try {
        savedBudget = JSON.parse(
            localStorage.getItem(budgetStorageKey)
        );
    } catch (error) {
        savedBudget = null;
    }

    // Load saved values only if they belong to the current trip
    if (
        savedBudget &&
        savedBudget.destinationId === tripData.destinationId &&
        savedBudget.duration === duration
    ) {
        accommodationInput.value = savedBudget.accommodation ?? 0;
        foodInput.value = savedBudget.food ?? 0;
        transportationInput.value = savedBudget.transportation ?? 0;
        activitiesInput.value = savedBudget.activities ?? 0;
        otherInput.value = savedBudget.other ?? 0;
    }


    // =========================
    // Helper Functions
    // =========================

    function getInputValue(input) {
        return Math.max(Number(input.value) || 0, 0);
    }

    function formatCurrency(amount) {
        return new Intl.NumberFormat("en-EG", {
            maximumFractionDigits: 2
        }).format(amount) + " EGP";
    }


    // =========================
    // Calculate Budget
    // =========================

    function calculateBudget() {

        const accommodationCost =
            getInputValue(accommodationInput) * nights;

        const foodCost =
            getInputValue(foodInput) * duration;

        const transportationCost =
            getInputValue(transportationInput);

        const activitiesCost =
            getInputValue(activitiesInput);

        const otherCost =
            getInputValue(otherInput);

        const total =
            accommodationCost +
            foodCost +
            transportationCost +
            activitiesCost +
            otherCost;

        const dailyCost = total / duration;

        // Update Total Budget
        totalBudgetElement.textContent = formatCurrency(total);

        // Update Daily Budget
        dailyBudgetElement.textContent = formatCurrency(dailyCost);

        // Update Expense Breakdown
        accommodationTotalElement.textContent =
            formatCurrency(accommodationCost);

        foodTotalElement.textContent =
            formatCurrency(foodCost);

        transportationTotalElement.textContent =
            formatCurrency(transportationCost);

        activitiesTotalElement.textContent =
            formatCurrency(activitiesCost);

        otherTotalElement.textContent =
            formatCurrency(otherCost);

        // Update Expense Distribution
        updateBar(accommodationBar, accommodationCost, total);
        updateBar(foodBar, foodCost, total);
        updateBar(transportationBar, transportationCost, total);
        updateBar(activitiesBar, activitiesCost, total);
        updateBar(otherBar, otherCost, total);

        return {
            accommodationCost,
            foodCost,
            transportationCost,
            activitiesCost,
            otherCost,
            total,
            dailyCost
        };
    }


    // =========================
    // Update Distribution Bars
    // =========================

    function updateBar(bar, cost, total) {

        if (total <= 0) {
            bar.style.width = "0%";
            return;
        }

        const percentage = (cost / total) * 100;

        bar.style.width = `${percentage}%`;
    }


    // =========================
    // Live Calculation
    // =========================

    const budgetInputs = [
        accommodationInput,
        foodInput,
        transportationInput,
        activitiesInput,
        otherInput
    ];

    budgetInputs.forEach(input => {
        input.addEventListener("input", () => {

            // Prevent negative values
            if (Number(input.value) < 0) {
                input.value = 0;
            }

            calculateBudget();

            budgetMessage.textContent = "";
        });
    });


    // =========================
    // Save Budget
    // =========================

    budgetForm.addEventListener("submit", (event) => {

        event.preventDefault();

        const calculations = calculateBudget();

        const budgetData = {

            destinationId: tripData.destinationId,
            destination: destination.city,
            duration: duration,

            accommodation: getInputValue(accommodationInput),
            food: getInputValue(foodInput),
            transportation: getInputValue(transportationInput),
            activities: getInputValue(activitiesInput),
            other: getInputValue(otherInput),

            breakdown: calculations,

            savedAt: new Date().toISOString()
        };

        try {

            localStorage.setItem(
                budgetStorageKey,
                JSON.stringify(budgetData)
            );

            budgetMessage.textContent =
                "Your budget has been saved successfully!";

            budgetMessage.style.color = "#4F8066";

        } catch (error) {

            budgetMessage.textContent =
                "Unable to save your budget. Please try again.";

            budgetMessage.style.color = "#B94A48";
        }

    });


    // =========================
    // Reset Budget
    // =========================

    resetButton.addEventListener("click", () => {

        const confirmed = confirm(
            "Are you sure you want to reset all budget values?"
        );

        if (!confirmed) {
            return;
        }

        budgetInputs.forEach(input => {
            input.value = 0;
        });

        calculateBudget();

        budgetMessage.textContent =
            "Budget values have been reset.";

        budgetMessage.style.color = "#777";

    });


    // =========================
    // Initial Calculation
    // =========================

    calculateBudget();

});
