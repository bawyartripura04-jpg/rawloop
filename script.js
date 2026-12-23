
const loginPage = document.getElementById("loginPage");
const registerPage = document.getElementById("registerPage");
const marketplace = document.getElementById("marketplace");

// PAGE NAVIGATION

document.getElementById("showRegister").onclick = (e) => {
  e.preventDefault();
  loginPage.classList.add("hidden");
  registerPage.classList.remove("hidden");
};

document.getElementById("showLogin").onclick = (e) => {
  e.preventDefault();
  registerPage.classList.add("hidden");
  loginPage.classList.remove("hidden");
};

// DEMO LOGIN

document.getElementById("loginForm").onsubmit = (e) => {
  e.preventDefault();

  loginPage.classList.add("hidden");
  marketplace.classList.remove("hidden");
  window.scrollTo(0, 0);
};

// DEMO REGISTRATION

document.getElementById("registerForm").onsubmit = (e) => {
  e.preventDefault();

  alert("Registration demo completed! Connect a backend to create your account.");

  registerPage.classList.add("hidden");
  loginPage.classList.remove("hidden");
};

// LOGOUT

document.getElementById("logoutBtn").onclick = () => {
  marketplace.classList.add("hidden");
  loginPage.classList.remove("hidden");
  window.scrollTo(0, 0);
};

// PRODUCT FILTER

const filters = document.querySelectorAll(".filter");
const products = document.querySelectorAll(".product-card");
const noResults = document.getElementById("noResults");

function filterProducts(category) {
  let count = 0;

  products.forEach(product => {
    const matches =
      category === "all" ||
      product.dataset.category === category;

    product.classList.toggle("hidden", !matches);

    if (matches) count++;
  });

  noResults.classList.toggle("hidden", count !== 0);

  filters.forEach(button => {
    button.classList.toggle(
      "active",
      button.dataset.filter === category
    );
  });

  document.getElementById("products").scrollIntoView({
    behavior: "smooth"
  });
}

filters.forEach(button => {
  button.addEventListener("click", () => {
    filterProducts(button.dataset.filter);
  });
});

document.querySelectorAll(".explore-btn").forEach(button => {
  button.addEventListener("click", () => {
    filterProducts(button.dataset.filter);
  });
});

document.getElementById("allProducts").onclick = () => {
  filterProducts("all");
};

// SEARCH

function searchProducts() {
  const query = document
    .getElementById("searchInput")
    .value.trim()
    .toLowerCase();

  let count = 0;

  products.forEach(product => {
    const matches = product.innerText.toLowerCase().includes(query);

    product.classList.toggle("hidden", !matches);

    if (matches) count++;
  });

  noResults.classList.toggle("hidden", count !== 0);

  document.getElementById("products").scrollIntoView({
    behavior: "smooth"
  });
}

document.getElementById("searchBtn").onclick = searchProducts;

document.getElementById("searchInput").addEventListener(
  "keydown",
  e => {
    if (e.key === "Enter") searchProducts();
  }
);

// TRANSPORT AND SELLER BUTTONS

document.getElementById("transportBtn").onclick = () => {
  alert("Transport Partner registration will be available here.");
};

document.getElementById("sellerBtn").onclick = () => {
  alert("Seller registration will be available here.");
};

// PRODUCT DETAILS DEMO

document.querySelectorAll(".contact-btn").forEach(button => {
  button.onclick = () => {
    const name = button.closest(".product-card")
      .querySelector("h3").innerText;

    alert("You selected: " + name +
      "\nConnect this button to the product details page.");
  };
});
