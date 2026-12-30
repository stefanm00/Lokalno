import { Link } from "react-router";

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-info">
                    <strong>Lokalno aplikacija</strong>
                    <span>Stefan Malic IM 164/2019</span>
                </div>
                <Link to="/o-sajtu" onClick={() => window.scrollTo(0, 0)}>O sajtu</Link>
            </div>
        </footer>
    );
};

export default Footer;
