(function () {
  const pages = [
    ["index.html", "Home"],
    ["products.html", "Our Products"],
    ["about.html", "About Us"],
    ["gallery.html", "Gallery"],
    ["contact.html", "Contact"]
  ];
  const current = location.pathname.split("/").pop() || "index.html";

  const links = pages.map(([href, label]) =>
    `<a href="${href}" ${href === current ? 'aria-current="page"' : ""}>${label}</a>`
  ).join("");

  const header = document.getElementById("site-header");
  if (header) {
    header.innerHTML = `
      <div class="container bar">
        <a class="logo" href="index.html">${CONFIG.brand}</a>
        <nav id="nav" aria-label="Main">${links}</nav>
        <div class="bar-actions">
          <a class="btn btn-outline btn-sm" id="auth-link" href="login.html">Login</a>
          <a class="btn btn-accent" href="order.html">Order Now <span class="count" id="cart-count">0</span></a>
          <button class="menu-btn" id="menu-btn" aria-label="Menu" aria-expanded="false">&#9776;</button>
        </div>
      </div>`;
    document.getElementById("menu-btn").addEventListener("click", e => {
      const open = document.getElementById("nav").classList.toggle("open");
      e.currentTarget.setAttribute("aria-expanded", open);
    });
  }

  const footer = document.getElementById("site-footer");
  if (footer) {
    footer.innerHTML = `
      <div class="container foot">
        <div><strong>${CONFIG.brand}</strong><br>${CONFIG.tagline}</div>
        <div>${CONFIG.address}<br>${CONFIG.phone}</div>
        <div>${CONFIG.hours.map(h => `${h.days}: ${h.time}`).join("<br>")}</div>
      </div>
      <p class="copy">&copy; ${new Date().getFullYear()} ${CONFIG.brand}. Website by Black Plasma.</p>`;
  }

  function updateCount() {
    const el = document.getElementById("cart-count");
    if (el) el.textContent = Cart.count();
  }
  document.addEventListener("cart:change", updateCount);
  updateCount();
})();
