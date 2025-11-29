import React, { useState } from "react";

const Home = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const heritageSites = [
    {
      name: "Taj Mahal",
      image: "https://upload.wikimedia.org/wikipedia/commons/d/da/Taj-Mahal.jpg",
      location: "Agra, Uttar Pradesh",
      info: "A UNESCO World Heritage Site and symbol of love built by Shah Jahan.",
      view360: "https://www.airpano.com/360photo/taj-mahal-india/",
      article: "https://drive.google.com/file/d/1PMbrQTfBx58q5r_Rqu8xvmAilLJ5HKbx/view?usp=sharing"
    },
    {
      name: "Swaminarayan Akshardham",
      image: "https://akshardham.com/gujarat/wp-content/uploads/2025/09/banner-explore-mandir-intro_AZF0776-1920x700.jpg",
      location: "Delhi",
      info: " A large Hindu temple complex dedicated to Lord Swaminarayan and showcasing Indian culture and spirituality.",
      view360: "https://www.airpano.com/360photo/india/?startscene=3&ath=127.979&atv=2.922&fov=81.00",
      article: "https://drive.google.com/file/d/1FhFrAds7LrGE6bDAiopim0Fegam_JoCx/view?usp=sharing"
    },
    {
      name: "Lotus Temple",
      image: "https://media.istockphoto.com/id/1025309296/photo/lotus-temple.jpg?s=612x612&w=0&k=20&c=XFu6NsatUggUUcQXcjX8qyXtCfjbvcDtdFEXo-3KWys=",
      location: "Delhi",
      info: " It is a Baháʼí House of Worship famous for its flower-like design made of 27 white marble.",
      view360: "https://www.airpano.com/360photo/india/?startscene=7&ath=-555.205&atv=21.535&fov=84.06",
      article: "https://drive.google.com/file/d/1Zg-ITyow5ilYmXiw0nvmYN8IP5NwLwQc/view?usp=sharing"
    },
    {
      name: "Hawa Mahal",
      image:
        "https://upload.wikimedia.org/wikipedia/commons/thumb/3/37/Hawa_Mahal_2011.jpg/1044px-Hawa_Mahal_2011.jpg?20110116201159",
      location: "Jaipur",
      info: "Palace of Winds, is a five-story pink sandstone building It is known for its unique, pyramidal honeycomb-like facade with 953 small windows called jharokhas.",
      view360: "https://www.airpano.com/360photo/india/?startscene=12&ath=-14.320&atv=19.750&fov=65.00",
      article: "https://drive.google.com/file/d/1v3oifRlnSGiZWo6Edo5Zek761lzh6b-m/view?usp=sharing"
    },
  ];

  const filteredSites = heritageSites.filter((site) =>
    site.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div style={{ backgroundColor: "#111", minHeight: "100vh", color: "white" }}>
      <h1 style={{ textAlign: "center", padding: "40px", fontSize: "32px" }}>
        Explore Indian Heritage
      </h1>

      

      {/* Cards */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "25px",
          flexWrap: "wrap",
          paddingBottom: "50px",
        }}
      >
        {filteredSites.map((site) => (
          <div
            key={site.name}
            style={{
              backgroundColor: "#1b1b1b",
              padding: "15px",
              width: "290px",
              borderRadius: "15px",
              textAlign: "center",
              boxShadow: "0 4px 10px rgba(0,0,0,0.5)",
            }}
          >
            {/* CLICK IMAGE -> 360° VIEW */}
            <a
              href={site.view360}
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src={site.image}
                alt={site.name}
                style={{
                  width: "100%",
                  height: "200px",
                  objectFit: "cover",
                  borderRadius: "10px",
                  cursor: "pointer",
                }}
              />
            </a>

            {/* Info */}
            <h3 style={{ color: "#7ba4ff", marginTop: "15px" }}>{site.name}</h3>
            <p style={{ color: "#ccc", fontSize: "14px" }}>{site.location}</p>
            <p style={{ color: "#aaa", fontSize: "13px" }}>{site.info}</p>

            {/* ARTICLE BUTTON ONLY */}
            <a
              href={site.article}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-block",
                marginTop: "10px",
                padding: "8px 12px",
                backgroundColor: "#3f64ff",
                borderRadius: "8px",
                color: "white",
                textDecoration: "none",
                fontSize: "14px",
              }}
            >
              Read Article
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
