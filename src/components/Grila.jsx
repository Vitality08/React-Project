import CardFel from "./CardFel.jsx";

export default function Grila({ feluri }) {
  if (feluri.length === 0) {
    return (
      <div className="grila-goala">
        Nu există feluri de afișat. Apasă „Încarcă felurile”.
      </div>
    );
  }

  return (
    <section className="grila-carduri">
      {feluri.map((fel) => (
        <CardFel key={fel.id} fel={fel} />
      ))}
    </section>
  );
}