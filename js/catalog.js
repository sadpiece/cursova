function handleSearch() {
  const query = document.getElementById("searchInput").value.trim();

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
  const query = document.getElementById("searchInput").value.trim().toLowerCase();
  const selectedBrand = document.getElementById("brandFilter").value.toLowerCase();
  const products = document.getElementsByClassName("photo");
  const noResults = document.getElementById("noResults");

  let visibleCount = 0;

  for (let i = 0; i < products.length; i++) {
    const card = products[i];
    const productName = card.querySelector(".prod-name").textContent.toLowerCase();
    const brandText = card
      .querySelector(".brand")
      .textContent.toLowerCase()
      .replace("виробник:", "")
      .trim();

    let matchesSearch = false;
    if (query === "" || productName.includes(query)) {
      matchesSearch = true;
    }

    let matchesBrand = false;
    if (selectedBrand === "all" || brandText === selectedBrand) {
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
