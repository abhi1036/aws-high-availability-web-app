const cartCountEl = document.getElementById("cartCount");
let cartCount = 0;

document.querySelectorAll(".add-btn").forEach((button) => {
  button.addEventListener("click", () => {
    cartCount += 1;
    cartCountEl.textContent = cartCount;
    button.textContent = "Added";
    setTimeout(() => { button.textContent = "Add to cart"; }, 900);
  });
});

const searchInput = document.getElementById("search");
const products = [...document.querySelectorAll(".product")];
const resultCount = document.getElementById("resultCount");
const emptyState = document.getElementById("emptyState");

function filterProducts(query = "", category = "all") {
  const normalized = query.trim().toLowerCase();
  let visible = 0;
  products.forEach((product) => {
    const matchesText = product.dataset.name.includes(normalized);
    const matchesCategory = category === "all" || product.dataset.category === category;
    const show = matchesText && matchesCategory;
    product.hidden = !show;
    if (show) visible++;
  });
  resultCount.textContent = `${visible} product${visible === 1 ? "" : "s"}`;
  emptyState.hidden = visible !== 0;
}

document.getElementById("searchBtn").addEventListener("click", () => filterProducts(searchInput.value));
searchInput.addEventListener("input", () => filterProducts(searchInput.value));
document.querySelectorAll(".category-nav a").forEach((link) => {
  link.addEventListener("click", () => {
    filterProducts(searchInput.value, link.dataset.category);
  });
});

async function loadServerIdentity() {
  const status = document.getElementById("serverStatus");
  status.textContent = "Requesting server identity…";
  try {
    const response = await fetch(`/server-info.json?nocache=${Date.now()}`, {
      cache: "no-store",
      headers: { "Cache-Control": "no-cache" }
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    document.getElementById("hostname").textContent = data.hostname || "Unavailable";
    document.getElementById("privateIp").textContent = data.private_ip || "Unavailable";
    document.getElementById("instanceId").textContent = data.instance_id || "Unavailable";
    document.getElementById("checkedAt").textContent = new Date().toLocaleTimeString();
    status.textContent = "Identity loaded from the EC2 instance that handled this request.";
  } catch (error) {
    document.getElementById("hostname").textContent = "Not configured";
    document.getElementById("privateIp").textContent = "Not configured";
    document.getElementById("instanceId").textContent = "Not configured";
    document.getElementById("checkedAt").textContent = new Date().toLocaleTimeString();
    status.textContent = "Server identity unavailable. Deploy server-info.json on each EC2 instance.";
    console.error("Server identity fetch failed:", error);
  }
}

document.getElementById("refreshServer").addEventListener("click", loadServerIdentity);
loadServerIdentity();
