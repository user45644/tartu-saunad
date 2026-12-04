const saunas = [
  {
    name: "Anne Saun",
    type: "avalik",
    address: "Anne tn 44, Tartu",
    price: "Hind puudub — küsi",
    url: "https://www.infoabi.ee/company/anne-saun/77001010",
    image: "https://www.tartusport.ee/wp-content/uploads/2018/01/anne-saun-1200x800.jpg"
  },
  {
    name: "Aura Keskus",
    type: "avalik",
    address: "Turu tn 10, Tartu",
    price: "al. 16 €",
    url: "https://aurakeskus.ee/saunakeskus/",
    image: "https://www.aurakeskus.ee/wp-content/uploads/2022/10/aura-saunakeskus6.jpg"
  },
  {
    name: "Hotell Tartu",
    type: "avalik",
    address: "Soola tn 3, Tartu",
    price: "12 € / õhtusaun",
    url: "https://tartuhotell.ee/saunakeskus/",
    image: "https://tartuhotell.ee/wp-content/uploads/2020/02/saunakeskus-lava-mullivannid.jpg"
  },
  {
    name: "Raadimõisa Hotell",
    type: "privaatne",
    address: "Mõisavärava 1, Vahi",
    price: "100 € / esimene tund",
    url: "https://raadihotell.ee/saun/",
    image: "https://www.raadihotell.ee/wp-content/uploads/2022/12/privaatsaun_raadimoisa_hotell.jpg"
  },
  {
    name: "RendiPidu",
    type: "rent",
    address: "Laanelille 10, Tartu",
    price: "al. 60 €",
    url: "https://www.rendipidu.ee/",
    image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=900&q=80"
  },
  {
    name: "Spauna",
    type: "privaatne",
    address: "Riia 140, Tartu",
    price: "Küsi pakkumist",
    url: "https://spauna.ee/",
    image: "https://spauna.ee/wp-content/uploads/2021/05/galerii-11.jpg"
  },
  {
    name: "V Spa",
    type: "avalik",
    address: "Riia tn 2, Tartu",
    price: "al. 20 € / 4h",
    url: "https://vspa.ee/",
    image: "https://vspa.ee/wp-content/uploads/2022/08/saunamaailm-leilisaun-2.jpg"
  }
];

const cards = document.querySelector("#cards");
const searchInput = document.querySelector("#searchInput");
const noResults = document.querySelector("#noResults");
let activeFilter = "all";

function renderSaunas() {
  const query = searchInput.value.trim().toLowerCase();
  const visible = saunas.filter((sauna) => {
    const matchesFilter = activeFilter === "all" || sauna.type === activeFilter;
    const matchesSearch = `${sauna.name} ${sauna.address}`.toLower
    case().includes(query);
    return matchesFilter && matchesSearch;
  });

  cards.innerHTML = visible.map((sauna) => `
    <article class="card">
      <img class="card-image" src="${sauna.image}" alt="${sauna.name}" loading="lazy">
      <div class="card-body">
        <div class="card-top">
          <h3>${sauna.name}</h3>
          <span class="type">${sauna.type}</span>
        </div>
        <p class="address">${sauna.address}</p>
        <div class="card-bottom">
          <div class="price">Algab hinnast <strong>${sauna.price}</strong></div>
          <a class="card-link" href="${sauna.url}" target="_blank" rel="noopener noreferrer" aria-label="Vaata ${sauna.name} veebis">↗</a>
        </div>
      </div>
    </article>
  `).join("");

  noResults.hidden = visible.length !== 0;
}

document.querySelectorAll(".filter").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelector(".filter.active")?.classList.remove("active");
    button.classList.add("active");
    activeFilter = button.dataset.filter;
    renderSaunas();
  });
});

searchInput.addEventListener("input", renderSaunas);
renderSaunas();
