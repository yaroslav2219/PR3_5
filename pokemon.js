export class Pokemon {
  constructor({ name, hp, maxHp, barSelector, textSelector, spriteSelector }) {
    this.name = name;
    this.hp = hp;
    this.maxHp = maxHp;
    this.bar = document.querySelector(barSelector);
    this.text = document.querySelector(textSelector);
    this.sprite = document.querySelector(spriteSelector);
    this.update();
  }

  update() {
    const percent = (this.hp / this.maxHp) * 100;
    this.bar.style.width = percent + "%";
    this.text.textContent = `${this.hp} / ${this.maxHp}`;
    this.bar.classList.remove("low", "critical");
    if (percent <= 25) this.bar.classList.add("critical");
    else if (percent <= 50) this.bar.classList.add("low");
  }

  changeHP(amount, callback) {
    this.hp -= amount;
    if (this.hp < 0) this.hp = 0;
    if (this.hp > this.maxHp) this.hp = this.maxHp;
    this.update();
    if (callback) callback(this);
  }
}
