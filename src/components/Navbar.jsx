import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ChevronDown, Menu, Search, ShoppingBag, UserRound, X } from 'lucide-react';
import { CATEGORIES, categoryPath } from '../data/catalog';
import { useCart } from '../context/useCart';

export default function Navbar() {
  const { totalItems, setDrawerOpen } = useCart();
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openCategory, setOpenCategory] = useState(null);
  const [searchText, setSearchText] = useState('');

  const params = new URLSearchParams(location.search);
  const activeCategory = params.get('category');
  const activeSubcategory = params.get('subcategory');

  useEffect(() => {
    const resetMenu = window.setTimeout(() => {
      setMobileOpen(false);
      setOpenCategory(null);
    }, 0);
    return () => window.clearTimeout(resetMenu);
  }, [location.pathname, location.search]);

  useEffect(() => {
    setSearchText(params.get('q') || '');
  }, [location.search]);

  const submitSearch = (event) => {
    event.preventDefault();
    const nextParams = new URLSearchParams(location.search);
    const query = searchText.trim();
    if (query) nextParams.set('q', query);
    else nextParams.delete('q');

    navigate(`/${nextParams.toString() ? `?${nextParams}` : ''}`);
    window.setTimeout(() => {
      document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  return (
    <>
      <div className="announcement-bar">
        Free Nationwide Delivery on orders above PKR 5,000 • Cash on Delivery & Encrypted Card Checkout
      </div>
      <header className="navbar">
        <div className="container nav-inner">
          <Link to="/" className="brand-link">
            <img
              src="/logo.png"
              alt="Abaya Emporium"
              style={{ width: '48px', height: '48px', objectFit: 'contain', borderRadius: '8px' }}
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
            />
            <div className="brand-title">
              <strong>ABAYA</strong>
              <span>EMPORIUM</span>
            </div>
          </Link>

          <nav className={`nav-links ${mobileOpen ? 'open' : ''}`} aria-label="Primary Navigation">
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category.id;
              const expanded = openCategory === category.id;
              return (
                <div
                  key={category.id}
                  className={`nav-item ${isActive ? 'active' : ''}`}
                  onMouseEnter={() => setOpenCategory(category.id)}
                  onMouseLeave={() => setOpenCategory(null)}
                >
                  <div className="nav-item-row">
                    <Link to={categoryPath(category.id)} className={isActive && !activeSubcategory ? 'active' : ''}>
                      {category.name}
                    </Link>
                    <button
                      type="button"
                      className="nav-caret"
                      aria-expanded={expanded}
                      aria-label={`${category.name} subcategories`}
                      onClick={() => setOpenCategory(expanded ? null : category.id)}
                    >
                      <ChevronDown size={14} />
                    </button>
                  </div>
                  <div className={`nav-dropdown ${expanded ? 'open' : ''}`}>
                    {category.subcategories.map((sub) => (
                      <Link
                        key={sub.id}
                        to={categoryPath(category.id, sub.id)}
                        className={activeSubcategory === sub.id ? 'active' : ''}
                      >
                        {sub.name}
                      </Link>
                    ))}
                  </div>
                </div>
              );
            })}
          </nav>

          <div className="nav-actions">
            <form className="nav-search" role="search" onSubmit={submitSearch}>
              <Search size={16} aria-hidden="true" />
              <input
                type="search"
                value={searchText}
                onChange={(event) => setSearchText(event.target.value)}
                placeholder="Search"
                aria-label="Search products"
              />
            </form>
            <button type="button" className="icon-action account-action" aria-label="Account">
              <UserRound size={18} />
            </button>
            <button
              type="button"
              className="cart-btn"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open Shopping Cart"
            >
              <ShoppingBag size={18} />
              <span>Cart</span>
              {totalItems > 0 && <span className="cart-badge">{totalItems}</span>}
            </button>

            <button
              type="button"
              className="nav-toggle"
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              onClick={() => setMobileOpen((open) => !open)}
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
