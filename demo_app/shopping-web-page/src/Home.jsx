import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Home() {
  const [featured, setFeatured] = useState([]);

  useEffect(() => {
    async function fetchFeatured() {
      try {
        const res = await fetch("http://localhost:5500/clothes");
        const data = await res.json();
        const top3 = data.slice(0, 3); // You can customize this logic
        setFeatured(top3);
      } catch (err) {
        console.error("Failed to fetch featured items", err);
      }
    }

    fetchFeatured();
  }, []);

  return (
    <div className="homepage" style={{ padding: "2rem" }}>
      <h1>Welcome to Shopping Mania 3000</h1>
      <p>Style meets comfort. Discover your new favorite outfit today.</p>

      <Link to="/clothes">
        <button style={{ padding: "1rem 2rem", margin: "2rem 0", fontSize: "1.2rem" }}>
          Shop All Clothes
        </button>
      </Link>

      <h2>Featured Items</h2>
      <div className="clothes-display">
        {featured.map((item) => (
          <Link
            to={`/clothes/${item.id}`}
            key={item.id}
            className="clothing-item"
            style={{ textDecoration: "none", color: "inherit" }}
          >
            <img
              src={`http://localhost:5500${item.imageUrl}`}
              style={{ width: "80%", height: "auto" }}
              alt={item.title}
            />
            <p>{item.title} - ${item.price} ({item.size})</p>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Home;
