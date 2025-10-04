import React, { useState } from 'react';
import './Sell.css';

const API_BASE_URL = 'http://localhost:5500/clothes'; // Update if needed

function Sell() {
  const [item, setItem] = useState({
    title: '',
    description: '',
    size: '',
    price: '',
    category: '',
    seller: '',
    location: ''
  });

  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    setItem({ ...item, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(API_BASE_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(item)
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Error submitting item');
      }

      const newItem = await response.json();
      setMessage(`Item "${newItem.title}" listed successfully!`);
      setItem({
        title: '',
        description: '',
        size: '',
        price: '',
        category: '',
        seller: '',
        location: ''
      });
    } catch (error) {
      console.error(error);
      setMessage(error.message);
    }
  };

  return (
    <div className="sell-text">
      <form onSubmit={handleSubmit}>
        <input name="title" placeholder="Title" value={item.title} onChange={handleChange} required />

        <textarea name="description" placeholder="Description" value={item.description} onChange={handleChange} required />

        <input name="size" placeholder="Size (e.g. M)" value={item.size} onChange={handleChange} required />

        <input type="number" name="price" placeholder="Price" value={item.price} onChange={handleChange} required />

        <select name="category" value={item.category} onChange={handleChange} required>
          <option value="">-- Select category --</option>
          <option value="Shirts">Shirts</option>
          <option value="Sweaters">Sweaters</option>
          <option value="Jackets">Jackets</option>
          <option value="Jeans">Jeans</option>
          <option value="Dresses">Dresses</option>
          <option value="Shoes">Shoes</option>
          <option value="Other">Other</option>
        </select>

        <input name="seller" placeholder="Your name" value={item.seller} onChange={handleChange} required />

        <input name="location" placeholder="Location" value={item.location} onChange={handleChange} required />

        <button type="submit">List Item</button>
      </form>

      {message && <p>{message}</p>}
    </div>
  );
}

export default Sell;
