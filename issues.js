document.addEventListener("DOMContentLoaded", function () {

  const issueForm = document.getElementById("issueForm");
  const issueTable = document.getElementById("issueTable");
  const errorMessage = document.getElementById("errorMessage");
  const searchInput = document.getElementById("searchInput");

  let issues = JSON.parse(localStorage.getItem("issues")) || [];

  function renderIssues(filter = "") {
    issueTable.innerHTML = "";

    issues
      .filter(issue =>
        issue.village.toLowerCase().includes(filter) ||
        issue.category.toLowerCase().includes(filter) ||
        issue.priority.toLowerCase().includes(filter)
      )
      .forEach((issue, index) => {
        const row = document.createElement("tr");
        row.innerHTML = `
          <td>${issue.id}</td>
          <td>${issue.farmerName}</td>
          <td>${issue.village}</td>
          <td>${issue.category}</td>
          <td>${issue.priority}</td>
          <td>${issue.status}</td>
          <td>${issue.date}</td>
        `;
        issueTable.appendChild(row);
      });
  }

  issueForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const farmerName = document.getElementById("farmerName").value.trim();
    const village = document.getElementById("village").value.trim();
    const category = document.getElementById("category").value;
    const priority = document.getElementById("priority").value;
    const description = document.getElementById("description").value.trim();

    if (!farmerName || !village || !category || !priority || !description) {
      errorMessage.textContent = "⚠️ Please fill all fields";
      return;
    }

    errorMessage.textContent = "";

    const newIssue = {
      id: "ISS-" + Date.now(),
      farmerName,
      village,
      category,
      priority,
      description,
      status: "Open",
      date: new Date().toLocaleDateString()
    };

    issues.push(newIssue);
    localStorage.setItem("issues", JSON.stringify(issues));

    issueForm.reset();
    renderIssues();

    alert("✅ Grievance submitted successfully");
  });

  searchInput.addEventListener("input", function () {
    renderIssues(this.value.toLowerCase());
  });

  renderIssues();
});
