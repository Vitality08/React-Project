export default class Calculator {
  constructor(precizie = 2, maxCifre = 14) {
    this.precizie = precizie;
    this.maxCifre = maxCifre;
    this.operatori = ["+", "-", "×", "÷"];
  }

  formateazaNumar(valoare) {
    if (!Number.isFinite(valoare)) {
      throw new Error("Împărțirea la 0 nu este definită");
    }
    const factor = 10 ** this.precizie;
    const rotunjit = Math.round(valoare * factor) / factor;
    return String(rotunjit);
  }

  numarCifreCurent(ecran) {
    const parti = ecran.split(" ");
    const ultimul = parti[parti.length - 1];
    return ultimul.replace(/[^0-9]/g, "").length;
  }

  esteMesajEroare(ecran) {
    return ecran === "Împărțirea la 0 nu este definită";
  }

  adaugaCifra(ecran, cifra) {
    if (this.esteMesajEroare(ecran)) {
      return cifra;
    }
    if (this.numarCifreCurent(ecran) >= this.maxCifre) {
      return ecran;
    }
    const parti = ecran.split(" ");
    const ultimul = parti[parti.length - 1];

    if (ultimul === "0") {
      parti[parti.length - 1] = cifra;
      return parti.join(" ");
    }
    if (ultimul === "") {
      parti[parti.length - 1] = cifra;
      return parti.join(" ");
    }
    parti[parti.length - 1] = ultimul + cifra;
    return parti.join(" ");
  }

  adaugaPunct(ecran) {
    if (this.esteMesajEroare(ecran)) {
      return "0.";
    }
    const parti = ecran.split(" ");
    const ultimul = parti[parti.length - 1];

    if (ultimul.includes(".")) {
      return ecran;
    }
    if (ultimul === "") {
      parti[parti.length - 1] = "0.";
    } else {
      parti[parti.length - 1] = ultimul + ".";
    }
    return parti.join(" ");
  }

  adaugaOperator(ecran, op) {
    if (this.esteMesajEroare(ecran)) {
      return "0 " + op + " ";
    }
    const parti = ecran.trim().split(" ");

    // Dacă există deja un calcul complet (ex: "12 + 4"), îl calculăm întâi
    if (parti.length === 3 && parti[2] !== "") {
      const rezultat = this.calculeaza(ecran);
      return `${rezultat} ${op} `;
    }

    // Dacă ultimul element este deja un operator, îl înlocuim
    if (parti.length === 2 && this.operatori.includes(parti[1])) {
      return `${parti[0]} ${op} `;
    }

    return `${parti[0]} ${op} `;
  }

  stergeUltimul(ecran) {
    if (this.esteMesajEroare(ecran)) {
      return "0";
    }
    if (ecran.endsWith(" ")) {
      return ecran.slice(0, -3) || "0";
    }
    const nou = ecran.slice(0, -1);
    return nou === "" || nou === "-" ? "0" : nou;
  }

  curata() {
    return "0";
  }

  calculeaza(ecran) {
    if (this.esteMesajEroare(ecran)) {
      return "0";
    }
    const parti = ecran.trim().split(" ");
    if (parti.length < 3 || parti[2] === "") {
      return parti[0];
    }

    const a = parseFloat(parti[0]);
    const op = parti[1];
    const b = parseFloat(parti[2]);
    let rezultat = 0;

    switch (op) {
      case "+":
        rezultat = a + b;
        break;
      case "-":
        rezultat = a - b;
        break;
      case "×":
        rezultat = a * b;
        break;
      case "÷":
        if (b === 0) {
          throw new Error("Împărțirea la 0 nu este definită");
        }
        rezultat = a / b;
        break;
      default:
        return parti[0];
    }

    return this.formateazaNumar(rezultat);
  }

  laCub(ecran) {
    const valoare = parseFloat(this.calculeaza(ecran));
    return this.formateazaNumar(valoare ** 3);
  }

  adaugaTva(ecran) {
    const valoare = parseFloat(this.calculeaza(ecran));
    return this.formateazaNumar(valoare * 1.2);
  }
}