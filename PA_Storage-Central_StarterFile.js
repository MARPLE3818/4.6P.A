const defaultCrafts = [{
  id: 1,
  name: "Bookmark",
  price: 85,
  stock: 4,
  image: "image/bookmark.png",
  description: "Beautiful wavey bookmark.",
}, 
{
id: 2,
  name: "Candle",
  price: 65,
  stock: 7,
  image: "image/candle.png",
  description: "Sweet smooth fruit scented candles.",
},
{
  id: 3,
  name: "Coaster",
  price: 40,
  stock: 6,
  image: "image/coasters.png",
  description: "Pine tree coasters.",
},
{
id: 4,
  name: "Macrame",
  price: 70,
  stock: 2,
  image: "image/macrame.png",
  description: "Hand-crafted soft fabric Macrame",
},
{
  id: 5,
  name: "Mug",
  price: 50,
  stock: 0,
  image: "image/mug.png",
  description: "Keeps your drinks nice and warm mug.",
},
{
  id: 6,
  name: "Scarf",
  price: 30,
  stock: 2,
  image: "image/scarf.png",
  description: "Nicely made scarf for your winter needs.",
}
];

const craftsGrid = document.getElementById("crafts-grid");
const cartPanel = document.getElementById("cart-panel");
const cartToggle = document.getElementById("cart-toggle");
const collapseCart = document.getElementById("collapse-cart");
const cartItems = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");
const cartCount = document.getElementById("cart-count");
const checkoutBtn = document.getElementById("checkout-btn");

let crafts = JSON.parse(localStorage.getItem("crafts")) || defaultCrafts;
let cart = JSON.parse(localStorage.getItem("cart")) || [];

function renderCrafts() {
  if (!craftsGrid) return;
  craftsGrid.innerHTML = "";

  crafts.forEach((craft) => {
    const card = document.createElement("article");
    card.classList.add("crafts-card");

    if (craft.stock === 0) {
      card.classList.add("out-of-stock");
    }

    card.innerHTML = `
      <div class="image-container">
        <img src="${craft.image}" alt="${craft.name}"/>
      </div>
      <div class="card-content">
        <h3>${craft.name}</h3>
        <p>${craft.description}</p>
        <p class="price">$${craft.price.toFixed(2)}</p>
        <p class="stock">Available: ${craft.stock}</p>
        <button class="add-btn" data-id="${craft.id}" ${craft.stock === 0 ? "disabled" : ""}>
          Add to Cart
        </button>
      </div>
    `;
    craftsGrid.appendChild(card);
  });
}

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
  localStorage.setItem("crafts", JSON.stringify(crafts));
}

function addToCart(id) {
  const craft = crafts.find((item) => item.id === id);
  if (!craft || craft.stock === 0) return;

  const existingItem = cart.find((item) => item.id === id);

  if (existingItem) {
    existingItem.quantity++;
  } else {
    cart.push({ ...craft, quantity: 1 });
  }

  craft.stock--;
  saveCart();
  renderCrafts();
  renderCart();
  animateCartButton();
}

function updateQuantity(id, change) {
  const cartItem = cart.find((item) => item.id === id);
  if (!cartItem) return;

  const craft = crafts.find((item) => item.id === id);

  if (change === 1) {
    if (craft.stock > 0) {
      cartItem.quantity += 1;
      craft.stock -= 1;
    } else {
      alert("Sorry, no more stock available!");
    }
  } else if (change === -1) {
    cartItem.quantity -= 1;
    craft.stock += 1;

    if (cartItem.quantity === 0) {
      const itemIndex = cart.findIndex((item) => item.id === id);
      cart.splice(itemIndex, 1);
    }
  }

  saveCart();
  renderCrafts();
  renderCart();
}

function toggleCart() {
  if (!cartPanel) return;
  cartPanel.classList.toggle("open");
}

if (cartToggle) {
  cartToggle.addEventListener("click", toggleCart);
}

if (collapseCart) {
  collapseCart.addEventListener("click", toggleCart);
}

document.addEventListener("click", (event) => {
  if (event.target.classList.contains("add-btn")) {
    const id = Number(event.target.dataset.id);
    addToCart(id);
  }
  if (event.target.classList.contains("increase-btn")) {
    const id = Number(event.target.dataset.id);
    updateQuantity(id, 1);
  }
  if (event.target.classList.contains("decrease-btn")) {
    const id = Number(event.target.dataset.id);
    updateQuantity(id, -1);
  }
});

if (checkoutBtn) {
  checkoutBtn.addEventListener("click", () => {
    if (cart.length === 0) {
      alert("Your cart is empty.");
      return;
    }
    let total = 0;
    cart.forEach((item) => { total += item.price * item.quantity; });
    alert(`Confirm Purchase\n\nTotal: $${total.toFixed(2)}`);
    cart = [];
    crafts = [...defaultCrafts];
    saveCart();
    renderCrafts();
    renderCart();
  });
}

function animateCartButton() {
  if (!cartToggle) return;
  cartToggle.classList.add("bounce");
  setTimeout(() => { cartToggle.classList.remove("bounce"); }, 500);
}

function renderCart() {
  if (!cartItems || !cartTotal || !cartCount) return;
  cartItems.innerHTML = "";
  let total = 0;
  let count = 0;

  if (cart.length === 0) {
    cartItems.innerHTML = '<div class="empty-cart"><p>Your cart is empty.</p></div>';
    cartTotal.innerHTML = "Total: $0.00";
    cartCount.innerText = "0";
    return;
  }

  cart.forEach((item) => {
    total += item.price * item.quantity;
    count += item.quantity;

    const itemElement = document.createElement("div");
    itemElement.classList.add("cart-item");
    itemElement.innerHTML = `
      <div>
        <h4>${item.name}</h4>
        <p>$${item.price.toFixed(2)} x ${item.quantity}</p>
      </div>
      <div class="quantity-controls">
        <button class="decrease-btn" data-id="${item.id}">-</button>
        <button class="increase-btn" data-id="${item.id}">+</button>
      </div>
    `;
    cartItems.appendChild(itemElement);
  });

  cartTotal.innerHTML = `Total: $${total.toFixed(2)}`;
  cartCount.innerText = count;
}

// Initial Call
renderCrafts();
renderCart();