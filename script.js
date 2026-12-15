let products = [
    ["Obito T-Shirt",499],
    ["Itachi T-Shirt",549],
    ["minato T-Shirt",499],
    ["pain T-Shirt",599],

    ["Obito Bottle",299],
    ["Itachi Bottle",349],
    ["minato Bottle",299],
    ["pain Bottle",399],

    ["Obito Phone Case",199],
    ["Itachi Phone Case",249],
    ["minato Phone Case",199],
    ["pain Phone Case",249],

    ["Obito Figure",599],
    ["Itachi Figure",699],
    ["minato Figure",599],
    ["pain Figure",649]
];

let cart = [];

function addToCart(id) {
    let item = cart.find(p => p.id === id);

    if (item) {
        item.qty++;
    } else {
        cart.push({
            id: id,
            name: products[id-1][0],
            price: products[id-1][1],
            qty: 1
        });
    }

    updateCart();
}

function updateCart() {
    let box = document.getElementById("cart-items");
    let sub = 0, count = 0;

    box.innerHTML = "";

    cart.forEach(p => {
        sub += p.price * p.qty;
        count += p.qty;

        box.innerHTML += `
        <div class="cart-item">
        <h3>${p.name}</h3>
        <p>₹${p.price} x ${p.qty}</p>
        <button onclick="changeQty(${p.id},-1)">-</button>
        <button onclick="changeQty(${p.id},1)">+</button>
        <button onclick="removeItem(${p.id})">Remove</button>
        </div>`;
    });

    if (cart.length === 0) {
        box.innerHTML = "Your cart is empty!";
    }

    let delivery = sub > 0 && sub < 999 ? 50 : 0;

    document.getElementById("cart-count").innerText = count;
    document.getElementById("subtotal").innerText = sub;
    document.getElementById("delivery").innerText = delivery;
    document.getElementById("total").innerText = sub + delivery;
}

function changeQty(id, value) {
    let item = cart.find(p => p.id === id);
    item.qty += value;

    if (item.qty <= 0) {
        removeItem(id);
    } else {
        updateCart();
    }
}

function removeItem(id) {
    cart = cart.filter(p => p.id !== id);
    updateCart();
}

document.getElementById("order-form").onsubmit = function(e) {
    e.preventDefault();

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    let name = document.getElementById("name").value;
    let phone = document.getElementById("phone").value;
    let address = document.getElementById("address").value;
    let payment = document.getElementById("payment").value;
    let total = document.getElementById("total").innerText;

    if (!/^[0-9]{10}$/.test(phone)) {
        alert("Enter valid phone number!");
        return;
    }

    document.getElementById("message").innerHTML = `
        <h2>Order Successful!</h2>
        <p>Thank you ${name}!</p>
        <p>Phone: ${phone}</p>
        <p>Address: ${address}</p>
        <p>Total Amount: ₹${total}</p>
        <p>Payment: ${payment} (Demo)</p>
    `;

    cart = [];
    updateCart();
    this.reset();
};
const razorpayTestlink = 
"https://rzp.io/rzp/W1OCiBwi";
function payNow(){
    window.location.href=razorpayTestlink;
}
