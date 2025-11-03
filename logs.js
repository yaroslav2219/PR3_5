export function logs(attacker, defender, damage, hp) {
  const templates = [
    "{attacker} ударив {defender} і наніс {damage} шкоди! Залишилось {hp} HP.",
    "{attacker} потрапив по {defender}! Втрата {damage}, лишилось {hp} життя.",
    "{defender} отримав {damage} шкоди від {attacker}. HP тепер: {hp}.",
    "{attacker} атакував {defender}, завдавши {damage} пошкоджень. HP залишок: {hp}.",
    "{defender} ледве встояв після удару {attacker}, лишилось {hp} HP.",
    "{attacker} використав суперудар по {defender}: -{damage} HP! Залишок {hp}.",
    "{defender} пропустив потужну атаку від {attacker} ({damage} шкоди)! HP: {hp}.",
    "{attacker} атакує! {defender} втратив {damage}, у нього тепер {hp} HP.",
    "Блискавичний удар! {attacker} зменшив HP {defender} до {hp}.",
    "{defender} отримав {damage} одиниць шкоди. {attacker} святкує!"
  ];

  const i = Math.floor(Math.random() * templates.length);
  return templates[i]
    .replace("{attacker}", attacker)
    .replace("{defender}", defender)
    .replace("{damage}", damage)
    .replace("{hp}", hp);
}
