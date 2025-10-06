
let userinfo = document.querySelector("#user_info")
let userdata = document.querySelector("#user")
let cart = document.querySelector("#cart")
let Logoutbtn = document.querySelector("#logoutBtn")
let Logout = document.querySelector("#Logout")



let links = document.querySelector("#links")


if(localStorage.getItem("firstname")){
    links.remove()
    userinfo.style.display = "flex"
    cart.style.display = "flex"
    Logout.style.display = "flex"
    userdata.innerHTML = localStorage.getItem("firstname")
    
}

// logout


if (Logoutbtn) {
  Logoutbtn.addEventListener("click", function(e) {
      e.preventDefault();

      let confirmLogout = confirm("Are you sure you want to logout?");
      
      if (confirmLogout) {
          localStorage.clear();
          window.location = "index.html"; 
      }
  });
}


// hero_s




let herotbtn = document.querySelector("#btn_hero");
let Explorebtn = document.querySelector("#Explore");
let ProductsSection = document.querySelector("#ProductsSection");

if (herotbtn) {
  herotbtn.addEventListener("click", gotoProdacts);
}

if (Explorebtn) {
  Explorebtn.addEventListener("click", gotoProdacts);
}

function gotoProdacts() {
  if (localStorage.getItem("email")) {
    if (ProductsSection) {
      ProductsSection.scrollIntoView({
        behavior: "smooth"
      });
    }
  } else {
    window.location = "Login.html";
  }
}



// Explorebtn.addEventListener("click" , gotoProdacts );

// function gotoProdacts(){
//   if(localStorage.getItem("email")){
//     ProductsSection.scrollIntoView({
//       behavior:"smooth"
//     });

//   }else{
//   window.location  = "Login.html";
//  }
// }







/////////  card_s

let allproducts = document.querySelector(".card_s")

const products = [
  {
    id: 1,
    imgUrl: "/photos/VR Headset Pro.jpg",
    title: "VR Headset Pro",
    text: "Crystal view",
    price: "$299.99"
  },
  {
    id: 2,
    imgUrl: "/photos/Wireless Controllers.jpg",
    title: "Wireless VR Controllers",
    text: "Smooth control",
    price: "$129.99"
  },
  {
 

  id: 3,
  imgUrl: "/photos/VR Drone.jpg",
  title: "VR Drone",
  text: "Fly in VR",
  price: "$1,499.99"
    
  },
  {
    id: 4,
    imgUrl: "/photos/VR Gaming Chair.jpg",
    title: "VR Gaming Chair",
    text: "360° rotation",
    price: "$499.99"
  },
  {
    id: 5,
    imgUrl: "/photos/VR Station.jpg",
    title: "VR Station",
    text: "All-in-one setup",
    price: "$799.99"
  },
  {
    id: 6,
    imgUrl: "/photos/Wireless VR Controller.jpg",
    title: "VR Motion Mouse",
    text: "Move freely",
    price: "$299.99"
  },
  {
    id: 7,
    imgUrl: "/photos/VR Camera.jpg",
    title: "VR Camera 360",
    text: "Immersive shots",
    price: "$429.99"
  },
  {
    id: 8,
    imgUrl: "/photos/VR Treadmill.jpg",
    title: "VR Treadmill",
    text: "Run in VR",
    price: "$999.99"
  },
  {
    id: 9,
    imgUrl: "/photos/VR Headphones.jpg",
    title: "VR Headphones",
    text: "3D sound",
    price: "$179.99"
  },
  {
  id: 10,
  imgUrl: "/photos/VR Suit.jpg",
  title: "VR Suit",
  text: "Full body tracking",
  price: "$1,299.99"
},
{
  id: 11,
  imgUrl: "/photos/VR Projector.jpg",
  title: "VR Projector",
  text: "Cinematic VR",
  price: "$699.99"
},
{
   id: 12,
    imgUrl: "/photos/VR Gloves.jpg",
    title: "VR Gloves",
    text: "Full motion",
    price: "$199.99"
}

  
];


function drowitems() {
  let y = products.map((item) => {
    // Check if the product is already in the cart
    let addedItems = JSON.parse(localStorage.getItem("productsInCart")) || [];
    let inCart = addedItems.some(p => p.id === item.id);

    return `
      <div class="card my-5" style="width: 18rem;">
        <img src="${item.imgUrl}" class="card-img-top" alt="${item.title}">
        <div class="card-body">
          <h5 class="card-title">${item.title}</h5>
          <p class="card-text">${item.text}</p>
          <p class="price">${item.price}</p>
        
          <i class="fa-solid fa-heart" data-id="${item.id}" onclick="toggleFavorite(${item.id}, this)"></i>
          <button class="btn" onclick="toggleCart(${item.id}, this)">
            ${inCart ? "Remove " : "Add to Cart"}
          </button>
          
        </div>
      </div>
    `;
  }).join(""); 

  allproducts.innerHTML = y;
}

drowitems();

let circle = document.querySelector(".circle");
let Cartsproductsdiv = document.querySelector(".carts_proudcts div");

// Function to update cart counter and preview
function updateCart() {
  let addedItems = JSON.parse(localStorage.getItem("productsInCart")) || [];

  // Update cart preview
  Cartsproductsdiv.innerHTML = "";
  addedItems.forEach(item => {
    const quantity = item.quantity || 1;

    const basePrice = parseFloat(String(item.price).replace(/[^\d.]/g, "")) || 0;

    const totalPrice = (basePrice * quantity).toFixed(2);

    Cartsproductsdiv.innerHTML += `
      <div class="info_cart">
        <span class="span-title">${item.title}
          <div class="quantity-controls-mini"> 
              <button class="btn-quantity-mini" onclick="changeQuantity(${item.id}, 'minus')">
                <i class="fas fa-minus"></i>
              </button>
              <span class="quantity-mini" id="qty-${item.id}">${quantity}</span>
              <button class="btn-quantity-mini" onclick="changeQuantity(${item.id}, 'plus')">
                <i class="fas fa-plus"></i>
              </button>
          </div>
        </span>
        <span class="span-price">price: <span id="price-${item.id}">${totalPrice} $</span></span>
      </div>
    `;
  });


  let totalItems = addedItems.reduce((sum, item) => sum + (item.quantity || 1), 0);
  circle.style.display = "block";
  circle.innerHTML = totalItems;
}

/////////////////////////////////////////
// Initialize cart counter on page load
document.addEventListener("DOMContentLoaded", updateCart);

function toggleCart(id, btn) {
  if (!localStorage.getItem("email")) {
    window.location = "Login.html";
    return;
  }

  let addedItems = JSON.parse(localStorage.getItem("productsInCart")) || [];
  const product = products.find(p => p.id === id);
  if (!product) return;

  const index = addedItems.findIndex(p => p.id === id);

  if (index === -1) {
    product.quantity = 1;
    addedItems.push(product);
    btn.textContent = "Remove ";
  } else {
    addedItems.splice(index, 1);
    btn.textContent = "Add to Cart";
  }

  localStorage.setItem("productsInCart", JSON.stringify(addedItems));
  updateCart();
}

// دالة زيادة/نقصان الكمية
function changeQuantity(id, action) {
  let addedItems = JSON.parse(localStorage.getItem("productsInCart")) || [];
  const index = addedItems.findIndex(p => p.id === id);
  if (index === -1) return;

  if (!addedItems[index].quantity) addedItems[index].quantity = 1;

  if (action === "plus") {
    addedItems[index].quantity += 1;
  } 
  else if (action === "minus" && addedItems[index].quantity > 1) {
    addedItems[index].quantity -= 1;
  } 
  else if (action === "minus" && addedItems[index].quantity === 1) {
    const removedId = addedItems[index].id;
    addedItems.splice(index, 1);
    const productBtn = document.querySelector(`button[onclick="toggleCart(${removedId}, this)"]`);
    if (productBtn) productBtn.textContent = "Add to Cart";
  }

  localStorage.setItem("productsInCart", JSON.stringify(addedItems));
  updateCart();
}

//.......................................
// ====== Search functionality ======
(function() {
  const searchInput = document.querySelector("#searchInput");
  const searchType  = document.querySelector("#searchType");
  const searchBtn   = document.querySelector("#searchBtn");
  const productsContainer = document.querySelector(".card_s");


  function buildCards(items) {
    if (!productsContainer) return;
    const html = items.map(item => {
   
      return `
        <div class="card my-5" style="width: 18rem;">
          <img src="${item.imgUrl}" class="card-img-top" alt="${item.title}">
          <div class="card-body">
            <h5 class="card-title">${item.title}</h5>
            <p class="card-text">${item.text}</p>
            <p class="price">${item.price}</p>
            <i class="fa-solid fa-heart" data-id="${item.id}" onclick="toggleFavorite(${item.id}, this)"></i>
            <button class="btn" onclick="toggleCart(${item.id}, this)">
              Add to Cart
            </button>
          </div>
        </div>
      `;
    }).join("");
    productsContainer.innerHTML = html || `<p style="text-align:center; color:#666">No products found</p>`;
  }

  // filter function
  function filterProducts() {
    const kw = (searchInput.value || "").toLowerCase().trim();
    const by = (searchType && searchType.value) ? searchType.value : "title";


    if (!kw) {
      if (typeof drowitems === "function") {

        drowitems();
      } else {
        buildCards(products);
      }
      return;
    }

    const filtered = products.filter(p => {
      const field = String(p[by] || "").toLowerCase();
      return field.includes(kw);
    });

    buildCards(filtered);
  }

  if (searchInput) searchInput.addEventListener("input", filterProducts); // live search
  if (searchBtn) searchBtn.addEventListener("click", filterProducts);

  document.addEventListener("DOMContentLoaded", () => {
    if (searchInput && searchInput.value.trim() !== "") filterProducts();
  });
})();


////////////////////////////////////////favorites/////////////////////////
document.addEventListener("DOMContentLoaded", () => {
  let favorites = localStorage.getItem("favorites");
  favorites = favorites ? JSON.parse(favorites) : [];

  favorites.forEach(item => {
    let icon = document.querySelector(`.fa-heart[data-id='${item.id}']`);
    if (icon) icon.style.color = "red";
  });
});

function toggleFavorite(id, icon) {
  if (!localStorage.getItem("email")) {
    window.location = "Login.html";
    return;
  }

  let favorites = localStorage.getItem("favorites");
  favorites = favorites ? JSON.parse(favorites) : [];

  const index = favorites.findIndex(item => item.id === id);

  if (index === -1) {
    const product = products.find(p => p.id === id);
    if (!product) return;

    favorites.push(product);
    localStorage.setItem("favorites", JSON.stringify(favorites));

    icon.style.color = "red";
  } else {
    favorites.splice(index, 1);
    localStorage.setItem("favorites", JSON.stringify(favorites));

    icon.style.color = "#ccc";
  }
}

///////////////////////// drop down ////////////////////////////////////


let shoppingcart = document.querySelector(".shopping-cart");
let Cartsproducts = document.querySelector(".carts_proudcts");

shoppingcart.addEventListener("click", opencart);

function opencart() {
  if (Cartsproductsdiv.innerHTML != "") {
    if (Cartsproducts.style.display == "block") {
      Cartsproducts.style.display = "none";
    } else {
      Cartsproducts.style.display = "block";
    }
  }
}

/////////////////////////////////