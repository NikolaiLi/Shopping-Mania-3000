import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

const API_BASE_URL = "http://localhost:5500/clothes";

function useQuery() {
  return new URLSearchParams(useLocation().search);
}

function ClothingList() {
  const [clothes, setClothes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedPriceRange, setSelectedPriceRange] = useState("");

  const query = useQuery().get("query");

  useEffect(() => {
    async function fetchClothes() {
      setLoading(true);
      try {
        let url = API_BASE_URL;
        if (query) {
          url = `${API_BASE_URL}/search?query=${encodeURIComponent(query)}`;
        }

        const response = await fetch(url);
        const data = await response.json();
        setClothes(data);
      } catch (error) {
        console.error("Error fetching clothes:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchClothes();
  }, [query]);

  useEffect(() => {
    async function fetchCategories() {
      try {
        const response = await fetch("http://localhost:5500/categories");
        const data = await response.json();
        setCategories(data);
      } catch (error) {
        console.error("Error fetching categories:", error);
      }
    }

    fetchCategories();
  }, []);

  const filteredClothes = clothes.filter(item => {
    const matchesCategory = selectedCategory ? item.category === selectedCategory : true;
    const matchesSize = selectedSize ? item.size === selectedSize : true;

    let matchesPrice = true;
    if (selectedPriceRange) {
      const [min, max] = selectedPriceRange.split("-").map(Number);
      matchesPrice = item.price >= min && item.price <= max;
    }

    return matchesCategory && matchesSize && matchesPrice;
  });

  if (loading) return <p>Loading clothes...</p>;
  

  return (
    <div>
      /* Filter Drop Down */
      <div className="filter-clothes">
        <div className="filter-box">
          <p className="filter-title">Filter Clothing:</p>

          {/* Category Filter */}
          <div className="filter-group">
            <label htmlFor="category">Category</label>
            <select
              id="category"
              onChange={(e) => setSelectedCategory(e.target.value)}
              value={selectedCategory}
            >
              <option value="">All Categories</option>
              {categories.map((cat, index) => (
                <option key={index} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          {/* Size Filter */}
          <div className="filter-group">
            <label htmlFor="size">Size</label>
            <select
              id="size"
              onChange={(e) => setSelectedSize(e.target.value)}
              value={selectedSize}
            >
              <option value="">All Sizes</option>
              {["XS", "S", "M", "L", "XL"].map((size) => (
                <option key={size} value={size}>{size}</option>
              ))}
            </select>
          </div>

          {/* Price Filter */}
          <div className="filter-group">
            <label htmlFor="price">Price</label>
            <select
              id="price"
              onChange={(e) => setSelectedPriceRange(e.target.value)}
              value={selectedPriceRange}
            >
              <option value="">All Prices</option>
              <option value="0-20">$0 - $20</option>
              <option value="21-40">$21 - $40</option>
              <option value="41-100">$41 - $100</option>
            </select>
          </div>

          {/* Clear Filters Button */}
          <div className="filter-group-button">
            <button onClick={() => {
              setSelectedCategory("");
              setSelectedSize("");
              setSelectedPriceRange("");
            }}>
              Clear Filters
            </button>
          </div>
        </div>
      </div>

      <div className="clothes-display">
        {filteredClothes.length === 0 ? (
          <p>No clothes found.</p>
        ) : (
          filteredClothes.map((item) => (
            <Link
              to={`/clothes/${item.id}`}
              key={item.id}
              className="clothing-item"
            >
              <div>
                <img
                  src={`http://localhost:5500${item.imageUrl}`}
                  style={{ width: "80%", height: "auto" }}
                />
              </div>
              <p>
                {item.title} - ${item.price} ({item.size})
              </p>
            </Link>
          ))
        )}
      </div>
    </div>
  );
}

export default ClothingList;