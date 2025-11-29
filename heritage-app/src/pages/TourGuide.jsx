import React, { useState } from "react";

function TourGuide() {
  const [place, setPlace] = useState("");
  const [details, setDetails] = useState("");
  const [link, setLink] = useState("");
  const [image, setImage] = useState("");
  const [tours, setTours] = useState([]);

  const handleAddTour = (e) => {
    e.preventDefault();

    if (place.trim() === "" || details.trim() === "") {
      alert("Please fill in all fields!");
      return;
    }

    const newTour = { place, details, link, image };
    setTours([...tours, newTour]);
    setPlace("");
    setDetails("");
    setLink("");
    setImage("");
  };

  const handleDeleteTour = (index) => {
    const updatedTours = tours.filter((_, i) => i !== index);
    setTours(updatedTours);
  };

  // Embed preview (YouTube / Maps)
  const renderPreview = (url) => {
    if (!url) return null;

    if (url.includes("youtube.com/watch?v=")) {
      const embedUrl = url.replace("watch?v=", "embed/");
      return (
        <iframe
          width="100%"
          height="250"
          src={embedUrl}
          title="YouTube Video"
          frameBorder="0"
          allowFullScreen
          style={{ borderRadius: "10px", marginTop: "10px" }}
        ></iframe>
      );
    }

    if (url.includes("google.com/maps")) {
      return (
        <iframe
          src={url}
          width="100%"
          height="250"
          style={{ border: 0, borderRadius: "10px", marginTop: "10px" }}
          allowFullScreen
          loading="lazy"
          title="Google Map"
        ></iframe>
      );
    }

    return (
      <p>
        <a href={url} target="_blank" rel="noreferrer" style={{ color: "#9dc6ff" }}>
          Visit Virtual Tour →
        </a>
      </p>
    );
  };

  return (
    <div className="page">
      <h2>Tour Guide</h2>
      <p>Provide insights and detailed information during virtual tours.</p>

      <div style={{ marginTop: "40px", textAlign: "left", maxWidth: "600px", margin: "auto" }}>
        <h3>🗺️ Add a Virtual Tour Stop</h3>
        <form onSubmit={handleAddTour}>
          <label htmlFor="place">Place Name:</label>
          <input
            id="place"
            type="text"
            value={place}
            onChange={(e) => setPlace(e.target.value)}
            placeholder="Enter place name..."
          />

          <label htmlFor="details">Description:</label>
          <textarea
            id="details"
            rows="4"
            value={details}
            onChange={(e) => setDetails(e.target.value)}
            placeholder="Enter tour details..."
          ></textarea>

          <label htmlFor="image">Optional Image Link:</label>
          <input
            id="image"
            type="text"
            value={image}
            onChange={(e) => setImage(e.target.value)}
            placeholder="https://image-url.com/pic.jpg"
          />

          <label htmlFor="link">Optional Link (YouTube / Maps / Website):</label>
          <input
            id="link"
            type="text"
            value={link}
            onChange={(e) => setLink(e.target.value)}
            placeholder="https://example.com"
          />

          <button className="btn" type="submit">
            Add Tour
          </button>
        </form>
      </div>

      <div style={{ marginTop: "50px" }}>
        <h3>📍 Added Tour Spots</h3>
        {tours.length === 0 ? (
          <p>No tours added yet.</p>
        ) : (
          <div className="card-container">
            {tours.map((tour, index) => (
              <div key={index} className="card" style={{ transition: "0.3s", padding: "15px" }}>
                {tour.image && (
                  <img
                    src={tour.image}
                    alt={tour.place}
                    style={{ width: "100%", borderRadius: "10px", marginBottom: "10px" }}
                  />
                )}
                <h3>{tour.place}</h3>
                <p>{tour.details}</p>
                {renderPreview(tour.link)}

                <button
                  onClick={() => handleDeleteTour(index)}
                  style={{
                    backgroundColor: "#ff4d4d",
                    color: "white",
                    border: "none",
                    padding: "8px 15px",
                    borderRadius: "8px",
                    marginTop: "10px",
                    cursor: "pointer",
                  }}
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default TourGuide;
