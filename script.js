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

map.addEventListener("click", function (event) {
    const rect = map.getBoundingClientRect();

    const left = ((event.clientX - rect.left) / rect.width) * 100;
    const top = ((event.clientY - rect.top) / rect.height) * 100;

    console.log(`left: ${left.toFixed(2)}%; top: ${top.toFixed(2)}%;`);
});
