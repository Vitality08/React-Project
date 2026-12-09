import FelPicant from "../modele/FelPicant.js";

export default function CardFel({ fel }) {
  const estePicant = fel instanceof FelPicant;

  return (
    <article className={`card-fel ${estePicant ? "card-picant" : ""}`}>
      <div className="card-sus">
        <span className="categorie">{fel.categorie.toUpperCase()}</span>
        {estePicant && <span className="eticheta-picant">picant</span>}
      </div>
      <h3>{fel.denumire}</h3>
      <p className="descriere">{fel.descriere()}</p>
      <div className="pret">{fel.pretFormatat()}</div>
    </article>
  );
}