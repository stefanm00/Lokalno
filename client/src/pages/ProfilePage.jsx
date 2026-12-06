import { useAuth } from "../context/AuthContext.jsx";

const ProfilePage = () => {
    const { user } = useAuth();

    return (
        <>
            <h1>Moj nalog</h1>
            <p>Ime: {user.name}</p>
            <p>Email: {user.email}</p>
            <p>Telefon: {user.phone || "nije unet"}</p>
            <p>Mesto: {user.city || "nije uneto"}</p>
        </>
    );
};

export default ProfilePage;
