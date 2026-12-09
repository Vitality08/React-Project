import { statistici, top2 } from "../utilitare/statistici.js";

export default function Statistici({ feluri, config }) {
  if (feluri.length === 0) {
    return (
      <section className="panou">
        <h2>Statistici: gramaj</h2>
        <div className="grid-statistici">
          <div className="cutie-stat">
            <span>Minim</span>
            <strong>-</strong>
          </div>
          <div className="cutie-stat">
            <span>Maxim</span>
            <strong>-</strong>
          </div>
          <div className="cutie-stat">
            <span>Medie</span>
            <strong>-</strong>
          </div>
          <div className="cutie-stat">
            <span>Total</span>
            <strong>-</strong>
          </div>
        </div>
        <p className="text-secundar">Încarcă datele pentru a vedea statisticile.</p>
      </section>
    );
  }

  const gramaje = feluri.map((f) => f.gramaj);
  const { minim, maxim, medie, total } = statistici(...gramaje);
  const [primul, alDoilea] = top2(feluri, "gramaj");

  return (
    <section className="panou">
      <h2>Statistici: gramaj</h2>
      <div className="grid-statistici">
        <div className="cutie-stat">
          <span>Minim</span>
          <strong>{minim} g</strong>
        </div>
        <div className="cutie-stat">
          <span>Maxim</span>
          <strong>{maxim} g</strong>
        </div>
        <div className="cutie-stat">
          <span>Medie</span>
          <strong>{medie.toFixed(config.zecimaleMedie)} g</strong>
        </div>
        <div className="cutie-stat">
          <span>Total</span>
          <strong>{total} g</strong>
        </div>
      </div>

      <div className="top-lista">
        <p>Top 2 după gramaj (cele mai mici valori):</p>
        {primul && (
          <div>
            1. {primul.denumire} ({primul.gramaj} g)
          </div>
        )}
        {alDoilea && (
          <div>
            2. {alDoilea.denumire} ({alDoilea.gramaj} g)
          </div>
        )}
      </div>
    </section>
  );
}