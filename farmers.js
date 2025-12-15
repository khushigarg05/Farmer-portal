// Get elements
const farmerForm = document.getElementById('farmerForm');
const nameInput = document.getElementById('name');
const villageInput = document.getElementById('village');
const cropInput = document.getElementById('crop');
const farmerTable = document.getElementById('farmerTable');
const statusMessage = document.getElementById('statusMessage');
const searchInput = document.getElementById('searchInput');
const cropFilter = document.getElementById('cropFilter');
const totalFarmersEl = document.getElementById('totalFarmers');
const uniqueCropsEl = document.getElementById('uniqueCrops');

// Load farmers from localStorage or initialize empty array
let farmers = JSON.parse(localStorage.getItem('farmers')) || [];

// Render table
function renderTable() {
  const searchValue = searchInput.value.toLowerCase();
  const cropValue = cropFilter.value.toLowerCase();

  farmerTable.innerHTML = '';

  const filteredFarmers = farmers.filter(f => {
    const matchesSearch = f.name.toLowerCase().includes(searchValue) || f.village.toLowerCase().includes(searchValue);
    const matchesCrop = cropValue ? f.crop.toLowerCase() === cropValue : true;
    return matchesSearch && matchesCrop;
  });

  filteredFarmers.forEach((f, i) => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${f.name}</td>
      <td>${f.village}</td>
      <td>${f.crop}</td>
      <td>
        <button class="edit-btn" data-index="${i}">Edit</button>
        <button class="delete-btn" data-index="${i}">Delete</button>
      </td>
    `;
    farmerTable.appendChild(tr);
  });

  updateSummary();
}

// Update summary cards
function updateSummary() {
  totalFarmersEl.textContent = farmers.length;
  const crops = [...new Set(farmers.map(f => f.crop.toLowerCase()))];
  uniqueCropsEl.textContent = crops.length;
}

// Add or update farmer
farmerForm.addEventListener('submit', e => {
  e.preventDefault(); // Prevent page reload

  const name = nameInput.value.trim();
  const village = villageInput.value.trim();
  const crop = cropInput.value.trim();

  if (!name || !village || !crop) {
    statusMessage.textContent = 'Please fill in all fields!';
    statusMessage.style.color = 'red';
    return;
  }

  const editIndex = farmerForm.getAttribute('data-edit-index');
  if (editIndex !== null) {
    // Update existing farmer
    farmers[editIndex] = { name, village, crop };
    farmerForm.removeAttribute('data-edit-index');
    statusMessage.textContent = 'Farmer details updated successfully!';
    statusMessage.style.color = 'green';
  } else {
    // Add new farmer
    farmers.push({ name, village, crop });
    statusMessage.textContent = 'Farmer added successfully!';
    statusMessage.style.color = 'green';
  }

  localStorage.setItem('farmers', JSON.stringify(farmers));
  farmerForm.reset();
  renderTable();
});

// Edit/Delete buttons
farmerTable.addEventListener('click', e => {
  const index = e.target.dataset.index;
  if (!index) return;

  if (e.target.classList.contains('edit-btn')) {
    const farmer = farmers[index];
    nameInput.value = farmer.name;
    villageInput.value = farmer.village;
    cropInput.value = farmer.crop;
    farmerForm.setAttribute('data-edit-index', index);
    statusMessage.textContent = 'Editing farmer. Click "Add Farmer" to save changes.';
    statusMessage.style.color = 'orange';
  }

  if (e.target.classList.contains('delete-btn')) {
    if (confirm(`Are you sure you want to delete ${farmers[index].name}?`)) {
      farmers.splice(index, 1);
      localStorage.setItem('farmers', JSON.stringify(farmers));
      renderTable();
      statusMessage.textContent = 'Farmer deleted successfully!';
      statusMessage.style.color = 'red';
    }
  }
});

// Search & Filter
searchInput.addEventListener('input', renderTable);
cropFilter.addEventListener('input', renderTable);

// Initial render
renderTable();
