import { Link, Navigate, useLocation } from "react-router";
import SubmitForm from "../components/SubmitForm.jsx";
import { useAuth } from "../context/AuthContext.jsx";

const LoginPage = () => {
    const { user, login } = useAuth();
    const location = useLocation();

    if (user) return <Navigate to={location.state?.from || "/"} replace />;

    return (
        <>
            <h1>Prijava</h1>
            <SubmitForm onSubmit={login} buttonText="Prijavi se">
                <label>
                    Email
                    <input name="email" type="email" required />
                </label>
                <label>
                    Lozinka
                    <input name="password" type="password" required />
                </label>
            </SubmitForm>
            <p>Nemate nalog? <Link to="/registracija" state={location.state}>Registrujte se</Link></p>
        </>
    );
};

export default LoginPage;
