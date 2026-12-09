import { Mesaj } from "./Mesaj.js";

Mesaj.prototype.prescurtat = function () {
  const textComplet = this.text();
  // Textul din jurnal se afișează complet cu ora, iar mesajul se limitează la 40 de caractere
  if (this instanceof Error || this.cod !== undefined) {
    const prefix = `${this.text().split(": ")[0]}: `;
    const corp = this.mesaj.length > 40 ? this.mesaj.slice(0, 40) + "..." : this.mesaj;
    return prefix + corp;
  }
  const ora = textComplet.slice(0, 11);
  const corp = this.mesaj.length > 40 ? this.mesaj.slice(0, 40) + "..." : this.mesaj;
  return ora + corp;
};