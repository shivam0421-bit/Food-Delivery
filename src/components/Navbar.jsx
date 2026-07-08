import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiSun, FiMoon, FiShoppingCart, FiGrid, FiLogOut, FiSearch, FiHeart, FiPackage, FiZap, FiHome, FiList, FiPercent, FiClipboard, FiPhone } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useTheme } from '../context/ThemeContext';
import { useData } from '../context/DataContext';
import { useLanguage } from '../context/LanguageContext';

export const Navbar = ({ onSearchTriggered }) => {
  const { profile, logout } = useAuth();
  const { cartItems } = useCart();
  const { wishlist } = useData();
  const { isDark, toggleTheme } = useTheme();
  const { t, language, setLanguage } = useLanguage();
  const navigate = useNavigate();
  const [searchVal, setSearchVal] = useState('');

  const cartCount = cartItems.reduce((acc, curr) => acc + curr.quantity, 0);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (onSearchTriggered) {
      onSearchTriggered(searchVal);
    } else {
      navigate(`/?search=${encodeURIComponent(searchVal)}`);
    }
  };

  return (
    <nav className="sticky top-0 z-40 w-full border-b border-slate-200/70 bg-white/75 px-4 py-3 backdrop-blur-xl dark:border-slate-800/70 dark:bg-slate-950/75 md:px-8">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3">
        <Link to="/" className="flex items-center gap-2">
          <span className="text-2xl font-black tracking-tight bg-gradient-to-r from-orange-500 to-rose-600 bg-clip-text text-transparent">
            QuickBite.
          </span>
        </Link>

        <div className="hidden flex-1 items-center justify-center gap-5 text-sm font-medium text-slate-600 dark:text-slate-300 lg:flex">
          <Link to="/" className="flex items-center gap-2 transition hover:text-orange-500"><FiHome /> Home</Link>
          <a href="#categories" className="flex items-center gap-2 transition hover:text-orange-500"><FiList /> Categories</a>
          <a href="#offers" className="flex items-center gap-2 transition hover:text-orange-500"><FiPercent /> Offers</a>
          <Link to="/tracking" className="flex items-center gap-2 transition hover:text-orange-500"><FiClipboard /> Orders</Link>
          <a href="#contact" className="flex items-center gap-2 transition hover:text-orange-500"><FiPhone /> Contact</a>
          <Link to="/profile" className="flex items-center gap-2 transition hover:text-orange-500">Profile</Link>
        </div>

        <form onSubmit={handleSearchSubmit} className="hidden md:flex items-center flex-1 max-w-md mx-8 relative">
        <FiSearch className="absolute left-3 text-slate-400 dark:text-slate-500" size={18} />
        <input
          type="text"
          placeholder="Search foods, dishes, or restaurants..."
          value={searchVal}
          onChange={(e) => setSearchVal(e.target.value)}
          className="w-full pl-10 pr-4 py-2 text-sm bg-slate-100 dark:bg-slate-900 border border-transparent focus:border-orange-500 focus:bg-white dark:focus:bg-slate-950 rounded-full outline-none transition-all text-slate-800 dark:text-slate-100"
        />
      </form>

        <div className="flex items-center gap-2 md:gap-4">
        <button
          onClick={toggleTheme}
          className="p-2 rounded-full hover:bg-slate-200/50 dark:hover:bg-slate-800/50 text-slate-600 dark:text-slate-300 transition-colors"
          aria-label="Toggle theme"
        >
          {isDark ? <FiSun size={20} /> : <FiMoon size={20} />}
        </button>

        <button onClick={() => setLanguage(language === 'en' ? 'hi' : 'en')} className="rounded-full border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 dark:border-slate-700 dark:text-slate-300">{language === 'en' ? 'HI' : 'EN'}</button>

        <Link to="/advanced" className="p-2 rounded-full hover:bg-slate-200/50 dark:hover:bg-slate-800/50 text-slate-600 dark:text-slate-300 transition-colors" aria-label="Advanced features">
          <FiZap size={20} />
        </Link>

        <Link to="/cart" className="p-2 rounded-full hover:bg-slate-200/50 dark:hover:bg-slate-800/50 text-slate-600 dark:text-slate-300 relative transition-colors">
          <FiShoppingCart size={20} />
          {cartCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-orange-500 text-white font-bold text-[10px] w-5 h-5 flex items-center justify-center rounded-full ring-2 ring-white dark:ring-slate-950">
              {cartCount}
            </span>
          )}
        </Link>

        <Link to="/profile" className="p-2 rounded-full hover:bg-slate-200/50 dark:hover:bg-slate-800/50 text-slate-600 dark:text-slate-300 relative transition-colors" aria-label="Wishlist">
          <FiHeart size={20} />
          {wishlist.length > 0 && <span className="absolute -top-1 -right-1 bg-rose-500 text-white font-bold text-[10px] w-5 h-5 flex items-center justify-center rounded-full ring-2 ring-white dark:ring-slate-950">{wishlist.length}</span>}
        </Link>

        {profile && (
          <Link to="/tracking" className="p-2 rounded-full hover:bg-slate-200/50 dark:hover:bg-slate-800/50 text-slate-600 dark:text-slate-300 transition-colors" aria-label="Track order">
            <FiPackage size={20} />
          </Link>
        )}

        {profile ? (
          <div className="flex items-center gap-2 border-l border-slate-300 dark:border-slate-800 pl-2 md:pl-4">
            <Link to="/profile" className="flex items-center gap-2 group">
              <img
                src={profile.photoURL}
                alt={profile.name}
                className="w-8 h-8 rounded-full object-cover ring-2 ring-transparent group-hover:ring-orange-500 transition-all"
              />
              <span className="hidden lg:inline text-sm font-medium text-slate-700 dark:text-slate-300 group-hover:text-slate-900 dark:group-hover:text-white">
                {profile.name.split(' ')[0]}
              </span>
            </Link>

            {profile.role === 'admin' && (
              <Link to="/admin" className="p-2 text-slate-600 dark:text-slate-300 hover:text-orange-500 transition-colors" title="Admin Control Center">
                <FiGrid size={20} />
              </Link>
            )}

            <button
              onClick={logout}
              className="p-2 text-slate-400 hover:text-rose-500 rounded-full transition-colors"
              title="Sign Out"
            >
              <FiLogOut size={18} />
            </button>
          </div>
        ) : (
          <Link
            to="/login"
            className="px-5 py-2 rounded-full text-sm font-semibold bg-gradient-to-r from-orange-500 to-rose-500 text-white shadow-lg shadow-orange-500/20 hover:opacity-90 transition-all"
          >
            Login
          </Link>
        )}
      </div>
      </div>
    </nav>
  );
};
