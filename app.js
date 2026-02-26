const app = document.getElementById("app");

function render(list) {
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

render(ITEMS);
