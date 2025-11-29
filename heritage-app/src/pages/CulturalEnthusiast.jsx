import React from "react";

function CulturalEnthusiast() {
  const highlights = [
    {
      name: "Khajuraho Temples",
      image:
        "https://civilsocietyonline.com//static/media/static/2024/03/29/TRAVEL_1.jpg",
      info: "Famous for intricate carvings and ancient architectural beauty in Madhya Pradesh.",
      
    },
    {
      name: "Ajanta & Ellora Caves",
      image:
        "https://www.onacheaptrip.com/wp-content/uploads/Kailasa-Temple-at-Ellora-Caves-Aurangabad.jpg",
      info: "Rock-cut Buddhist, Hindu, and Jain monuments showcasing ancient Indian artistry.",
    },
    {
      name: "Sanchi Stupa",
      image:
        "https://cdn.britannica.com/36/155836-050-89E7AA9E/Great-Stupa-Sanchi-India.jpg",
      info: "One of the oldest stone structures in India, symbolizing Buddhist heritage.",
    },
  ];

  return (
    <div className="page">
      <h2>Cultural Enthusiast</h2>
      <p>
        Explore heritage sites, take virtual tours, and join discussions with
        fellow culture lovers.
      </p>

      <h3 style={{ marginTop: "30px" }}>🌍 Featured Heritage Highlights</h3>
      <div className="card-container">
        {highlights.map((item, index) => (
          <div key={index} className="card">
            <img src={item.image} alt={item.name} />
            <h3>{item.name}</h3>
            <p>{item.info}</p>
            <a
              href={`https://www.google.com/search?q=${item.name}+virtual+tour`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn"
            >
              🎥 Virtual Tour
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CulturalEnthusiast;
