# TripPlanner — Plan Less. Explore More.

## About the Project

TripPlanner is a dynamic travel-planning website designed to help users explore destinations, organize their travel itineraries, and estimate trip expenses in one place.

The website allows users to discover destinations in Egypt and around the world, customize their trip preferences, generate suggested itineraries, manage activities, and calculate estimated travel budgets.

## Project Objectives

- Provide an easy way to explore travel destinations.
- Allow users to plan trips based on destination, duration, travel style, and budget level.
- Generate suggested daily itineraries.
- Allow users to customize their itineraries.
- Help users estimate their travel expenses.
- Provide a simple and user-friendly interface.

## Features

### 1. Home Page
- Introduction to TripPlanner.
- Featured destinations.
- Overview of how the website works.

### 2. Destinations Explorer
- Browse destinations in Egypt and worldwide.
- Search destinations.
- Filter destinations by region and travel type.
- View destination cards and relevant information.

### 3. Dynamic Destination Details
- Display destination information dynamically.
- View descriptions, attractions, and suggested activities.
- Navigate directly to trip planning for a selected destination.

### 4. Trip Planner
- Select a destination.
- Choose trip duration.
- Select travel style.
- Choose a budget level.
- Generate a suggested itinerary.

### 5. Itinerary Management
- View daily activities.
- Add new activities.
- Edit activities.
- Delete activities.
- Save itinerary modifications.

### 6. Budget Calculator
- Estimate accommodation costs.
- Estimate food expenses.
- Add transportation expenses.
- Estimate activity expenses.
- Add other expenses.
- Calculate total estimated cost and cost per day.
- Save budget information.

### 7. Contact Page
- Contact form with input validation.
- Store submitted messages locally.

## 📸 Project Screenshots

### 🏠 Home Page
<img src="screenshots/01-home.png.png" width="450">

### 🌍 Destinations
<img src="screenshots/02-destinations.png.png" width="450">

### 🔎 Search & Filters
<img src="screenshots/03-search-filter.png.png" width="450">

### 📍 Destination Details
<img src="screenshots/04-destination-details.png.png" width="450">

### ✈️ Trip Planner
<img src="screenshots/05-trip-planner.png.png" width="450">

### 🗓️ Generated Trip
<img src="screenshots/06-generated-trip.png.png" width="450">

### 📝 Itinerary Management
<img src="screenshots/07-itinerary.png.png" width="450">

### 💰 Budget Calculator
<img src="screenshots/09-budget.png.png" width="450">

### 📩 Contact Page
<img src="screenshots/10-contact.png.png" width="450">

## Technologies Used

- HTML5 — Structure and content.
- CSS3 — Styling and responsive layouts.
- Vanilla JavaScript — Dynamic functionality and interactivity.
- Local Storage — Client-side data persistence.

## Project Structure

```text
TripPlanner/
│
├── index.html
├── destinations.html
├── destination-details.html
├── plan-trip.html
├── itinerary.html
├── budget.html
├── contact.html
│
├── css/
│   ├── style.css
│   ├── responsive.css
│   ├── destinations.css
│   ├── destination-details.css
│   ├── planner.css
│   ├── itinerary.css
│   ├── budget.css
│   └── contact.css
│
├── js/
│   ├── main.js
│   ├── data.js
│   ├── destinations.js
│   ├── destination-details.js
│   ├── planner.js
│   ├── itinerary.js
│   ├── budget.js
│   └── contact.js
│
├── images/
│   ├── hero.jpg
│   ├── egypt/
│   └── international/
│
├── screenshots/
│   ├── 01-home.png
│   ├── 02-destinations.png
│   ├── 03-search-filter.png
│   ├── 04-destination-details.png
│   ├── 05-trip-planner.png
│   ├── 06-generated-trip.png
│   ├── 07-itinerary.png
│   ├── 08-itinerary-edit.png
│   ├── 09-budget-calculation.png
│   ├── 10-contact.png
│   ├── 11-contact-validation.png
│
└── README.md
```

## How to Run the Project

1. Download or clone the project.
2. Open the project folder.
3. Open `index.html` in a web browser.
4. Navigate through the website and use its features.

No backend server or database setup is required for the current implementation.

## Data Storage

TripPlanner uses the browser's Local Storage to save:

- Generated trip information.
- Itinerary modifications.
- Budget information.
- Contact form submissions.

The stored data is browser-specific and is not synchronized across devices.

## Limitations

- No backend server or database.
- Data is stored locally in the browser.
- Contact form messages are not sent to an actual email address.
- Budget values are user-provided estimates.
- Generated itineraries are suggestions and do not represent real-time bookings or reservations.

## Future Enhancements

- Integrate a real database.
- Implement user accounts and authentication.
- Add real-time weather information.
- Integrate maps and navigation.
- Provide real travel cost data.
- Enable trip sharing.
- Integrate real booking services.

## Project Motto

**Plan Less. Explore More.**
