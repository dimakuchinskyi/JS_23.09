class Cipher {
  constructor() { this.messages = []; }
  addMessage(msg) { this.messages.push(msg); }
  encodeAll(key) { this.messages = this.messages.map(m => this.shift(m, key)); }
  decodeAll(key) { this.messages = this.messages.map(m => this.shift(m, -key)); }
  shift(text, key) {
    return text.replace(/[а-яё]/gi, c => {
      const base = c <= 'Я' ? 1040 : 1072;
      return String.fromCharCode((c.charCodeAt(0) - base + key + 33) % 33 + base);
    });
  }
}

const cipher = new Cipher();
cipher.addMessage("Привіт!");
cipher.addMessage("Секретне повідомлення");
cipher.addMessage("JavaScript круто!");

console.log("До шифрування:", cipher.messages);
cipher.encodeAll(2);
console.log("Після шифрування:", cipher.messages);
cipher.decodeAll(2);
console.log("Після розшифрування:", cipher.messages);

cipher.encodeAll(5);
console.log("Ключ 5:", cipher.messages);
cipher.decodeAll(5);
console.log("Відновлено:", cipher.messages);