//generate cells of rubik cube
document.querySelectorAll('.face').forEach(face => {
    for (let i = 0; i < 9; i++) {
        face.appendChild(document.createElement('div'));
    }
});

//logic of 3*3 rubik cube
const cube = {
    U: Array(9).fill('white'), //up
    D: Array(9).fill('yellow'), //down
    L: Array(9).fill('orange'), //left
    R: Array(9).fill('red'), //right
    F: Array(9).fill('green'), //front
    B: Array(9).fill('blue') //back
};

function renderFace(faceKey, faceElement) {
    const cells = faceElement.children;
    cube[faceKey].forEach((color, i) => {
        cells[i].style.backgroundColor = color;
    })
};

function renderCube() {
    renderFace('U', document.querySelector('.face.top'))
    renderFace('D', document.querySelector('.face.bottom'))
    renderFace('L', document.querySelector('.face.left'))
    renderFace('R', document.querySelector('.face.right'))
    renderFace('F', document.querySelector('.face.front'))
    renderFace('B', document.querySelector('.face.back'))
};

function rotateFaceCW(faceKey) {
    const oldFace = cube[faceKey].slice();

    cube[faceKey][0] = oldFace[6];
    cube[faceKey][1] = oldFace[3];
    cube[faceKey][2] = oldFace[0];
    cube[faceKey][3] = oldFace[7];
    cube[faceKey][4] = oldFace[4];
    cube[faceKey][5] = oldFace[1];
    cube[faceKey][6] = oldFace[8];
    cube[faceKey][7] = oldFace[5];
    cube[faceKey][8] = oldFace[2];
}
renderCube();

function getColumn(face, indexes) {
    return indexes.map(i => cube[face][i]);
}

function setColumn(face, indexes, values) {
    indexes.forEach((i, idx) => {
        cube[face][i] = values[idx];
    });
}
function cycle(arr1, arr2, arr3, arr4) {
    const temp = [...arr1];

    arr1.splice(0, arr1.length, ...arr4);
    arr4.splice(0, arr4.length, ...arr3);
    arr3.splice(0, arr3.length, ...arr2);
    arr2.splice(0, arr2.length, ...temp);
}
function moveR() {

    rotateFaceCW('R');

    const u = getColumn('U', [2, 5, 8]);
    const f = getColumn('F', [2, 5, 8]);
    const d = getColumn('D', [2, 5, 8]);
    const b = getColumn('B', [6, 3, 0]);

    setColumn('U', [2, 5, 8], f);
    setColumn('F', [2, 5, 8], d);
    setColumn('D', [2, 5, 8], b);
    setColumn('B', [6, 3, 0], u);

    renderCube();
}

function moveRpr() {
    moveR();
    moveR();
    moveR();
}
function moveR2() {
    moveR();
    moveR();
}



function moveU() {

    rotateFaceCW('U');

    const f = getColumn('F', [0, 1, 2]);
    const r = getColumn('R', [0, 1, 2]);
    const l = getColumn('L', [0, 1, 2]);
    const b = getColumn('B', [0, 1, 2]);

    setColumn('F', [0, 1, 2], r);
    setColumn('R', [0, 1, 2], b);
    setColumn('L', [0, 1, 2], f);
    setColumn('B', [0, 1, 2], l);

    renderCube();
}
function moveUpr() {
    moveU();
    moveU();
    moveU();
}
function moveU2() {
    moveU();
    moveU();
}
function moveD() {

    rotateFaceCW('D');

    const f = getColumn('F', [6, 7, 8]);
    const r = getColumn('R', [6, 7, 8]);
    const l = getColumn('L', [6, 7, 8]);
    const b = getColumn('B', [6, 7, 8]);

    setColumn('F', [6, 7, 8], l);
    setColumn('R', [6, 7, 8], f);
    setColumn('L', [6, 7, 8], b);
    setColumn('B', [6, 7, 8], r);

    renderCube();
}
function moveDpr() {
    moveD();
    moveD();
    moveD();
}
function moveD2() {
    moveD();
    moveD();
}


function moveL() {

    rotateFaceCW('L');

    const f = getColumn('F', [0, 3, 6]);
    const u = getColumn('U', [0, 3, 6]);
    const d = getColumn('D', [0, 3, 6]);
    const b = getColumn('B', [8, 5, 2]);

    setColumn('F', [0, 3, 6], u);
    setColumn('U', [0, 3, 6], b);
    setColumn('D', [0, 3, 6], f);
    setColumn('B', [8, 5, 2], d);

    renderCube();
}
function moveLpr() {
    moveL();
    moveL();
    moveL();
}
function moveL2() {
    moveL();
    moveL();
}


function moveF() {

    rotateFaceCW('F');

    const u = getColumn('U', [6, 7, 8]);
    const d = getColumn('D', [2, 1, 0]);
    const r = getColumn('R', [0, 3, 6]);
    const l = getColumn('L', [8, 5, 2]);

    setColumn('U', [6, 7, 8], l);
    setColumn('D', [2, 1, 0], r);
    setColumn('R', [0, 3, 6], u);
    setColumn('L', [8, 5, 2], d);

    renderCube();
}
function moveFpr() {
    moveF();
    moveF();
    moveF();
}
function moveF2() {
    moveF();
    moveF();
}

function moveB() {

    rotateFaceCW('B');

    const u = getColumn('U', [2, 1, 0]);
    const d = getColumn('D', [6, 7, 8]);
    const r = getColumn('R', [8, 5, 2]);
    const l = getColumn('L', [0, 3, 6]);

    setColumn('U', [2, 1, 0], r);
    setColumn('D', [6, 7, 8], l);
    setColumn('R', [8, 5, 2], d);
    setColumn('L', [0, 3, 6], u);

    renderCube();
}
function moveBpr() {
    moveB();
    moveB();
    moveB();
}
function moveB2() {
    moveB();
    moveB();
}

function applyMove(move) {
    if (move === 'R') {
        moveR();
    }
    else if (move === "R'") {
        moveRpr();
    }
    else if (move === 'R2') {
        moveR2();
    }
    else if (move === 'U') {
        moveU();
    }
    else if (move === "U'") {
        moveUpr();
    }
    else if (move === 'U2') {
        moveU2();
    }
    else if (move === 'L') {
        moveL();
    }
    else if (move === "L'") {
        moveLpr();
    }
    else if (move === 'L2') {
        moveL2();
    }
    else if (move === 'D') {
        moveD();
    }
    else if (move === "D'") {
        moveDpr();
    }
    else if (move === 'D2') {
        moveD2();
    }
    else if (move === 'F') {
        moveF();
    }
    else if (move === "F'") {
        moveFpr();
    }
    else if (move === 'F2') {
        moveF2();
    }
    else if (move === 'B') {
        moveB();
    }
    else if (move === "B'") {
        moveBpr();
    }
    else if (move === 'B2') {
        moveB2();
    }
}

function scramble_generator() {
    const moves = ["R", "R'", "R2",
        "L", "L'", "L2",
        "U", "U'", "U2",
        "D", "D'", "D2",
        "F", "F'", "F2",
        "B", "B'", "B2"];
    const axis = {
        "X": ["F", "B"],
        "Y": ["R", "L"],
        "Z": ["U", "D"]
    };
    function isSameAxis(a, b) {
        if (axis.X.includes(a) && axis.X.includes(b)) { return true }
        else if (axis.Y.includes(a) && axis.Y.includes(b)) { return true }
        else if (axis.Z.includes(a) && axis.Z.includes(b)) { return true }
        else { return false }
    }

    const scrlen = Math.floor(Math.random() * 3) + 19;
    let Generated_scramble = [];
    for (let i = 0; i < scrlen;) {
        const move = moves[Math.floor(Math.random() * moves.length)];
        if (Generated_scramble.length <= 0) {
            Generated_scramble.push(move);
            i++
        }
        else if (
            isSameAxis(Generated_scramble[Generated_scramble.length - 1][0], move[0])) {
            continue;
        }
        else {
            Generated_scramble.push(move);
            i++
        }
    }
    document.getElementById("scramble-string").textContent = Generated_scramble.join(" ");
    Generated_scramble.forEach(mv => {
        applyMove(mv)
    });
}
scramble_generator();

let timerState = "idle";
let startTime = 0;
let timerInterval = null;
let elapsedTime = 0;
let solveList = [];
const timerTab = document.getElementById("timer-tab");
const solvesTab = document.getElementById("solves-tab");
const timerPanel = document.getElementById("timer-panel");
const solvesPanel = document.getElementById("solves-panel");


function resetCube() {
    cube.U = Array(9).fill("white");
    cube.D = Array(9).fill("yellow");
    cube.L = Array(9).fill("orange");
    cube.R = Array(9).fill("red");
    cube.F = Array(9).fill("green");
    cube.B = Array(9).fill("blue");
    renderCube();
}


function startTimer() {
    startTime = performance.now();
    timerInterval = setInterval(() => {
        elapsedTime = performance.now() - startTime;
        document.getElementById("timer").textContent = formatTime(elapsedTime);

    }, 10);
    timerState = "running";
    document.getElementById("timer").style.color = "limegreen";
}

function stopTimer() {
    clearInterval(timerInterval);
    timerState = "idle";
    document.getElementById("timer").style.color = "";


    const finalTime = formatTime(elapsedTime);
    solveList.push(finalTime);
    updateSolveTable();
    updateStats();

    resetCube();
    scramble_generator();
}

function updateSolveTable() {
    const tableBody = document.getElementById("solve-body");
    tableBody.innerHTML = "";

    for (let displayIndex = 0; displayIndex < solveList.length; displayIndex++) {
        const realIndex = solveList.length - 1 - displayIndex;
        const row = document.createElement("tr");
        const currentSolves = solveList.slice(0, realIndex + 1);
        const ao5 = getAo5(currentSolves);

        row.innerHTML = `
            <td>${realIndex + 1}</td>
            <td>${solveList[realIndex]}</td>
            <td>${ao5}</td>
            <td class="delete-solve" data-index="${realIndex}">✖</td>
        `;

        tableBody.appendChild(row);
    }

    updateStats();
}

document.getElementById("solve-body").addEventListener("click", function (e) {
    if (e.target.classList.contains("delete-solve")) {
        const index = parseInt(e.target.dataset.index, 10);

        solveList.splice(index, 1);


        updateSolveTable()
    }
});

document.getElementById("clear-solves").addEventListener("click", function (e) {
    if (!solveList.length) return;
    const sure = confirm("واقعا همه حل هاتو پاک میکنی؟؟؟؟");
    if (!sure) return;

    solveList = [];

    updateSolveTable();
});


window.addEventListener('keydown', function (e) {
    if (e.code === 'Space' && e.target === document.body) {
        e.preventDefault();
    }
});

const handleInputStart = (e) => {
    if (timerState === "idle") {
        timerState = "ready";
        document.getElementById("timer").style.color = "red"; // قرمز هنگام نگه داشتن
    } else if (timerState === "running") {
        stopTimer();
    }
};

const handleInputEnd = (e) => {
    if (timerState === "ready") {
        startTimer();
    }
};

let isTouch = false;
document.addEventListener("touchstart", () => {
    isTouch = true;
});

function handleStart() {
    if (timerState === "idle") {
        timerState = "ready";
        document.getElementById("timer").style.color = "red";
    } else if (timerState === "running") {
        stopTimer();
    }
}

function handleEnd() {
    if (timerState === "ready") {
        startTimer();
    }
}

document.addEventListener("keydown", (e) => {
    if (e.code === "Space" && timerPanel.classList.contains("active")) {
        e.preventDefault();
        handleStart();
    }
});

document.addEventListener("keyup", (e) => {
    if (e.code === "Space" && timerPanel.classList.contains("active")) {
        e.preventDefault();
        handleEnd();
    }
});


timerPanel.addEventListener("mousedown", () => {
    if (!isTouch) handleStart();
});

timerPanel.addEventListener("mouseup", () => {
    if (!isTouch) handleEnd();
});


timerPanel.addEventListener("touchstart", (e) => {
    e.preventDefault();
    handleStart();
}, { passive: false });

timerPanel.addEventListener("touchend", (e) => {
    e.preventDefault();
    handleEnd();
}, { passive: false });


function formatTime(ms) {

    let totalSeconds = Math.floor(ms / 1000);
    let minutes = Math.floor(totalSeconds / 60);
    let seconds = totalSeconds % 60;
    let centiseconds = Math.floor((ms % 1000) / 10);

    if (minutes === 0) {
        return `${seconds}.${String(centiseconds).padStart(2, "0")}`;
    } else {
        return `${minutes}:${String(seconds).padStart(2, "0")}.${String(centiseconds).padStart(2, "0")}`;
    }

}

function getAo5(times) {
    if (times.length < 5) return "";


    const last5 = times.slice(-5).map(t => parseTime(t));


    const sorted = [...last5].sort((a, b) => a - b);
    const trimmed = sorted.slice(1, 4); // delete best and worst solve

    const avg = trimmed.reduce((sum, t) => sum + t, 0) / 3;
    return formatTime(avg);
}


function parseTime(timeStr) {

    let minutes = 0;
    let seconds = 0;
    let centiseconds = 0;

    if (timeStr.includes(":")) {
        const parts = timeStr.split(":");
        minutes = parseInt(parts[0]);
        const secParts = parts[1].split(".");
        seconds = parseInt(secParts[0]);
        centiseconds = parseInt(secParts[1]);
    } else {
        const secParts = timeStr.split(".");
        seconds = parseInt(secParts[0]);
        centiseconds = parseInt(secParts[1]);
    }

    return (minutes * 60000) + (seconds * 1000) + (centiseconds * 10);
}

timerTab.addEventListener("click", (e) => {
    e.stopPropagation();
    timerPanel.classList.add("active");
    solvesPanel.classList.remove("active");
    timerTab.classList.add("active");
    solvesTab.classList.remove("active");
});

solvesTab.addEventListener("click", (e) => {
    e.stopPropagation();
    solvesPanel.classList.add("active");
    timerPanel.classList.remove("active");
    solvesTab.classList.add("active");
    timerTab.classList.remove("active");
});

function getBestTime() {
    if (solveList.length === 0) return "-";
    const times = solveList.map(t => parseTime(t));
    const best = Math.min(...times);

    return formatTime(best);
}

function getBestAo5() {
    if (solveList.length < 5) return "-";
    let best = Infinity;
    for (let i = 0; i <= solveList.length - 5; i++) {
        const slice = solveList.slice(i, i + 5).map(t => parseTime(t));
        const sorted = [...slice].sort((a, b) => a - b);
        const trimmed = sorted.slice(1, 4);
        const avg = trimmed.reduce((s, t) => s + t, 0) / 3;

        if (avg < best) best = avg;
    }

    return formatTime(best);
}

function getLastAo5() {
    if (solveList.length < 5) return "-";
    return getAo5(solveList);
}
function getLastAo12() {
    if (solveList.length < 12) return "-";

    const last12 = solveList.slice(-12).map(t => parseTime(t));
    const sorted = [...last12].sort((a, b) => a - b);
    const trimmed = sorted.slice(1, 11);
    const avg = trimmed.reduce((s, t) => s + t, 0) / 10;
    return formatTime(avg)
}

function updateStats() {
    document.getElementById("best-time").textContent = getBestTime();
    document.getElementById("best-ao5").textContent = getBestAo5();
    document.getElementById("last-ao5").textContent = getLastAo5();
    document.getElementById("last-ao12").textContent = getLastAo12();
}

