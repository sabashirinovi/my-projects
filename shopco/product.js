// 5. Product details — ფოტო, ზომა, ფერი და რაოდენობა
const productDetail = document.getElementById("product-detail");
if (productDetail) {
  const id = new URLSearchParams(window.location.search).get("id");
  const product = findProduct(id) || findProduct(9);
  const mainImage = document.getElementById("main-product-image");
  const thumbnails = document.getElementById("thumbnails");
  let selectedSize = product.sizes.includes("Large") ? "Large" : product.sizes[0];
  let selectedColor = product.id === 9 ? "Olive" : product.color;
  let quantity = 1;

  document.getElementById("product-name").textContent = product.name.toUpperCase();
  document.getElementById("product-crumb").textContent = product.type;
  document.title = "SHOP.CO | " + product.name;
  mainImage.src = "images/" + product.image;
  mainImage.alt = product.name;

  document.getElementById("product-rating").innerHTML =
    '<div class="rating"><span class="stars" style="--rating:' + product.rating * 20 + '%" aria-label="' + product.rating + ' out of 5">★★★★★</span><span>' + product.rating + '/5</span></div>';

  let priceHtml = '<div class="price"><strong>' + money(product.price) + '</strong>';
  if (product.oldPrice) {
    const percent = Math.round((product.oldPrice - product.price) / product.oldPrice * 100);
    priceHtml += '<del>' + money(product.oldPrice) + '</del><span class="discount">-' + percent + '%</span>';
  }
  document.getElementById("product-price").innerHTML = priceHtml + '</div>';

  // One Life-ს აქვს სამი ფოტო, სხვა პროდუქტებს — ერთი.
  if (product.id !== 9) {
    thumbnails.innerHTML = '<button class="selected"><img src="images/' + product.image + '" alt="' + product.name + '"></button>';
    const colorValues = { Black: "#222", Blue: "#355a8b", Red: "#9c2833", Orange: "#ed6b25", Green: "#566947", White: "#fff", Pink: "#bd7d89" };
    document.getElementById("product-colors").innerHTML =
      '<button class="swatch selected" style="--color:' + colorValues[product.color] + '" data-color="' + product.color + '" aria-label="' + product.color + '"></button>';
  }

  const sizesBox = document.getElementById("product-sizes");
  sizesBox.innerHTML = "";
  for (let size of product.sizes) {
    const button = document.createElement("button");
    button.className = "chip";
    button.dataset.size = size;
    button.textContent = size;
    if (size === selectedSize) button.classList.add("selected");
    sizesBox.appendChild(button);
  }

  function selectOne(button, buttons) {
    buttons.forEach(function (item) { item.classList.remove("selected"); });
    button.classList.add("selected");
  }

  const thumbs = thumbnails.querySelectorAll("button");
  thumbs.forEach(function (button) {
    button.addEventListener("click", function () {
      mainImage.src = button.querySelector("img").src;
      selectOne(button, thumbs);
    });
  });

  const colorButtons = document.querySelectorAll("#product-colors button");
  colorButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      selectOne(button, colorButtons);
      selectedColor = button.dataset.color;
    });
  });

  const sizeButtons = sizesBox.querySelectorAll("button");
  sizeButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      selectOne(button, sizeButtons);
      selectedSize = button.dataset.size;
    });
  });

  const quantityText = document.getElementById("quantity");
  document.getElementById("plus-quantity").addEventListener("click", function () {
    quantity++;
    quantityText.textContent = quantity;
  });
  document.getElementById("minus-quantity").addEventListener("click", function () {
    if (quantity > 1) quantity--;
    quantityText.textContent = quantity;
  });

  document.getElementById("add-to-cart").addEventListener("click", function () {
    const existing = cart.find(function (item) {
      return item.id === product.id && item.color === selectedColor && item.size === selectedSize;
    });

    if (existing) {
      existing.quantity += quantity;
    } else {
      cart.push({ id: product.id, color: selectedColor, size: selectedSize, quantity: quantity });
    }
    saveCart();
    showMessage("Added to your cart!");
  });

  // Tabs — სამი განყოფილების გადართვა
  const tabs = document.querySelectorAll(".tab");
  tabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      tabs.forEach(function (other) { other.classList.remove("active"); });
      document.querySelectorAll(".tab-panel").forEach(function (panel) { panel.hidden = true; });
      tab.classList.add("active");
      document.getElementById(tab.dataset.panel).hidden = false;
    });
  });

  // შეფასებები
  const reviewsGrid = document.getElementById("reviews-grid");
  const reviewForm = document.getElementById("review-form");
  document.getElementById("load-reviews").addEventListener("click", function () {
    reviewsGrid.querySelectorAll(".review").forEach(function (review) { review.hidden = false; });
    this.hidden = true;
  });

  document.getElementById("write-review").addEventListener("click", function () {
    reviewForm.hidden = !reviewForm.hidden;
  });

  document.getElementById("review-sort").addEventListener("change", function () {
    let reviews = Array.from(reviewsGrid.children);
    if (this.value === "highest") {
      reviews.sort(function (a, b) { return Number(b.dataset.rating) - Number(a.dataset.rating); });
    } else {
      reviews.sort(function (a, b) { return Number(b.dataset.order || 0) - Number(a.dataset.order || 0); });
    }
    reviews.forEach(function (review) { reviewsGrid.appendChild(review); });
  });
  Array.from(reviewsGrid.children).forEach(function (review, index) { review.dataset.order = 100 - index; });

  reviewForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const rating = Number(document.getElementById("new-rating").value);
    const review = document.createElement("article");
    review.className = "review";
    review.dataset.rating = rating;
    review.dataset.order = Date.now();
    const stars = document.createElement("span");
    stars.className = "stars";
    stars.style.setProperty("--rating", rating * 20 + "%");
    stars.textContent = "★★★★★";
    const name = document.createElement("h3");
    name.textContent = document.getElementById("review-name").value;
    const text = document.createElement("p");
    text.textContent = "“" + document.getElementById("review-text").value + "”";
    review.append(stars, name, text);
    reviewsGrid.prepend(review);
    document.getElementById("review-count").textContent = "(" + reviewsGrid.children.length + ")";
    reviewForm.reset();
    reviewForm.hidden = true;
    showMessage("Review added for this session.");
  });
}

