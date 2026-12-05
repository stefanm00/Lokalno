import { Link } from "react-router";

const Navbar = () => {
    return (
        <header className="navbar">
            <div className="container">
                <Link to="/" className="logo">Lokalno</Link>
            </div>
        </header>
    );
};

export default Navbar;
