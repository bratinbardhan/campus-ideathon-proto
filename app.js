const app = document.getElementById("app");
const searchInput = document.getElementById("searchInput");
const filterBar = document.getElementById("filterBar");

let activeCat = "all";
let savedIds = new Set();
try {
  savedIds = new Set(JSON.parse(localStorage.getItem("campus_saved") || "[]"));
} catch {
  savedIds = new Set();
}

function toggleSave(id) {
  if (savedIds.has(id)) savedIds.delete(id);
  else savedIds.add(id);
  localStorage.setItem("campus_saved", JSON.stringify([...savedIds]));
  render();
}

function getFiltered() {
  const q = searchInput.value.trim().toLowerCase();
  return ITEMS
    .filter(item => {
      const matchCat =
        activeCat === "all" ||
        (activeCat === "saved" && savedIds.has(item.id)) ||
        item.category === activeCat;
      const matchQuery = !q ||
        item.title.toLowerCase().includes(q) ||
        item.note.toLowerCase().includes(q) ||
        item.venue.toLowerCase().includes(q);
      return matchCat && matchQuery;
    })
    .sort((a, b) => a.date.localeCompare(b.date));
}

function render() {
  const list = getFiltered();
  if (!list.length) {
    app.innerHTML = `<p class="empty">No matching notices found.</p>`;
    return;
  }
  app.innerHTML = list.map(item => {
    const isSaved = savedIds.has(item.id);
    return `
      <article class="card">
        <div class="meta">
          <span class="tag">${item.category}</span>
          <span>${item.date}</span>
        </div>
        <h2>${item.title}</h2>
        <p>${item.note}</p>
        <div class="card-footer">
          <small>${item.venue}</small>
          <button class="save-btn ${isSaved ? "saved" : ""}" data-id="${item.id}">
            ${isSaved ? "Saved" : "Save"}
          </button>
        </div>
      </article>
    `;
  }).join("");
}

app.addEventListener("click", (e) => {
  const btn = e.target.closest(".save-btn");
  if (btn) toggleSave(btn.dataset.id);
});

searchInput.addEventListener("input", render);
filterBar.addEventListener("click", (e) => {
  if (e.target.tagName !== "BUTTON") return;
  activeCat = e.target.dataset.cat;
  filterBar.querySelectorAll("button").forEach(b => b.classList.remove("active"));
  e.target.classList.add("active");
  render();
});

render();
