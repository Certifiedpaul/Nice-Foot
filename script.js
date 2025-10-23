const WHATSAPP_NUMBER = "2348028684035";

//  Add to Cart
function addToCart(name, price) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  let existing = cart.find(item => item.name === name);

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ name, price, qty: 1 });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  alert(name + " added to cart!");
}

// Remove from Cart
function removeFromCart(index) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  loadCart();
}

// Load Cart & Update WhatsApp Order
function loadCart() {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  let cartItemsDiv = document.getElementById("cart-items");
  let cartTotalDiv = document.getElementById("cart-total");
  let whatsappBtn = document.getElementById("whatsapp-order");

  if (!cartItemsDiv || !whatsappBtn) return;

  cartItemsDiv.innerHTML = "";
  let total = 0;
  let message = "Hello, I would like to order:\n";

  cart.forEach((item, index) => {
    let div = document.createElement("div");
    div.className = "cart-item";
    div.innerHTML = `
      <span>${item.name} - $${item.price} x ${item.qty}</span>
      <button onclick="removeFromCart(${index})">Remove</button>
    `;
    cartItemsDiv.appendChild(div);

    total += item.price * item.qty;
    message += `- ${item.name} (x${item.qty}) - $${item.price * item.qty}\n`;
  });

  cartTotalDiv.innerHTML = `<strong>Total: $${total}</strong>`;
  message += `\nTotal: $${total}`;

  const encodedMessage = encodeURIComponent(message);
  const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;

  if (cart.length === 0) {
    whatsappBtn.disabled = true;
    whatsappBtn.onclick = null;
  } else {
    whatsappBtn.disabled = false;
    whatsappBtn.onclick = () => {
      window.open(whatsappURL, '_blank');
    };
  }
}

// Handle Custom Order Form
document.addEventListener("DOMContentLoaded", () => {
  const customForm = document.getElementById("customOrderForm");
  if (customForm) {
    customForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const type = document.getElementById("shoeType").value;
      const color = document.getElementById("shoeColor").value;
      const size = document.getElementById("shoeSize").value;
      const style = document.getElementById("shoeStyle").value;
      const delivery = document.getElementById("delivery").value;
      const name = document.getElementById("name").value;

      let message = `Hello, I would like to order:\n`;
      message += `Shoe Type: ${type}\nColor: ${color}\nSize: ${size}\nStyle: ${style}\nDelivery: ${delivery}\nName: ${name}`;

      const encodedMessage = encodeURIComponent(message);
      const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
      window.open(whatsappURL, '_blank');
    });
  }

  // Load cart on cart.html
  loadCart();
});

// Mobile Nav Toggle
function toggleMenu() {
  const nav = document.querySelector(".navbar nav");
  nav.classList.toggle("active");
}

// Close menu when a nav link is clicked
document.querySelectorAll(".navbar nav a").forEach(link => {
  link.addEventListener("click", () => {
    const nav = document.querySelector(".navbar nav");
    nav.classList.remove("active");
  });
});

// ====== MOBILE MENU TOGGLE ======
document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      navLinks.classList.toggle("active");
      menuToggle.classList.toggle("open");
    });

    // Close menu when a link is clicked (for mobile)
    navLinks.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuToggle.classList.remove("open");
      });
    });
  }
});
