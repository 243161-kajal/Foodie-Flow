var cart = [];

function goToMenu() {
  document.getElementById("home-page").style.display = "none";
  document.getElementById("menu-page").style.display = "flex";
}

function addToCart(itemName) {
  cart.push(itemName);
  alert(itemName + " added to cart");
}

function goToCart() {
  alert("Cart has " + cart.length + " item(s):\n" + cart.join(", "));
}
