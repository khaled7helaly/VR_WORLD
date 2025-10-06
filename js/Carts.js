let cartProductsContainer = document.querySelector(".card_s");

document.addEventListener("DOMContentLoaded", function () {
  let productsInCart = JSON.parse(localStorage.getItem("productsInCart")) || [];
  drowcartproducts(productsInCart, cartProductsContainer);
  updateCartCount();
  calculateTotalPrice();
});

function drowcartproducts(items, container) {
  if (!container) return;

  let y = items.map((item) => {
    return `
      <div class="my_card">
        <img src="${item.imgUrl}" class="my-card-img" alt="${item.title}">
        <div class="my-card-body">
          <h5 class="my-card-title">${item.title}</h5>
          <p class="my-card-text">${item.text}</p>
          <p class="my-price">${item.price} $</p>

          <div class="quantity-controls">
            <button class="btn-quantity" onclick="updateQuantity(${item.id}, 'minus')">
              <i class="fas fa-minus"></i>
            </button>

            <span class="quantity">${item.quantity || 1}</span>

            <button class="btn-quantity" onclick="updateQuantity(${item.id}, 'plus')">
              <i class="fas fa-plus"></i>
            </button>

            <button class="btn-remove" onclick="RemoveProductCard(${item.id})">
              Remove item
            </button>
          </div>
        </div>
      </div>
    `;
  }).join("");

  container.innerHTML = y;
}

function updateQuantity(productId, action) {
  let items = JSON.parse(localStorage.getItem("productsInCart")) || [];

  const index = items.findIndex(item => item.id === productId);
  if (index === -1) return;

  if (!items[index].quantity) items[index].quantity = 1;


  if (action === "plus") {
    items[index].quantity += 1;
  } else if (action === "minus") {
    items[index].quantity -= 1;
    if (items[index].quantity < 1) {
      items.splice(index, 1);
    }
  }

  
  localStorage.setItem("productsInCart", JSON.stringify(items));

  drowcartproducts(items, cartProductsContainer);
  updateCartCount();
  calculateTotalPrice();
}

function RemoveProductCard(id) {
  let items = JSON.parse(localStorage.getItem("productsInCart")) || [];

  items = items.filter(item => item.id !== id);

  localStorage.setItem("productsInCart", JSON.stringify(items));
  drowcartproducts(items, cartProductsContainer);
  updateCartCount();
  calculateTotalPrice();
}

function updateCartCount() {
  let items = JSON.parse(localStorage.getItem("productsInCart")) || [];
  let totalItems = items.reduce((sum, item) => sum + (item.quantity || 1), 0);

  let circle = document.querySelector(".circle");
  if (circle) {
    circle.textContent = totalItems === 0 ? "0" : totalItems;
  }
}

function calculateTotalPrice() {
  let items = JSON.parse(localStorage.getItem("productsInCart")) || [];
  let total = 0;

  let totalPriceContainer = document.querySelector("#totale-praice");

  if (!items.length) {
    if (totalPriceContainer) {
      totalPriceContainer.style.display = "none";
    }
    return;
  }

  if (totalPriceContainer) {
    totalPriceContainer.style.display = "block";
  }

  items.forEach(item => {
    let price = parseFloat(item.price.replace("$", "").replace(/,/g, "").trim()) || 0;
    let quantity = item.quantity || 1;
    total += price * quantity;
  });

  if (totalPriceContainer) {
    totalPriceContainer.innerHTML =  " Total Price: " + total.toFixed(2) + " $";
  }
}

function addToCart(product) {
  let productsInCart = JSON.parse(localStorage.getItem("productsInCart")) || [];

  const existingProduct = productsInCart.find(p => p.id === product.id);
  if (existingProduct) {
    existingProduct.quantity += 1;
  } else {
    product.quantity = 1;
    productsInCart.push(product);
  }

  localStorage.setItem("productsInCart", JSON.stringify(productsInCart));
  updateCartCount();
}


//////////////////////////favorite//////////////////////////
let favoriteProducts = localStorage.getItem("favorites");
let loveContainer = document.querySelector(".love_cart");
let loveproudcts  = document.querySelector(".love_proudcts ");
let loveTitle  = document.querySelector(".title_love ");

if (favoriteProducts && loveContainer) {
  let items = JSON.parse(favoriteProducts);
  drawFavoriteProducts(items, loveContainer);
}

function drawFavoriteProducts(items, container) {
  let y = items.map((item) => {
    return `

      <div class="card  card_love" style="width: 18rem;" data-id="${item.id}">
        <img src="${item.imgUrl}" class="card-img-top" alt="${item.title}">
        <div class="card-body">
          <h5 class="card-title">${item.title}</h5>
          <p class="card-text">${item.text}</p>
          <i class="fa-solid fa-heart  heart" style="color:red"></i>
        </div>
      </div>
    `;
  }).join("");

 container.innerHTML = y;

// if (favoriteProducts) {
//   loveproudcts.style.display = "block";
// } else {
//   loveproudcts.style.display = "none";
// }



if (loveContainer.innerHTML.trim() !== "") {
  loveproudcts.style.display = "block";
  loveTitle.style.display = "block"; 
} else {
  loveproudcts.style.display = "none";
  loveTitle.style.display = "none";  
}

  // click on heart to remove from favorites
  document.querySelectorAll(".fa-heart").forEach(heart => {
    heart.addEventListener("click", function () {
      let card = this.closest(".card");
      let id = parseInt(card.getAttribute("data-id"));
      removeFromFavorites(id, card);
    });
  });


  // AddtoCart toggleCart
  document.querySelectorAll(".btn").forEach(btn => {
    btn.addEventListener("click", function () {
      let card = this.closest(".card");
      let id = parseInt(card.getAttribute("data-id"));
      toggleCart(id, this); 
    });
  });
}

// removeFromFavorites
function removeFromFavorites(id, cardEl) {
  let favorites = JSON.parse(localStorage.getItem("favorites")) || [];
  let index = favorites.findIndex(item => item.id === id);

  if (index !== -1) {
    favorites.splice(index, 1);
    localStorage.setItem("favorites", JSON.stringify(favorites));
    cardEl.remove(); 
  }
}
//reload