// ========================================
// Campus Location Boundaries
// ========================================

function createBounds(lat, lng, height, width) {
    return {
        north: lat + height / 2,
        south: lat - height / 2,
        east: lng + width / 2,
        west: lng - width / 2
    };
}

const locations = [
    {
        name: "Arbor Grill",
        bounds: {
            north: 34.241220,
            south: 34.241078,
            east: -118.529591,
            west: -118.529720
        }
    },
    {
        name: "University Library",
        bounds: {
            north: 34.240404,
            south: 34.239925,
            east: -118.528669,
            west: -118.530010
        }
    },
    {
        name: "Student Recreation Center",
        bounds: {
            north: 34.240537,
            south: 34.239375,
            east: -118.524763,
            west: -118.525149
        }
    },
    {
        name: "Bayramian Hall",
        bounds: createBounds(
            34.240395,
            -118.530911,
            0.0004,
            0.0005
        )
    },
    {
        name: "Jacaranda Hall",
        bounds: createBounds(
            34.241566,
            -118.528314,
            0.0005,
            0.0006
        )
    }
];

// ========================================
// Global Variables
// ========================================

let map;
let index;
let score;
let started;
let timer;
let rectangles = [];

const total = locations.length;
const $ = id => document.getElementById(id);

// ========================================
// Randomize Campus Locations
// ========================================

// Fisher-Yates shuffle algorithm
function shuffleLocations() {
    for (let i = locations.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));

        [locations[i], locations[j]] =
            [locations[j], locations[i]];
    }
}

// ========================================
// Initialize Google Maps
// ========================================

function initMap() {
    map = new google.maps.Map($("map"), {
        center: {
            lat: 34.2402,
            lng: -118.5280
        },

        zoom: 17,

        // Disable panning and zooming
        gestureHandling: "none",
        disableDefaultUI: true,
        disableDoubleClickZoom: true,
        keyboardShortcuts: false,
        clickableIcons: false,

        // Hide labels so answers are not visible
        styles: [
            {
                featureType: "all",
                elementType: "labels",
                stylers: [
                    { visibility: "off" }
                ]
            }
        ]
    });

    // Fit all five locations inside the map
    const campusBounds = new google.maps.LatLngBounds();

    locations.forEach(location => {
        campusBounds.extend({
            lat: location.bounds.north,
            lng: location.bounds.east
        });

        campusBounds.extend({
            lat: location.bounds.south,
            lng: location.bounds.west
        });
    });

    map.fitBounds(campusBounds, 50);

    // Listen for player interactions
    map.addListener("dblclick", answer);
    $("restart").addEventListener("click", reset);

    reset();
}

// ========================================
// Timer and Statistics
// ========================================

function elapsed() {
    return Math.floor((Date.now() - started) / 1000);
}

function update() {
    $("stats").textContent =
        `Question ${Math.min(index + 1, total)}/${total} | ` +
        `Score ${score}/${total} | Time: ${elapsed()}s`;
}

// ========================================
// Restart Quiz
// ========================================

function reset() {
    clearInterval(timer);

    // Randomize question order for every new game
    shuffleLocations();

    // Remove previous answer rectangles
    rectangles.forEach(rectangle => {
        rectangle.setMap(null);
    });

    rectangles = [];

    // Reset quiz variables
    index = 0;
    score = 0;
    started = Date.now();

    $("history").replaceChildren();
    $("feedback").textContent = "";
    $("feedback").className = "";
    $("setup").textContent = "";

    // Display the first randomized question
    $("question").textContent =
        `Where is ${locations[0].name}?`;

    showBest();
    update();

    timer = setInterval(update, 1000);
}

// ========================================
// High Score
// ========================================

function showBest() {
    try {
        const bestScore =
            localStorage.getItem("csunBest") || "0";

        $("best").textContent =
            `Best score: ${bestScore}/${total}`;

    } catch (error) {
        $("best").textContent = "High score unavailable";
    }
}

// ========================================
// Check Player Answer
// ========================================

function answer(event) {
    // Stop accepting answers when the quiz ends
    if (index >= total) {
        return;
    }

    const location = locations[index];

    // Create the correct answer boundaries
    const correctBounds = new google.maps.LatLngBounds(
        {
            lat: location.bounds.south,
            lng: location.bounds.west
        },
        {
            lat: location.bounds.north,
            lng: location.bounds.east
        }
    );

    // Check whether the selected point is correct
    const correct = correctBounds.contains(event.latLng);

    if (correct) {
        score++;
    }

    // Select the appropriate feedback color
    const color = correct ? "#16823e" : "#c52233";

    // Display the correct location on the map
    const rectangle = new google.maps.Rectangle({
        map: map,
        bounds: location.bounds,
        strokeColor: color,
        strokeWeight: 3,
        fillColor: color,
        fillOpacity: 0.35,
        clickable: false
    });

    rectangles.push(rectangle);

    // Display feedback
    const result = correct ? "Correct!" : "Incorrect!";

    $("feedback").textContent =
        `${location.name}: ${result}`;

    $("feedback").className =
        correct ? "correct" : "wrong";

    // Record the answer in the history panel
    const listItem = document.createElement("li");

    listItem.textContent =
        `${location.name}: ${result}`;

    listItem.className =
        correct ? "correct" : "wrong";

    $("history").append(listItem);

    // Advance to the next question
    index++;
    update();

    if (index === total) {
        finishQuiz();
    } else {
        $("question").textContent =
            `Where is ${locations[index].name}?`;
    }
}

// ========================================
// Finish Quiz
// ========================================

function finishQuiz() {
    clearInterval(timer);

    const finalTime = elapsed();
    const percentage = Math.round((score / total) * 100);

    $("question").textContent = "Quiz Complete!";

    $("feedback").textContent =
        `You scored ${score}/${total} (${percentage}%) ` +
        `in ${finalTime} seconds!`;

    $("feedback").className =
        score === total ? "correct" : "";

    // Save the highest score
    try {
        const previousBest = Number(
            localStorage.getItem("csunBest") || 0
        );

        const newBest = Math.max(score, previousBest);

        localStorage.setItem(
            "csunBest",
            String(newBest)
        );

    } catch (error) {
        // Continue if local storage is unavailable
    }

    showBest();
}

// ========================================
// Google Maps API Callback
// ========================================

window.initMap = initMap;