
// MUGHAL STORE JAVASCRIPT

let cart = [];

// ADD TO CART
const addButtons = document.querySelectorAll(".add-cart");

addButtons.forEach(button => {
    button.addEventListener("click", () => {
        const name = button.dataset.name;
        const price = Number(button.dataset.price);

        const existingItem = cart.find(item => item.name === name);

        if (existingItem) {
            existingItem.quantity++;
        } else {
            cart.push({
                name: name,
                price: price,
                quantity: 1
            });
        }

        updateCart();

        button.innerHTML = "Added Successfully!";
        setTimeout(() => {
            button.innerHTML =
            '<i class="fa-solid fa-cart-plus"></i> Add To Cart';
        }, 1000);
    });
});


// UPDATE CART
function updateCart() {
    const cartCount = document.getElementById("cartCount");
    const cartItems = document.getElementById("cartItems");
    const cartTotal = document.getElementById("cartTotal");

    let count = 0;
    let total = 0;

    cart.forEach(item => {
        count += item.quantity;
        total += item.price * item.quantity;
    });

    cartCount.textContent = count;

    if (cart.length === 0) {
        cartItems.textContent = "Your cart is empty.";
    } else {
        cartItems.innerHTML = "";

        cart.forEach((item, index) => {
            const row = document.createElement("div");
            row.className = "cart-row";

            const name = document.createElement("span");
            name.textContent = item.name;

            const quantity = document.createElement("span");
            quantity.textContent = "Qty: " + item.quantity;

            const price = document.createElement("span");
            price.textContent =
                "Rs. " + (item.price * item.quantity).toLocaleString("en-PK");

            const remove = document.createElement("button");
            remove.className = "remove-item";
            remove.textContent = "Remove";

            remove.addEventListener("click", () => {
                cart.splice(index, 1);
                updateCart();
            });

            row.append(name, quantity, price, remove);
            cartItems.appendChild(row);
        });
    }

    cartTotal.textContent =
        "Rs. " + total.toLocaleString("en-PK");
}


// CLEAR CART
document.getElementById("clearCart").addEventListener("click", () => {
    cart = [];
    updateCart();
});


// SEARCH PRODUCTS
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const category = document.getElementById("category");

function searchProducts() {
    const searchValue = searchInput.value.toLowerCase().trim();
    const categoryValue = category.value;

    const products = document.querySelectorAll(".product-card");
    let found = 0;

    products.forEach(product => {
        const name = product.dataset.name.toLowerCase();
        const productCategory = product.dataset.category;

        const matchesName = name.includes(searchValue);
        const matchesCategory =
            categoryValue === "all" ||
            productCategory === categoryValue;

        if (matchesName && matchesCategory) {
            product.style.display = "block";
            found++;
        } else {
            product.style.display = "none";
        }
    });

    document.getElementById("noResults").style.display =
        found === 0 ? "block" : "none";
}

searchBtn.addEventListener("click", searchProducts);

searchInput.addEventListener("input", searchProducts);

category.addEventListener("change", searchProducts);

searchInput.addEventListener("keydown", event => {
    if (event.key === "Enter") {
        event.preventDefault();
        searchProducts();
    }
});


// CART BUTTON
document.getElementById("cartButton").addEventListener("click", () => {
    document.getElementById("cart").scrollIntoView({
        behavior: "smooth"
    });
});


// BACK TO TOP
const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
    if (window.scrollY > 400) {
        backToTop.style.display = "block";
    } else {
        backToTop.style.display = "none";
    }
});

backToTop.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});


// INITIAL CART
updateCart();

console.log("MUGHAL STORE IS READY!");
