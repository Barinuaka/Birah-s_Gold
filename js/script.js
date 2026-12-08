/* =====================================================
   BIRAH'S GOLD: SCRIPT
   Section 1 holds the settings you are most likely to change.
   ===================================================== */

/* ---------- 1. SETTINGS (EDIT HERE) ---------- */
const CONFIG = {
  // WhatsApp number in international format: no +, no spaces, no leading 0.
  // 09135441007 becomes 2349135441007 (234 is Nigeria's country code).
  whatsappNumber: "2349135441007",

  // The pack sizes. Names must match the data-size values in index.html.
  packSizes: ["1 kg", "2 kg", "5 kg"],

  // Prices stay hidden until you switch this to true.
  showPrices: false,
  // Placeholder prices in naira. Replace with your real prices before switching showPrices on.
  prices: { "1 kg": 700, "2 kg": 1350, "5 kg": 3200 },

  // The first line of every order message.
  greeting: "Hello Birah's Gold, I would like to place an order."
};

/* ---------- 2. FILL THE PACK-SIZE DROPDOWN ---------- */
const sizeSelect = document.getElementById("size");
CONFIG.packSizes.forEach(function (size) {
  const option = document.createElement("option");
  option.textContent = size;
  sizeSelect.appendChild(option);
});

/* ---------- 3. SHOW PRICES (only if showPrices is true) ---------- */
if (CONFIG.showPrices) {
  document.querySelectorAll(".price").forEach(function (el) {
    const price = CONFIG.prices[el.dataset.size];
    if (price) el.textContent = "₦" + price.toLocaleString("en-NG");
  });
}

/* ---------- 4. "ORDER THIS PACK" BUTTONS ---------- */
// Picks that pack size in the form, then scrolls down to the form.
document.querySelectorAll(".choose-pack").forEach(function (button) {
  button.addEventListener("click", function () {
    sizeSelect.value = button.dataset.size;
    document.getElementById("order").scrollIntoView({ behavior: "smooth" });
    document.getElementById("name").focus({ preventScroll: true });
  });
});

/* ---------- 5. ORDER FORM: BUILD THE WHATSAPP MESSAGE ---------- */
const form = document.getElementById("orderForm");
const errorBox = document.getElementById("formError");

form.addEventListener("submit", function (event) {
  event.preventDefault();                       // stop the page from reloading

  const name = form.elements["name"].value.trim();
  const address = form.elements["address"].value.trim();
  const qty = parseInt(form.elements["qty"].value, 10);

  // Simple checks so you never receive an empty order
  if (!name || !address || !qty || qty < 1) {
    errorBox.textContent = "Please fill in your name, how many packs, and your area or address.";
    return;
  }
  errorBox.textContent = "";

  // The message the customer will send. Edit the wording here.
  let message = CONFIG.greeting + "\n\n" +
    "Name: " + name + "\n" +
    "Pack: " + form.elements["size"].value + "\n" +
    "Quantity: " + qty + "\n" +
    form.elements["method"].value + ": " + address;
  const note = form.elements["note"].value.trim();
  if (note) message += "\nNote: " + note;

  // Open WhatsApp with the message already typed
  const link = "https://wa.me/" + CONFIG.whatsappNumber + "?text=" + encodeURIComponent(message);
  window.open(link, "_blank", "noopener");
});

/* ---------- 6. MOBILE MENU BUTTON ---------- */
const menuButton = document.getElementById("menuToggle");
const nav = document.getElementById("mainNav");
menuButton.addEventListener("click", function () {
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", open);
});
nav.addEventListener("click", function () {      // close the menu after choosing a link
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
});

/* ---------- 7. SMALL TOUCHES ---------- */
document.getElementById("footerWhatsapp").href = "https://wa.me/" + CONFIG.whatsappNumber;
document.getElementById("year").textContent = new Date().getFullYear();
