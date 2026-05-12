// State management
let cart = JSON.parse(localStorage.getItem("cart")) || [];
let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
let orders = JSON.parse(localStorage.getItem("orders")) || [];
let newsletter = JSON.parse(localStorage.getItem("newsletter")) || [];
const currentUser = JSON.parse(localStorage.getItem("currentUser")) || null;

// Initialize App
document.addEventListener("DOMContentLoaded", () => {
  updateNavBadges();
  updateAuthUI();
  initDarkMode();

  // Init Featured Products if on index page
  if (document.getElementById("featured-products-container")) {
    renderFeaturedProducts();
  }

  if (document.getElementById("trending-products-container")) {
    renderTrendingProducts();
  }

  // Init Slider if on index page
  if (document.querySelector(".hero-slider")) {
    initSlider();
  }

  if (document.querySelector(".home-feature-section")) {
    initHomeSections();
  }

  // Init Newsletter Form
  initNewsletterForm();
});

// Update Cart and Wishlist Badges
function updateNavBadges() {
  const cartBadge = document.getElementById("cart-badge");
  const wishlistBadge = document.getElementById("wishlist-badge");

  if (cartBadge) {
    cartBadge.textContent = cart.length;
    cartBadge.style.display = cart.length > 0 ? "flex" : "none";
  }

  if (wishlistBadge) {
    wishlistBadge.textContent = wishlist.length;
    wishlistBadge.style.display = wishlist.length > 0 ? "flex" : "none";
  }
}

// Update Auth UI in Navbar
function updateAuthUI() {
  const authLink = document.getElementById("auth-link");
  if (authLink) {
    if (currentUser) {
      authLink.innerHTML = `<i class="far fa-user"></i>`;
      authLink.href = "profile.html";
      authLink.title = "Profil";
    } else {
      authLink.innerHTML = `<i class="far fa-user"></i>`;
      authLink.href = "login.html";
      authLink.title = "Giriş";
    }
  }
}

// Dark Mode Toggle
function initDarkMode() {
  const themeToggle = document.getElementById("theme-toggle");
  const htmlElement = document.documentElement;
  const savedTheme = localStorage.getItem("theme") || "light";

  // Set initial theme
  if (savedTheme === "dark") {
    htmlElement.setAttribute("data-theme", "dark");
    if (themeToggle) themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
  }

  // Toggle theme
  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const currentTheme = htmlElement.getAttribute("data-theme");
      const newTheme = currentTheme === "dark" ? "light" : "dark";

      htmlElement.setAttribute("data-theme", newTheme);
      localStorage.setItem("theme", newTheme);

      // Update icon
      themeToggle.innerHTML =
        newTheme === "dark"
          ? '<i class="fas fa-sun"></i>'
          : '<i class="fas fa-moon"></i>';
    });
  }
}

// Render Featured Products (first 4 items from data.js)
function renderFeaturedProducts() {
  const container = document.getElementById("featured-products-container");
  if (!container || typeof products === "undefined") return;

  container.innerHTML = "";
  const featured = products.slice(0, 8); // Render 8 products instead of 4

  featured.forEach((product) => {
    const isWishlisted = wishlist.some((item) => item.id === product.id);

    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
            <img src="${product.image}" alt="${product.name}" class="product-img">
            <div class="product-info">
                <p class="product-category">${product.category}</p>
                <h3 class="product-title"><a href="#">${product.name}</a></h3>
                <p class="product-price">${product.price.toFixed(2)} ₼</p>
                <div class="card-actions">
                    <button class="action-btn" onclick="addToCart(${product.id})" title="Səbətə at">
                        <i class="fas fa-shopping-cart"></i>
                    </button>
                    <button class="action-btn" onclick="toggleWishlist(${product.id})" title="Bəyənilənlərə əlavə et">
                        <i class="${isWishlisted ? "fas wishlist-active" : "far"} fa-heart" data-wishlist-id="${product.id}"></i>
                    </button>
                </div>
            </div>
        `;
    container.appendChild(card);
  });
}

// Render Trending Products
function renderTrendingProducts() {
  const container = document.getElementById("trending-products-container");
  if (!container || typeof products === "undefined") return;

  const labels = ["-25%", "YENI", "-15%"];
  const categoryNames = {
    sirga: "Sırğa",
    boyunbagi: "Boyunbağı",
    uzuk: "Üzük",
    qolbaq: "Qolbaq",
  };

  const trending = [...products].sort((a, b) => b.price - a.price).slice(0, 3);

  container.innerHTML = trending
    .map((product, index) => {
      const isWishlisted = wishlist.some((item) => item.id === product.id);
      const oldPrice =
        index === 1
          ? ""
          : `<span class="trend-old-price">₼${Math.round(product.price * (index === 0 ? 1.25 : 1.15))}</span>`;

      return `
            <div class="trend-card">
                <div class="trend-media">
                    <img src="${product.image}" alt="${product.name}" class="trend-image">
                    <div class="trend-label">${labels[index]}</div>
                </div>
                <div class="trend-body">
                    <h3>${product.name}</h3>
                    <p>${categoryNames[product.category] || product.category}</p>
                    <div class="trend-footer">
                        <div>
                            <span class="trend-price">₼${product.price.toFixed(2)}</span>
                            ${oldPrice}
                        </div>
                        <div class="trend-actions">
                            <button type="button" class="trend-action-btn" onclick="addToCart(${product.id})" title="Səbətə at">
                                <i class="fas fa-shopping-cart"></i>
                            </button>
                            <button type="button" class="trend-action-btn" onclick="toggleWishlist(${product.id})" title="Bəyənilənlərə əlavə et">
                                <i class="${isWishlisted ? "fas wishlist-active" : "far"} fa-heart" data-wishlist-id="${product.id}"></i>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    })
    .join("");
}

// Add to Cart Logic
function addToCart(productId) {
  const product = products.find((p) => p.id === productId);
  if (!product) return;

  const existingItem = cart.find((item) => item.id === productId);
  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  updateNavBadges();

  // Optional: Show toast notification here
  alert(`${product.name} səbətə əlavə edildi!`);
}

// Toggle Wishlist Logic
function toggleWishlist(productId) {
  const product = products.find((p) => p.id === productId);
  if (!product) return;

  const index = wishlist.findIndex((item) => item.id === productId);
  const icons = document.querySelectorAll(`[data-wishlist-id="${productId}"]`);

  if (index > -1) {
    // Remove from wishlist
    wishlist.splice(index, 1);
    icons.forEach((icon) => {
      icon.classList.remove("fas");
      icon.classList.remove("wishlist-active");
      icon.classList.add("far");
    });
  } else {
    // Add to wishlist
    wishlist.push(product);
    icons.forEach((icon) => {
      icon.classList.remove("far");
      icon.classList.add("fas");
      icon.classList.add("wishlist-active");
    });
  }

  localStorage.setItem("wishlist", JSON.stringify(wishlist));
  updateNavBadges();
}

// Hero Slider Logic
function initSlider() {
  const slides = document.querySelectorAll(".slide");
  const dots = document.querySelectorAll(".dot");
  let currentSlide = 0;

  if (slides.length === 0) return;

  function showSlide(index) {
    slides.forEach((slide) => slide.classList.remove("active"));
    dots.forEach((dot) => dot.classList.remove("active"));

    slides[index].classList.add("active");
    if (dots[index]) dots[index].classList.add("active");
  }

  function nextSlide() {
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
  }

  // Initial display
  showSlide(currentSlide);

  // Auto play
  setInterval(nextSlide, 5000);

  // Dot clicks
  dots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
      currentSlide = index;
      showSlide(currentSlide);
    });
  });
}

// Home page extra sections
function initHomeSections() {
  initSignaturePick();
  initGiftCards();
  initAtelierSteps();
  initLookbookModal();
}

function initSignaturePick() {
  const pickBox = document.getElementById("signature-pick");
  const addButton = document.getElementById("signature-add-btn");

  if (
    !pickBox ||
    !addButton ||
    typeof products === "undefined" ||
    products.length === 0
  )
    return;

  const premiumItems = products.filter(
    (product) =>
      product.category === "uzuk" || product.category === "boyunbagi",
  );

  const selectedProduct = premiumItems.length
    ? premiumItems[Math.floor(Math.random() * premiumItems.length)]
    : products[0];

  pickBox.innerHTML = `
        <strong>Gunun secimi: ${selectedProduct.name}</strong>
        <span>${selectedProduct.price.toFixed(2)} AZN - Signature kolleksiya ucun onerilir.</span>
    `;

  addButton.addEventListener("click", () => {
    addToCart(selectedProduct.id);
  });
}

function initGiftCards() {
  const giftCards = document.querySelectorAll(".gift-card[data-gift-category]");
  if (!giftCards.length) return;

  giftCards.forEach((card) => {
    card.addEventListener("click", (event) => {
      event.preventDefault();
      const category = card.dataset.giftCategory;
      window.location.href = `products.html?search=${encodeURIComponent(category)}`;
    });
  });
}

function initAtelierSteps() {
  const steps = document.querySelectorAll(".atelier-step");
  const detail = document.getElementById("atelier-detail");

  if (!steps.length || !detail) return;

  steps.forEach((step) => {
    step.setAttribute("tabindex", "0");
    step.setAttribute("role", "button");

    const activateStep = () => {
      steps.forEach((item) => item.classList.remove("active"));
      step.classList.add("active");

      detail.innerHTML = `
                <h3>${step.dataset.processTitle}</h3>
                <p>${step.dataset.processText}</p>
            `;
    };

    step.addEventListener("click", activateStep);
    step.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        activateStep();
      }
    });
  });
}

function initLookbookModal() {
  const images = Array.from(document.querySelectorAll(".lookbook-image"));
  const modal = document.getElementById("lookbook-modal");

  if (!images.length || !modal) return;

  const modalImage = modal.querySelector("img");
  const modalCaption = modal.querySelector("p");
  const closeButton = modal.querySelector(".lookbook-close");
  const prevButton = modal.querySelector(".lookbook-prev");
  const nextButton = modal.querySelector(".lookbook-next");
  let currentIndex = 0;

  function showImage(index) {
    currentIndex = (index + images.length) % images.length;
    const image = images[currentIndex];

    modalImage.src = image.src;
    modalImage.alt = image.alt;
    modalCaption.textContent = image.dataset.caption || image.alt;
  }

  function openModal(index) {
    showImage(index);
    modal.classList.add("active");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    modal.classList.remove("active");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  images.forEach((image, index) => {
    image.addEventListener("click", () => openModal(index));
  });

  closeButton.addEventListener("click", closeModal);
  prevButton.addEventListener("click", () => showImage(currentIndex - 1));
  nextButton.addEventListener("click", () => showImage(currentIndex + 1));

  modal.addEventListener("click", (event) => {
    if (event.target === modal) closeModal();
  });

  document.addEventListener("keydown", (event) => {
    if (!modal.classList.contains("active")) return;

    if (event.key === "Escape") closeModal();
    if (event.key === "ArrowLeft") showImage(currentIndex - 1);
    if (event.key === "ArrowRight") showImage(currentIndex + 1);
  });
}

// Newsletter Subscription
function initNewsletterForm() {
  const form = document.querySelector(".newsletter-form");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const emailInput = form.querySelector(".newsletter-input");
    const email = emailInput.value.trim().toLowerCase();

    // Validate email
    if (!isValidEmail(email)) {
      alert("Zəhmət olmasa düzgün email ünvanı daxil edin.");
      return;
    }

    // Check if already subscribed
    if (newsletter.some((sub) => sub.email === email)) {
      alert("Bu email artıq abunə olunub.");
      return;
    }

    // Add to newsletter
    const subscriber = {
      email,
      subscribedDate: new Date().toISOString(),
    };
    newsletter.push(subscriber);
    localStorage.setItem("newsletter", JSON.stringify(newsletter));

    // Success feedback
    alert(
      "Abunə olduğunuz üçün təşəkkür edirik! Ən yaxın zamanda sizə yazacağıq.",
    );
    emailInput.value = "";
  });
}

function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}
