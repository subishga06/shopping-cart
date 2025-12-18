// Get cart items from localStorage
let cart = JSON.parse(localStorage.getItem("cart")) || [];
const cartDiv = document.getElementById("cart");

// Render cart
function showCart() {
  cartDiv.innerHTML = "";
  if(cart.length === 0){
    cartDiv.innerHTML = "<p>Your cart is empty</p>";
    return;
  }

  cart.forEach((p, index) => {
    cartDiv.innerHTML += `
      <div class="cart-card">
        <img src="${p.image}" alt="${p.title}">
        <b>${p.title.length > 25 ? p.title.slice(0,25) + '...' : p.title}</b>
        <span>₹ ${p.price}</span>
        <button onclick="removeItem(${index})">Remove</button>
      </div>
    `;
  });
}

// Remove item from cart
function removeItem(index){
  cart.splice(index,1);
  localStorage.setItem("cart", JSON.stringify(cart));
  showCart();
}

// Checkout using Razorpay
document.getElementById("checkoutBtn").addEventListener("click", function(){
  if(cart.length === 0){
    alert("Cart is empty!");
    return;
  }

  let totalAmount = cart.reduce((acc,p)=>acc+p.price,0);
  let options = {
    "key": "rzp_test_PV1oQ0oMtgXOsq", // Test key
    "amount": Math.round(totalAmount * 100), // in paise
    "currency": "INR",
    "name": "My Shopping",
    "description": "Test Transaction",
    "handler": function(response){
      alert("Payment successful! Payment ID: " + response.razorpay_payment_id);
      // Clear cart
      localStorage.removeItem("cart");
      cart = [];
      showCart();
    },
    "prefill": {
      "name": "Test User",
      "email": "test@example.com",
      "contact": "9999999999"
    },
    "theme": {
      "color": "#0052cc"
    }
  };
  let rzp1 = new Razorpay(options);
  rzp1.open();
});

showCart();
