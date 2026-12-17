# CSUN Campus Challenge

Starter project for COMP 484 Project 4. Assigned location: Arbor Grill (D5).

## Setup
1. Replace YOUR_API_KEY in index.html with your own restricted Maps JavaScript API key. Enable billing and the API.
2. Serve the folder using VS Code Live Server (port 5500). Test in Chrome.
3. Verify all five building boundaries using the campus map. In setup mode double-clicking displays latitude and longitude. Collect the southwest and northeast corners of each building. Replace each null in script.js with an object of the form `{south: number, west: number, north: number, east: number}` using actual measured coordinates. The initial campus center is approximate; adjust zoom and center if needed.
4. Test correct and incorrect guesses, final score, timer, restart, and high score. Publish only with appropriate website and API restrictions. Browser API keys are visible to visitors.

The building bounds are intentionally unfinished rather than fabricated. Review and personalize the code for the individual assignment. No live Google Maps test has been performed.
