import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../../hooks/useCart.js';
import SearchBar from '../SearchBar/SearchBar.jsx';
import './Navbar.css';

export default function Navbar() {
  const { cartCount } = useCart();
  const navigate = useNavigate();

  const handleSearch = (query) => {
    navigate(`/?search=${encodeURIComponent(query)}`);
  };

  return (
    <nav className="navbar">
      <div className="navbar__inner">
        <Link to="/" className="navbar__logo">
          <span className="navbar__logo-text">amazon</span>
          <span className="navbar__logo-tld">.clone</span>
        </Link>

        <div className="navbar__search">
          <SearchBar onSearch={handleSearch} />
        </div>

        <div className="navbar__actions">
          <Link to="/cart" className="navbar__cart">
            <span className="navbar__cart-icon">🛒</span>
            {cartCount > 0 && (
              <span className="navbar__cart-badge">{cartCount}</span>
            )}
            <span className="navbar__cart-label">Cart</span>
          </Link>
        </div>
      </div>
    </nav>
  );
}
