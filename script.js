// =============================
// TEXT CHANGER (HOMEPAGE)
// =============================
const texts = ["Street Glam", "Evening Glow", "Bold Beauty"];
let i = 0;

setInterval(() => {
  let el = document.getElementById("changing-text");
  if (el) {
    i = (i + 1) % texts.length;
    el.innerText = texts[i];
  }
}, 2500);


// =============================
// PRODUCT CLICK ANIMATION
// =============================
document.addEventListener("DOMContentLoaded", () => {
  const products = document.querySelectorAll(".product-card");

  products.forEach(card => {
    card.addEventListener("click", () => {
      card.classList.add("clicked");
      setTimeout(() => card.classList.remove("clicked"), 200);
    });
  });
});


// =============================
// CART LOGIC
// =============================
function addToCart(name, price, image) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  let existing = cart.find(item => item.name === name);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({ name, price, image, quantity: 1 });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  alert("Added to cart 🛍️");
}

function increaseQty(i) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart[i].quantity++;
  localStorage.setItem("cart", JSON.stringify(cart));
  loadCart();
}

function decreaseQty(i) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  if (cart[i].quantity > 1) cart[i].quantity--;
  else cart.splice(i, 1);

  localStorage.setItem("cart", JSON.stringify(cart));
  loadCart();
}

function loadCart() {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  let container = document.getElementById("cart-items");
  let total = 0;

  if (!container) return;

  container.innerHTML = "";

  cart.forEach((item, i) => {
    total += item.price * item.quantity;

    container.innerHTML += `
      <div class="cart-item">
        <img src="${item.image}" width="80">
        <div>
          <h4>${item.name}</h4>
          <p>₹${item.price}</p>
          <div class="qty">
            <button onclick="decreaseQty(${i})">-</button>
            <span>${item.quantity}</span>
            <button onclick="increaseQty(${i})">+</button>
          </div>
        </div>
      </div>
    `;
  });

  let totalEl = document.getElementById("total");
  if (totalEl) totalEl.innerText = "Total: ₹" + total;
}

function checkout() {
  alert("Order placed 💖");
  localStorage.removeItem("cart");
  location.reload();
}


// =============================
// CHAT SYSTEM
// =============================
function addMessage(text, sender) {
  let box = document.getElementById("chat-box");
  if (!box) return;

  let msg = document.createElement("div");
  msg.className = "message " + sender;
  msg.innerText = text;

  box.appendChild(msg);
  box.scrollTop = box.scrollHeight;
}

function sendMessage() {
  let input = document.getElementById("user-input");
  if (!input) return;

  let text = input.value.trim();
  if (!text) return;

  addMessage(text, "user");
  input.value = "";

  addMessage("Thinking... 💭", "bot");

  setTimeout(() => {
    let box = document.getElementById("chat-box");
    box.removeChild(box.lastChild);

    let reply = getAIResponse(text);
    addMessage(reply, "bot");

    // PRODUCT SUGGESTIONS
    if (reply.includes("nude")) showProducts("nude");
    if (reply.includes("red")) showProducts("red");
    if (reply.includes("glow")) showProducts("skincare");

  }, 700);
}


// =============================
// SMART AI RESPONSES
// =============================
function getAIResponse(input) {
  input = input.toLowerCase();

  if (input.includes("lipstick")) {
    return "💄 Based on your vibe: Nude = everyday glam, Red = bold queen, Pink = soft cute look!";
  }

  if (input.includes("blush")) {
    return "🌸 Fair → pink | Medium → peach | Dark → berry tones suit best!";
  }

  if (input.includes("oily")) {
    return "✨ Oily skin: Go matte, oil-free foundation & powder!";
  }

  if (input.includes("dry")) {
    return "💧 Dry skin: Hydrating base + dewy makeup is perfect!";
  }

  if (input.includes("glow") || input.includes("skin")) {
    return "✨ Glow tip: Serum + light base + gloss = radiant look!";
  }

  return "Tell me your skin type or upload a photo for personalized shades 💖";
}


// =============================
// PRODUCT SUGGESTIONS
// =============================
function showProducts(type) {
  let container = document.getElementById("product-suggestions");
  if (!container) return;

  const data = {
    nude: ["Nude Lipstick", "Peach Gloss"],
    red: ["Red Matte Lipstick", "Cherry Lipstick"],
    skincare: ["Glow Serum", "Hydrating Moisturizer"]
  };

  container.innerHTML = "<h3>✨ Recommended:</h3>";

  data[type].forEach(item => {
    let div = document.createElement("div");
    div.className = "product-card";
    div.innerText = item;
    container.appendChild(div);
  });
}


// =============================
// VOICE INPUT
// =============================
function startVoice() {
  let rec = new (window.SpeechRecognition || window.webkitSpeechRecognition)();

  rec.onresult = (e) => {
    document.getElementById("user-input").value = e.results[0][0].transcript;
    sendMessage();
  };

  rec.start();
}


// =============================
// FACE ANALYSIS (SMART VERSION)
// =============================
function analyzeFace() {
  let file = document.getElementById("imageUpload").files[0];
  let result = document.getElementById("face-result");

  if (!file) {
    result.innerText = "Upload a photo first 📸";
    return;
  }

  // Simulated tone detection
  let tones = ["fair", "medium", "dark"];
  let tone = tones[Math.floor(Math.random() * tones.length)];

  let output = "";

  if (tone === "fair") {
    output = "🌸 Fair Skin\n💄 Lipstick: Soft pink, peach\n🌷 Blush: Light pink\n👗 Colors: Pastels";
  }
  else if (tone === "medium") {
    output = "🌼 Medium Skin\n💄 Lipstick: Nude, coral\n🌺 Blush: Peach\n👗 Colors: Warm tones";
  }
  else {
    output = "🌹 Dark Skin\n💄 Lipstick: Berry, wine\n🌻 Blush: Plum\n👗 Colors: Bold shades";
  }

  result.innerText = output;
}


// =============================
// QUIZ (FIXED - DIFFERENT RESULTS)
// =============================
function getRoutine() {
  let skin = document.getElementById("skinType").value;
  let tone = document.getElementById("tone").value;
  let result = document.getElementById("quiz-result");

  if (!skin || !tone) {
    result.innerText = "Select both options 💖";
    return;
  }

  let answer = "";

  if (tone === "fair" && skin === "oily") {
    answer = "Matte base + pink lipstick + powder blush 💄";
  }
  else if (tone === "fair" && skin === "dry") {
    answer = "Dewy base + peach lipstick + cream blush 💖";
  }
  else if (tone === "medium" && skin === "oily") {
    answer = "Oil-free base + coral lipstick + peach blush ✨";
  }
  else if (tone === "medium" && skin === "dry") {
    answer = "Hydrating base + mauve lipstick + warm blush 🌸";
  }
  else if (tone === "dark" && skin === "oily") {
    answer = "Matte finish + bold berry lipstick + plum blush 🔥";
  }
  else {
    answer = "Glossy base + deep red lipstick + cream blush 💃";
  }

  result.innerText = "✨ Your Routine: " + answer;
}


// =============================
// ENTER KEY SUPPORT
// =============================
document.addEventListener("DOMContentLoaded", () => {
  let input = document.getElementById("user-input");

  if (input) {
    input.addEventListener("keypress", e => {
      if (e.key === "Enter") sendMessage();
    });
  }

  // Welcome message
  if (document.getElementById("chat-box")) {
    addMessage("Hey bestie 💖 I'm your Glam Gennie! Upload your photo or ask me anything ✨", "bot");
  }

  loadCart();
});