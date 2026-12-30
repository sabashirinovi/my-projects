// 4. Category — ძებნა, ფილტრი, დალაგება და გვერდები
const categoryGrid = document.getElementById("category-grid");
if (categoryGrid) {
  const cards = Array.from(categoryGrid.querySelectorAll(".product-card"));
  const filterButtons = document.querySelectorAll(".filter-choice");
  const params = new URLSearchParams(window.location.search);
  const styles = ["Casual", "Formal", "Party", "Gym"];
  const styleFromUrl = styles.includes(params.get("style")) ? params.get("style") : "";
  const searchText = (params.get("q") || "").toLowerCase();
  const collection = params.get("collection");
  const onSale = params.get("sale") === "1";

  let type = "";
  let color = "";
  let size = "";
  let dressStyle = styleFromUrl;
  let maxPrice = 300;
  let page = 1;
  const itemsPerPage = 9;
  let totalPages = 1;

  const priceInput = document.getElementById("price-filter");
  const sortInput = document.getElementById("sort-products");
  const filters = document.getElementById("filters");
  const title = document.getElementById("category-title");

  if (styleFromUrl) title.textContent = styleFromUrl;
  if (searchText) title.textContent = "Search Results";
  if (onSale) title.textContent = "On Sale";
  if (collection === "new") title.textContent = "New Arrivals";
  if (collection === "top") title.textContent = "Top Selling";

  document.getElementById("crumb-title").textContent = title.textContent;
  search.querySelector("input").value = params.get("q") || "";

  // თითოეულ ჯგუფში მხოლოდ ერთი ღილაკის არჩევა.
  filterButtons.forEach(function (button) {
    if (button.dataset.group === "style" && button.dataset.value === styleFromUrl) {
      button.classList.add("selected");
    }
    button.addEventListener("click", function () {
      const wasSelected = button.classList.contains("selected");
      filterButtons.forEach(function (other) {
        if (other.dataset.group === button.dataset.group) other.classList.remove("selected");
      });
      if (!wasSelected) button.classList.add("selected");
    });
  });

  function selectedValue(group) {
    const selected = filters.querySelector('[data-group="' + group + '"].selected');
    return selected ? selected.dataset.value : "";
  }

  priceInput.addEventListener("input", function () {
    document.getElementById("price-value").textContent = "$" + priceInput.value;
  });

  function renderProducts() {
    let filtered = cards.filter(function (card) {
      const product = findProduct(card.dataset.id);
      if (searchText && !product.name.toLowerCase().includes(searchText)) return false;
      if (onSale && !product.oldPrice) return false;
      if (type && product.type !== type) return false;
      if (color && product.color !== color) return false;
      if (size && !product.sizes.includes(size)) return false;
      if (dressStyle && product.style !== dressStyle) return false;
      if (product.price > maxPrice) return false;
      return true;
    });

    // View All: არჩეული კოლექცია პირველია, მაგრამ სხვა პროდუქტებიც ჩანს.
    if (collection === "new" && sortInput.value === "popular") {
      filtered.sort(function (a, b) { return Number(a.dataset.id) - Number(b.dataset.id); });
    } else if (collection === "top" && sortInput.value === "popular") {
      filtered.sort(function (a, b) {
        const aTop = Number(a.dataset.id) >= 5 && Number(a.dataset.id) <= 8;
        const bTop = Number(b.dataset.id) >= 5 && Number(b.dataset.id) <= 8;
        return Number(bTop) - Number(aTop);
      });
    } else if (sortInput.value === "low") {
      filtered.sort(function (a, b) { return Number(a.dataset.price) - Number(b.dataset.price); });
    } else if (sortInput.value === "high") {
      filtered.sort(function (a, b) { return Number(b.dataset.price) - Number(a.dataset.price); });
    } else if (sortInput.value === "name") {
      filtered.sort(function (a, b) { return a.querySelector("h3").textContent.localeCompare(b.querySelector("h3").textContent); });
    }

    totalPages = Math.max(1, Math.ceil(filtered.length / itemsPerPage));
    if (page > totalPages) page = totalPages;
    const start = (page - 1) * itemsPerPage;
    const end = Math.min(start + itemsPerPage, filtered.length);

    cards.forEach(function (card) { card.hidden = true; });

    for (let i = start; i < end; i++) {
      filtered[i].hidden = false;
      categoryGrid.appendChild(filtered[i]);
    }

    document.getElementById("product-count").textContent =
      filtered.length ? "Showing " + (start + 1) + "–" + end + " of " + filtered.length + " Products" : "0 Products";
    document.getElementById("no-products").hidden = filtered.length !== 0;

    const pageNumbers = document.getElementById("page-numbers");
    pageNumbers.innerHTML = "";
    for (let i = 1; i <= totalPages; i++) {
      const button = document.createElement("button");
      button.textContent = i;
      if (i === page) button.classList.add("active");
      button.addEventListener("click", function () { page = i; renderProducts(); });
      pageNumbers.appendChild(button);
    }
    document.getElementById("previous-page").disabled = page === 1;
    document.getElementById("next-page").disabled = page === totalPages;
  }

  document.getElementById("apply-filter").addEventListener("click", function () {
    type = selectedValue("type");
    color = selectedValue("color");
    size = selectedValue("size");
    dressStyle = selectedValue("style");
    maxPrice = Number(priceInput.value);
    page = 1;
    if (!searchText && !collection && !onSale) {
      title.textContent = dressStyle || "Casual";
      document.getElementById("crumb-title").textContent = title.textContent;
    }
    filters.classList.remove("open");
    renderProducts();
  });

  document.getElementById("clear-filter").addEventListener("click", function () {
    for (let button of filterButtons) button.classList.remove("selected");
    priceInput.value = 300;
    priceInput.dispatchEvent(new Event("input"));
    document.getElementById("apply-filter").click();
  });

  sortInput.addEventListener("change", function () { page = 1; renderProducts(); });
  document.getElementById("previous-page").addEventListener("click", function () { if (page > 1) page--; renderProducts(); });
  document.getElementById("next-page").addEventListener("click", function () { if (page < totalPages) page++; renderProducts(); });
  document.getElementById("open-filter").addEventListener("click", function () { filters.classList.add("open"); });
  document.getElementById("close-filter").addEventListener("click", function () { filters.classList.remove("open"); });
  renderProducts();
}

