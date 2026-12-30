// ================================================
// SHOP.CO — JavaScript (DOM, arrays and functions)
// ================================================

// 1. საერთო ფუნქციები და კალათის მონაცემები
function findProduct(id) {
  return products.find(function (product) {
    return product.id === Number(id);
  });
}

function money(price) {
  return "$" + Number(price.toFixed(2));
}

// სასწავლო კალათა: თავიდან სამი პროდუქტი აქვს, როგორც Figma-ში.
const demoCart = [
  { id: 10, size: "Large", color: "White", quantity: 1 },
  { id: 3, size: "Medium", color: "Red", quantity: 1 },
  { id: 2, size: "Large", color: "Blue", quantity: 1 },
];

let cart = demoCart;
try {
  const savedCart = localStorage.getItem("shopco-study-cart");
  if (savedCart) {
    cart = JSON.parse(savedCart);
    if (!Array.isArray(cart)) cart = demoCart;
  }
} catch (error) {
  cart = demoCart;
}

function updateCartCount() {
  let count = 0;
  for (let item of cart) {
    count += item.quantity;
  }
  const badge = document.getElementById("cart-count");
  badge.textContent = count;
  badge.hidden = count === 0;
}

function saveCart() {
  try {
    localStorage.setItem("shopco-study-cart", JSON.stringify(cart));
  } catch (error) {
    // თუ შენახვა მიუწვდომელია, მონაცემები მიმდინარე გვერდზე მაინც მუშაობს.
  }
  updateCartCount();
}

let toastTimer;
function showMessage(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () {
    toast.hidden = true;
  }, 3000);
}

// 2. Header და Footer
document.getElementById("close-promo").addEventListener("click", function () {
  document.getElementById("promo").hidden = true;
});

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");
const search = document.getElementById("search");

menuToggle.addEventListener("click", function () {
  navLinks.classList.toggle("open");
  search.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", navLinks.classList.contains("open"));
});

document.getElementById("search-toggle").addEventListener("click", function () {
  search.classList.toggle("open");
  navLinks.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  if (search.classList.contains("open")) search.querySelector("input").focus();
});

document.querySelectorAll("[data-demo]").forEach(function (button) {
  button.addEventListener("click", function () {
    showMessage(button.dataset.demo);
  });
});

document.getElementById("newsletter-form").addEventListener("submit", function (event) {
  event.preventDefault();
  showMessage("Thank you! This is a demo subscription.");
  event.target.reset();
});

updateCartCount();

