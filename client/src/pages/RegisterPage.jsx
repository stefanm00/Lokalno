import { Link, Navigate, useLocation } from "react-router";
import SubmitForm from "../components/SubmitForm.jsx";
import { useAuth } from "../context/AuthContext.jsx";

const RegisterPage = () => {
    const { user, register } = useAuth();
    const location = useLocation();

    if (user) return <Navigate to={location.state?.from || "/"} replace />;

    return (
        <>
            <h1>Registracija</h1>
            <SubmitForm onSubmit={register} buttonText="Registruj se">
                <label>
                    Ime i prezime
                    <input name="name" maxLength={100} required />
                </label>
                <label>
                    Email
                    <input name="email" type="email" required />
                </label>
                <label>
                    Lozinka (najmanje 6 karaktera)
                    <input name="password" type="password" minLength={6} required />
                </label>
                <label>
                    Telefon
                    <input name="phone" type="tel" maxLength={30} required />
                </label>
                <label>
                    Mesto
                    <input name="city" maxLength={100} />
                </label>
            </SubmitForm>
            <p>Već imate nalog? <Link to="/prijava" state={location.state}>Prijavite se</Link></p>
        </>
    );
};

export default RegisterPage;
