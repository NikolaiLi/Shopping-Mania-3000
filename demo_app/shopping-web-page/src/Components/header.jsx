import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import cartIcon from '../assets/cart4.svg';
import './Header.css';

import '../App.css';
const API_BASE_URL = 'http://localhost:5500'; // or your actual backend/server URL


function Header() {
    const [query, setQuery] = useState('');
    const navigate = useNavigate();

    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && query.trim()) {
            navigate(`/clothes?query=${encodeURIComponent(query.trim())}`);
            setQuery('');
        }
    };

    return (
        <header>
            <Link to="/">
                <img className="header-logo"
                    src={`${API_BASE_URL}/static/images/Shopping mania 2.0.png`}
                    alt="Shopping Mania Logo"
                />
            </Link>
            <nav className='menu-bar'>
                <Link to="/">Home</Link>
                <Link to="/clothes">Clothes</Link>
                <Link to="/sell" className='sell' style={{color: 'black'}}>Sell</Link>

                <input
                    type="search"
                    placeholder="Search..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onKeyDown={handleKeyDown}
                    className="search-bar border p-2 mr-2 rounded"
                />

                <Link className='shopping-cart' to="/cart">
                    <img src={cartIcon} alt="Cart" />
                </Link>
            </nav>
        </header>
    );
}

export default Header;
