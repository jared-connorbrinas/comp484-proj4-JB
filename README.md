# CSUN Campus Challenge

## COMP 484 - Project 4: Google Maps API

### Live Website

[Play CSUN Campus Challenge](https://jared-connorbrinas.github.io/comp484-proj4-JB/)

## Project Description

CSUN Campus Challenge is an interactive map-based quiz that tests
the player's knowledge of the California State University,
Northridge campus.

The project uses the Google Maps JavaScript API to display the
campus map, detect user interactions, and highlight correct
building locations.

The quiz randomizes the order of campus locations every time
the player starts or restarts the game, making each playthrough
more engaging.

## How to Play

1. Read the campus location displayed in the question panel.
2. Double-click where you think the location is on the map.
3. A green rectangle indicates a correct answer.
4. A red rectangle reveals the correct location for an incorrect answer.
5. Complete all five questions to receive your final score.
6. Click "Restart Quiz" to play again with a randomized question order.

## Campus Locations

- Arbor Grill (Assigned Location - D5)
- University Library
- Student Recreation Center
- Bayramian Hall
- Jacaranda Hall

## Features

- Interactive Google Maps integration
- Five campus location questions
- Randomized question order on every new game
- Fisher-Yates shuffle algorithm
- No duplicate questions during a playthrough
- Double-click event detection
- Green and red answer rectangles
- Disabled map panning and zooming
- Hidden building labels
- Real-time score tracking
- Answer history
- Final score and percentage
- Gameplay timer
- Persistent high score using localStorage
- Restart functionality
- Responsive website layout

## Extra Functionality

### Randomized Questions

The Fisher-Yates shuffle algorithm randomizes the order of
the five campus locations whenever the quiz starts or restarts.
Each location appears exactly once per game.

### Gameplay Timer

The timer tracks how long the player takes to complete
all five questions and displays the completion time.

### High Score

The player's highest score is saved using localStorage,
allowing the best score to remain available after refreshing
or reopening the website.

### Answer History

The quiz records each answer and displays whether the
player answered correctly or incorrectly.

## Technologies Used

- HTML5
- CSS3
- JavaScript
- Google Maps JavaScript API
- GitHub Pages

## Project Files

| File | Description |
| --- | --- |
| index.html | Website structure and API integration |
| style.css | Website styling and responsive layout |
| script.js | Map initialization, quiz logic, randomization, scoring, and timer |
| README.md | Project documentation |

## Running Locally

1. Clone or download the repository.
2. Open the project folder in Visual Studio Code.
3. Configure a valid Google Maps JavaScript API key.
4. Launch index.html using Live Server.
5. Open the website in Google Chrome.

## References

- [Google Maps JavaScript API](https://developers.google.com/maps/documentation/javascript)
- [Adding a Google Map](https://developers.google.com/maps/documentation/javascript/adding-a-google-map)
- [Google Maps Event Listeners](https://developers.google.com/maps/documentation/javascript/examples/event-arguments)
- [Drawing Rectangles](https://developers.google.com/maps/documentation/javascript/examples/rectangle-simple)

## Author

Jared Brinas

California State University, Northridge

COMP 484 - Web Development

Fall 2026