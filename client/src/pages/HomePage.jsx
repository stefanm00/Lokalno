import { Link } from "react-router";
import ProductCard from "../components/ProductCard.jsx";
import { CATEGORIES } from "../constants.js";
import useFetch from "../hooks/useFetch.js";

const HomePage = () => {
    const { data, error, loading } = useFetch("/api/products?limit=4");

    return (
        <>
            <section className="hero">
                <h1>Domaći proizvodi direktno od proizvođača</h1>
                <p>
                    Lokalno povezuje poljoprivrednike, stočare, mlekare, pčelare i zanatlije
                    sa kupcima iz njihovog kraja. Pronađite proizvode u svom mestu i naručite ih bez posrednika.
                </p>
                <div className="row">
                    <Link to="/prodavnica" className="button">Pregledaj ponudu</Link>
                    <Link to="/o-sajtu" className="button secondary">O sajtu</Link>
                </div>
            </section>

            <h2>Kategorije</h2>
            <div className="categories">
                {Object.entries(CATEGORIES).map(([value, label]) => (
                    <Link key={value} to={`/prodavnica?category=${value}`}>{label}</Link>
                ))}
            </div>

            <h2>Najnoviji oglasi</h2>
            {loading && <p>Učitavanje...</p>}
            {error && <p className="error">{error}</p>}
            {data && data.products.length === 0 && <p>Još nema oglasa.</p>}

            {data && (
                <div className="grid">
                    {data.products.map((product) => (
                        <ProductCard key={product._id} product={product} />
                    ))}
                </div>
            )}

            <h2>Kako funkcioniše</h2>
            <ol className="steps">
                <li>
                    <h3>Pronađite</h3>
                    <p>Pretražite oglase po nazivu, mestu i kategoriji ili ih pogledajte na mapi.</p>
                </li>
                <li>
                    <h3>Naručite</h3>
                    <p>Dodajte proizvode u korpu i izaberite lično preuzimanje ili dostavu.</p>
                </li>
                <li>
                    <h3>Preuzmite</h3>
                    <p>Prodavac prihvata narudžbinu, a vi preuzimate domaći proizvod.</p>
                </li>
            </ol>
        </>
    );
};

export default HomePage;
