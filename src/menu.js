export function loadMenu() {
  const container = document.createElement("div");
  const items = [
    { name: "Smoked Dal Saffron", desc: "24-hour black lentils finished over live embers.", price: "₹650" },
    { name: "Paneer Tikka Angara", desc: "Char-grilled cottage cheese marinated in roasted spices.", price: "₹580" },
    { name: "Truffle Garlic Naan", desc: "Crisp clay-oven flatbread brushed with black truffle ghee.", price: "₹240" },
    { name: "Saffron Phirni", desc: "Chilled stone-ground rice pudding with Kashmiri kesar.", price: "₹320" }
  ];
  container.innerHTML = `<h1>Signature Menu</h1><div class="grid">` +
    items.map(i => `<div class="card"><h2>${i.name}</h2><p>${i.desc}</p><span class="price">${i.price}</span></div>`).join("") +
    `</div>`;
  return container;
}
