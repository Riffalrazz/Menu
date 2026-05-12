const blackMenu = [
  { name: "Hot V60", price: {robusta:15, arabica: 18}, SoldOut:false },
  { name: "Iced V60", price: {robusta:18, arabica: 22}, SoldOut:false },
  { name: "Hot French Press", price: {robusta:10, arabica: 12}, SoldOut:false },
  { name: "Iced French Press", price: {robusta:12, arabica: 15}, SoldOut:false },
  { name: "Hot Black Phin", price: {robusta:8, arabica: 10}, SoldOut:false },
  { name: "Iced Black Phin", price: {robusta:10, arabica: 12}, SoldOut:false},
  { name: "Hot Long Black", price: {robusta:6, arabica: 8}, SoldOut:false},
  { name: "Iced Long Black", price: {robusta:8, arabica: 10}, SoldOut:false },
];

const milkMenu = [
  { name: "Hot Latte", price: {robusta:10, arabica: 12}, SoldOut:false },
  { name: "Iced Latte", price: {robusta:12, arabica: 14}, SoldOut:false },
  { name: "Hot Vanilla Latte", price: {robusta:12, arabica: 14}, SoldOut:true },
  { name: "Iced Vanilla Latte", price: {robusta:14, arabica: 16}, SoldOut:true },
  { name: "Hot Cappucino", price: {robusta:14, arabica: 16}, SoldOut:false },
  { name: "Iced Cappucino", price: {robusta:16, arabica: 18}, SoldOut:false },
  { name: "Hot Mocaccino", price: {robusta:14, arabica: 16}, SoldOut:false },
  { name: "Iced Mocaccino", price: {robusta:16, arabica: 18}, SoldOut:false },
  { name: "Hot Milk Phin", price: {robusta:10, arabica: 12 }, SoldOut:false },
  { name: "Iced Milk Phin", price: {robusta:12, arabica: 14}, SoldOut:false },
];

const nonMenu = [
  { name: "Hot Matcha", price: 6, SoldOut:false },
  { name: "Iced Matcha", price: 8, SoldOut:false },
  { name: "Hot Matcha Latte", price: 10, SoldOut:false },
  { name: "Iced Matcha Latte", price: 12, SoldOut:false },
  { name: "Hot Vanilla Matcha Latte", price: 12, SoldOut:true },
  { name: "Iced Vanilla Matcha Latte", price: 14, SoldOut:true },
  { name: "Hot Choco Matcha", price: 14, SoldOut:false },
  { name: "Iced Choco Matcha", price: 16, SoldOut:false },
  { name: "Hot Chocolate Latte", price: 8, SoldOut:false },
  { name: "Iced Chocolate Latte", price: 10, SoldOut:false },
  { name: "Hot Vanilla Chocolate Latte", price: 10, SoldOut:false },
  { name: "Iced Vanilla Chocolate Latte", price: 12, SoldOut:false },
];

const mixMenu = [
  { name: "Hot Matcha Coffee Latte", price: {robusta:14, arabica: 16}, SoldOut:false },
  { name: "Iced Matcha Coffee Latte", price: {robusta:16, arabica: 18}, SoldOut:false },
];

let selectedItem = null;
let cart = [];
let qty = 1;

function renderMenu(containerId, data) {
  const container = document.getElementById(containerId);
  container.innerHTML = "";

  data.forEach(item => {
    const div = document.createElement("div");
    div.classList.add("menu-item");

    const priceText = typeof item.price === "object"
      ? `robusta ${item.price.robusta} k<br>arabica ${item.price.arabica} k`
      : ` ${item.price} k`;

    div.innerHTML = `
  <span class="name">
    ${item.name} ${item.SoldOut ? '<b style="color:red;">(Sold Out)</b>' : ''}
  </span>
  <span class="price">${priceText}</span>
`;
    
    div.addEventListener("click", function() {
      if (item.SoldOut) {
        alert("Menu ini lagi habis!");
        return;
      }
      qty = 1;

      document.getElementById("popup").classList.remove("hidden");
      document.getElementById("popup-name").innerText = item.name;
      document.getElementById("qty").innerText = qty;

      selectedItem = {
        ...item,
        category: containerId
      };

      handleOptions(containerId);
    });

    container.appendChild(div);
  });
}

renderMenu("black-menu", blackMenu);
renderMenu("milk-menu", milkMenu);
renderMenu("non-menu", nonMenu);
renderMenu("mix-menu", mixMenu);

function handleOptions(category) {
  const beans = document.getElementById("beans");
  const sweet = document.getElementById("sweet");
  

  beans.style.display = "inline-block";
  sweet.style.display = "inline-block";

  if (category === "black-menu") {
    sweet.style.display = "none";
  }

  if (category === "non-menu") {
    beans.style.display = "none";
  }
}

const toggles = document.querySelectorAll(".toggle");
const menus = document.querySelectorAll(".menu");

toggles.forEach((toggle, index) => {
  toggle.addEventListener("click", function() {
    menus.forEach(menu => {
      menu.classList.add("hidden");
    });
    menus[index].classList.remove("hidden");
  });
});

function closePopup() {
  document.getElementById("popup").classList.add("hidden");
}

function plusQty() {
  qty++;
  document.getElementById("qty").innerText = qty;
}

function minusQty() {
  if (qty > 1) {
    qty--;
    document.getElementById("qty").innerText = qty;
  }
}

function addToCart() {
  const beans = document.getElementById("beans").value.toLowerCase();
  const sweet = document.getElementById("sweet").value;

  const category = selectedItem.category;

  let finalPrice = 0;

  if (typeof selectedItem.price === "object") {
    finalPrice = selectedItem.price[beans];
  } else {
    finalPrice = selectedItem.price;
  }
  let item = {
  name: selectedItem.name,
  price: finalPrice,
  qty: qty,
  category: category
  };


  if (category === "milk-menu" || category === "mix-menu") {
    item.beans = beans;
    item.sweetness = sweet;

  } else if (category === "black-menu") {
    item.beans = beans;

  } else if (category === "non-menu") {
    item.sweetness = sweet;
  }

  const existingIndex = cart.findIndex(cartItem =>
    cartItem.name === item.name &&
    cartItem.beans === item.beans &&
    cartItem.sweetness === item.sweetness
  );

  if (existingIndex !== -1) {
    cart[existingIndex].qty += qty;
  } else {
    cart.push(item);
  }

  renderCart();
  closePopup();
}

function renderCart() {
  const cartDiv = document.getElementById("cart");
  cartDiv.innerHTML = "";

  let total = 0;

  cart.forEach((item, index) => {
    const div = document.createElement("div");

    let detail = "";

    if (item.beans) {
      const beansText = item.beans.charAt(0).toUpperCase() + item.beans.slice(1);
      detail += beansText;
    }
    
    if (item.sweetness && item.category !== "black-menu") {
  detail += detail ? `, ${item.sweetness}` : item.sweetness;
    }
    
    const subtotal = item.price * item.qty;
    total += subtotal;

    div.innerHTML = `
      <h4>
      <pre>
        ${item.name} ${detail ? `(${detail})` : ""}
        ${item.price}k x ${item.qty} = ${subtotal}k
      </pre>
      </h4>
      <button onclick="removeItem(${index}) "class="con_pay">Cancel</button>
      `;

    cartDiv.appendChild(div);
  });

  const totalDiv = document.createElement("div");
  totalDiv.innerHTML = `
    <button onclick="openPayment()" class="con_pay" id="buy-tag">Bayar</button>
    <h2 id="tag-tag">Total: ${total}k</h2>
  `;
  cartDiv.appendChild(totalDiv);
}

function increase(index) {
  cart[index].qty += 1;
  renderCart();
}

function decrease(index) {
  cart[index].qty -= 1;

  if (cart[index].qty <= 0) {
    cart.splice(index, 1);
  };
  renderCart();
}

function removeItem(index) {
  cart.splice(index, 1);
  renderCart();
}

function openPayment() {
  if (cart.length === 0) {
    alert("Keranjang kosong!");
    return;
  }

  document.getElementById("payment-popup").classList.remove("hidden");
}

function closePayment() {
  document.getElementById("payment-popup").classList.add("hidden");
}

function payCash() {
  let total = 0;

  cart.forEach(item => {
    total += item.price * item.qty;
  });

  alert(`Total bayar: ${total} k \n Silakan bayar ke kasir`);

  finishPayment();
}

function payQRIS() {
  document.getElementById("payment-popup").classList.add("hidden");
  document.getElementById("qris-popup").classList.remove("hidden");
}

function qrisPaid() {
  alert("Pembayaran QRIS berhasil");

  finishPayment();

  document.getElementById("qris-popup").classList.add("hidden");
}

function closeQRIS() {
  document.getElementById("qris-popup").classList.add("hidden");

  document.getElementById("payment-popup").classList.remove("hidden");
}

function finishPayment() {
  cart = [];

  localStorage.removeItem("cart");

  renderCart();

  document.getElementById("payment-popup").classList.add("hidden");
  document.getElementById("qris-popup").classList.add("hidden");
}