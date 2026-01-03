
// =====================
// CART STATE
// =====================
const cart = [];

// =====================
// LOCAL STORAGE
// =====================
function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function loadCart() {
  const savedCart = localStorage.getItem("cart");

  if (savedCart) {
    const parsedCart = JSON.parse(savedCart);

    cart.length = 0;           
    cart.push(...parsedCart);  
  }
}


export function initCart() {
 
  loadCart();

  
  updateHeaderCart();
  updateDrawerCart();

 
  const addToCartButtons = document.querySelectorAll(".cart_add .btn");

  addToCartButtons.forEach((button) => {
    button.addEventListener("click", (event) => {
      event.preventDefault();

      const productItem = button.closest(".product_item");
      if (!productItem) return;

      const titleEl = productItem.querySelector("h6");
      const priceEl = productItem.querySelector(".product_price");

      if (!titleEl || !priceEl) return;

      const title = titleEl.innerText;
      const price = parseFloat(priceEl.innerText.replace("$", ""));

      const existingItem = cart.find(item => item.title === title);

      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        cart.push({
          title,
          price,
          quantity: 1
        });
      }

      saveCart();
      updateHeaderCart();
      updateDrawerCart();
    });
  });

  // =====================
  // DRAWER CONTROLS
  // =====================
  const cartDrawer = document.getElementById("cartDrawer");
  const cartToggle = document.getElementById("cartToggle");
  const cartOverlay = document.querySelector(".cart_drawer_overlay");
  const cartCloseBtn = document.querySelector(".cart_close");
  const clearCartBtn = document.querySelector(".clear_cart");

  // OPEN DRAWER
  if (cartToggle && cartDrawer) {
    cartToggle.addEventListener("click", (e) => {
      e.preventDefault();
      cartDrawer.classList.add("active");
    });
  }

  // CLOSE DRAWER
  if (cartOverlay && cartDrawer) {
    cartOverlay.addEventListener("click", () => {
      cartDrawer.classList.remove("active");
    });
  }

  if (cartCloseBtn && cartDrawer) {
    cartCloseBtn.addEventListener("click", () => {
      cartDrawer.classList.remove("active");
    });
  }

  // CLEAR CART
  if (clearCartBtn) {
    clearCartBtn.addEventListener("click", () => {
      cart.length = 0;
      saveCart();
      updateHeaderCart();
      updateDrawerCart();
    });
  }
}


function updateHeaderCart() {
  const cartCountEl = document.querySelector(".cart_count");
  const cartTotalEl = document.querySelector(".cart_total");

  if (!cartCountEl || !cartTotalEl) return;

  const totalQuantity = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  cartCountEl.innerText = totalQuantity;
  cartTotalEl.innerText = `$${totalPrice.toFixed(2)}`;
}

// =====================
// UPDATE DRAWER
// =====================
function updateDrawerCart() {
  const cartItemsEl = document.querySelector(".cart_items");
  const drawerTotalEl = document.querySelector(".cart_footer .cart_total span");

  if (!cartItemsEl) return;

  cartItemsEl.innerHTML = "";

  cart.forEach((item) => {
    const itemEl = document.createElement("div");
    itemEl.classList.add("cart_item");

    itemEl.innerHTML = `
      <h6>${item.title}</h6>

      <div class="cart_item_controls">
        <button class="qty_minus">-</button>
        <span>${item.quantity}</span>
        <button class="qty_plus">+</button>
      </div>

      <div class="cart_item_price">
        $${(item.price * item.quantity).toFixed(2)}
      </div>
    `;

    const plusBtn = itemEl.querySelector(".qty_plus");
    const minusBtn = itemEl.querySelector(".qty_minus");

    plusBtn.addEventListener("click", () => {
      item.quantity += 1;
      saveCart();
      updateHeaderCart();
      updateDrawerCart();
    });

    minusBtn.addEventListener("click", () => {
      item.quantity -= 1;

      if (item.quantity <= 0) {
        const index = cart.indexOf(item);
        cart.splice(index, 1);
      }

      saveCart();
      updateHeaderCart();
      updateDrawerCart();
    });

    cartItemsEl.appendChild(itemEl);
  });

  if (drawerTotalEl) {
    const total = cart.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
    drawerTotalEl.innerText = `$${total.toFixed(2)}`;
  }
}
