export function loadHome() {
  const container = document.createElement("div");
  container.className = "card";
  container.innerHTML = `
    <h1>Wood-Fired Heritage, Modern Precision.</h1>
    <p>Experience slow-roasted North Indian flavors crafted over seasoned tamarind embers in the heart of Delhi-NCR.</p>
    <div class="grid">
      <div class="card"><h2>24-Hour Dal</h2><p>Simmered overnight over charcoal with hand-churned white butter.</p></div>
      <div class="card"><h2>Artisanal Tandoor</h2><p>Saffron-infused breads and clay-oven kebabs baked to order.</p></div>
    </div>
  `;
  return container;
}
