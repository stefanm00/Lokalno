import { useState } from "react";
import SubmitForm from "../components/SubmitForm.jsx";
import { useAuth } from "../context/AuthContext.jsx";

const ProfilePage = () => {
    const { user, updateProfile } = useAuth();
    const [saved, setSaved] = useState(false);

    const handleSubmit = async (values) => {
        setSaved(false);
        await updateProfile(values);
        setSaved(true);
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
        </>
    );
};

export default ProfilePage;
