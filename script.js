let products = [
    { id: 1, title: "Гамбургер макси", image: "./images/burger.png", price: 120 },
    { id: 2, title: "Cheeseburger", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTvDVpLozniTItLHWo7ci-lmb_dpuP69ULkAA&s", price: 150 },
    { id: 3, title: "Miniburger", image: "https://cdn.yummy.co.id/content-images/images/20240116/ahVP7suwcUj9tRiZoBn47eFCmd4kTGb9-31373035333931373936d41d8cd98f00b204e9800998ecf8427e.jpg?x-oss-process=image/resize,w_388,h_388,m_fixed,x-oss-process=image/format,webp", price: 150 }
];

// ==================================================================
let category = document.querySelector(".carts");
let show = products.map((data) => {
    return `
      <div class="cart">
          <div class="cart-image">
              <img src="${data.image}" alt="">
              <span>${data.price}</span>
          </div>
          <b>${data.title}</b>
          <p>Максимально толстый слой мяса</p>
          <button onclick="addcart(${data.id})">ЗАКАЗАТЬ</button>
      </div>`;
});
category.innerHTML = show.join("");

// ==================================================================
let cart = document.getElementById("fosis");
let close = document.getElementById("close");
let modal = document.querySelector(".modal");

cart.onclick = function() {
    modal.style.display = "block";
};

close.onclick = function() {
    modal.style.display = "none";
};

// ==================================================================
let array = [];

function addcart(id) {
    let findproduct = products.find((item) => item.id == id);
    if (findproduct) {
        array.push(findproduct);
    }
    Counter();
    displayCart();
}

// ==================================================================
let count = document.querySelector(".count");

function Counter() {
    count.innerHTML = array.length;
}

// ==================================================================
let modalCart = document.querySelector(".modal-cart");

function displayCart() {
    let mapProduct = array.map((item, index) => {
        return `
            <div class="product">
                <img src="${item.image}" class="cart-img" alt="Бургер">
                <div class="p-text">
                    <h2>${item.title}</h2>
                    <p>${item.price}</p>
                    <button class="remove-btn" onclick="removeItem(${index})">remove</button>
                </div>
            </div>`;
    });

    modalCart.innerHTML = mapProduct.join("");
}

// ==================================================================
function removeItem(index) {
    array.splice(index, 1);
    Counter();
    displayCart();
}

// ==================================================================
function clearCart() {
    array = [];
    Counter();
    displayCart();
}