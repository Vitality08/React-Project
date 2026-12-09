import { useState } from "react";

export default function ListaMea() {
  const [notite, setNotite] = useState([]);
  const [textNou, setTextNou] = useState("");
  const [prioritate, setPrioritate] = useState("Normală");
  const [eroareInput, setEroareInput] = useState("");

  function gestiuneAdaugare(e) {
    e.preventDefault();
    if (textNou.trim() === "") {
      setEroareInput("Scrie ceva mai întâi.");
      return;
    }

    const notitaNoua = {
      id: Date.now(),
      text: textNou.trim(),
      prioritate,
      finalizata: false,
    };

    setNotite([...notite, notitaNoua]);
    setTextNou("");
    setEroareInput("");
  }

  function comutaFinalizata(id) {
    setNotite(
      notite.map((n) =>
        n.id === id ? { ...n, finalizata: !n.finalizata } : n
      )
    );
  }

  function stergeNotita(id) {
    setNotite(notite.filter((n) => n.id !== id));
  }

  function stergeFinalizatele() {
    setNotite(notite.filter((n) => !n.finalizata));
  }

  const numarFinalizate = notite.filter((n) => n.finalizata).length;

  return (
    <section className="panou">
      <h2>Comenzi la masă</h2>
      <form className="form-notite" onSubmit={gestiuneAdaugare}>
        <input
          type="text"
          placeholder="Scrie o notiță..."
          maxLength={40}
          value={textNou}
          onChange={(e) => setTextNou(e.target.value)}
        />
        <select
          value={prioritate}
          onChange={(e) => setPrioritate(e.target.value)}
        >
          <option value="Normală">Normală</option>
          <option value="Urgentă">Urgentă</option>
        </select>
        <button type="submit" className="btn-primar">
          Adaugă
        </button>
      </form>

      <div className="sub-input-notite">
        <span className="eroare-text">{eroareInput}</span>
        <span className="contor-caractere">{textNou.length} / 40 caractere</span>
      </div>

      {notite.length === 0 ? (
        <p className="text-secundar">Lista este goală.</p>
      ) : (
        <>
          <ul className="lista-notite">
            {notite.map((n) => (
              <li
                key={n.id}
                className={`item-notita ${
                  n.prioritate === "Urgentă" ? "urgenta" : ""
                }`}
              >
                <div className="notita-stanga" onClick={() => comutaFinalizata(n.id)}>
                  <span className={`bifa ${n.finalizata ? "bifata" : ""}`}>
                    {n.finalizata ? "✓" : ""}
                  </span>
                  <span className={n.finalizata ? "text-taiat" : ""}>
                    {n.text}
                  </span>
                </div>
                <div className="notita-dreapta">
                  {n.prioritate === "Urgentă" && (
                    <span className="eticheta-urgenta">Urgentă</span>
                  )}
                  <button
                    className="btn-sterge"
                    onClick={() => stergeNotita(n.id)}
                  >
                    Șterge
                  </button>
                </div>
              </li>
            ))}
          </ul>

          <div className="subsol-notite">
            <span>
              Finalizate: {numarFinalizate} din {notite.length}
            </span>
            <button
              className="btn-sterge-finalizate"
              onClick={stergeFinalizatele}
            >
              Șterge finalizatele
            </button>
          </div>
        </>
      )}
    </section>
  );
}