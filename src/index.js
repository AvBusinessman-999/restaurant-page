import "./styles.css";
import { loadHome } from "./home.js";
import { loadMenu } from "./menu.js";
import { loadContact } from "./contact.js";

const content = document.getElementById("content");
const buttons = document.querySelectorAll(".tab-btn");
const tabs = { home: loadHome, menu: loadMenu, contact: loadContact };

function renderTab(tabName) {
  content.innerHTML = "";
  content.appendChild(tabs[tabName]());
  buttons.forEach(btn => btn.classList.toggle("active", btn.dataset.tab === tabName));
}

buttons.forEach(btn => {
  btn.addEventListener("click", () => renderTab(btn.dataset.tab));
});

renderTab("home");
