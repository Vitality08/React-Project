import Fel from "./Fel.js";

export default class FelPicant extends Fel {
  constructor(date) {
    super(date);
    this.nivel = date.nivel;
  }

  descriere() {
    return `${super.descriere()} · picant, nivel de iuțeală ${this.nivel}`;
  }
}

export function creeazaFel(date) {
  if (date.picant) {
    return new FelPicant(date);
  }
  return new Fel(date);
}