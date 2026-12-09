export default class Fel {
  constructor({ id, denumire, ingrediente, categorie, pret, gramaj }) {
    this.id = id;
    this.denumire = denumire;
    this.ingrediente = ingrediente;
    this.categorie = categorie;
    this.pret = pret;
    this.gramaj = gramaj;
  }

  pretFormatat() {
    return `${this.pret.toFixed(2)} lei`;
  }

  descriere() {
    return `${this.ingrediente} · ${this.gramaj} g`;
  }

  areCategoria(categorie) {
    return this.categorie === categorie;
  }
}