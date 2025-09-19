let timeTrackingData = [];

async function loadData() {
  try {
    const response = await fetch("./data.json");
    const data = await response.json();
    timeTrackingData = data; // save JSON into global variable
    return data;
  } catch (error) {
    console.error("Something went wrong:", error);
  }
}

function updateDashboard(timeframe) {
  timeTrackingData.forEach((activity) => {
    const cardId = activity.title.toLowerCase().replace(" ", "-");
    const card = document.getElementById(cardId);

    if (card) {
      const statsSection = card.querySelector(".activity-stats");

      if (statsSection) {
        // add fade-out
        statsSection.classList.add("fade-out");

        setTimeout(() => {
          const currentHours = activity.timeframes[timeframe].current;
          const previousHours = activity.timeframes[timeframe].previous;

          let previousLabel;
          if (timeframe === "daily") {
            previousLabel = "Yesterday";
          } else if (timeframe === "weekly") {
            previousLabel = "Last Week";
          } else if (timeframe === "monthly") {
            previousLabel = "Last Month";
          }

          const paragraphs = statsSection.querySelectorAll("p");
          paragraphs[0].textContent = `${currentHours}hrs`;
          paragraphs[1].textContent = `${previousLabel} - ${previousHours}hrs`;

          // remove fade-out (triggers fade-in)
          statsSection.classList.remove("fade-out");
        }, 300); // matches CSS transition
      }
    }
  });
}

function setupEventListeners() {
  const dailyBtn = document.getElementById("daily-btn");
  const weeklyBtn = document.getElementById("weekly-btn");
  const monthlyBtn = document.getElementById("monthly-btn");

  dailyBtn.addEventListener("click", () => {
    updateDashboard("daily");
    setActiveButton(dailyBtn);
  });

  weeklyBtn.addEventListener("click", () => {
    updateDashboard("weekly");
    setActiveButton(weeklyBtn);
  });

  monthlyBtn.addEventListener("click", () => {
    updateDashboard("monthly");
    setActiveButton(monthlyBtn);
  });
}

function setActiveButton(selectedButton) {
  const allButtons = document.querySelectorAll(".profile-filter button");

  allButtons.forEach((button) => {
    button.classList.remove("active");
  });

  selectedButton.classList.add("active");
}

document.addEventListener("DOMContentLoaded", async () => {
  await loadData(); // fetch and save JSON
  setupEventListeners(); // attach button clicks
  updateDashboard("daily"); // ✅ show daily view by default
  const dailyBtn = document.getElementById("daily-btn");
  setActiveButton(dailyBtn); // ✅ highlight daily button
});
