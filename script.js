
const products = [
    {
        name: "Fresh Pineapple",
        category: "fresh",
        price: "₹40 / kg",
        location: "Tripura",
        image: "https://images.unsplash.com/photo-1550258987-190a2d41a8ba?w=600"
    },
    {
        name: "Fresh Banana",
        category: "fresh",
        price: "₹30 / dozen",
        location: "Tripura",
        image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=600"
    },
    {
        name: "Fresh Vegetables",
        category: "fresh",
        price: "₹35 / kg",
        location: "Tripura",
        image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=600"
    },
    {
        name: "Rice Husk",
        category: "waste",
        price: "₹8 / kg",
        location: "Tripura",
        image: "https://images.unsplash.com/photo-1536630596251-b8a0c2e7b9e5?w=600"
    },
    {
        name: "Coconut Shell",
        category: "waste",
        price: "₹12 / kg",
        location: "Tripura",
        image: "https://images.unsplash.com/photo-1550828520-4cb496926fc9?w=600"
    },
    {
        name: "Agricultural Biomass",
        category: "waste",
        price: "₹5 / kg",
        location: "Tripura",
        image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=600"
    }
];

let currentCategory = "all";

function renderProducts() {
    const search = document.getElementById("search").value.toLowerCase();

    const filtered = products.filter(product =>
        (currentCategory === "all" || product.category === currentCategory) &&
        product.name.toLowerCase().includes(search)
    );

    const grid = document.getElementById("product-grid");

    grid.innerHTML = "";

    if (filtered.length === 0) {
        grid.innerHTML = "<p>No products found.</p>";
        return;
    }

    filtered.forEach(product => {
        grid.innerHTML += `
            <div class="product-card">
                <img src="${product.image}" alt="${product.name}">
                <div class="product-info">
                    <small>${product.category.toUpperCase()}</small>
                    <h3>${product.name}</h3>
                    <p>Location: ${product.location}</p>
                    <h3>${product.price}</h3>
                    <button onclick="enquire('${product.name}')">
                        Contact Seller
                    </button>
                </div>
            </div>
        `;
    });
}

function showProducts(category) {
    currentCategory = category;

    document.getElementById("product-title").textContent =
        category === "fresh" ? "Fresh Products" : "Waste Materials";

    renderProducts();

    document.getElementById("products").scrollIntoView({
        behavior: "smooth"
    });
}

function openLogin() {
    document.getElementById("login-modal").style.display = "flex";
}

function openSeller() {
    document.getElementById("seller-modal").style.display = "flex";
}

function closeModal() {
    document.querySelectorAll(".modal").forEach(modal => {
        modal.style.display = "none";
    });
}

function sendOTP() {
    const phone = document.getElementById("phone").value.trim();

    if (!/^[6-9]\d{9}$/.test(phone)) {
        document.getElementById("login-message").textContent =
            "Enter a valid 10-digit Indian mobile number.";
        return;
    }

    document.getElementById("otp-section").hidden = false;

    document.getElementById("login-message").textContent =
        "Demo mode: Connect Supabase to send a real OTP.";
}

function verifyOTP() {
    document.getElementById("login-message").textContent =
        "Real OTP verification requires Supabase authentication.";
}

function registerSeller() {
    const name = document.getElementById("seller-name").value.trim();
    const phone = document.getElementById("seller-phone").value.trim();
    const type = document.getElementById("seller-type").value;

    if (!name || !/^[6-9]\d{9}$/.test(phone)) {
        document.getElementById("seller-message").textContent =
            "Please enter your name and a valid mobile number.";
        return;
    }

    const seller = {
        name,
        phone,
        type,
        date: new Date().toISOString()
    };

    const sellers = JSON.parse(
        localStorage.getItem("rawloop-sellers") || "[]"
    );

    sellers.push(seller);

    localStorage.setItem("rawloop-sellers", JSON.stringify(sellers));

    document.getElementById("seller-message").textContent =
        "Registration saved in this browser!";

}

function enquire(productName) {
    alert(
        "You selected " + productName +
        ". Seller contact and enquiry services will be connected next."
    );
}

renderProducts();
