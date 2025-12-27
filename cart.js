// Load cart from localStorage or create empty
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Add product to cart
function addToCart(id, name, price, img) {
  let item = cart.find(p => p.id === id);
  if (item) {
    item.qty += 1;
  } else {
    cart.push({ id, name, price, img, qty: 1 });
  }
  localStorage.setItem("cart", JSON.stringify(cart));
  alert(name + " added to cart!");
}

// Remove item from cart
function removeItem(id) {
  cart = cart.filter(i => i.id !== id);
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart(); // Call this on the cart page
}

// Update item quantity
function updateQty(id, qty) {
  let item = cart.find(i => i.id === id);
  if (item) {
    item.qty = parseInt(qty);
    localStorage.setItem("cart", JSON.stringify(cart));
    renderCart(); // Call this on the cart page
  }
}

// Get total items in cart
function cartCount() {
  return cart.reduce((sum, i) => sum + i.qty, 0);
}

// Checkout function
function checkout() {
  if(cart.length === 0){
    alert("Cart is empty!");
    return;
  }
  alert("Thank you for your purchase!");
  cart = [];
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart(); // Update cart page
}
