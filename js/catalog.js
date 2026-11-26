function handleSearch() {
  let query = document.getElementById("searchInput").value.trim();

  if (query.length > 0 && query.length < 2) {
    alert("Введіть щонайменше 2 символи для пошуку.");
    return false;
  }

  filterCatalog();
  return false;
}

function handleFilter() {
  filterCatalog();
  return false;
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
  let noResults = document.getElementById("noResults");

  let visibleCount = 0;

  for (let i = 0; i < products.length; i++) {
    let card = products[i];
    let productName = card.querySelector(".prod-name").textContent.toLowerCase();
    let brandText = card.querySelector(".brand").textContent.toLowerCase();

    let matchesSearch = false;
    if (query === "" || productName.includes(query)) {
      matchesSearch = true;
    }

    let matchesBrand = false;
    if (selectedBrand === "all" || brandText.includes(selectedBrand)) {
      matchesBrand = true;
    }

    if (matchesSearch && matchesBrand) {
      card.style.display = "block";
      visibleCount++;
    } else {
      card.style.display = "none";
    }
  }

  if (noResults) {
    if (visibleCount === 0) {
      noResults.style.display = "block";
    } else {
      noResults.style.display = "none";
    }
  }
}
