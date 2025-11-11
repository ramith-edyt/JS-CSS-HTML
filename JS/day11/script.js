// Create an object to keep track of items and their quantities
const cart = {};

// Function: update the Shopping Cart table on the screen
function updateCartTable() {
  // Get reference to the cart table
  const cartTable = document.getElementById("cartTable");

  // Reset table contents except for header row
  cartTable.innerHTML = `
    <tr>
      <th>Item</th>
      <th>Quantity</th>
    </tr>
  `;

  // Loop through all items in the cart object
  for (const item in cart) {
    // Create a new table row for each item
    const row = document.createElement("tr");

    // Fill the row with item name and quantity
    row.innerHTML = `
      <td>${item}</td>
      <td>${cart[item]}</td>
    `;

    // Add the row to the table
    cartTable.appendChild(row);
  }
}

// Function: add an item to the cart (or increase its quantity)
function addToCart(itemName) {
  // If item already exists in cart, increase its count
  if (cart[itemName]) {
    cart[itemName] += 1;
  } else {
    // Otherwise, add it to the cart with quantity 1
    cart[itemName] = 1;
  }

  // Refresh the cart table display
  updateCartTable();
}

// Add event listeners to buttons so clicks call addToCart()
document.getElementById("addToCartChips").addEventListener("click", () => addToCart("Chips"));
document.getElementById("addToCartSoda").addEventListener("click", () => addToCart("Soda"));
document.getElementById("addToCartCookies").addEventListener("click", () => addToCart("Cookies"));
