const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");
const navbar = document.getElementById("navbar");

// Mobile menu open/close
menuToggle.addEventListener("click", () => {
  navMenu.classList.toggle("active");
});

// Close menu when a link is clicked
navMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => navMenu.classList.remove("active"));
});

// Shrink navbar on scroll
window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 40);
});

// ===== Open / Closed badge =====
(function () {
  const badge = document.getElementById("open-badge");
  const now = new Date();
  const day = now.getDay();
  const hour = now.getHours();
  const closeHour = day === 0 || day === 6 ? 24 : 23;
  const isOpen = hour >= 8 && hour < closeHour;

  badge.textContent = isOpen
    ? "● Open now · until " + (closeHour === 24 ? "12 AM" : "11 PM")
    : "● Closed now · opens at 8 AM";
  badge.classList.toggle("closed", !isOpen);
})();

// ===== Menu data =====
const categories = [
  { id: "starters", label: "Starters" },
  { id: "veg", label: "Veg" },
  { id: "nonveg", label: "Non-Veg" },
  { id: "coffee", label: "Coffee" },
];

const menuData = [
  ...[
    ["starters", "Paneer Tikka", 249, true, "Tandoor-grilled paneer and peppers with mint chutney.", "Bestseller"],
    ["starters", "Chicken Tikka", 299, false, "Boneless chicken marinated in spiced yoghurt and grilled over charcoal."],
    ["starters", "Hara Bhara Kebab", 199, true, "Crisp spinach and pea patties with coriander chutney."],
    ["starters", "Chicken 65", 279, false, "Fried chicken tossed with garlic, red chilli and curry leaves."],
    ["starters", "Crispy Corn", 179, true, "Golden corn with lime, spring onion and chaat masala."],
    ["starters", "Fish Amritsari", 329, false, "Carom-spiced fish in a crisp gram flour coating."],
    ["veg", "Paneer Butter Masala", 289, true, "Soft paneer in a buttery tomato and cashew gravy."],
    ["veg", "Dal Makhani", 239, true, "Black lentils slow-cooked with butter and cream."],
    ["veg", "Kadai Mushroom", 259, true, "Mushrooms and peppers tossed with crushed coriander seeds."],
    ["veg", "Veg Dum Biryani", 269, true, "Layered basmati rice, garden vegetables and saffron with raita."],
    ["veg", "Palak Paneer", 279, true, "Paneer simmered in spinach with garlic and cumin."],
    ["nonveg", "Butter Chicken", 349, false, "Tandoori chicken in tomato gravy with cream and dried fenugreek.", "Bestseller"],
    ["nonveg", "Chicken Dum Biryani", 329, false, "Saffron rice layered with marinated chicken, served with raita."],
    ["nonveg", "Mutton Rogan Josh", 449, false, "Tender mutton braised with Kashmiri chilli and fennel."],
    ["nonveg", "Chicken Kolhapuri", 339, false, "Chicken in a fiery roasted coconut and chilli masala."],
    ["nonveg", "Goan Fish Curry", 389, false, "Fish simmered in coconut milk with tangy tamarind."],
  ].map(([cat, name, price, veg, desc, tag]) => ({cat, name, price, veg, desc, tag})),
  // Coffee
  {
    cat: "coffee",
    name: "Signature Espresso",
    price: 180,
    veg: true,
    tag: "Bestseller",
    desc: "Rich, bold double shot from our house blend.",
  },
  {
    cat: "coffee",
    name: "Caramel Latte",
    price: 260,
    veg: true,
    desc: "Smooth espresso, steamed milk and house caramel.",
  },
  {
    cat: "coffee",
    name: "Cold Brew",
    price: 240,
    veg: true,
    tag: "Bestseller",
    desc: "Slow-steeped for 18 hours, served over ice.",
  },
  {
    cat: "coffee",
    name: "Hazelnut Cappuccino",
    price: 250,
    veg: true,
    desc: "Velvety foam with a gentle hazelnut finish.",
  },
  {
    cat: "coffee",
    name: "Flat White",
    price: 230,
    veg: true,
    desc: "Double ristretto with silky microfoam.",
  },
  {
    cat: "coffee",
    name: "Iced Mocha",
    price: 280,
    veg: true,
    desc: "Espresso, dark chocolate and cold milk over ice.",
  },
  {
    cat: "coffee",
    name: "Affogato",
    price: 290,
    veg: true,
    tag: "Chef's Pick",
    desc: "Vanilla gelato drowned in a hot espresso shot.",
  },

];

const byId = id => document.getElementById(id);
const cart = new Map();
const storageKey = "urban-bites-cart-v1";
try {
  const saved = JSON.parse(localStorage.getItem(storageKey) || "{}");
  for (const {name} of menuData) {
    const n = saved[name];
    if (Number.isInteger(n) && n > 0 && n <= 99) cart.set(name, n);
  }
} catch { /* Private browsing may disable storage. */ }

function controls(item) {
  const id = menuData.indexOf(item);
  const qty = cart.get(item.name) || 0;
  return qty ? `<div class="step">
    <button data-minus="${id}" aria-label="Decrease ${item.name}">−</button>
    <b>${qty}</b>
    <button data-plus="${id}" aria-label="Increase ${item.name}" ${qty >= 99 ? "disabled" : ""}>+</button>
  </div>` : `<button class="add" data-plus="${id}" aria-label="Add ${item.name}">+ Add</button>`;
}

let activeCat = "starters";
let vegOnly = false;

const tabsEl = document.getElementById("menu-tabs");
const gridEl = document.getElementById("menu-grid");
const vegCheckbox = document.getElementById("veg-only");

function renderMenu() {
  const items = menuData.filter(
    (item) => item.cat === activeCat && (!vegOnly || item.veg),
  );

  gridEl.innerHTML = items
    .map(
      (item) => `
      <article class="menu-item">
        <div class="menu-top">
          <h3>
            <span class="dot ${item.veg ? "veg" : "nonveg"}"
                  title="${item.veg ? "Vegetarian" : "Non-vegetarian"}"></span>${item.name}
          </h3>
          <span class="price">₹${item.price}</span>
        </div>
        <p>${item.desc}</p>
        <div class="line actions"><span>${item.tag ? `<span class="menu-tag">${item.tag}</span>` : ""}</span>${controls(item)}</div>
      </article>`,
    )
    .join("");

  if (items.length === 0) {
    gridEl.innerHTML = '<p class="menu-empty">No items in this filter.</p>';
  }
}

document.querySelectorAll("[data-category]").forEach(card => {
  card.addEventListener("click", () => {
    tabsEl.children[categories.findIndex(c => c.id === card.dataset.category)].click();
  });
});

categories.forEach((c) => {
  const btn = document.createElement("button");
  btn.className = "tab-btn" + (c.id === activeCat ? " active" : "");
  btn.textContent = c.label;

  btn.addEventListener("click", () => {
    activeCat = c.id;
    if (activeCat === "nonveg") vegOnly = vegCheckbox.checked = false;
    tabsEl
      .querySelectorAll(".tab-btn")
      .forEach((b) => b.classList.toggle("active", b === btn));
    renderMenu();
  });

  tabsEl.appendChild(btn);
});

vegCheckbox.addEventListener("change", () => {
  vegOnly = vegCheckbox.checked;
  if (vegOnly && activeCat === "nonveg") tabsEl.children[1].click();
  renderMenu();
});

renderMenu();

// ===== Page switching (Home / About / Menu ...) =====
const pages = document.querySelectorAll(".page");
const navLinks = document.querySelectorAll("#nav-menu a");

function showPage(id) {
  const target = document.getElementById(id);

  // Agar section abhi bana nahi hai, toh Home dikhao
  if (!target || !target.classList.contains("page")) {
    id = "home";
  }

  pages.forEach((page) => {
    page.classList.toggle("active-page", page.id === id);
  });

  navLinks.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === "#" + id);
  });

  window.scrollTo(0, 0);
}

function route() {
  showPage(window.location.hash.slice(1) || "home");
}

window.addEventListener("hashchange", route);
route(); // page load par Home open hoga

// ===== Footer year =====
document.getElementById("year").textContent = new Date().getFullYear();

// Set a public WhatsApp destination in international digits, or leave empty for the share picker.
const whatsappNumber = "917061328961";
const dialog = byId("cart");
const money = amount => "₹" + amount.toLocaleString("en-IN");
const lines = () => menuData.filter(i => cart.has(i.name));
const subtotal = item => item.price * cart.get(item.name);
const total = () => lines().reduce((sum, item) => sum + subtotal(item), 0);

function updateCart() {
  byId("count").textContent = [...cart.values()].reduce((a,b) => a+b, 0);
  byId("items").innerHTML = lines().map(item => `
    <div class="cart-row">
      <div class="line"><strong>${item.name}</strong><strong>${money(subtotal(item))}</strong></div>
      <div class="line"><small>${money(item.price)} each</small>${controls(item)}</div>
    </div>`).join("") || "<p>Your cart is empty. Add a dish from the menu.</p>";
  byId("total").textContent = money(total());
  byId("checkout").hidden = !cart.size;
  try { localStorage.setItem(storageKey, JSON.stringify(Object.fromEntries(cart))); } catch {}
}
updateCart();
function changeQuantity(e) {
  const button = e.target.closest("[data-plus],[data-minus]");
  if (!button) return;
  const {plus, minus} = button.dataset;
  const item = menuData[plus ?? minus];
  const n = (cart.get(item.name) || 0) + (plus !== undefined ? 1 : -1);
  if (n > 99) return;
  if (n > 0) cart.set(item.name, n);
  else cart.delete(item.name);
  const parent = e.currentTarget;
  renderMenu();
  updateCart();
  const focus = parent.querySelector(`[data-${minus !== undefined && n ? "minus" : "plus"}="${plus ?? minus}"]`);
  (focus || byId("browse")).focus({preventScroll:true});
}
gridEl.addEventListener("click",changeQuantity);
byId("items").addEventListener("click",changeQuantity);
byId("open-cart").onclick = () => {
  navMenu.classList.remove("active");
  dialog.showModal();
};
byId("close-cart").onclick = byId("browse").onclick = () => dialog.close();
byId("clear-cart").onclick = () => {
  cart.clear();
  byId("checkout").reset();
  updateCart();
  renderMenu();
  byId("browse").focus();
};
window.addEventListener("hashchange", () => dialog.close());

document.querySelectorAll(".demo-note").forEach(p => {
  p.textContent = (whatsappNumber ? "Demo with NX Technologies (+91 70613 28961). " : "Choose a WhatsApp contact. ") +
    "Review and tap Send in WhatsApp. No real order or booking is placed.";
});
function whatsapp(parts) {
  const text = encodeURIComponent(parts.filter(Boolean).join("\n"));
  window.open("https://wa.me/" + whatsappNumber + "?text=" + text, "_blank", "noopener,noreferrer");
}
const value = id => byId(id).value.trim();
byId("chat").onclick = () => whatsapp(["Hi! I have a question about the Urban Bites demo."]);
byId("checkout").onsubmit = e => {
  e.preventDefault();
  if (!cart.size) return;
  whatsapp(["*Urban Bites | Demo order*",
    value("table-no") && "Table: " + value("table-no"),
    ...lines().map(i => cart.get(i.name) + " × " + i.name + " — " + money(subtotal(i))),
    "*Total: " + money(total()) + "*",
    value("instructions") && "Notes: " + value("instructions"),
    "Please confirm availability."]);
};

const resDate = byId("res-date");
resDate.min = new Date(Date.now() + 330*60000).toISOString().slice(0,10);
byId("reservation-form").onsubmit = e => {
  e.preventDefault();
  const time = value("res-time");
  const hour = Number(time.slice(0,2)) % 12 + (time.endsWith("PM") ? 12 : 0);
  if (Date.parse(resDate.value + "T" + String(hour).padStart(2,"0") + ":00:00+05:30") <= Date.now()) {
    byId("form-success").hidden = false;
    byId("form-success").textContent = "Choose a future date and time (IST).";
    return;
  }
  byId("form-success").hidden = true;
  whatsapp(["*Urban Bites | Demo table request*", "Name: " + value("res-name"),
    "Phone: " + value("res-phone"), "Date: " + resDate.value, "Time: " + time + " IST",
    value("res-guests"), value("res-note") && "Request: " + value("res-note"),
    "Please confirm availability."]);
};
