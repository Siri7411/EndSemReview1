import "./HeritageCard.css";

export default function HeritageCard({ monument }) {
  return (
    <div className="card">
      <img src={monument.image} alt={monument.name} />
      <h3>{monument.name}</h3>
      <p><b>Location:</b> {monument.location}</p>
      <p>{monument.description}</p>
    </div>
  );
}
