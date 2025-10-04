import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { useCart } from "./CartContext";

function ClothingDetail() {
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const { addToCart, isInCart } = useCart();

  useEffect(() => {
    async function fetchItem() {
      try {
        const response = await fetch("http://localhost:5500/clothes");
        const data = await response.json();
        const foundItem = data.find((clothingItem) => clothingItem.id === parseInt(id));
        setItem(foundItem);
      } catch (error) {
        console.error("Error fetching item:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchItem();
  }, [id]);

  if (loading) return <p>Loading...</p>;
  if (!item) return <p>Item not found.</p>;

  return (
    <div className="clothing-detail">
      <img className="clothing-detail-image"
        src={`http://localhost:5500${item.imageUrl}`}
        alt={item.title}
      />
      <div className="clothing-detail-text">
        <div className="top-text">
          <h1>{item.title}</h1>
          <p>{item.description}</p>
        </div>
        <div className="bottom-text">
          <h3>Size: {item.size}</h3>
          <h3>Price: ${item.price}</h3>
          <button
            onClick={() => addToCart(item)}
            disabled={isInCart(item.id)}
          >
            {isInCart(item.id) ? "Already added to cart" : "Add to cart"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ClothingDetail;
