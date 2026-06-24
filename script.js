const products = [
  {
    id: 1,
    name: "Laptop",
    price: 50000,
    image: "images/laptop.jpg"
  },
  {
    id: 2,
    name: "Mobile",
    price: 20000,
    image: "images/mobile.jpg"
  },
  {
    id: 3,
    name: "Headphones",
    price: 2000,
    image: "images/headphones.jpg"
  },
  {
    id: 4,
    name: "Mouse",
    price: 1000,
    image: "images/mouse.jpg"
  },
  {
    id: 5,
    name: "Charger",
    price: 700,
    image: "images/charger.jpg"
  }
];

let cart = [];

const productsDiv = document.getElementById("products");
const cartDiv = document.getElementById("cart");
const totalSpan = document.getElementById("total");

function displayProducts() {
  productsDiv.innerHTML = "";

  products.forEach(product => {
    productsDiv.innerHTML += `
      <div class="product">
        <img src="${product.image}" alt="${product.name}">
        <h3>${product.name}</h3>
        <p>₹${product.price}</p>

        <button id="btn-${product.id}" onclick="addToCart(${product.id})">
          Add To Cart
        </button>
      </div>
    `;
  });
}

function addToCart(id) {
  const item = cart.find(product => product.id === id);

  if (item) {
    item.quantity++;
  } else {
    const product = products.find(product => product.id === id);
    cart.push({ ...product, quantity: 1 });

    const btn = document.getElementById(`btn-${id}`);
    btn.innerText = "Added";
    btn.style.backgroundColor = "green";
    btn.style.color = "white";
  }

  updateCart();
}

function updateCart() {
  cartDiv.innerHTML = "";
  let total = 0;

  cart.forEach(item => {
    total += item.price * item.quantity;

    cartDiv.innerHTML += `
      <p>
        ${item.name} (Qty: ${item.quantity})
        - ₹${item.price * item.quantity}
      </p>
    `;
  });

  totalSpan.textContent = total;
}

displayProducts();