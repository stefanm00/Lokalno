import { useState } from "react";

// Forma sa greškom i zaključanim dugmetom dok se šalje
// resetOnSuccess -> posle uspeha polja se prazne
const SubmitForm = ({ onSubmit, buttonText, resetOnSuccess = false, children }) => {
    const [error, setError] = useState("");
    const [sending, setSending] = useState(false);

    const handleSubmit = async (event) => {
        event.preventDefault();
        const form = event.target;
        const formData = new FormData(form);

        setError("");
        setSending(true);

        try {
            await onSubmit(Object.fromEntries(formData), formData);
            if (resetOnSuccess) form.reset();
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

export default SubmitForm;
