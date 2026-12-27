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
  { id: "coffee", label: "Coffee" },
  { id: "tea", label: "Tea & Coolers" },
  { id: "bakery", label: "Bakery" },
  { id: "brunch", label: "Brunch" },
  { id: "desserts", label: "Desserts" },
];

const menuData = [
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

  // Tea & Coolers
  {
    cat: "tea",
    name: "Masala Chai",
    price: 120,
    veg: true,
    tag: "Bestseller",
    desc: "Strong Assam tea simmered with fresh spices.",
  },
  {
    cat: "tea",
    name: "Darjeeling First Flush",
    price: 190,
    veg: true,
    desc: "Light, floral and delicate. Served in a pot.",
  },
  {
    cat: "tea",
    name: "Matcha Latte",
    price: 270,
    veg: true,
    tag: "New",
    desc: "Ceremonial-grade matcha with steamed milk.",
  },
  {
    cat: "tea",
    name: "Iced Peach Tea",
    price: 210,
    veg: true,
    desc: "Black tea, peach and a touch of lemon.",
  },
  {
    cat: "tea",
    name: "Virgin Mojito",
    price: 220,
    veg: true,
    desc: "Mint, lime and soda, crisp and refreshing.",
  },
  {
    cat: "tea",
    name: "Fresh Lime Soda",
    price: 150,
    veg: true,
    desc: "Sweet, salted or mixed. Your choice.",
  },

  // Bakery
  {
    cat: "bakery",
    name: "Butter Croissant",
    price: 150,
    veg: true,
    tag: "Bestseller",
    desc: "Flaky, golden and baked fresh every morning.",
  },
  {
    cat: "bakery",
    name: "Chocolate Brownie",
    price: 170,
    veg: true,
    desc: "Dense, fudgy brownie with dark chocolate chunks.",
  },
  {
    cat: "bakery",
    name: "Blueberry Muffin",
    price: 140,
    veg: true,
    desc: "Soft muffin loaded with real blueberries.",
  },
  {
    cat: "bakery",
    name: "Almond Danish",
    price: 180,
    veg: true,
    desc: "Crisp pastry with almond cream and flakes.",
  },
  {
    cat: "bakery",
    name: "Banana Walnut Loaf",
    price: 130,
    veg: true,
    desc: "Moist loaf, great with a hot coffee.",
  },
  {
    cat: "bakery",
    name: "Garlic Focaccia",
    price: 160,
    veg: true,
    desc: "Olive oil, rosemary and roasted garlic.",
  },

  // Brunch
  {
    cat: "brunch",
    name: "Avocado Toast",
    price: 320,
    veg: true,
    tag: "Chef's Pick",
    desc: "Sourdough, smashed avocado, cherry tomato and seeds.",
  },
  {
    cat: "brunch",
    name: "Classic Club Sandwich",
    price: 300,
    veg: true,
    desc: "Toasted layers with fresh veggies and herb mayo.",
  },
  {
    cat: "brunch",
    name: "Chicken Pesto Panini",
    price: 360,
    veg: false,
    tag: "Bestseller",
    desc: "Grilled chicken, basil pesto and mozzarella.",
  },
  {
    cat: "brunch",
    name: "Pesto Pasta",
    price: 340,
    veg: true,
    desc: "Penne tossed in basil pesto with parmesan.",
  },
  {
    cat: "brunch",
    name: "Pancake Stack",
    price: 290,
    veg: true,
    desc: "Fluffy pancakes with maple syrup and fresh fruit.",
  },
  {
    cat: "brunch",
    name: "Shakshuka",
    price: 330,
    veg: false,
    desc: "Eggs baked in spiced tomato sauce with toasted bread.",
  },
  {
    cat: "brunch",
    name: "Eggs Benedict",
    price: 380,
    veg: false,
    desc: "Poached eggs, hollandaise and toasted brioche.",
  },

  // Desserts
  {
    cat: "desserts",
    name: "Cheesecake Slice",
    price: 220,
    veg: true,
    tag: "Bestseller",
    desc: "Creamy baked cheesecake with berry compote.",
  },
  {
    cat: "desserts",
    name: "Tiramisu",
    price: 250,
    veg: true,
    desc: "Espresso-soaked layers with mascarpone cream.",
  },
  {
    cat: "desserts",
    name: "Molten Lava Cake",
    price: 270,
    veg: true,
    tag: "New",
    desc: "Warm chocolate cake with a gooey centre.",
  },
  {
    cat: "desserts",
    name: "Waffle with Ice Cream",
    price: 260,
    veg: true,
    desc: "Crisp waffle, vanilla ice cream and chocolate sauce.",
  },
  {
    cat: "desserts",
    name: "Panna Cotta",
    price: 230,
    veg: true,
    desc: "Silky vanilla cream with strawberry sauce.",
  },
  {
    cat: "desserts",
    name: "Gelato Scoop",
    price: 120,
    veg: true,
    desc: "Choose from chocolate, vanilla or pistachio.",
  },
];

// ===== Menu rendering =====
let activeCat = "coffee";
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
        ${item.tag ? `<span class="menu-tag">${item.tag}</span>` : ""}
      </article>`,
    )
    .join("");

  if (items.length === 0) {
    gridEl.innerHTML = '<p class="menu-empty">No items in this filter.</p>';
  }
}

categories.forEach((c) => {
  const btn = document.createElement("button");
  btn.className = "tab-btn" + (c.id === activeCat ? " active" : "");
  btn.textContent = c.label;

  btn.addEventListener("click", () => {
    activeCat = c.id;
    tabsEl
      .querySelectorAll(".tab-btn")
      .forEach((b) => b.classList.toggle("active", b === btn));
    renderMenu();
  });

  tabsEl.appendChild(btn);
});

vegCheckbox.addEventListener("change", () => {
  vegOnly = vegCheckbox.checked;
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

// ===== Reservation form (demo) =====
const resForm = document.getElementById("reservation-form");
const resDate = document.getElementById("res-date");
const formSuccess = document.getElementById("form-success");

// Past dates block karo
resDate.min = new Date().toISOString().split("T")[0];

resForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("res-name").value.trim();
  const time = document.getElementById("res-time").value;

  formSuccess.textContent =
    `Thank you, ${name}! Your request for ${resDate.value} at ${time} ` +
    `is a demo. No booking was made or saved.`;
  formSuccess.hidden = false;

  resForm.reset();
});
