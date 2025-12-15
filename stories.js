document.addEventListener("DOMContentLoaded", () => {

  const saveBtn = document.getElementById("saveStory");
  const storyList = document.getElementById("storyList");
  const searchInput = document.getElementById("searchStory");
  const sortSelect = document.getElementById("sortStory");
  const imageInput = document.getElementById("storyImage");
  const previewImg = document.getElementById("previewImg");

  let stories = JSON.parse(localStorage.getItem("stories")) || [];
  let imageData = "";

  /* IMAGE PREVIEW */
  imageInput.addEventListener("change", () => {
    const file = imageInput.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      imageData = reader.result;
      previewImg.src = imageData;
      previewImg.style.display = "block";
    };
    reader.readAsDataURL(file);
  });

  /* SAVE STORY */
  saveBtn.addEventListener("click", () => {
    const name = document.getElementById("farmerName").value.trim();
    const title = document.getElementById("storyTitle").value.trim();
    const text = document.getElementById("storyText").value.trim();
    const tag = document.getElementById("storyTag").value.trim();

    if (!name || !title || !text) {
      alert("Please fill all required fields");
      return;
    }

    const story = {
      id: Date.now(),
      name,
      title,
      text,
      tag,
      image: imageData,
      likes: 0,
      date: new Date().toLocaleString()
    };

    stories.unshift(story);
    localStorage.setItem("stories", JSON.stringify(stories));

    clearForm();
    renderStories();
  });

  function clearForm() {
    document.getElementById("farmerName").value = "";
    document.getElementById("storyTitle").value = "";
    document.getElementById("storyText").value = "";
    document.getElementById("storyTag").value = "";
    imageInput.value = "";
    previewImg.style.display = "none";
    imageData = "";
  }

  /* RENDER STORIES */
  function renderStories() {
    storyList.innerHTML = "";

    let filtered = [...stories];

    if (searchInput.value) {
      filtered = filtered.filter(s =>
        s.title.toLowerCase().includes(searchInput.value.toLowerCase())
      );
    }

    if (sortSelect.value === "mostLiked") {
      filtered.sort((a, b) => b.likes - a.likes);
    }

    filtered.forEach(story => {
      const card = document.createElement("div");
      card.className = "story-card";
      card.innerHTML = `
        ${story.image ? `<img src="${story.image}" />` : ""}
        <h4>${story.title}</h4>
        <p>${story.text}</p>
        <small>👩‍🌾 ${story.name} | ${story.tag || "General"}</small>
        <button onclick="likeStory(${story.id})">❤️ ${story.likes}</button>
      `;
      storyList.appendChild(card);
    });
  }

  window.likeStory = function (id) {
    const story = stories.find(s => s.id === id);
    story.likes++;
    localStorage.setItem("stories", JSON.stringify(stories));
    renderStories();
  };

  searchInput.addEventListener("input", renderStories);
  sortSelect.addEventListener("change", renderStories);

  renderStories();
});
