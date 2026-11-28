
document.addEventListener("DOMContentLoaded", function () {

    // HTML Elements
    const emptyState = document.getElementById("emptyState");
    const editorSection = document.getElementById("editorSection");
    const editorDays = document.getElementById("editorDays");

    const tripDestination = document.getElementById("tripDestination");
    const tripMeta = document.getElementById("tripMeta");

    const saveTripButton = document.getElementById("saveTripButton");
    const saveMessage = document.getElementById("saveMessage");

    // Load trip from Local Storage
    let trip = JSON.parse(
        localStorage.getItem("tripPlannerData")
    );

    // Check if a trip exists
    if (!trip || !Array.isArray(trip.days)) {

        emptyState.classList.remove("hidden");
        editorSection.classList.add("hidden");

        return;

    }

    emptyState.classList.add("hidden");
    editorSection.classList.remove("hidden");

    // Display trip information
    tripDestination.textContent =
        trip.city + ", " + trip.country;

    tripMeta.textContent =
        trip.duration + " Days | " +
        trip.travelStyle + " | " +
        trip.budgetLevel + " Budget";

    // Render all days
    function renderItinerary() {

        editorDays.innerHTML = "";

        trip.days.forEach(function (day) {

            const dayCard = document.createElement("section");
            dayCard.className = "editor-day-card";

            // Day header
            const dayHeader = document.createElement("div");
            dayHeader.className = "editor-day-header";

            const dayTitle = document.createElement("h3");
            dayTitle.textContent = "Day " + day.day;

            dayHeader.appendChild(dayTitle);

            // Day body
            const dayBody = document.createElement("div");
            dayBody.className = "editor-day-body";

            // Activities
            day.activities.forEach(function (activity) {

                const activityCard = document.createElement("div");
                activityCard.className = "editor-activity";

                // Top row
                const activityTop = document.createElement("div");
                activityTop.className = "activity-top";

                const activityTime = document.createElement("span");
                activityTime.className = "activity-time";
                activityTime.textContent = activity.time;

                activityTop.appendChild(activityTime);

                // Activity name
                const activityName = document.createElement("h4");
                activityName.className = "activity-name";
                activityName.textContent = activity.title;

                // Activity description
                const activityDescription = document.createElement("p");
                activityDescription.className = "activity-description";
                activityDescription.textContent = activity.description;

                // Buttons
                const activityButtons = document.createElement("div");
                activityButtons.className = "activity-buttons";

                const editButton = document.createElement("button");
                editButton.className = "small-btn edit-btn";
                editButton.textContent = "Edit Activity";

                const deleteButton = document.createElement("button");
                deleteButton.className = "small-btn delete-btn";
                deleteButton.textContent = "Delete Activity";

                // Edit activity
                editButton.addEventListener("click", function () {

                    const newTitle = prompt(
                        "Enter activity name:",
                        activity.title
                    );

                    if (newTitle === null) {
                        return;
                    }

                    if (newTitle.trim() === "") {
                        alert("Activity name cannot be empty.");
                        return;
                    }

                    const newDescription = prompt(
                        "Enter activity description:",
                        activity.description || ""
                    );

                    if (newDescription === null) {
                        return;
                    }

                    activity.title = newTitle.trim();
                    activity.description = newDescription.trim();

                    renderItinerary();

                });

                // Delete activity
                deleteButton.addEventListener("click", function () {

                    const confirmed = confirm(
                        "Are you sure you want to delete this activity?"
                    );

                    if (!confirmed) {
                        return;
                    }

                    day.activities = day.activities.filter(function (item) {
                        return item.id !== activity.id;
                    });

                    renderItinerary();

                });

                activityButtons.appendChild(editButton);
                activityButtons.appendChild(deleteButton);

                // Assemble activity
                activityCard.appendChild(activityTop);
                activityCard.appendChild(activityName);
                activityCard.appendChild(activityDescription);
                activityCard.appendChild(activityButtons);

                dayBody.appendChild(activityCard);

            });

            // Add activity button
            const addActivityButton = document.createElement("button");

            addActivityButton.className = "add-activity-btn";
            addActivityButton.textContent = "+ Add Activity";

            addActivityButton.addEventListener("click", function () {

                const activityName = prompt(
                    "Enter the name of the new activity:"
                );

                if (
                    activityName === null ||
                    activityName.trim() === ""
                ) {
                    return;
                }

                const activityDescription = prompt(
                    "Enter activity description:"
                );

                if (activityDescription === null) {
                    return;
                }

                const activityTime = prompt(
                    "Choose activity time: Morning, Afternoon, or Evening"
                );

                if (activityTime === null) {
                    return;
                }

                const validTimes = [
                    "Morning",
                    "Afternoon",
                    "Evening"
                ];

                const selectedTime = validTimes.find(function (time) {
                    return time.toLowerCase() === activityTime.trim().toLowerCase();
                });

                if (!selectedTime) {

                    alert(
                        "Please enter Morning, Afternoon, or Evening."
                    );

                    return;

                }

                const newActivity = {

                    id: Date.now() + Math.floor(Math.random() * 1000),
                    time: selectedTime,
                    title: activityName.trim(),
                    description: activityDescription.trim()

                };

                day.activities.push(newActivity);

                renderItinerary();

            });

            dayBody.appendChild(addActivityButton);

            // Assemble day
            dayCard.appendChild(dayHeader);
            dayCard.appendChild(dayBody);

            editorDays.appendChild(dayCard);

        });

    }

    renderItinerary();

    // Save trip
    saveTripButton.addEventListener("click", function () {

        localStorage.setItem(
            "tripPlannerData",
            JSON.stringify(trip)
        );

        saveMessage.classList.remove("hidden");

        saveMessage.textContent =
            "Your itinerary has been saved successfully!";

    });

});
