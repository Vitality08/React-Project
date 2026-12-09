import { useState } from "react";
import Calculator from "../modele/Calculator.js";

const calc = new Calculator(2, 14);

export default function PanouCalculator() {
  const [ecran, setEcran] = useState("0");
  const [istoricCalcul, setIstoricCalcul] = useState("");
  const [esteEroare, setEsteEroare] = useState(false);

  function apasaCifra(c) {
    setEsteEroare(false);
    setEcran((prev) => calc.adaugaCifra(prev, c));
  }

  function apasaPunct() {
    setEsteEroare(false);
    setEcran((prev) => calc.adaugaPunct(prev));
  }

  function apasaOperator(op) {
    try {
      setEsteEroare(false);
      setEcran((prev) => calc.adaugaOperator(prev, op));
    } catch (err) {
      setEsteEroare(true);
      setEcran(err.message);
    }
  }

  function apasaEgal() {
    try {
      const expresie = ecran.trim();
      const rezultat = calc.calculeaza(ecran);
      if (expresie.includes(" ")) {
        setIstoricCalcul(`${expresie} =`);
      }
      setEsteEroare(false);
      setEcran(rezultat);
    } catch (err) {
      setIstoricCalcul(`${ecran.trim()} =`);
      setEsteEroare(true);
      setEcran(err.message);
    }
  }

  function apasaCub() {
    try {
      const baza = ecran.trim();
      const rezultat = calc.laCub(ecran);
      setIstoricCalcul(`${baza}³ =`);
      setEsteEroare(false);
      setEcran(rezultat);
    } catch (err) {
      setEsteEroare(true);
      setEcran(err.message);
    }
  }

  function apasaTva() {
    try {
      const baza = ecran.trim();
      const rezultat = calc.adaugaTva(ecran);
      setIstoricCalcul(`${baza} + TVA =`);
      setEsteEroare(false);
      setEcran(rezultat);
    } catch (err) {
      setEsteEroare(true);
      setEcran(err.message);
    }
  }

  function apasaCurata() {
    setEsteEroare(false);
    setIstoricCalcul("");
    setEcran(calc.curata());
  }

  function apasaSterge() {
    setEsteEroare(false);
    setEcran((prev) => calc.stergeUltimul(prev));
  }

  return (
    <section className="panou">
      <h2>Calculator</h2>
      <div className="ecran-calc">
        <div className="istoric-calc">{istoricCalcul || "\u00A0"}</div>
        <div className={`valoare-calc ${esteEroare ? "eroare-calc" : ""}`}>
          {ecran}
        </div>
      </div>

      <div className="taste-calc">
        <button className="tasta-speciala" onClick={apasaCurata}>C</button>
        <button className="tasta-speciala" onClick={apasaSterge}>←</button>
        <button className="tasta-speciala" onClick={apasaCub}>x³</button>
        <button className="tasta-op" onClick={() => apasaOperator("÷")}>÷</button>

        <button onClick={() => apasaCifra("7")}>7</button>
        <button onClick={() => apasaCifra("8")}>8</button>
        <button onClick={() => apasaCifra("9")}>9</button>
        <button className="tasta-op" onClick={() => apasaOperator("×")}>×</button>

        <button onClick={() => apasaCifra("4")}>4</button>
        <button onClick={() => apasaCifra("5")}>5</button>
        <button onClick={() => apasaCifra("6")}>6</button>
        <button className="tasta-op" onClick={() => apasaOperator("-")}>−</button>

        <button onClick={() => apasaCifra("1")}>1</button>
        <button onClick={() => apasaCifra("2")}>2</button>
        <button onClick={() => apasaCifra("3")}>3</button>
        <button className="tasta-op" onClick={() => apasaOperator("+")}>+</button>

        <button className="tasta-speciala" onClick={apasaTva}>+TVA</button>
        <button onClick={() => apasaCifra("0")}>0</button>
        <button onClick={apasaPunct}>.</button>
        <button className="tasta-egal" onClick={apasaEgal}>=</button>
      </div>
    </section>
  );
}