// why is this so silly why it doesnt initialise when its down there huh 
const day22buttons = {
    cuddle: {
        name: "Emergency CUDS",
        message: "VIRTUAL CUDDLE ATTACK! CUDS CUDS CUDS CUDS CUDS CUDS CUDS CUDS CUDS CUDS CUDS CUDS CUDS CUDS CUDS CUDS CUDS CUDS CUDS CUDS CUDS CUDS CUDS + 1 huge cuddle reserved upon reunion."
    },
    kimchis: {
        name: "Emergency KIMCHIS",
        message: "VIRTUAL KIMCHI ATTACK! KIMCHIS KIMCHIS KIMCHIS KIMCHIS KIMCHIS KIMCHIS KIMCHIS KIMCHIS KIMCHIS KIMCHIS KIMCHIS KIMCHIS + 48 kimchis upon reunion. the kimchis are fermenting..."
    },
    missing_you: {
        name: "I MISS U",
        message: "i miss u too bonobo. i miss u so much. just a few more sleepiessss."
    },
    bedtime: {
        name: "Goodnight my bonobo",
        message: "goodnight my bonobo. sleep well and dream of me. i love you so much. wish i could cuddle you to sleep tonigh."
    },
    morning: {
        name: "Good morning my bonobo",
        message: "good morning my bonobo. i hope you'll have a good day today. missing u lots but u make sure to have fun and vibe."
    },
    afternoon: {
        name: "Good afternoon my bonobo",
        message: "good afternoon my bonobo. u having fun? make sure to eat and drink enough stuff!"
    },
    compliments: {
        name: "u incredible bonobo",
        message: "never forget u are the cutest most handsome funny smart bo in existence"
    },
    love: {
        name: "i love you",
        message: "i love you so much bo bo, even when im not there in person"
    },
    stess: {
        name: "if im stessy",
        message: "i love you - that's not changing. sorry for being stessy bonobo, its probably cause i miss u too much"
    },
    u_stess: {
        name: "if u stessy",
        message: "DONT BE STESSY BONOBO THERES NOTHING TO BE STESSY ABOUT!! i love you so muchhhhhhhh. if the stess is cause of me apologies hehe... can't wait for you to come to me in a few days :) if u just stessed, thats ok, tell me about it tho and i can send you cute pics of my silly bo pace. or anything else. love u always"
    },
    maintenance: {
        name: "ERROR 404: GIRLFRIEND NOT FOUND.",
        message: "Recommended action: administer snacks, initiate video call, and await reunion."
    },
    blep: {
        name: "BLEP."
    },
    simulator: {
        name: "bonobo simulator",
        message: "bonoboooooo... where are you.... attention please.... hi. hihihihihihihihi. can we do cudddddsssssssss. HUMPH i want attention!! bo bo bo bo bo bo bo bo bo bo. come hereeeeeeeeeeee. i nub uuuuuuuuu booooooooooooo booooooooooo."
    },
    motivation: {
        name: "bonobo motivation",
        message: "YOU CAN DO IT MY BO! I DONT KNOW WHAT YOU'RE DOING BUT U GOT THIS BO BO!"
    },
    gnames: {
        name: "games",
        message: "u playing games??? call this bono!!! i wanna seeeeeeee"
    },
    text: {
        name: "text me bonoooooo",
        message: "i miss u so much i wanna see your face and minibo and hear your voice and text you pmease..."
    },
};

// ENVELOPE CLICKING + ANIMATION
// creating a variable envelopes, selecting all the elements that have the class envelope (+ document refers to the html file)
const envelopes = document.querySelectorAll('.envelope');

// defining a function for openEnvelope, taking an event as the parameter
function openEnvelope(event) {

    // creating a variable today, setting it to the current date
    const today = new Date();

    // creating a variable day, setting it to the number of the id of the event target which is the envelope that was clicked
    const day = Number(event.target.id);

    // creating a variable unlockDate, setting it to the date of the day the envelope can be accessed (11=dec), taking day from the id
    const unlockDate = new Date(2026, 11, day);

    // checking if today is less than unlockDate, in which case it will alert "bonobo should wait"
    if (today < unlockDate) {
        alert("bonobo should wait");
        return;
    }

    // changing the source of the image to the opened envelope
    event.target.src = "assets/envelope_opened.png";

    // storing opened envelopes in local storage, so that they remain opened when the page is refreshed
    localStorage.setItem(day, "opened");

    // opening the html file for the day in the same window 
    // window.open("open day depending on which const day is.html", open on same window);
    // ` backticks allow for variables to be added to the string so that the correct day shows up
    window.open(`days/day${day}.html`, '_self');
}

// selecting all the elements with the class calendar_png and storing them in a variable returnEnvelope
const returnEnvelope = document.querySelectorAll('.calendar_png');

// defining a function returnToCalendar, which will redirect the user to the calendar page
function returnToCalendar() {
    window.location.href = '../calendar.html';
}

// adding an event listener to each return envelope, listening for the click event, and calling returnToCalendar
returnEnvelope.forEach(returnEnvelope => {
    returnEnvelope.addEventListener('click', returnToCalendar);
});

// adding an event listener to each envelope, listening for the click event, and calling openEnvelope
// forEach is like a for loop
// => is an arrow function, which is a shorthand for function() {} - so for each envelope, run the following
envelopes.forEach(envelope => {
    // adding an event listener to the envelope, listening for the click event, and calling openEnvelope
    envelope.addEventListener('click', openEnvelope);
    if (localStorage.getItem(envelope.id) === "opened") {
        envelope.src = "assets/envelope_opened.png";
    }
});

// day 5 whack a bonobo
document.addEventListener(
    "DOMContentLoaded", function () {
        const holes =
            document.querySelectorAll(".hole");
        const startButton =
            document.getElementById("startButton");
        const endButton =
            document.getElementById("endButton");
        const scoreDisplay =
            document.getElementById("score");
        const timerDisplay =
            document.getElementById("timer");

        let timer;
        let score = 0;
        let countdown;
        let moleInterval;

        // Set the initial state to game over
        let gameOver = true;

        function comeout() {
            holes.forEach(hole => {
                hole.classList.remove('mole');
                hole.removeEventListener(
                    'click', handleMoleClick);
            });

            let random = holes[Math.floor(Math.random() * 9)];

            random.classList.add('mole');
            random.addEventListener('click', handleMoleClick);
        }

        function handleMoleClick() {
            if (!gameOver) {
                score++;
                scoreDisplay.textContent = `Score: ${score}`;
            }
            this.classList.remove('mole');
        }

        function startGame() {
            if (!gameOver) {

                // Prevent starting the game 
                // again if it's already in progress
                return;
            }

            gameOver = false;
            score = 0;
            scoreDisplay.textContent = `Score: ${score}`;
            timer = 60;
            timerDisplay.textContent = `Time: ${timer}s`;

            startButton.disabled = true;
            endButton.disabled = false;

            countdown = setInterval(() => {
                timer--;
                timerDisplay.textContent = `Time: ${timer}s`;

                if (timer <= 0) {
                    clearInterval(countdown);
                    gameOver = true;
                    alert(`Game Over!\nYour final score: ${score}`);
                    if (score >= 20) {
                        alert("you have done well, PLABONO")
                    } else {
                        alert("try again to find out who you truly are bonobo")
                    }
                    startButton.disabled = false;
                    endButton.disabled = true;
                }
            }, 600);

            moleInterval = setInterval(() => {
                if (!gameOver) comeout();
            }, 600);

            console.log("Game started");
        }

        function endGame() {
            clearInterval(countdown);
            clearInterval(moleInterval);
            gameOver = true;
            alert(`Game Ended!\nYour final score: ${score}`);
            score = 0;
            timer = 60;
            scoreDisplay.textContent = `Score: ${score}`;
            timerDisplay.textContent = `Time: ${timer}s`;
            startButton.disabled = false;
            endButton.disabled = true;
        }

        startButton.addEventListener("click", startGame);
        endButton.addEventListener("click", endGame);
    });


// localStorage.clear(); // Clear local storage for testing purposes

// day 17


const missions = {
    lunch: {
        title: "LUNCH AT G&D",
        objective: "Get lunch at G&Ds with your girlfriend.",
        bonus: "Buy her meal.",
        reward: "+ ♥ Girlfriend is well fed",
    },
    flowers: {
        title: "FLOWERS FOR GIRLFRIEND",
        objective: "Buy flowers for your girlfriend.",
        reward: "+ ♥ Girlfriend will appreciate this",
    },
    port_meadow: {
        title: "PORT MEADOW",
        objective: "Take your girlfriend to Port Meadow.",
        bonus: "Go after dark.",
        reward: "+ ♥ Nostalgia and romance",
    },
    train: {
        title: "TRAIN TO LONDON",
        objective: "Take your girlfriend to London.",
        reward: "+ ★ New area unlocked",
    },
    picnic: {
        title: "PICNIC AT SOUTH PARK",
        objective: "Go to South Park with your girlfriend for a picnic.",
        bonus: "Bring the picnic blanket.",
        reward: "+ ♥ Relationship strengthened",
    },
    cafe: {
        title: "CAFE DATE",
        objective: "Take your girlfriend to a cafe.",
        bonus: "Buy her chocolates.",
        reward: "+ ♥ Quality time increased"
    },
    seoulplaza: {
        title: "BUY SNACKS AT SEOUL PLAZA",
        objective: "Buy a snack and a drink for your girlfriend at Seoul Plaza.",
        reward: "+ ★ Inventory restocked"
    }
};


function openMission(id, marker) {
    const mission = missions[id];
    if (!mission) return;

    document.getElementById("mission-title").textContent = mission.title;
    document.getElementById("mission-objective").textContent = mission.objective;
    document.getElementById("mission-bonus").textContent = mission.bonus;
    document.getElementById("mission-reward").textContent = mission.reward;

    const popup = document.getElementById("missionpopup");

    popup.style.left = marker.style.left;
    popup.style.top = marker.style.top;
    popup.style.display = "block";
}

function closeMission() {
    document.getElementById("missionpopup").style.display = "none";
}


const map = document.getElementById("oxfordmap");

if (map) {
    map.addEventListener("click", function (event) {
        const rect = map.getBoundingClientRect();

        const left = ((event.clientX - rect.left) / rect.width) * 100;
        const top = ((event.clientY - rect.top) / rect.height) * 100;

        console.log(`left: ${left.toFixed(2)}%; top: ${top.toFixed(2)}%;`);
    });
}

// day 22

function openPopup(id) {
    const button = day22buttons[id];

    if (!button) return;

    document.getElementById("day22-title").textContent = button.name;
    document.getElementById("day22-message").textContent = button.message;

    document.getElementById("message-popup").style.display = "block";
}


function closeButton() {
    document.getElementById("message-popup").style.display = "none";
}

// day 25 crossword

const crosswordAnswers = [
    "A....K......K...",
    "GLAIVE..B...I...",
    "A....L..O.PENNIB",
    "I..SAPIENZA.G...",
    "N..H....O.T.F..P",
    ".LIONEL.B.C.R..A",
    "...U..APOTHEOSIS",
    ".POLARS...E.S..T",
    ".R.D..EMITS.TOIL",
    "FOREVER....P...I",
    ".M.R..C....L...V",
    ".I.SCOURGE.ADORE",
    ".S....T....B...S",
    ".E....THEPOOL...",
    "......E....N....",
    ".FINGERAGE.O...."
]


function getCrosswordNumbers() {
    const numbers = {};
    let clueNumber = 1;

    const rows = crosswordAnswers.length;
    const cols = 16;

    for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {

            // Ignore black squares.
            if (crosswordAnswers[row][col] === ".") continue;

            // Check whether this starts an across word.
            const startsAcross =
                (col === 0 || crosswordAnswers[row][col - 1] === ".") &&
                col + 1 < cols &&
                crosswordAnswers[row][col + 1] !== ".";

            // Check whether this starts a down word.
            const startsDown =
                (row === 0 || crosswordAnswers[row - 1][col] === ".") &&
                row + 1 < rows &&
                crosswordAnswers[row + 1][col] !== ".";

            if (startsAcross || startsDown) {
                numbers[`${row}-${col}`] = clueNumber;
                clueNumber++;
            }
        }
    }

    return numbers;
}

function createCrossword() {
    const grid = document.getElementById("crossword_grid");

    if (!grid) return;

    grid.innerHTML = "";
    const clueNumbers = getCrosswordNumbers();

    crosswordAnswers.forEach((row, rowIndex) => {
        [...row].forEach((letter, colIndex) => {
            if (letter === ".") {
                const block = document.createElement("div");
                block.className = "crossword_black";
                grid.appendChild(block);
                return;
            }
            const cell = document.createElement("input");

            cell.type = "text";
            cell.className = "crossword_cell";
            cell.maxLength = 1;

            cell.dataset.row = rowIndex;
            cell.dataset.col = colIndex;

            cell.addEventListener("input", () => {
                cell.value = cell.value
                    .replace(/[^a-zA-Z]/g, "")
                    .toUpperCase()
                    .slice(0, 1);

                document.getElementById("crossword_result").textContent = "";
            });

            const wrapper = document.createElement("div");
            wrapper.className = "crossword_square";

            const key = `${rowIndex}-${colIndex}`;

            if (clueNumbers[key] !== undefined) {
                const number = document.createElement("span");
                number.className = "crossword_number";
                number.textContent = clueNumbers[key];

                wrapper.appendChild(number);
            }

            wrapper.appendChild(cell);
            grid.appendChild(wrapper);

        });
    });
}


function checkAnswers() {
    const cells = document.querySelectorAll(
        "#crossword_grid .crossword_cell"
    );

    let correct = true;
    let filled = true;

    cells.forEach(cell => {
        const row = Number(cell.dataset.row);
        const col = Number(cell.dataset.col);

        const expected = crosswordAnswers[row][col];
        const actual = cell.value.toUpperCase();

        if (actual === "") {
            filled = false;
        }

        if (actual !== expected) {
            correct = false;

            console.log(
                `Wrong at row ${row + 1}, column ${col + 1}: ` +
                `expected "${expected}", got "${actual}"`
            );

            cell.style.backgroundColor = "#FFCCCC";
        }
    });

    const result = document.getElementById("crossword_result");

    if (!filled) {
        result.textContent = "you haven't finished yet, my bo! ♡";
    } else if (correct) {
        result.textContent = "MERRY CHRISTMAS MY BONOBO!!! ♡ you've finished the tingyyyyy yay :) i hope this wasn't too much puzzling haha. anyway, loves u very much, can't wait to see you soon, hopefully i havent been to stessy and if i have i shall make it up with kimchis when we're back. as usual i could just fill this with all the things that you're incredible at such as being cute and pretty and smart and funny etc (which is still true ofc) but ye im happy with u, thank u for being here for me and being patient and being my bestest pend and bopend. you make me happy even if i dont always feel that way. you're the bestest bopend i could've ever asked for. loves you!!";
    } else {
        result.textContent = "not quite my bo, try again ♡";
    }
}

createCrossword();