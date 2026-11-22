function handleSearch() {
  let query = document.getElementById("searchInput").value.trim();

  if (query.length > 0 && query.length < 2) {
    alert("Будь ласка, введіть щонайменше 2 символи для пошуку товару.");
    return false;
  }

  filterCatalog();
  return false;
}

function handleFilter() {
  filterCatalog();
  return false; // Забороняємо сторінці перезавантажуватися
}

function resetCatalog() {
  document.getElementById("searchInput").value = "";
  document.getElementById("brandFilter").value = "all";
  filterCatalog();
}

function filterCatalog() {
  let query = document.getElementById("searchInput").value.trim().toLowerCase();
  let selectedBrand = document.getElementById("brandFilter").value.toLowerCase();
  let products = document.getElementsByClassName("photo");
  let noResultsMsg = document.getElementById("noResults");

  let visibleCount = 0;

  for (let i = 0; i < products.length; i++) {
    let card = products[i];
    let productName = card.querySelector(".prod-name").textContent.toLowerCase();
    let brandText = card.querySelector(".brand").textContent.toLowerCase();

    let matchesSearch = false;
    if (query === "") {
      matchesSearch = true; // Якщо пошук порожній, підходять усі товари
    } else if (productName.includes(query)) {
      matchesSearch = true; // Якщо у назві є введене слово
    }

    let matchesBrand = false;
    if (selectedBrand === "all") {
      matchesBrand = true; // Якщо обрано "Усі виробники", підходять усі
    } else if (brandText.includes(selectedBrand)) {
      matchesBrand = true; // Якщо виробник збігається з обраним
    }

    if (matchesSearch === true && matchesBrand === true) {
      card.style.display = "block";
      visibleCount = visibleCount + 1;
    } else {
      card.style.display = "none";
    }
  }

  if (noResultsMsg) {
    if (visibleCount === 0) {
      noResultsMsg.style.display = "block";
    } else {
      noResultsMsg.style.display = "none";
    }
  }
}