let products = [];
const productsDiv = document.getElementById("products");
const searchInput = document.getElementById("searchInput");

// Fetch products from FakeStore API
fetch("https://fakestoreapi.com/products")
  .then(res => res.json())
  .then(data => {
    products = data;
    showProducts(products);
  })
  .catch(err => console.error(err));

// Show products function
function showProducts(items){
  productsDiv.innerHTML = "";
  if(items.length === 0){
    productsDiv.innerHTML = "<p>No products found</p>";
    return;
  }

  items.forEach((p, index) => {
    let title = p.title.length > 25 ? p.title.slice(0,25) + "..." : p.title;
    productsDiv.innerHTML += `
      <div class="product-card">
        <img src="${p.image}" alt="${title}">
        <b>${title}</b>
        <span>₹ ${p.price}</span>
        <button onclick="addToCart(${p.id})">Add to Cart</button>
      </div>
    `;
  });
}

// Add to Cart
function addToCart(id){
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  let product = products.find(p => p.id === id);
  cart.push(product);
  localStorage.setItem("cart", JSON.stringify(cart));
  alert("Added to cart!");
  window.location.href = "cart.html";
}

// Search functionality
searchInput.addEventListener("input", function(){
  let filtered = products.filter(p => 
    p.title.toLowerCase().includes(searchInput.value.toLowerCase())
  );
  showProducts(filtered);
});
