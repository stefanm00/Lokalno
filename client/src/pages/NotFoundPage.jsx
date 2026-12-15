import { Link } from "react-router";

const NotFoundPage = () => {
    return (
        <>
            <h1>Stranica nije pronađena</h1>
            <p><Link to="/">Nazad na početnu</Link></p>
        </>
    );
};

export default NotFoundPage;
