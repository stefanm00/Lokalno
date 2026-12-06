import { useState } from "react";

// Forma sa porukom o grešci i zaključanim dugmetom dok traje slanje
const SubmitForm = ({ onSubmit, buttonText, children }) => {
    const [error, setError] = useState("");
    const [sending, setSending] = useState(false);

    const handleSubmit = async (event) => {
        event.preventDefault();
        const formData = new FormData(event.target);

        setError("");
        setSending(true);

        try {
            await onSubmit(Object.fromEntries(formData), formData);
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
