const tg = window.Telegram.WebApp;
tg.ready();


let coins = Number(localStorage.getItem("coins")) || 0;
let income = Number(localStorage.getItem("income")) || 1;
let upgradePrice = Number(localStorage.getItem("price")) || 10;


const coinsEl = document.getElementById("coins");
const incomeEl = document.getElementById("income");
const priceEl = document.getElementById("price");
const tapBtn = document.getElementById("tapBtn");
const upgradeBtn = document.getElementById("upgradeBtn");


function updateUI() {
  coinsEl.textContent = Math.floor(coins);
  incomeEl.textContent = income;
  priceEl.textContent = upgradePrice;
}
updateUI();


tapBtn.addEventListener("click", () => {
  coins += 1;
  save();
  updateUI();
});

upgradeBtn.addEventListener("click", () => {
  if (coins >= upgradePrice) {
    coins -= upgradePrice;
    income += 1;
    upgradePrice = Math.floor(upgradePrice * 1.5);

    save();
    updateUI();
  }
});


setInterval(() => {
  coins += income;
  save();
  updateUI();
}, 1000);


function save() {
  localStorage.setItem("coins", coins);
  localStorage.setItem("income", income);
  localStorage.setItem("price", upgradePrice);
}
