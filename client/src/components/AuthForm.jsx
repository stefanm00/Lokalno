import { useState } from "react";

// Zajednički deo forme za prijavu i registraciju
const AuthForm = ({ onSubmit, buttonText, children }) => {
    const [error, setError] = useState("");
    const [sending, setSending] = useState(false);

    const handleSubmit = async (event) => {
        event.preventDefault();
        const values = Object.fromEntries(new FormData(event.target));

        setError("");
        setSending(true);

        try {
            await onSubmit(values);
        } catch (err) {
            setError(err.message);
        } finally {
            setSending(false);
        }
    };

    return (
        <form className="form" onSubmit={handleSubmit}>
            {children}
            {error && <p className="error">{error}</p>}
            <button type="submit" disabled={sending}>
                {sending ? "Sačekajte..." : buttonText}
            </button>
        </form>
    );
};

export default AuthForm;
