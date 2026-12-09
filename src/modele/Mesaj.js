function formateazaOra(data) {
  const ore = String(data.getHours()).padStart(2, "0");
  const minute = String(data.getMinutes()).padStart(2, "0");
  const secunde = String(data.getSeconds()).padStart(2, "0");
  return `[${ore}:${minute}:${secunde}]`;
}

export function Mesaj(mesaj) {
  this.mesaj = mesaj;
  this.dataCrearii = new Date();
}

Mesaj.prototype.text = function () {
  return `${formateazaOra(this.dataCrearii)} ${this.mesaj}`;
};

export function MesajEroare(mesaj, cod) {
  Mesaj.call(this, mesaj);
  this.cod = cod;
}

MesajEroare.prototype = Object.create(Mesaj.prototype);
MesajEroare.prototype.constructor = MesajEroare;

MesajEroare.prototype.text = function () {
  return `${formateazaOra(this.dataCrearii)} EROARE ${this.cod}: ${this.mesaj}`;
};