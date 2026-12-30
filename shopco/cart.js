// 6. Cart — პროდუქტის წაშლა, რაოდენობა და ჯამის გამოთვლა
const cartItems = document.getElementById("cart-items");
if (cartItems) {
  function renderCart() {
    cartItems.innerHTML = "";
    let subtotal = 0;

    if (cart.length === 0) {
      cartItems.innerHTML = '<div class="empty-cart"><h3>Your cart is empty.</h3><a href="category.html" class="black-button">Continue Shopping</a></div>';
    }

    for (let i = 0; i < cart.length; i++) {
      const item = cart[i];
      const product = findProduct(item.id);
      if (!product) continue;
      subtotal += product.price * item.quantity;

      const row = document.createElement("article");
      row.className = "cart-item";
      row.innerHTML = `
        <a href="product.html?id=${product.id}">
          <img class="cart-photo" src="images/${product.image}" alt="${product.name}">
        </a>
        <div class="cart-description">
          <h3>${product.name}</h3>
          <p>Size: <span class="cart-size"></span></p>
          <p>Color: <span class="cart-color"></span></p>
          <strong>${money(product.price)}</strong>
        </div>
        <div class="cart-actions">
          <button class="remove-item" aria-label="Remove ${product.name}" title="Remove item">×</button>
          <div class="quantity">
            <button class="minus" aria-label="Decrease quantity">−</button>
            <span>${item.quantity}</span>
            <button class="plus" aria-label="Increase quantity">+</button>
          </div>
        </div>`;
      row.querySelector(".cart-size").textContent = item.size;
      row.querySelector(".cart-color").textContent = item.color;

      row.querySelector(".plus").addEventListener("click", function () {
        item.quantity++;
        saveCart();
        renderCart();
      });

      row.querySelector(".minus").addEventListener("click", function () {
        if (item.quantity > 1) item.quantity--;
        saveCart();
        renderCart();
      });

      row.querySelector(".remove-item").addEventListener("click", function () {
        cart.splice(i, 1);
        saveCart();
        renderCart();
      });

      cartItems.appendChild(row);
    }

    const discount = subtotal * 0.20; // Figma-ს 20%-იანი დემო ფასდაკლება
    const delivery = subtotal > 0 ? 15 : 0;
    const total = subtotal - discount + delivery;

    document.getElementById("subtotal").textContent = money(subtotal);
    document.getElementById("discount").textContent = "-" + money(discount);
    document.getElementById("delivery-fee").textContent = money(delivery);
    document.getElementById("total").textContent = money(total);
    document.getElementById("checkout").disabled = cart.length === 0;
  }

  document.getElementById("coupon-form").addEventListener("submit", function (event) {
    event.preventDefault();
    const coupon = document.getElementById("coupon").value.trim().toUpperCase();
    showMessage(coupon === "SHOP20" ? "20% demo discount is already applied." : "Try the demo code SHOP20.");
  });

  document.getElementById("checkout").addEventListener("click", function () {
    showMessage("Frontend demo — no payment or order will be processed.");
  });

  renderCart();
}
