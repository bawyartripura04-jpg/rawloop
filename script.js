
// ==========================================
// RAWLOOP - MAIN JAVASCRIPT
// ==========================================

document.addEventListener("DOMContentLoaded", () => {

  // PAGE ELEMENTS
  const loginPage = document.getElementById("loginPage");
  const registerPage = document.getElementById("registerPage");
  const marketplace = document.getElementById("marketplace");

  // SAFE PAGE NAVIGATION
  function showPage(page) {
    [loginPage, registerPage, marketplace].forEach(section => {
      if (section) section.classList.add("hidden");
    });

    if (page) page.classList.remove("hidden");

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // REGISTER PAGE
  document.getElementById("showRegister")?.addEventListener("click", e => {
    e.preventDefault();
    showPage(registerPage);
  });

  // LOGIN PAGE
  document.getElementById("showLogin")?.addEventListener("click", e => {
    e.preventDefault();
    showPage(loginPage);
  });

  // LOGIN FORM (DEMO ONLY)
  document.getElementById("loginForm")?.addEventListener("submit", e => {
    e.preventDefault();

    const phone = document.getElementById("loginPhone")?.value.trim();
    const code = document.getElementById("loginCode")?.value.trim();

    if (!phone || !code) {
      alert("Please enter your phone number and verification code.");
      return;
    }

    showPage(marketplace);
  });

  // REGISTRATION FORM (DEMO ONLY)
  document.getElementById("registerForm")?.addEventListener("submit", e => {
    e.preventDefault();

    alert(
      "Welcome to RawLoop!\n\n" +
      "Your registration form has been submitted.\n" +
      "Account creation requires backend integration."
    );

    showPage(loginPage);
  });

  // LOGOUT
  document.getElementById("logoutBtn")?.addEventListener("click", () => {
    showPage(loginPage);
  });

  // ==========================================
  // PRODUCT FILTER SYSTEM
  // ==========================================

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

    noResults?.classList.toggle("hidden", count > 0);

    filters.forEach(button => {
      button.classList.toggle(
        "active",
        button.dataset.filter === category
      );
    });

    document.getElementById("products")?.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  }

  filters.forEach(button => {
    button.addEventListener("click", () => {
      filterProducts(button.dataset.filter);
    });
  });

  // EXPLORE BUTTONS
  document.querySelectorAll(".explore-btn").forEach(button => {
    button.addEventListener("click", () => {
      filterProducts(button.dataset.filter || "all");
    });
  });

  // SHOW ALL PRODUCTS
  document.getElementById("allProducts")?.addEventListener("click", () => {
    filterProducts("all");
  });

  // ==========================================
  // PRODUCT SEARCH
  // ==========================================

  const searchInput = document.getElementById("searchInput");

  function searchProducts() {
    const query = searchInput?.value.trim().toLowerCase() || "";
    let count = 0;

    products.forEach(product => {
      const matches = product.innerText.toLowerCase().includes(query);

      product.classList.toggle("hidden", !matches);

      if (matches) count++;
    });

    noResults?.classList.toggle("hidden", count > 0);

    // Reset filter button highlighting
    filters.forEach(button => {
      button.classList.remove("active");
    });

    document.getElementById("products")?.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  }

  document.getElementById("searchBtn")?.addEventListener(
    "click",
    searchProducts
  );

  searchInput?.addEventListener("keydown", e => {
    if (e.key === "Enter") {
      e.preventDefault();
      searchProducts();
    }
  });

  // ==========================================
  // TRANSPORT PARTNER
  // ==========================================

  document.getElementById("transportBtn")?.addEventListener("click", () => {
    alert(
      "RAWLOOP TRANSPORT PARTNER\n\n" +
      "Transport partner registration is coming soon!"
    );
  });

  // ==========================================
  // SELLER REGISTRATION
  // ==========================================

  document.getElementById("sellerBtn")?.addEventListener("click", () => {
    showPage(registerPage);
  });

  // ==========================================
  // PRODUCT DETAILS
  // ==========================================

  document.querySelectorAll(".contact-btn").forEach(button => {
    button.addEventListener("click", () => {

      const card = button.closest(".product-card");

      if (!card) return;

      const name = card.querySelector("h3")?.innerText || "Product";
      const category = card.dataset.category || "Not specified";

      alert(
        "RAWLOOP PRODUCT DETAILS\n\n" +
        "Product: " + name + "\n" +
        "Category: " + category + "\n\n" +
        "Product enquiry functionality will be connected soon."
      );

    });
  });

  // ==========================================
  // INITIALIZE
  // ==========================================

  showPage(loginPage);

});
