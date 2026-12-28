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
        ${item.tag ? `<span class="menu-tag">${item.tag}</span>` : ""}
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
