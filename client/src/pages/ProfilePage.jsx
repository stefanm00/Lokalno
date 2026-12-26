import { useState } from "react";
import SubmitForm from "../components/SubmitForm.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { apiRequest } from "../api.js";

const ProfilePage = () => {
    const { user, updateProfile } = useAuth();
    const [saved, setSaved] = useState(false);
    const [passwordChanged, setPasswordChanged] = useState(false);

    const handleSubmit = async (values) => {
        setSaved(false);
        await updateProfile(values);
        setSaved(true);
    };

    const handlePasswordSubmit = async (values) => {
        setPasswordChanged(false);

        // Greška se prikazuje u formi
        if (values.newPassword !== values.repeatPassword) {
            throw new Error("Nove lozinke se ne poklapaju.");
        }

        await apiRequest("/api/auth/me/password", {
            method: "PUT",
            body: JSON.stringify({ currentPassword: values.currentPassword, newPassword: values.newPassword })
        });
        setPasswordChanged(true);
    };

    return (
        <>
            <h1>Moj nalog</h1>
            <p>Email: {user.email}</p>
            <SubmitForm onSubmit={handleSubmit} buttonText="Sačuvaj izmene">
                <label>
                    Ime i prezime
                    <input name="name" defaultValue={user.name} maxLength={100} required />
                </label>
                <label>
                    Telefon
                    <input name="phone" type="tel" defaultValue={user.phone || ""} maxLength={30} required />
                </label>
                <label>
                    Mesto
                    <input name="city" defaultValue={user.city || ""} maxLength={100} />
                </label>
            </SubmitForm>
            {saved && <p className="success">Podaci su sačuvani.</p>}

            <h2>Promena lozinke</h2>
            <SubmitForm onSubmit={handlePasswordSubmit} buttonText="Promeni lozinku" resetOnSuccess>
                <label>
                    Stara lozinka
                    <input name="currentPassword" type="password" autoComplete="current-password" required />
                </label>
                <label>
                    Nova lozinka (najmanje 6 karaktera)
                    <input name="newPassword" type="password" autoComplete="new-password" minLength={6} required />
                </label>
                <label>
                    Ponovite novu lozinku
                    <input name="repeatPassword" type="password" autoComplete="new-password" minLength={6} required />
                </label>
            </SubmitForm>
            {passwordChanged && <p className="success">Lozinka je promenjena.</p>}
        </>
    );
};

export default ProfilePage;
