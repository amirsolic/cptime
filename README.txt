CPtimer - Professional Rubik's Cube Timer

1. Project Purpose & Overview (For General Users)

What does this project do?

CPtimer is a web application for timing Rubik's cube solves. If you have a Rubik's cube and want to know how fast you can solve it, this tool is exactly for that!

For those who don't know Rubik's cube:

- You have a digital timer that gets ready when you hold down the Space key or click on the screen, and starts when you release it.
- Before starting, a scramble (random moves) is shown to you so you can scramble your physical cube accordingly.
- After solving the cube, you stop the timer and your time gets saved.
- All your times are stored in the Solves section, and statistics like Best Time, Best Average of 5, and Last Average of 12 are calculated for you.

Scramble Logic and Its Relationship with the Cube Image

Scramble means a random sequence of moves (like R, U', F2, etc.) shown to you before starting the timer so you can scramble your physical cube to the same starting position. The goal is to ensure all solves start from the same state, making it fair.

What does the cube image have to do with the scramble?

In this project, a virtual cube is displayed on the screen. When a new scramble is generated, the same moves are automatically applied to the virtual cube. This serves two purposes:

1. Better understanding of the scramble - If you're a beginner and not familiar with move notations (like R, U', F2), you can see what each move does to the cube.
2. Scramble verification - You can check if the generated scramble is reasonable (e.g., no consecutive moves on the same axis).

How the scramble logic is implemented in this project:

Step 1 - Define all possible moves:
const moves = ["R", "R'", "R2", "L", "L'", "L2", "U", "U'", "U2", "D", "D'", "D2", "F", "F'", "F2", "B", "B'", "B2"];
Each move consists of a letter (rotation direction) and a symbol (type of rotation: normal, inverse, or double turn).

Step 2 - Prevent consecutive moves on the same axis:
const axis = {
    "X": ["F", "B"],
    "Y": ["R", "L"],
    "Z": ["U", "D"]
};
If two consecutive moves are on the same axis (e.g., "R" followed by "L"), the scramble becomes unprofessional. This function checks that the new move is not on the same axis as the previous move.

Step 3 - Generate scramble with random length:
const scrlen = Math.floor(Math.random() * 3) + 19;
The scramble length is randomly chosen between 19 and 21 moves (official Rubik's cube competition standard).

Step 4 - Apply moves to the virtual cube:
Generated_scramble.forEach(mv => { applyMove(mv); });
After generating the move sequence, each move is sent to the applyMove function. This function calls the appropriate function (e.g., moveR() or moveUpr()) based on the move name and updates the virtual cube.

Step 5 - Display the scramble to the user:
document.getElementById("scramble-string").textContent = Generated_scramble.join(" ");
The move sequence is shown as text (e.g., "R U' F2 L B R' ...") to the user so they can apply it to their physical cube.
2. Code Reading Guide (Suggested Path to Understand the Project)

If you want to read and understand the code of this project, I recommend following this path:

Step 1: Main HTML Structure (cptimer.html)
- Get familiar with the main sections of the page:
  - Timer (div id="timer")
  - Scramble (div id="scramble-string")
  - Virtual cube (div id="cube-net")
  - Solves list (tbody id="solve-body")

Step 2: Styles (style.css)
- How the cube is laid out with Grid CSS (#cube-net and .face sections)
- Responsive design with @media for mobile
- Visual effects (gradients on timer and tabs)

Step 3: Main JavaScript Logic (script.js) - Read in this order:

Part 1: Cube Simulator (lines 1 to 200)
1. Cube data structure (cube object) - each face is an array of 9 colors
2. Face rotation functions (rotateFaceCW)
3. Move functions (moveR, moveU, moveF, ...)
4. Scramble generator (scramble_generator) - includes logic to prevent same-axis consecutive moves

Part 2: Timer Logic (lines 200 to 300)
1. Timer state variables (timerState, startTime, elapsedTime)
2. Main functions (startTimer, stopTimer)
3. Event handling (keydown/keyup, mousedown/mouseup, touchstart/touchend)

Part 3: Solve Storage and Display (lines 300 to 400)
1. solveList array - main storage for all times
2. updateSolveTable function - displays the solves table
3. Deleting solves (single and batch)

Part 4: Statistics and Calculations (lines 400 to end)
1. Time conversion (formatTime and parseTime)
2. Average calculations (getAo5, getBestAo5, getLastAo12)
3. Statistics update (updateStats)

Cube Simulator Functions:

- renderCube() : Displays the current cube state on the page
- rotateFaceCW(faceKey) : Rotates a face 90 degrees clockwise
- applyMove(move) : Executes a move (e.g., "R" or "U'")
- scramble_generator() : Generates a random scramble with 19-21 moves, no same-axis repeats

Timer Functions:

- startTimer() : Starts the timer and updates every 10 milliseconds
- stopTimer() : Stops the timer, saves the time, and generates a new scramble
- formatTime(ms) : Converts milliseconds to minutes:seconds.centiseconds format
- parseTime(timeStr) : Converts time string to milliseconds for calculations

Statistics Functions:

- getAo5(times) : Calculates average of 5 (removes best and worst)
- getBestAo5() : Finds the best average of 5 across all solves
- getLastAo12() : Calculates the average of the last 12 solves
- updateStats() : Updates all statistics on the page

Solve Management Functions:

- updateSolveTable() : Rebuilds the solves table with the latest data
- Delete a specific solve (by clicking on the X button)
- Delete all solves (with user confirmation)

Project Development

This project was developed with the assistance of artificial intelligence.
Thank you for your attention.