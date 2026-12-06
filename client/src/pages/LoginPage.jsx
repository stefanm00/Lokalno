import { Link, Navigate, useLocation } from "react-router";
import AuthForm from "../components/AuthForm.jsx";
import { useAuth } from "../context/AuthContext.jsx";

const LoginPage = () => {
    const { user, login } = useAuth();
    const location = useLocation();

    if (user) return <Navigate to={location.state?.from || "/"} replace />;

    return (
        <>
            <h1>Prijava</h1>
            <AuthForm onSubmit={login} buttonText="Prijavi se">
                <label>
                    Email
                    <input name="email" type="email" required />
                </label>
                <label>
                    Lozinka
                    <input name="password" type="password" required />
                </label>
            </AuthForm>
            <p>Nemate nalog? <Link to="/registracija" state={location.state}>Registrujte se</Link></p>
        </>
    );
};

export default LoginPage;
