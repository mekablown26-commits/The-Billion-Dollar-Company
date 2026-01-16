const calendar = document.getElementById("calendar");
const saveBtn = document.getElementById("saveBtn");
const amountInput = document.getElementById("amount");
const totalSavedEl = document.getElementById("totalSaved");
const daysCompletedEl = document.getElementById("daysCompleted");
const checkpointEl = document.getElementById("checkpoint");

let data = JSON.parse(localStorage.getItem("bdcData")) || {
    total: 0,
    days: 0
};

// CREATE 365 DAYS
function createCalendar() {
    calendar.innerHTML = "";
    for (let i = 1; i <= 365; i++) {
        const day = document.createElement("div");
        day.className = "day";
        day.textContent = i;
        if (i <= data.days) day.classList.add("active");
        calendar.appendChild(day);
    }
}

// SAVE FUNCTION
saveBtn.addEventListener("click", () => {
    const amount = parseInt(amountInput.value);
    if (!amount || amount <= 0) return;

    data.total += amount;
    if (data.days < 365) {
    data.days += 1;
}


    localStorage.setItem("bdcData", JSON.stringify(data));

    amountInput.value = "";
    updateUI();
    checkMilestone();
});

// UPDATE UI
function updateUI() {
    totalSavedEl.textContent = data.total;
    daysCompletedEl.textContent = data.days;
    createCalendar();
}

// CHECKPOINTS
function checkMilestone() {
    const milestones = {
        30: "💪 Discipline unlocked! 30 days strong.",
        90: "🚀 You’re operating in the top 10%.",
        180: "🧠 Wealth habits installed. Respect.",
        365: "🏆 THE BILLION DOLLAR COMPANY IS BUILT."
    };

    if (milestones[data.days]) {
        checkpointEl.textContent = milestones[data.days];
        setTimeout(() => checkpointEl.textContent = "", 6000);
    }
}


// INIT
updateUI();
