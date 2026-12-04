const genericSaunaImage = "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1000&q=85";

const saunas = [
  {
    name: "Anne Saun", type: "Avalik", category: "avalik",
    address: "Anne tn 65c, Tartu", price: "6,70 € (N) · 7,20 € (R–P)",
    note: "Täiskasvanu pilet; muud piletid ja erasauna hinnad kodulehel.",
    url: "https://www.annesaun.ee/", priceUrl: "https://www.annesaun.ee/hinnakiri/",
    image: "https://www.tartusport.ee/wp-content/uploads/2018/01/anne-saun-1200x800.jpg",
    imageAlt: "Anne Saun"
  },
  {
    name: "Aura Keskus", type: "Saunakeskus", category: "avalik",
    address: "Turu tn 10, Tartu", price: "14–28 €",
    note: "Saunapileti hind sõltub nädalapäevast ja kellaajast; vaata hinnakirja.",
    url: "https://aurakeskus.ee/saunakeskus/", priceUrl: "https://www.aurakeskus.ee/hinnakiri/uldhinnakiri/",
    image: "https://www.aurakeskus.ee/wp-content/uploads/2022/10/aura-saunakeskus6.jpg",
    imageAlt: "Aura Keskuse saunakeskus"
  },
  {
    name: "V Spa", type: "Saunakeskus", category: "avalik",
    address: "Riia tn 2, Tartu", price: "14–28 €",
    note: "Saunakeskuse pääsme hind sõltub valitud paketist ja ajast; kontrolli hinnakirja.",
    url: "https://vspa.ee/", priceUrl: "https://vspa.ee/hinnakiri/",
    image: "https://vspa.ee/wp-content/uploads/2022/08/saunamaailm-leilisaun-2.jpg",
    imageAlt: "V Spa saunamaailm"
  },
  {
    name: "Tartu Hotelli saunakeskus", type: "Saunakeskus", category: "avalik",
    address: "Soola tn 3, Tartu", price: "Hind küsi hotellist",
    note: "Hotelli lehe järgi on võimalik külastada õhtusauna; hind pole veebilehel selgelt avaldatud.",
    url: "https://tartuhotell.ee/saunakeskus/", priceUrl: "https://tartuhotell.ee/saunakeskus/",
    image: "https://tartuhotell.ee/wp-content/uploads/2020/02/saunakeskus-lava-mullivannid.jpg",
    imageAlt: "Tartu Hotelli saunakeskus"
  },
  {
    name: "Salumetsa Saunamaja", type: "Saunamaja", category: "privaatne",
    address: "Tartu lähedal, täpne asukoht broneerimisel", price: "Alates 30 € / inimene / öö",
    note: "Veebilehel on toodud ka terve maja hind 320 € / öö; kontrolli tingimusi otse.",
    url: "https://salumetsa.ee/", priceUrl: "https://salumetsa.ee/",
    image: null, imageAlt: "Illustratiivne sauna- ja spaafoto"
  }
];

const cards = document.querySelector("#cards");
const searchInput = document.querySelector("#searchInput");
const noResults = document.querySelector("#noResults");
let activeFilter = "all";

function renderSaunas() {
  const query = searchInput.value.trim().toLocaleLowerCase("et");
  const visible = saunas.filter((sauna) => {
    const matchesFilter = activeFilter === "all" || sauna.category === activeFilter;
    const matchesSearch = `${sauna.name} ${sauna.address} ${sauna.type}`
      .toLocaleLowerCase("et").includes(query);
    return matchesFilter && matchesSearch;
  });

  cards.innerHTML = visible.map((sauna) => {
    const isOfficialPhoto = Boolean(sauna.image);
    const imageSrc = sauna.image || genericSaunaImage;
    const imageAlt = sauna.imageAlt;
    const photoLabel = isOfficialPhoto ? "Asutuse foto" : "Illustratiivne foto";
    return `
      <article class="card">
        <div class="image-wrap">
          <img class="card-image" src="${imageSrc}" alt="${imageAlt}" loading="lazy"
            onerror="this.onerror=null;this.src='${genericSaunaImage}';this.alt='Illustratiivne sauna- ja spaafoto';this.nextElementSibling.textContent='Illustratiivne foto';">
          <span class="photo-label">${photoLabel}</span>
        </div>
        <div class="card-body">
          <div class="card-top"><h3>${sauna.name}</h3><span class="type">${sauna.type}</span></div>
          <p class="address">${sauna.address}</p>
          <p class="sauna-note">${sauna.note}</p>
          <div class="card-bottom">
            <div class="price">Hind <strong>${sauna.price}</strong></div>
            <a class="card-link" href="${sauna.priceUrl}" target="_blank" rel="noopener noreferrer" aria-label="Vaata ${sauna.name} hinnainfot">€</a>
          </div>
          <a class="official-link" href="${sauna.url}" target="_blank" rel="noopener noreferrer">Ametlik veebileht ↗</a>
        </div>
      </article>`;
  }).join("");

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
