export default function Antet({
  titlu,
  student: { nume, grupa, varianta },
  vreme,
  eroareVreme,
  onActualizeazaVremea,
}) {
  return (
    <header className="antet">
      <div>
        <h1>{titlu}</h1>
        <p className="subtitlu">
          Realizat de {nume} · Grupa {grupa} · Varianta {varianta}
        </p>
      </div>

      <div className="caseta-vreme">
        <div className="vreme-oras">Vremea acum în Soroca</div>
        {eroareVreme ? (
          <div className="vreme-eroare">Vremea nu este disponibilă</div>
        ) : vreme ? (
          <div className="vreme-valori">
            <strong>{vreme.temperatura} °C</strong> · vânt {vreme.vant} km/h
          </div>
        ) : (
          <>
            <div className="vreme-valori">
              <strong>--</strong>
            </div>
            <div className="vreme-indemn">Apasă butonul pentru date</div>
          </>
        )}
        <button className="btn-vreme" onClick={onActualizeazaVremea}>
          Actualizează vremea
        </button>
      </div>
    </header>
  );
}