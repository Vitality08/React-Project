import { useState } from "react";
import { CONFIG_IMPLICIT } from "./utilitare/config.js";
import { creeazaFel } from "./modele/FelPicant.js";
import { Mesaj, MesajEroare } from "./modele/Mesaj.js";
import { incarcaJson, incarcaVremea } from "./servicii/api.js";
import Antet from "./components/Antet.jsx";
import Grila from "./components/Grila.jsx";
import Statistici from "./components/Statistici.jsx";
import PanouCalculator from "./components/PanouCalculator.jsx";
import ListaMea from "./components/ListaMea.jsx";
import Jurnal from "./components/Jurnal.jsx";

export default function App() {
  const configuratie = { ...CONFIG_IMPLICIT, zecimaleMedie: 2, maxJurnal: 8 };

  const dateStudent = {
    nume: "Vitalie Tataru",
    grupa: 2,
    varianta: 12,
  };

  const [feluri, setFeluri] = useState([]);
  const [seIncarca, setSeIncarca] = useState(false);
  const [mesajStatus, setMesajStatus] = useState("");
  const [eroareIncarcare, setEroareIncarcare] = useState("");
  const [categorieSelectata, setCategorieSelectata] = useState("Toate");
  const [sortare, setSortare] = useState("");
  const [vreme, setVreme] = useState(null);
  const [eroareVreme, setEroareVreme] = useState(false);
  const [jurnal, setJurnal] = useState(() => [
    new Mesaj("Aplicația a pornit"),
  ]);

  function adaugaInJurnal(intrare) {
    setJurnal((prev) => [intrare, ...prev]);
  }

  async function incarcaFelurile() {
    setSeIncarca(true);
    setEroareIncarcare("");
    try {
      const date = await incarcaJson("date/feluri.json");
      const obiecte = date.map((el) => creeazaFel(el));
      setFeluri(obiecte);
      setMesajStatus(`Au fost încărcate ${obiecte.length} feluri din date/feluri.json.`);
      adaugaInJurnal(
        new Mesaj(`Au fost încărcate ${obiecte.length} feluri din feluri.json`)
      );
    } catch (err) {
      setFeluri([]);
      setMesajStatus("");
      setEroareIncarcare(`Datele nu au putut fi încărcate. ${err.message}.`);
      adaugaInJurnal(new MesajEroare(err.message, 404));
    } finally {
      setSeIncarca(false);
    }
  }

  async function testeazaEroarea() {
    setEroareIncarcare("");
    setMesajStatus("");
    adaugaInJurnal(new Mesaj("S-a cerut fișierul date/feluri-vechi.json"));
    try {
      await incarcaJson("date/feluri-vechi.json");
    } catch (err) {
      setFeluri([]);
      setEroareIncarcare(`Datele nu au putut fi încărcate. ${err.message}.`);
      adaugaInJurnal(
        new MesajEroare("date/feluri-vechi.json nu a fost găsit", 404)
      );
    }
  }

  async function actualizeazaVremea() {
    try {
      setEroareVreme(false);
      const dateVreme = await incarcaVremea(48.16, 28.3);
      setVreme(dateVreme);
      adaugaInJurnal(new Mesaj("Vremea în Soroca a fost actualizată"));
    } catch {
      setEroareVreme(true);
      adaugaInJurnal(
        new MesajEroare("Nu s-au putut prelua datele meteo", 500)
      );
    }
  }

  function schimbaCategoria(cat) {
    setCategorieSelectata(cat);
    adaugaInJurnal(new Mesaj(`Filtrul „${cat}” a fost aplicat`));
  }

  // Filtrare și sortare pe copii ale listei
  const feluriFiltrate =
    categorieSelectata === "Toate"
      ? [...feluri]
      : feluri.filter((f) => f.areCategoria(categorieSelectata));

  if (sortare === "pret-cresc") {
    feluriFiltrate.sort((a, b) => a.pret - b.pret);
  } else if (sortare === "pret-desc") {
    feluriFiltrate.sort((a, b) => b.pret - a.pret);
  } else if (sortare === "gramaj-desc") {
    feluriFiltrate.sort((a, b) => b.gramaj - a.gramaj);
  }

  const categorii = ["Toate", "Sushi", "Wok", "Supe"];

  return (
    <div className="container">
      <Antet
        titlu="Restaurantul Bambus"
        student={dateStudent}
        vreme={vreme}
        eroareVreme={eroareVreme}
        onActualizeazaVremea={actualizeazaVremea}
      />

      <div className="bara-controale">
        <div className="grup-butoane">
          <button
            className="btn-primar"
            onClick={incarcaFelurile}
            disabled={seIncarca}
          >
            {seIncarca ? "Se încarcă..." : "Încarcă felurile"}
          </button>
          <button className="btn-eroare" onClick={testeazaEroarea}>
            Testează eroarea
          </button>
        </div>

        <div className="separator" />

        <div className="grup-butoane">
          {categorii.map((cat) => (
            <button
              key={cat}
              className={`btn-filtru ${
                categorieSelectata === cat ? "activ" : ""
              }`}
              onClick={() => schimbaCategoria(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="separator" />

        <div className="grup-butoane">
          <span className="eticheta-sortare">Sortează:</span>
          <button
            className={`btn-sort ${sortare === "pret-cresc" ? "activ" : ""}`}
            onClick={() => setSortare("pret-cresc")}
          >
            Preț ↑
          </button>
          <button
            className={`btn-sort ${sortare === "pret-desc" ? "activ" : ""}`}
            onClick={() => setSortare("pret-desc")}
          >
            Preț ↓
          </button>
          <button
            className={`btn-sort ${sortare === "gramaj-desc" ? "activ" : ""}`}
            onClick={() => setSortare("gramaj-desc")}
          >
            Gramaj ↓
          </button>
        </div>
      </div>

      {mesajStatus && <p className="mesaj-succes">{mesajStatus}</p>}
      {eroareIncarcare && (
        <div className="caseta-eroare">{eroareIncarcare}</div>
      )}

      <Grila feluri={feluriFiltrate} />

      <div className="zona-panouri">
        <Statistici feluri={feluriFiltrate} config={configuratie} />
        <PanouCalculator />
        <ListaMea />
      </div>

      <Jurnal inregistrari={jurnal} maxJurnal={configuratie.maxJurnal} />
    </div>
  );
}