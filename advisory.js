const advisoryForm = document.getElementById("advisoryForm");
const seasonEl = document.getElementById("season");
const soilEl = document.getElementById("soil");
const rainfallEl = document.getElementById("rainfall");

const resultSection = document.getElementById("resultSection");
const resultTable = document.getElementById("resultTable");
const errorMessage = document.getElementById("errorMessage");
const riskAlert = document.getElementById("riskAlert");

// Crop knowledge base
const cropDatabase = [
  {
    crop: "Rice",
    seasons: ["monsoon"],
    soils: ["clay", "loamy"],
    rainfall: ["high"],
    water: "High",
    duration: "120–150 days",
    irrigation: "Maintain standing water in fields"
  },
  {
    crop: "Wheat",
    seasons: ["winter"],
    soils: ["loamy", "black"],
    rainfall: ["low", "medium"],
    water: "Medium",
    duration: "110–130 days",
    irrigation: "Irrigate at tillering & flowering stage"
  },
  {
    crop: "Maize",
    seasons: ["summer", "monsoon"],
    soils: ["loamy", "sandy"],
    rainfall: ["medium"],
    water: "Medium",
    duration: "90–110 days",
    irrigation: "Avoid waterlogging"
  },
  {
    crop: "Cotton",
    seasons: ["summer", "monsoon"],
    soils: ["black"],
    rainfall: ["medium"],
    water: "Medium",
    duration: "150–180 days",
    irrigation: "Drip irrigation recommended"
  },
  {
    crop: "Pulses",
    seasons: ["winter", "summer"],
    soils: ["sandy", "loamy"],
    rainfall: ["low"],
    water: "Low",
    duration: "70–90 days",
    irrigation: "Light irrigation only when needed"
  }
];

// Handle form submission
advisoryForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const season = seasonEl.value;
  const soil = soilEl.value;
  const rainfall = rainfallEl.value;

  errorMessage.textContent = "";
  resultTable.innerHTML = "";
  riskAlert.textContent = "";

  if (!season || !soil || !rainfall) {
    errorMessage.textContent = "⚠️ Please select all input parameters.";
    return;
  }

  const recommendations = cropDatabase.filter(crop =>
    crop.seasons.includes(season) &&
    crop.soils.includes(soil) &&
    crop.rainfall.includes(rainfall)
  );

  if (recommendations.length === 0) {
    riskAlert.textContent =
      "⚠️ No highly suitable crops found. Consider soil treatment or alternative irrigation methods.";
    riskAlert.style.background = "#fff3cd";
    riskAlert.style.color = "#856404";
  } else {
    recommendations.forEach(crop => {
      const row = document.createElement("tr");
      row.innerHTML = `
        <td>${crop.crop}</td>
        <td>High</td>
        <td>${crop.water}</td>
        <td>${crop.duration}</td>
        <td>${crop.irrigation}</td>
      `;
      resultTable.appendChild(row);
    });

    if (rainfall === "low") {
      riskAlert.textContent =
        "💡 Advisory: Low rainfall detected. Use mulching and micro-irrigation.";
      riskAlert.style.background = "#e3f2fd";
      riskAlert.style.color = "#0d47a1";
    }

    if (rainfall === "high") {
      riskAlert.textContent =
        "⚠️ Advisory: High rainfall expected. Ensure proper drainage to avoid crop damage.";
      riskAlert.style.background = "#e8f5e9";
      riskAlert.style.color = "#1b5e20";
    }
  }

  resultSection.style.display = "block";
});
