const app = document.getElementById("app");
const searchInput = document.getElementById("searchInput");
const filterBar = document.getElementById("filterBar");

let activeCat = "all";

function getFiltered() {
  const q = searchInput.value.trim().toLowerCase();
  return ITEMS.filter(item => {
    const matchCat = activeCat === "all" || item.category === activeCat;
    const matchQuery = !q ||
      item.title.toLowerCase().includes(q) ||
      item.note.toLowerCase().includes(q) ||
      item.venue.toLowerCase().includes(q);
    return matchCat && matchQuery;
  });
}

function render() {
  const list = getFiltered();
  if (!list.length) {
    app.innerHTML = `<p class="empty">No matching notices found.</p>`;
    return;
  }
  app.innerHTML = list.map(item => `
    <article class="card">
      <div class="meta">
        <span class="tag">${item.category}</span>
        <span>${item.date}</span>
      </div>
      <h2>${item.title}</h2>
      <p>${item.note}</p>
      <small>${item.venue}</small>
    </article>
  `).join("");
}

searchInput.addEventListener("input", render);
filterBar.addEventListener("click", (e) => {
  if (e.target.tagName !== "BUTTON") return;
  activeCat = e.target.dataset.cat;
  filterBar.querySelectorAll("button").forEach(b => b.classList.remove("active"));
  e.target.classList.add("active");
  render();
});

render();
