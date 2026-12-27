const products = [
  {
    id: 1,
    title: "Керамическая кружка «Утро»",
    category: "Керамика",
    price: 1450,
    author: "Анна Соколова",
    city: "Астрахань",
    status: "В наличии",
    material: "Глина, пищевая глазурь",
    image: "img/ceramic_mug.svg",
    description: "Удобная кружка ручной формовки объёмом 320 мл. Каждая покрывается глазурью вручную, поэтому оттенок и узор слегка отличаются."
  },
  {
    id: 2,
    title: "Соевая свеча «Кедр и ваниль»",
    category: "Декор",
    price: 980,
    author: "Мария Белова",
    city: "Волгоград",
    status: "В наличии",
    material: "Соевый воск, деревянный фитиль",
    image: "img/soy_candle.svg",
    description: "Ароматическая свеча с мягким древесным запахом и лёгким потрескиванием фитиля. Время горения — около 35 часов."
  },
  {
    id: 3,
    title: "Кольцо фактурное «Искра»",
    category: "Украшения",
    price: 2600,
    author: "Дмитрий Орлов",
    city: "Казань",
    status: "Под заказ",
    material: "Серебро 925 пробы",
    image: "img/silver_ring.svg",
    description: "Минималистичное кольцо с ручной чеканкой. Изготавливается по вашему размеру за 3–4 дня."
  },
  {
    id: 4,
    title: "Вязаный шарф «Тёплый вечер»",
    category: "Текстиль",
    price: 3200,
    author: "Елена Морозова",
    city: "Саратов",
    status: "В наличии",
    material: "Шерсть мериноса, акрил",
    image: "img/knit_scarf.svg",
    description: "Мягкий объёмный шарф ручной вязки. Не колется, хорошо держит форму и согревает в ветреную погоду."
  },
  {
    id: 5,
    title: "Кошелёк из кожи ручного шва",
    category: "Кожа",
    price: 2900,
    author: "Игорь Власов",
    city: "Астрахань",
    status: "В наличии",
    material: "Натуральная кожа КРС",
    image: "img/leather_wallet.svg",
    description: "Компактный картхолдер-кошелёк, прошитый седельным швом вощёной нитью. Рассчитан на 6 карт и купюры."
  },
  {
    id: 6,
    title: "Настенное панно макраме",
    category: "Декор",
    price: 2150,
    author: "Ольга Ким",
    city: "Ростов-на-Дону",
    status: "Под заказ",
    material: "Хлопковый шнур, дерево",
    image: "img/macrame_decor.svg",
    description: "Аккуратное плетёное панно в спокойных натуральных тонах для спальни, гостиной или мастерской."
  },
  {
    id: 7,
    title: "Сервировочная доска из дуба",
    category: "Декор",
    price: 1890,
    author: "Сергей Павлов",
    city: "Краснодар",
    status: "В наличии",
    material: "Массив дуба, минеральное масло",
    image: "img/wooden_board.svg",
    description: "Доска с природным рисунком дерева для подачи сыров, закусок и хлеба. Покрыта безопасным маслом."
  },
  {
    id: 8,
    title: "Льняной шоппер с вышивкой",
    category: "Текстиль",
    price: 1350,
    author: "Дарья Лебедева",
    city: "Астрахань",
    status: "В наличии",
    material: "100% лён, нити мулине",
    image: "img/linen_tote.svg",
    description: "Прочная сумка на каждый день с минималистичной ручной вышивкой в виде маленькой искры."
  }
];

const state = {
  cart: JSON.parse(localStorage.getItem("iskra_cart") || "[]"),
  favorites: JSON.parse(localStorage.getItem("iskra_favs") || "[]"),
  orders: JSON.parse(localStorage.getItem("iskra_orders") || "[]")
};

function saveState() {
  localStorage.setItem("iskra_cart", JSON.stringify(state.cart));
  localStorage.setItem("iskra_favs", JSON.stringify(state.favorites));
  localStorage.setItem("iskra_orders", JSON.stringify(state.orders));
  updateCounters();
}

function updateCounters() {
  const cartTotalQty = state.cart.reduce((sum, item) => sum + item.qty, 0);
  document.getElementById("cart-count").textContent = cartTotalQty;
  document.getElementById("fav-count").textContent = state.favorites.length;
}

function showToast(text) {
  const toast = document.getElementById("toast");
  toast.textContent = text;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2200);
}

function showPage(pageName) {
  document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
  document.getElementById("page-" + pageName).classList.add("active");

  document.querySelectorAll(".nav-link").forEach(link => {
    link.classList.toggle("active", link.dataset.page === pageName);
  });

  if (pageName === "catalog") applyFilters();
  if (pageName === "cart") renderCart();
  if (pageName === "profile") renderProfile();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function openCategory(category) {
  document.getElementById("category-filter").value = category;
  showPage("catalog");
}

function createProductCard(product) {
  const isFav = state.favorites.includes(product.id);
  return `
    <article class="product-card">
      <img src="${product.image}" alt="${product.title}" onclick="openProduct(${product.id})">
      <div class="product-body">
        <div class="product-meta">
          <span>${product.category}</span>
          <span>${product.status}</span>
        </div>
        <div class="product-title" onclick="openProduct(${product.id})">${product.title}</div>
        <div class="product-author">Мастер: ${product.author}</div>
        <div class="product-footer">
          <span class="product-price">${product.price.toLocaleString("ru-RU")} ₽</span>
          <div class="card-actions">
            <button class="fav-btn ${isFav ? "active" : ""}" onclick="toggleFavorite(${product.id})" title="В избранное">♥</button>
            <button class="btn btn-primary" onclick="addToCart(${product.id})">В корзину</button>
          </div>
        </div>
      </div>
    </article>
  `;
}

function renderHomeProducts() {
  const container = document.getElementById("home-products");
  container.innerHTML = products.slice(0, 4).map(createProductCard).join("");
}

function applyFilters() {
  const search = document.getElementById("search-input").value.trim().toLowerCase();
  const category = document.getElementById("category-filter").value;
  const maxPrice = Number(document.getElementById("price-filter").value);
  const status = document.getElementById("status-filter").value;
  const sort = document.getElementById("sort-filter").value;

  let filtered = products.filter(p => {
    const matchSearch = !search || p.title.toLowerCase().includes(search) || p.author.toLowerCase().includes(search);
    const matchCat = category === "all" || p.category === category;
    const matchPrice = !maxPrice || p.price <= maxPrice;
    const matchStatus = status === "all" || p.status === status;
    return matchSearch && matchCat && matchPrice && matchStatus;
  });

  if (sort === "price-asc") filtered.sort((a, b) => a.price - b.price);
  if (sort === "price-desc") filtered.sort((a, b) => b.price - a.price);

  const container = document.getElementById("catalog-products");
  const empty = document.getElementById("catalog-empty");
  container.innerHTML = filtered.map(createProductCard).join("");
  empty.style.display = filtered.length ? "none" : "block";
}

function resetFilters() {
  document.getElementById("search-input").value = "";
  document.getElementById("category-filter").value = "all";
  document.getElementById("price-filter").value = "";
  document.getElementById("status-filter").value = "all";
  document.getElementById("sort-filter").value = "popular";
  applyFilters();
}

function openProduct(id) {
  const p = products.find(item => item.id === id);
  if (!p) return;
  const isFav = state.favorites.includes(p.id);
  document.getElementById("product-detail").innerHTML = `
    <img src="${p.image}" alt="${p.title}">
    <div class="detail-info">
      <div class="product-meta"><span>${p.category}</span><span>${p.status}</span></div>
      <h1>${p.title}</h1>
      <div class="detail-price">${p.price.toLocaleString("ru-RU")} ₽</div>
      <p>${p.description}</p>
      <ul class="detail-list">
        <li><strong>Мастер:</strong> ${p.author} (${p.city})</li>
        <li><strong>Материалы:</strong> ${p.material}</li>
        <li><strong>Статус:</strong> ${p.status}</li>
      </ul>
      <div class="hero-buttons">
        <button class="btn btn-primary btn-lg" onclick="addToCart(${p.id})">Добавить в корзину</button>
        <button class="btn btn-outline btn-lg" onclick="toggleFavorite(${p.id}); openProduct(${p.id})">
          ${isFav ? "Убрать из избранного" : "В избранное"}
        </button>
      </div>
    </div>
  `;
  showPage("product");
}

function addToCart(id) {
  const existing = state.cart.find(item => item.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({ id, qty: 1 });
  }
  saveState();
  showToast("Товар добавлен в корзину");
}

function changeQty(id, delta) {
  const item = state.cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    state.cart = state.cart.filter(i => i.id !== id);
  }
  saveState();
  renderCart();
}

function removeFromCart(id) {
  state.cart = state.cart.filter(i => i.id !== id);
  saveState();
  renderCart();
}

function renderCart() {
  const container = document.getElementById("cart-items");
  if (!state.cart.length) {
    container.innerHTML = `<div class="info-card"><p class="empty-msg">Корзина пуста. Выберите изделия в каталоге.</p></div>`;
    document.getElementById("summary-qty").textContent = "0 шт.";
    document.getElementById("summary-total").textContent = "0 ₽";
    return;
  }

  let totalQty = 0;
  let totalSum = 0;

  container.innerHTML = state.cart.map(entry => {
    const p = products.find(item => item.id === entry.id);
    if (!p) return "";
    totalQty += entry.qty;
    totalSum += p.price * entry.qty;
    return `
      <div class="cart-item">
        <img src="${p.image}" alt="${p.title}">
        <div class="cart-item-info">
          <strong>${p.title}</strong>
          <div class="product-author">${p.author} • ${p.price.toLocaleString("ru-RU")} ₽</div>
        </div>
        <div class="qty-controls">
          <button class="qty-btn" onclick="changeQty(${p.id}, -1)">-</button>
          <span>${entry.qty}</span>
          <button class="qty-btn" onclick="changeQty(${p.id}, 1)">+</button>
        </div>
        <button class="link-btn" onclick="removeFromCart(${p.id})">Удалить</button>
      </div>
    `;
  }).join("");

  document.getElementById("summary-qty").textContent = `${totalQty} шт.`;
  document.getElementById("summary-total").textContent = `${totalSum.toLocaleString("ru-RU")} ₽`;
}

function submitOrder(event) {
  event.preventDefault();
  if (!state.cart.length) {
    showToast("Сначала добавьте товары в корзину");
    return;
  }
  const name = document.getElementById("customer-name").value.trim();
  const phone = document.getElementById("customer-phone").value.trim();
  const delivery = document.getElementById("delivery-type").value;
  const total = state.cart.reduce((sum, entry) => {
    const p = products.find(i => i.id === entry.id);
    return sum + (p ? p.price * entry.qty : 0);
  }, 0);

  state.orders.unshift({
    id: Date.now().toString().slice(-5),
    date: new Date().toLocaleDateString("ru-RU"),
    name,
    phone,
    delivery,
    total
  });
  state.cart = [];
  saveState();
  event.target.reset();
  renderCart();
  showToast("Заказ успешно оформлен");
}

function toggleFavorite(id) {
  if (state.favorites.includes(id)) {
    state.favorites = state.favorites.filter(item => item !== id);
    showToast("Удалено из избранного");
  } else {
    state.favorites.push(id);
    showToast("Добавлено в избранное");
  }
  saveState();
  renderHomeProducts();
  if (document.getElementById("page-catalog").classList.contains("active")) applyFilters();
  if (document.getElementById("page-profile").classList.contains("active")) renderProfile();
}

function renderProfile() {
  const favProducts = products.filter(p => state.favorites.includes(p.id));
  document.getElementById("fav-products").innerHTML = favProducts.map(createProductCard).join("");
  document.getElementById("fav-empty").style.display = favProducts.length ? "none" : "block";

  const ordersContainer = document.getElementById("orders-list");
  if (!state.orders.length) {
    ordersContainer.innerHTML = `<p class="empty-msg">У вас пока нет оформленных заказов.</p>`;
  } else {
    ordersContainer.innerHTML = state.orders.map(o => `
      <div class="order-card">
        <strong>Заказ №${o.id}</strong> от ${o.date} — <strong>${o.total.toLocaleString("ru-RU")} ₽</strong><br>
        <span class="product-author">Получатель: ${o.name}, ${o.phone} • Доставка: ${o.delivery}</span>
      </div>
    `).join("");
  }
}

updateCounters();
renderHomeProducts();
