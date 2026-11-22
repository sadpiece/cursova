let nextCategoryId = 5;
let nextProductId = 4;

function openAdminTab(tabId, clickedButton) {
  let panels = document.getElementsByClassName("admin-panel");
  let buttons = document.getElementsByClassName("tab-btn");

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
  let catRows = document.querySelectorAll("#categoriesTable tbody tr").length;
  let prodRows = document.querySelectorAll("#productsTable tbody tr").length;

  let statCat = document.getElementById("statCategories");
  let statProd = document.getElementById("statProducts");

  if (statCat) statCat.textContent = catRows;
  if (statProd) statProd.textContent = prodRows;
}

function addCategory() {
  let nameInput = document.getElementById("catName");
  let errorBox = document.getElementById("catNameError");
  let catName = nameInput.value.trim();

  errorBox.textContent = "";

  if (catName.length < 2) {
    errorBox.textContent = "*введіть назву категорії (мінімум 2 символи)";
    return false;
  }

  let tbody = document.querySelector("#categoriesTable tbody");
  let newRow = document.createElement("tr");
  newRow.innerHTML =
    "<td>" + nextCategoryId + "</td>" +
    '<td class="cat-name">' + catName + "</td>" +
    '<td class="actions">' +
    '<button type="button" class="btn-small btn-edit" onclick="editCategory(this)">Редагувати</button>' +
    '<button type="button" class="btn-small btn-delete" onclick="deleteTableRow(this, \'category\')">Видалити</button>' +
    "</td>";
  tbody.appendChild(newRow);
  nextCategoryId = nextCategoryId + 1;

  let categorySelect = document.getElementById("prodCategory");
  let newOption = document.createElement("option");
  newOption.value = catName;
  newOption.textContent = catName;
  categorySelect.appendChild(newOption);

  nameInput.value = "";
  updateAdminStats();
  alert("Категорію успішно додано!");
  return false;
}

function addProduct() {
  document.getElementById("prodNameError").textContent = "";
  document.getElementById("prodBrandError").textContent = "";
  document.getElementById("prodCatError").textContent = "";
  document.getElementById("prodPriceError").textContent = "";
  document.getElementById("prodDescError").textContent = "";

  let name = document.getElementById("prodName").value.trim();
  let brand = document.getElementById("prodBrand").value.trim();
  let category = document.getElementById("prodCategory").value;
  let price = document.getElementById("prodPrice").value.trim();
  let desc = document.getElementById("prodDesc").value.trim();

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

  let tbody = document.querySelector("#productsTable tbody");
  let newRow = document.createElement("tr");
  newRow.innerHTML =
    "<td>" + nextProductId + "</td>" +
    '<td><img src="images/tefal1.jpg" alt="' + name + '" class="mini-img" /></td>' +
    '<td class="prod-title">' + name + "</td>" +
    "<td>" + brand + "</td>" +
    "<td>" + category + "</td>" +
    '<td class="prod-price">' + price + " грн</td>" +
    '<td class="actions">' +
    '<button type="button" class="btn-small btn-edit" onclick="editProduct(this)">Редагувати</button>' +
    '<button type="button" class="btn-small btn-delete" onclick="deleteTableRow(this, \'product\')">Видалити</button>' +
    "</td>";
  tbody.appendChild(newRow);
  nextProductId = nextProductId + 1;

  document.getElementById("productForm").reset();
  updateAdminStats();
  alert("Товар успішно додано до каталогу!");
  return false;
}

function editCategory(button) {
  let row = button.parentNode.parentNode;
  let titleCell = row.querySelector(".cat-name");
  let oldName = titleCell.textContent;
  let newName = prompt("Введіть нову назву категорії:", oldName);

  if (newName !== null && newName.trim().length >= 2) {
    let cleanName = newName.trim();
    titleCell.textContent = cleanName;

    let categorySelect = document.getElementById("prodCategory");
    for (let i = 0; i < categorySelect.options.length; i++) {
      if (categorySelect.options[i].value === oldName) {
        categorySelect.options[i].value = cleanName;
        categorySelect.options[i].textContent = cleanName;
      }
    }
  }
}

function editProduct(button) {
  let row = button.parentNode.parentNode;
  let titleCell = row.querySelector(".prod-title");
  let priceCell = row.querySelector(".prod-price");

  let newTitle = prompt("Нова назва товару:", titleCell.textContent);
  if (newTitle !== null && newTitle.trim().length >= 2) {
    titleCell.textContent = newTitle.trim();
  }

  let currentPrice = priceCell.textContent.replace(" грн", "");
  let newPrice = prompt("Нова ціна (грн):", currentPrice);
  if (newPrice !== null && newPrice.trim() !== "" && Number(newPrice) > 0) {
    priceCell.textContent = newPrice.trim() + " грн";
  }
}

function deleteTableRow(button, type) {
  let text = type === "category" ? "цю категорію" : "цей товар";
  let confirmed = confirm("Ви впевнені, що хочете видалити " + text + "?");

  if (confirmed) {
    let row = button.parentNode.parentNode;

    if (type === "category") {
      let catName = row.querySelector(".cat-name").textContent;
      let categorySelect = document.getElementById("prodCategory");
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