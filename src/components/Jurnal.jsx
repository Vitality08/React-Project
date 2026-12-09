import { MesajEroare } from "../modele/Mesaj.js";

export default function Jurnal({ inregistrari, maxJurnal }) {
  const vizibile = inregistrari.slice(0, maxJurnal);

  return (
    <section className="panou panou-jurnal">
      <h2>Jurnalul aplicației (ultimele {maxJurnal})</h2>
      <ul className="lista-jurnal">
        {vizibile.map((item, index) => {
          const esteEroare = item instanceof MesajEroare;
          return (
            <li
              key={index}
              className={`rand-jurnal ${esteEroare ? "jurnal-eroare" : ""}`}
            >
              {item.prescurtat()}
            </li>
          );
        })}
      </ul>
    </section>
  );
}