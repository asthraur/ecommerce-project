import { NavLink, useNavigate, useSearchParams } from 'react-router';
import './Header.css';
import CartIcon from '../assets/images/icons/cart-icon.png'
import SearchIcon from '../assets/images/icons/checkout-lock-icon.png'
import LogoWhite from '../assets/images/logo-white.png'
import MobileLogoWhite from '../assets/images/mobile-logo-white.png'
import { quantity } from '../utils/quantity';
import { useState } from 'react';

export function Header({ cart }) {

    const [searchParams] = useSearchParams();
    const search = searchParams.get('search') || "";

    const [searchText, setSearchText] = useState(search);
    const navigate = useNavigate();
    quantity(cart);

    return (
        <div className="header">
            <div className="left-section">
                <NavLink to="/" className="header-link">
                    <img className="logo"
                        src={LogoWhite} />
                    <img className="mobile-logo"
                        src={MobileLogoWhite} />
                </NavLink>
            </div>

            <div className="middle-section">
                <input
                    className="search-bar"
                    type="text"
                    placeholder="Search"
                    value={searchText}
                    onChange={(event) => { setSearchText(event.target.value) }}
                    onKeyDown={(event) => { event.key === "Enter" && navigate(`/?search=${searchText}`) }}
                />

                <button
                    className="search-button"
                    onClick={() => { navigate(`/?search=${searchText}`) }}
                >
                    <img className="search-icon" src={SearchIcon} />
                </button>
            </div>

            <div className="right-section">
                <NavLink className="orders-link header-link" to="/orders">

                    <span className="orders-text">Orders</span>
                </NavLink>

                <NavLink className="cart-link header-link" to="/checkout">
                    <img className="cart-icon" src={CartIcon} />
                    <div className="cart-quantity">{quantity(cart)}</div>
                    <div className="cart-text">Cart</div>
                </NavLink>
            </div>
        </div>
    );
}