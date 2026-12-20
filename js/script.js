const products = [
  {
    id: 1,
    name: "Royal Gold Bridal Necklace",
    category: "necklaces",
    price: 85000,
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80",
    description: "Handcrafted 22K gold-plated statement necklace for weddings and festive occasions."
  },
  {
    id: 2,
    name: "Solitaire Diamond Ring",
    category: "rings",
    price: 45000,
    image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=80",
    description: "Timeless solitaire cut ring set in polished 18K white gold finish."
  },
  {
    id: 3,
    name: "Pearl Drop Earrings",
    category: "earrings",
    price: 12500,
    image: "https://images.unsplash.com/photo-1535632787350-4e68ef0ac584?auto=format&fit=crop&w=800&q=80",
    description: "Delicate freshwater pearl drops paired with shimmering gold accents."
  },
  {
    id: 4,
    name: "Classic Gold Bangle Set",
    category: "bracelets",
    price: 28000,
    image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=800&q=80",
    description: "Intricately textured bangles designed for effortless stacking and shine."
  },
  {
    id: 5,
    name: "Emerald Pendant Chain",
    category: "necklaces",
    price: 34000,
    image: "https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&w=800&q=80",
    description: "Minimalist gold chain featuring a vibrant emerald-cut stone pendant."
  },
  {
    id: 6,
    name: "Rose Gold Infinity Band",
    category: "rings",
    price: 19500,
    image: "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=800&q=80",
    description: "Elegant twisted rose gold band accented with fine pavé crystals."
  },
  {
    id: 7,
    name: "Chandelier Hoop Earrings",
    category: "earrings",
    price: 16000,
    image: "https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=800&q=80",
    description: "Lightweight gold hoops with subtle sparkle for day-to-night wear."
  },
  {
    id: 8,
    name: "Crystal Charm Bracelet",
    category: "bracelets",
    price: 14500,
    image: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=800&q=80",
    description: "Fine chain bracelet adorned with dainty gold charms and zircons."
  }
];

let cartCount = parseInt(localStorage.getItem("pariwishCartCount") || "0", 10);

function updateCartUI() {
  document.querySelectorAll("#cart-count").forEach(el => {
    el.textContent = cartCount;
  });
}

function addToCart(productName) {
  cartCount += 1;
  localStorage.setItem("pariwishCartCount", cartCount);
  updateCartUI();
  alert(`${productName} has been added to your bag!`);
}

function renderProducts(filter = "all") {
  const container = document.getElementById("product-list");
  if (!container) return;

  const filtered = filter === "all"
    ? products
    : products.filter(item => item.category === filter);

  container.innerHTML = filtered.map(item => `
    <div class="col-md-6 col-lg-3">
      <div class="jewelry-card d-flex flex-column">
        <img src="${item.image}" alt="${item.name}">
        <div class="p-3 d-flex flex-column flex-grow-1">
          <small class="text-uppercase text-muted mb-1">${item.category}</small>
          <h5 class="fs-6 mb-2">${item.name}</h5>
          <p class="small text-muted flex-grow-1">${item.description}</p>
          <div class="d-flex justify-content-between align-items-center mt-2">
            <span class="price-tag">Rs. ${item.price.toLocaleString()}</span>
            <button class="btn btn-sm btn-gold" onclick="addToCart('${item.name}')">
              <i class="fa-solid fa-bag-shopping me-1"></i> Add
            </button>
          </div>
        </div>
      </div>
    </div>
  `).join("");
}

document.addEventListener("DOMContentLoaded", () => {
  updateCartUI();
  renderProducts("all");

  document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderProducts(btn.getAttribute("data-filter"));
    });
  });

  const contactForm = document.getElementById("contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      alert("Thank you for contacting Pariwish Jewels! We will get back to you shortly.");
      contactForm.reset();
    });
  }
});