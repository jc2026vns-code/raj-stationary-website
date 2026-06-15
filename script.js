
const shopPhone = "919450789679";
let activeCategory = "All Products";
let cart = [];

function rupee(p){ return p ? "₹" + p : "Call"; }

function categories(){
  const counts = {};
  PRODUCTS.forEach(p => counts[p.category] = (counts[p.category] || 0) + 1);
  return ["All Products", ...Object.keys(counts).sort()].map(cat => ({
    name: cat, count: cat === "All Products" ? PRODUCTS.length : counts[cat]
  }));
}

function renderCategories(){
  const grid = document.getElementById("categoryGrid");
  grid.innerHTML = categories().map(c => `
    <div class="category-card" onclick="selectCategory('${c.name.replace(/'/g,"\\'")}')">
      <h3>${c.name}</h3>
      <p>${c.count} items available • Click to open</p>
    </div>
  `).join("");
}

function selectCategory(cat){
  activeCategory = cat;
  document.getElementById("activeTitle").innerText = cat;
  renderProducts();
  document.getElementById("products").scrollIntoView({behavior:"smooth"});
}

function filteredProducts(){
  const q = document.getElementById("searchInput").value.toLowerCase().trim();
  return PRODUCTS.filter(p => {
    const matchCat = activeCategory === "All Products" || p.category === activeCategory;
    const text = (p.name + " " + p.brand + " " + p.category).toLowerCase();
    return matchCat && text.includes(q);
  });
}

function renderProducts(){
  const grid = document.getElementById("productGrid");
  const list = filteredProducts();
  if(!list.length){ grid.innerHTML = "<p>No products found.</p>"; return; }
  grid.innerHTML = list.map((p, i) => `
    <div class="product-card">
      <h4>${p.name}</h4>
      <div class="meta">Brand: ${p.brand} | ${p.category}</div>
      <div class="price">${rupee(p.price)}</div>
      <button class="add-btn" onclick="addToCart('${encodeURIComponent(JSON.stringify(p))}')">Add to Cart</button>
    </div>
  `).join("");
}

function addToCart(encoded){
  const p = JSON.parse(decodeURIComponent(encoded));
  cart.push(p);
  updateCart();
  document.getElementById("cartPanel").classList.add("open");
}

function updateCart(){
  document.getElementById("cartCount").innerText = cart.length;
  const box = document.getElementById("cartItems");
  if(!cart.length){ box.innerHTML = "<p>Cart empty</p>"; }
  else{
    box.innerHTML = cart.map((p,i) => `
      <div class="cart-item">
        <b>${p.name}</b><button onclick="removeCart(${i})">Remove</button><br>
        <small>${p.brand} • ${p.category}</small><br>
        <strong>${rupee(p.price)}</strong>
      </div>
    `).join("");
  }
  const total = cart.reduce((s,p)=>s+(Number(p.price)||0),0);
  document.getElementById("cartTotal").innerText = "₹" + total;
}

function removeCart(i){ cart.splice(i,1); updateCart(); }
function toggleCart(){ document.getElementById("cartPanel").classList.toggle("open"); }

function sendOrder(){
  if(!cart.length){ alert("Pehle product add karein."); return; }
  let msg = "Namaste RAJ STATIONARY, mujhe ye products chahiye:%0A%0A";
  cart.forEach((p,i)=> msg += `${i+1}. ${p.name} - ${p.brand} - ${rupee(p.price)}%0A`);
  msg += "%0AAddress: Dharsauna Market pickup / delivery enquiry";
  window.open(`https://wa.me/${shopPhone}?text=${msg}`,"_blank");
}

function sendGeneralEnquiry(e){
  e.preventDefault();
  const name = document.getElementById("custName").value || "Customer";
  const mobile = document.getElementById("custMobile").value || "";
  const msg = document.getElementById("custMsg").value || "Website se enquiry";
  const text = `Namaste RAJ STATIONARY,%0AName: ${encodeURIComponent(name)}%0AMobile: ${encodeURIComponent(mobile)}%0AMessage: ${encodeURIComponent(msg)}`;
  window.open(`https://wa.me/${shopPhone}?text=${text}`,"_blank");
}

document.getElementById("searchInput").addEventListener("input", renderProducts);
renderCategories();
renderProducts();
updateCart();
