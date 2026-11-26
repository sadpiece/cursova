let nextCategoryId = 5;
let nextProductId = 4;

function openAdminTab(tabId, clickedButton) {
  const panels = document.getElementsByClassName("admin-panel");
  const buttons = document.getElementsByClassName("tab-btn");

  for (let i = 0; i < panels.length; i++) {
    panels[i].classList.remove("active");
  }

  for (let i = 0; i < buttons.length; i++) {
    buttons[i].classList.remove("active");
  }

  document.getElementById(tabId).classList.add("active");
  clickedButton.classList.add("active");
}

function updateAdminStats() {
  const catRows = document.querySelectorAll("#categoriesTable tbody tr").length;
  const prodRows = document.querySelectorAll("#productsTable tbody tr").length;

  const statCat = document.getElementById("statCategories");
  const statProd = document.getElementById("statProducts");

  if (statCat) statCat.textContent = catRows;
  if (statProd) statProd.textContent = prodRows;
}

function addCategory() {
  const nameInput = document.getElementById("catName");
  const errorBox = document.getElementById("catNameError");
  const catName = nameInput.value.trim();

  errorBox.textContent = "";

  if (catName.length < 2) {
    errorBox.textContent = "*введіть назву категорії (мінімум 2 символи)";
    return false;
  }

  const tbody = document.querySelector("#categoriesTable tbody");
  const newRow = document.createElement("tr");
  newRow.innerHTML = `
    <td>${nextCategoryId}</td>
    <td class="cat-name">${catName}</td>
    <td class="actions">
      <button type="button" class="btn-small btn-edit" onclick="editCategory(this)">Редагувати</button>
      <button type="button" class="btn-small btn-delete" onclick="deleteTableRow(this, 'category')">Видалити</button>
    </td>
  `;
  tbody.appendChild(newRow);
  nextCategoryId++;

  const categorySelect = document.getElementById("prodCategory");
  const newOption = document.createElement("option");
  newOption.value = catName;
  newOption.textContent = catName;
  categorySelect.appendChild(newOption);

  nameInput.value = "";
  updateAdminStats();
  alert("Категорію додано!");
  return false;
}

function addProduct() {
  document.getElementById("prodNameError").textContent = "";
  document.getElementById("prodBrandError").textContent = "";
  document.getElementById("prodCatError").textContent = "";
  document.getElementById("prodPriceError").textContent = "";
  document.getElementById("prodDescError").textContent = "";

  const name = document.getElementById("prodName").value.trim();
  const brand = document.getElementById("prodBrand").value.trim();
  const category = document.getElementById("prodCategory").value;
  const price = document.getElementById("prodPrice").value.trim();
  const desc = document.getElementById("prodDesc").value.trim();

  let isValid = true;

  if (name.length < 2) {
    document.getElementById("prodNameError").textContent = "*введіть назву товару";
    isValid = false;
  }

  if (brand.length < 2) {
    document.getElementById("prodBrandError").textContent = "*введіть виробника";
    isValid = false;
  }

  if (category === "") {
    document.getElementById("prodCatError").textContent = "*оберіть категорію зі списку";
    isValid = false;
  }

  if (price === "" || Number(price) <= 0) {
    document.getElementById("prodPriceError").textContent = "*введіть коректну ціну (більше 0)";
    isValid = false;
  }

  if (desc.length < 5) {
    document.getElementById("prodDescError").textContent = "*додайте короткий опис (мінімум 5 символів)";
    isValid = false;
  }

  if (!isValid) {
    return false;
  }

  const tbody = document.querySelector("#productsTable tbody");
  const newRow = document.createElement("tr");
  newRow.innerHTML = `
    <td>${nextProductId}</td>
    <td><img src="images/tefal1.jpg" alt="${name}" class="mini-img" /></td>
    <td class="prod-title">${name}</td>
    <td>${brand}</td>
    <td>${category}</td>
    <td class="prod-price">${price} грн</td>
    <td class="actions">
      <button type="button" class="btn-small btn-edit" onclick="editProduct(this)">Редагувати</button>
      <button type="button" class="btn-small btn-delete" onclick="deleteTableRow(this, 'product')">Видалити</button>
    </td>
  `;
  tbody.appendChild(newRow);
  nextProductId++;

  document.getElementById("productForm").reset();
  updateAdminStats();
  alert("Товар додано до каталогу!");
  return false;
}

function editCategory(button) {
  const row = button.closest("tr");
  const titleCell = row.querySelector(".cat-name");
  const oldName = titleCell.textContent;
  const newName = prompt("Введіть нову назву категорії:", oldName);

  if (newName !== null && newName.trim().length >= 2) {
    const cleanName = newName.trim();
    titleCell.textContent = cleanName;

    const categorySelect = document.getElementById("prodCategory");
    for (let i = 0; i < categorySelect.options.length; i++) {
      if (categorySelect.options[i].value === oldName) {
        categorySelect.options[i].value = cleanName;
        categorySelect.options[i].textContent = cleanName;
      }
    }
  }
}

function editProduct(button) {
  const row = button.closest("tr");
  const titleCell = row.querySelector(".prod-title");
  const priceCell = row.querySelector(".prod-price");

  const newTitle = prompt("Нова назва товару:", titleCell.textContent);
  if (newTitle !== null && newTitle.trim().length >= 2) {
    titleCell.textContent = newTitle.trim();
  }

  const currentPrice = priceCell.textContent.replace(" грн", "").trim();
  const newPrice = prompt("Нова ціна (грн):", currentPrice);
  if (newPrice !== null && newPrice.trim() !== "" && Number(newPrice) > 0) {
    priceCell.textContent = newPrice.trim() + " грн";
  }
}

function deleteTableRow(button, type) {
  const text = type === "category" ? "цю категорію" : "цей товар";
  const confirmed = confirm("Ви впевнені, що хочете видалити " + text + "?");

  if (confirmed) {
    const row = button.closest("tr");

    if (type === "category") {
      const catName = row.querySelector(".cat-name").textContent;
      const categorySelect = document.getElementById("prodCategory");
      for (let i = 0; i < categorySelect.options.length; i++) {
        if (categorySelect.options[i].value === catName) {
          categorySelect.remove(i);
          break;
        }
      }
    }

    row.remove();
    updateAdminStats();
  }
}
