const priceForm = document.getElementById("priceForm");
const priceTable = document.getElementById("priceTable");
const searchInput = document.getElementById("searchInput");
const totalCrops = document.getElementById("totalCrops");
const totalMarkets = document.getElementById("totalMarkets");
const averagePrice = document.getElementById("averagePrice");

let marketData = [];

priceForm.addEventListener("submit", e => {
  e.preventDefault();

  const crop = cropName.value.trim();
  const categoryVal = category.value;
  const marketVal = market.value.trim();
  const priceVal = Number(price.value);

  if (!crop || !categoryVal || !marketVal || !priceVal) return;

  // Trend calculation
  let trend = "Normal";
  if (priceVal > 5000) trend = "High";
  else if (priceVal < 2000) trend = "Low";

  const entry = {
    crop, category: categoryVal, market: marketVal,
    price: priceVal, trend, date: new Date().toLocaleDateString()
  };

  marketData.push(entry);
  renderTable(marketData);
  updateSummary(marketData);
  updateChart(marketData);
  priceForm.reset();
});

// Render table
function renderTable(data) {
  priceTable.innerHTML = "";
  data.forEach(item => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${item.crop}</td>
      <td>${item.category}</td>
      <td>${item.market}</td>
      <td>${item.price}</td>
      <td>${item.date}</td>
      <td class="trend ${item.trend.toLowerCase()}">${item.trend}</td>
    `;
    priceTable.appendChild(row);
  });
}

// Update summary cards
function updateSummary(data) {
  totalCrops.textContent = data.length;
  totalMarkets.textContent = [...new Set(data.map(d => d.market))].length;
  const avg = (data.reduce((a,b) => a+b.price, 0)/data.length).toFixed(2);
  averagePrice.textContent = `${avg} ₹/Qt`;
}

// Search functionality
searchInput.addEventListener("input", () => {
  const value = searchInput.value.toLowerCase();
  const filtered = marketData.filter(d => 
    d.crop.toLowerCase().includes(value) || 
    d.market.toLowerCase().includes(value)
  );
  renderTable(filtered);
});

// Chart.js setup
const ctx = document.getElementById("priceChart").getContext("2d");
let priceChart = new Chart(ctx, {
  type: 'bar',
  data: { labels: [], datasets: [{ label: 'Price', data: [], backgroundColor: 'rgba(31,77,55,0.7)' }] },
  options: { responsive: true, plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true } } }
});

function updateChart(data) {
  priceChart.data.labels = data.map(d => d.crop + " - " + d.market);
  priceChart.data.datasets[0].data = data.map(d => d.price);
  priceChart.update();
}
