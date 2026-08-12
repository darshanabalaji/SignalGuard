let time = 6;

let timerAD=6;
let timerBC=8;

let currentPhase = 1;
let systemRunning=true;

//Simulated clock
let simulatedHour=8;
let simulatedMinute=0;
let simulationFinished=false;

const timerA = document.getElementById("timerA");
const timerB = document.getElementById("timerB");
const timerC = document.getElementById("timerC");
const timerD = document.getElementById("timerD");

// All four traffic signals
const redA = document.getElementById("redA");
const yellowA = document.getElementById("yellowA");
const greenA = document.getElementById("greenA");

const redB = document.getElementById("redB");
const yellowB = document.getElementById("yellowB");
const greenB = document.getElementById("greenB");

const redC = document.getElementById("redC");
const yellowC = document.getElementById("yellowC");
const greenC = document.getElementById("greenC");

const redD = document.getElementById("redD");
const yellowD = document.getElementById("yellowD");
const greenD = document.getElementById("greenD");


function turnOffAllLights() {

    redA.style.background = "#333";
    yellowA.style.background = "#333";
    greenA.style.background = "#333";

    redB.style.background = "#333";
    yellowB.style.background = "#333";
    greenB.style.background = "#333";

    redC.style.background = "#333";
    yellowC.style.background = "#333";
    greenC.style.background = "#333";

    redD.style.background = "#333";
    yellowD.style.background = "#333";
    greenD.style.background = "#333";
}


function setPhase() {

    turnOffAllLights();

    // PHASE 1
    // Road A + Road D = GREEN
    // Road B + Road C = RED

    if (currentPhase === 1) {

        greenA.style.background = "#33cc66";
        greenD.style.background = "#33cc66";

        redB.style.background = "#ff3333";
        redC.style.background = "#ff3333";
    }


    // PHASE 2
    // Road A + Road D = YELLOW
    // Road B + Road C = RED

    else if (currentPhase === 2) {

        yellowA.style.background = "#ffd633";
        yellowD.style.background = "#ffd633";

        redB.style.background = "#ff3333";
        redC.style.background = "#ff3333";
    }


    // PHASE 3
    // Road A + Road D = RED
    // Road B + Road C = GREEN

    else if (currentPhase === 3) {

        redA.style.background = "#ff3333";
        redD.style.background = "#ff3333";

        greenB.style.background = "#33cc66";
        greenC.style.background = "#33cc66";
    }


    // PHASE 4
    // Road A + Road D = RED
    // Road B + Road C = YELLOW

    else if (currentPhase === 4) {

        redA.style.background = "#ff3333";
        redD.style.background = "#ff3333";

        yellowB.style.background = "#ffd633";
        yellowC.style.background = "#ffd633";
    }

    // Set duration according to the current phase

// ===============================
// SET INDIVIDUAL ROAD TIMERS
// ===============================

if (currentPhase === 1) {

    // A + D = GREEN for 6 sec
    // B + C = RED for 8 sec

    timerAD = 6;
    timerBC = 8;

}

else if (currentPhase === 2) {

    // A + D = YELLOW for 2 sec
    // B + C = RED for remaining 2 sec

    timerAD = 2;
    timerBC = 2;

}

else if (currentPhase === 3) {

    // A + D = RED for 6 sec
    // B + C = GREEN for 6 sec

    timerAD = 6;
    timerBC = 6;

}

else if (currentPhase === 4) {

    // A + D = RED for 2 sec
    // B + C = YELLOW for 2 sec

    timerAD = 2;
    timerBC = 2;

}

timerA.textContent = timerAD + " sec";
timerD.textContent = timerAD + " sec";

timerB.textContent = timerBC + " sec";
timerC.textContent = timerBC + " sec";

updateVehicleMovement();
}

// ===============================
// VEHICLE TRAFFIC CONTROL
// ===============================

const verticalVehicles = document.querySelectorAll(
    ".vehicle-a1, .vehicle-a2, .vehicle-d1, .vehicle-d2"
);

const horizontalVehicles = document.querySelectorAll(
    ".vehicle-b1, .vehicle-b2, .vehicle-c1, .vehicle-c2"
);


function updateVehicleMovement() {

    // PHASE 1
    // A + D GREEN
    // B + C RED

    if (currentPhase === 1) {

        verticalVehicles.forEach(vehicle => {
            vehicle.style.animationPlayState = "running";
        });

        horizontalVehicles.forEach(vehicle => {
            vehicle.style.animationPlayState = "paused";
        });

    }


    // PHASE 2
    // A + D YELLOW
    // B + C RED

    else if (currentPhase === 2) {

        verticalVehicles.forEach(vehicle => {
            vehicle.style.animationPlayState = "paused";
        });

        horizontalVehicles.forEach(vehicle => {
            vehicle.style.animationPlayState = "paused";
        });

    }


    // PHASE 3
    // A + D RED
    // B + C GREEN

    else if (currentPhase === 3) {

        verticalVehicles.forEach(vehicle => {
            vehicle.style.animationPlayState = "paused";
        });

        horizontalVehicles.forEach(vehicle => {
            vehicle.style.animationPlayState = "running";
        });

    }


    // PHASE 4
    // A + D RED
    // B + C YELLOW

    else if (currentPhase === 4) {

        verticalVehicles.forEach(vehicle => {
            vehicle.style.animationPlayState = "paused";
        });

        horizontalVehicles.forEach(vehicle => {
            vehicle.style.animationPlayState = "paused";
        });

    }

}




// Start the system
setPhase();


// ===============================
// TRAFFIC SIGNAL TIMER
// ===============================

setInterval(() => {

    // Signal controller can be paused
    if (!systemRunning || simulationFinished) {
        return;
    }

    // Countdown for both road groups

timerAD--;
timerBC--;

timerA.textContent = timerAD + " sec";
timerD.textContent = timerAD + " sec";

timerB.textContent = timerBC + " sec";
timerC.textContent = timerBC + " sec";


if (timerAD <= 0) {

    currentPhase++;

    if (currentPhase > 4) {
        currentPhase = 1;
    }

    setPhase();
}

}, 1000);


// ===============================
// FAULT INJECTION + RECOVERY
// ===============================

let backupActive = false;
let faultActive = false;

const faultButton = document.getElementById("faultButton");
const systemStatus = document.getElementById("systemStatus");
const backupStatus = document.getElementById("backupStatus");

// All road fault elements
const roads = {
    A: {
        health: document.getElementById("healthA"),
        red: redA,
        yellow: yellowA,
        green: greenA
    },

    B: {
        health: document.getElementById("healthB"),
        red: redB,
        yellow: yellowB,
        green: greenB
    },

    C: {
        health: document.getElementById("healthC"),
        red: redC,
        yellow: yellowC,
        green: greenC
    },

    D: {
        health: document.getElementById("healthD"),
        red: redD,
        yellow: yellowD,
        green: greenD
    }
};


// Fault Simulation Button

faultButton.addEventListener("click", () => {

    // Prevent another fault while recovery is happening
    if (faultActive) {
        return;
    }

    faultActive = true;

    // Randomly select Road A, B, C or D
    const roadNames = ["A", "B", "C", "D"];

    const randomRoad =
        roadNames[Math.floor(Math.random() * roadNames.length)];

    const road = roads[randomRoad];


    // ===============================
    // 1. DETECT FAULT
    // ===============================

    road.health.textContent = "🔴 FAULT DETECTED";

    systemStatus.textContent =
        `🔴 ROAD ${randomRoad} FAULT DETECTED`;

    addEvent(
        `ROAD ${randomRoad} — SIGNAL FAULT DETECTED`
    );


    faultButton.textContent =
        `🚨 ROAD ${randomRoad} FAULT ACTIVE`;


    // ===============================
    // 2. SIMULATE SIGNAL FAILURE
    // ===============================

    road.red.style.background = "#ff3333";
    road.yellow.style.background = "#333";
    road.green.style.background = "#333";


    // ===============================
    // 3. BACKUP ACTIVATION
    // ===============================

    setTimeout(() => {

        backupActive = true;

        backupStatus.textContent =
            "🟢 BACKUP ACTIVE";

        addEvent(
            `BACKUP SYSTEM — ROAD ${randomRoad} CONTROL TRANSFERRED`
        );

        systemStatus.textContent =
            `🟢 SYSTEM OPERATIONAL — ROAD ${randomRoad} BACKUP ACTIVE`;


        // Backup controller takes control
        setPhase();


        // ===============================
        // 4. RECOVERY COMPLETE
        // ===============================

        setTimeout(() => {

            road.health.textContent =
                "🟢 HEALTHY";

            backupStatus.textContent =
                "⚪ STANDBY";

            systemStatus.textContent =
                "🟢 SYSTEM OPERATIONAL";

            addEvent(
                `ROAD ${randomRoad} — SIGNAL RECOVERED`
            );

            faultButton.textContent =
                "⚠️ INJECT RANDOM ROAD FAULT";

            faultActive = false;
            backupActive = false;

        }, 2000);

    }, 2000);

});

// ===============================
// EVENT HISTORY
// ===============================

const eventLog = document.getElementById("eventLog");

function addEvent(message) {

    // Remove "No events recorded"
    const emptyMessage = document.querySelector(".empty-log");

    if (emptyMessage) {
        emptyMessage.remove();
    }

    // Get current time
    const now = new Date();

    const time = now.toLocaleTimeString();

    // Create event
    const event = document.createElement("p");

    event.className = "event";

    event.textContent = `${time} — ${message}`;

    // Add event to log
    eventLog.appendChild(event);
}

faultButton.addEventListener("click", () => {

    // 1. Detect Road A fault
    roadAFault = true;

    healthA.textContent = "🔴 FAULT DETECTED";
    systemStatus.textContent = "🔴 FAULT DETECTED";

    addEvent("ROAD A — SIGNAL FAULT DETECTED");

    faultButton.textContent = "🚨 ROAD A FAULT ACTIVE";


    // 2. Simulate failure of Road A controller
    redA.style.background = "#ff3333";
    yellowA.style.background = "#333";
    greenA.style.background = "#333";


    // 3. Activate backup after 2 seconds
    setTimeout(() => {

        backupActive = true;

        backupStatus.textContent = "🟢 BACKUP ACTIVE";

        addEvent("BACKUP SYSTEM — ACTIVATED");

        systemStatus.textContent =
            "🟢 SYSTEM OPERATIONAL — BACKUP ACTIVE";


        // Backup controller takes control
        setPhase();

        // Allow another fault simulation
        faultButton.disabled = false;
        faultButton.textContent =
            "⚠️ INJECT ROAD A FAULT";

    }, 2000);

});

// ===============================
// SYSTEM CONTROLS
// ===============================

const startButton = document.getElementById("startButton");
const pauseButton = document.getElementById("pauseButton");
const resetButton = document.getElementById("resetButton");

const simulationTime = document.getElementById("simulationTime");


// START SYSTEM
startButton.addEventListener("click", () => {

    systemRunning = true;

    systemStatus.textContent =
        "🟢 SYSTEM OPERATIONAL";

    addEvent("SYSTEM — STARTED");

});


// PAUSE SYSTEM
pauseButton.addEventListener("click", () => {

    systemRunning = false;

    systemStatus.textContent =
        "🟡 SYSTEM PAUSED";

    addEvent("SYSTEM — PAUSED");

});


// RESET SYSTEM
resetButton.addEventListener("click", () => {

    systemRunning = true;

    currentPhase = 1;
    time = 6;

    roadAFault = false;
    backupActive = false;

    timerA.textContent = time;
    timerB.textContent = time;
    timerC.textContent = time;
    timerD.textContent = time;

    healthA.textContent = "🟢 HEALTHY";

    backupStatus.textContent = "⚪ STANDBY";

    systemStatus.textContent =
        "🟢 SYSTEM OPERATIONAL";

    faultButton.textContent =
        "⚠️ INJECT ROAD A FAULT";

    faultButton.disabled = false;

    setPhase();

    addEvent("SYSTEM — RESET");

});

// ===============================
// SIMULATED CLOCK
// ===============================

function updateSimulationTime() {

    simulatedMinute++;

    if (simulatedMinute >= 60) {
        simulatedMinute = 0;
        simulatedHour++;
    }

    // Stop simulation after 10 PM
    if (simulatedHour >= 22) {
        simulatedHour = 22;
        simulatedMinute = 0;
    }

    let hour = simulatedHour;

    let period = hour >= 12 ? "PM" : "AM";

    let displayHour = hour % 12;

    if (displayHour === 0) {
        displayHour = 12;
    }

    let minute = simulatedMinute
        .toString()
        .padStart(2, "0");

    simulationTime.textContent =
        `${displayHour}:${minute} ${period}`;
}

// ===============================
// INDEPENDENT SIMULATION CLOCK
// ===============================

const trafficCondition = document.getElementById("trafficCondition");

function updateTrafficCondition() {

    if (simulatedHour >= 8 && simulatedHour < 10) {

        trafficCondition.textContent =
            "🌅 MORNING PEAK";

    }
    else if (simulatedHour >= 10 && simulatedHour < 17) {

        trafficCondition.textContent =
            "☀️ NORMAL TRAFFIC";

    }
    else if (simulatedHour >= 17 && simulatedHour < 20) {

        trafficCondition.textContent =
            "🌆 EVENING PEAK";

    }
    else if (simulatedHour >= 20 && simulatedHour < 22) {

        trafficCondition.textContent =
            "🌙 NIGHT TRAFFIC";

    }
}

setInterval(() => {

    // Clock is independent of START / PAUSE / RESET

    if (simulationFinished) {
        return;
    }

    simulatedMinute++;

    if (simulatedMinute >= 60) {
        simulatedMinute = 0;
        simulatedHour++;
    }

    updateTrafficCondition();

    // Stop the simulated day at 10:00 PM
    if (simulatedHour >= 22) {

        simulatedHour = 22;
        simulatedMinute = 0;

        simulationFinished = true;

        simulationTime.textContent = "10:00 PM";

        addEvent("SIMULATION — DAY COMPLETE");

        systemStatus.textContent =
            "🌙 SIMULATION DAY COMPLETE";

        return;
    }

    let minute = simulatedMinute
    .toString()
    .padStart(2, "0");

simulationTime.textContent =
    `${simulatedHour.toString().padStart(2, "0")}:${minute}`;

}, 1000);