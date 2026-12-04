export function loadContact() {
  const container = document.createElement("div");
  container.className = "card";
  container.innerHTML = `
    <h1>Reservations &amp; Hours</h1>
    <p><strong>Location:</strong> Sector 15 Market, Faridabad, Haryana</p>
    <p><strong>Hours:</strong> Tue – Sun | 12:30 PM – 11:30 PM</p>
    <p><strong>Direct Desk:</strong> +91 98100 00000 | reservations@saffronember.in</p>
  `;
  return container;
}
