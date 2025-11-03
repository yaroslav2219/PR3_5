import { Pokemon } from "./pokemon.js";
import { logs } from "./logs.js";

document.addEventListener("DOMContentLoaded", () => {
  // === Створюємо Покемонів ===
  const player = new Pokemon({
    name: "Pikachu",
    hp: 100,
    maxHp: 100,
    barSelector: "#progressbar-character",
    textSelector: "#health-character",
    spriteSelector: ".character .sprite"
  });

  const enemy1 = new Pokemon({
    name: "Charmander",
    hp: 100,
    maxHp: 100,
    barSelector: "#enemy1 .health",
    textSelector: "#enemy1 .text",
    spriteSelector: "#enemy1 .sprite"
  });

  const enemy2 = new Pokemon({
    name: "Squirtle",
    hp: 100,
    maxHp: 100,
    barSelector: "#enemy2 .health",
    textSelector: "#enemy2 .text",
    spriteSelector: "#enemy2 .sprite"
  });

  // === Логи ===
  const $logs = document.getElementById("logs");
  const addLog = text => {
    const p = document.createElement("p");
    p.textContent = text;
    $logs.prepend(p);
  };

  // === Функція атаки ===
  function attack(attacker, defender, min, max) {
    const damage = Math.floor(Math.random() * (max - min + 1)) + min;
    defender.changeHP(damage, () => {
      const logText = logs(attacker.name, defender.name, damage, defender.hp);
      addLog(logText);
    });
  }

  // === Замикання для обмеження кліків ===
  function makeClickLimiter(limit = 6) {
    let count = 0;
    return function (btn, logCallback) {
      if (count < limit) {
        count++;
        const remaining = limit - count;
        const clickLog = `🔹 ${btn.textContent}: натиснуто ${count} раз(и). Залишилось ${remaining}.`;
        console.log(clickLog);
        logCallback(clickLog);
        if (count === limit) {
          btn.disabled = true;
          btn.classList.add("disabled");
          const blockLog = `⚠️ ${btn.textContent}: досягнуто ліміт у ${limit} натискань!`;
          console.log(blockLog);
          logCallback(blockLog);
        }
        return true;
      } else return false;
    };
  }

  // === Створення кнопок ===
  const btnKick = document.querySelector("#btn-kick");

  const btnSpecial = document.createElement("button");
  btnSpecial.className = "button";
  btnSpecial.textContent = "Special Attack";
  document.querySelector(".control").appendChild(btnSpecial);

  const btnRandom = document.createElement("button");
  btnRandom.className = "button";
  btnRandom.textContent = "Random Fight";
  document.querySelector(".control").appendChild(btnRandom);

  // === Створюємо лімітери ===
  const limitKick = makeClickLimiter(6);
  const limitSpecial = makeClickLimiter(6);
  const limitRandom = makeClickLimiter(4);

  // === Обробники подій ===
  btnKick.addEventListener("click", () => {
    if (!limitKick(btnKick, addLog)) return;
    attack(player, enemy1, 8, 18);
    if (enemy1.hp > 0) attack(enemy1, player, 4, 12);
  });

  btnSpecial.addEventListener("click", () => {
    if (!limitSpecial(btnSpecial, addLog)) return;
    attack(player, enemy2, 15, 25);
    if (enemy2.hp > 0) attack(enemy2, player, 5, 15);
  });

  btnRandom.addEventListener("click", () => {
    if (!limitRandom(btnRandom, addLog)) return;
    [player, enemy1, enemy2].forEach(p => {
      const delta = Math.floor(Math.random() * 40) - 20;
      p.changeHP(-delta, () => {
        const logText = `${p.name} ${delta >= 0 ? "відновив" : "втратив"} ${Math.abs(delta)} HP (${p.hp}/${p.maxHp})`;
        addLog(logText);
      });
    });
  });
});
