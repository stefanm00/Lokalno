import { Link } from "react-router";

const AboutPage = () => {
    return (
        <>
            <h1>O sajtu</h1>
            <p>
                Lokalno je platforma koja povezuje lokalne proizvođače sa kupcima. Na jednom mestu
                se nalaze voće, povrće, meso, mlečni proizvodi, jaja, med i zanatski proizvodi
                iz domaćinstava i malih radionica.
            </p>
            <p>
                Cilj je da kupci lakše pronađu domaće proizvode u svom kraju, a da proizvođači
                svoju ponudu predstave bez posrednika.
            </p>

            <h2>Kako funkcioniše</h2>

            <h3>Kupovina</h3>
            <ol>
                <li>Pregledajte <Link to="/prodavnica">ponudu</Link> ili <Link to="/mapa">mapu</Link> gazdinstava i trgovina. Za to nije potreban nalog.</li>
                <li>Registrujte se da biste čuvali oglase, ocenjivali prodavce i videli njihov kontakt.</li>
                <li>Dodajte proizvode u korpu. Ako su od više prodavaca, svaki dobija zasebnu narudžbinu.</li>
                <li>Izaberite lično preuzimanje ili dostavu. Online plaćanje je moguće samo uz dostavu, ako ga prodavac nudi.</li>
                <li>Stanje narudžbine pratite na stranici Moje narudžbine; dok čeka na odgovor, možete je otkazati.</li>
            </ol>

            <h3>Prodaja</h3>
            <ol>
                <li>Svaki registrovan korisnik može i da prodaje. Oglas dodajete na stranici Moji oglasi.</li>
                <li>Unesite naziv, cenu, sliku, mesto i lokaciju na mapi, i označite da li nudite dostavu i online plaćanje.</li>
                <li>Pristigle narudžbine prihvatate ili odbijate na stranici Primljene narudžbine, a posle isporuke ih označavate kao završene. Prihvaćenu narudžbinu možete i da otkažete ako ne možete da je isporučite.</li>
            </ol>
        </>
    );
};

export default AboutPage;
