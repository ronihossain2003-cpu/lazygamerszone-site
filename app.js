const grid = document.getElementById("grid");
const filters = document.getElementById("filters");
const search = document.getElementById("search");
const sort = document.getElementById("sort");
const count = document.getElementById("count");
const empty = document.getElementById("empty");
const year = document.getElementById("year");

if (year) year.textContent = new Date().getFullYear();

const state = { category: "All", query: "", sort: "default" };

const wa = (product) => {
  const text = `Hi Lazy Gamer Zone, I would like to order: ${product.name} (SKU ${product.sku}) BDT ${product.price}. Is it available?`;
  return `https://wa.me/8801316380827?text=${encodeURIComponent(text)}`;
};

const money = (n) => "BDT " + Number(n).toLocaleString("en-BD");

function card(product) {
  const el = document.createElement("article");
  el.className = "card";

  const media = document.createElement("div");
  media.className = "card-media";
  const img = document.createElement("img");
  img.src = product.image;
  img.alt = product.name;
  img.loading = "lazy";
  img.addEventListener("error", () => {
    media.textContent = "Image unavailable";
  });
  media.appendChild(img);

  const body = document.createElement("div");
  body.className = "card-body";

  const h3 = document.createElement("h3");
  h3.textContent = product.name;

  const price = document.createElement("div");
  price.className = "price";
  price.textContent = money(product.price);

  const badge = document.createElement("span");
  badge.className = "badge " + (product.stock ? "badge-in" : "badge-out");
  badge.textContent = product.stock ? "In stock" : "Out of stock";

  const order = document.createElement("a");
  order.className = "btn";
  order.href = wa(product);
  order.target = "_blank";
  order.rel = "noopener";
  order.textContent = "Order on WhatsApp";

  body.append(h3, price, badge, order);
  el.append(media, body);
  return el;
}

function render() {
  const query = state.query.trim().toLowerCase();
  const list = PRODUCTS.filter((p) => {
    const catOk = state.category === "All" || p.category === state.category;
    const q = !query || p.name.toLowerCase().includes(query) || (p.sku || "").toLowerCase().includes(query);
    return catOk && q;
  });

  const sorted = [...list];
  if (state.sort === "price-asc") sorted.sort((a, b) => a.price - b.price);
  if (state.sort === "price-desc") sorted.sort((a, b) => b.price - a.price);

  grid.innerHTML = "";
  const frag = document.createDocumentFragment();
  sorted.forEach((p) => frag.appendChild(card(p)));
  grid.appendChild(frag);

  count.textContent = `${sorted.length} product${sorted.length === 1 ? "" : "s"}`;
  empty.hidden = sorted.length !== 0;
}

function buildFilters() {
  const categories = ["All", ...new Set(PRODUCTS.map((p) => p.category))].sort((a, b) => a.localeCompare(b));
  filters.innerHTML = "";
  categories.forEach((cat) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "filter";
    btn.textContent = cat;
    btn.setAttribute("aria-pressed", String(cat === state.category));
    btn.addEventListener("click", () => {
      state.category = cat;
      [...filters.children].forEach((c) => c.setAttribute("aria-pressed", "false"));
      btn.setAttribute("aria-pressed", "true");
      render();
    });
    filters.appendChild(btn);
  });
}

search.addEventListener("input", (e) => {
  state.query = e.target.value;
  render();
});

sort.addEventListener("change", (e) => {
  state.sort = e.target.value;
  render();
});

buildFilters();
render();
