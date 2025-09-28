import { Link, useLocation } from "react-router-dom";

function Nav() {
    const location = useLocation();
    const pathnav = ["/", "/login", "/register"];

    if (pathnav.includes(location.pathname)) {
        return null;
    }
    return (
        <nav className="navbar">
            <Link to="/">Home</Link>
            <Link to="/electronic">Electronics</Link>
            <Link to="/jewellery">Jewellery</Link>
            <Link to="/clothes">Men's Clothes</Link>
            <Link to="/saree">Women's Clothes</Link>

        </nav>
    );
}

export default Nav;