import { useState } from "react";
import { apiRequest } from "../api.js";
import useFetch from "../hooks/useFetch.js";
import { matchesSearch } from "../utils/search.js";

const AdminUsers = () => {
    const { data, error, loading } = useFetch("/api/admin/users");
    const [blocked, setBlocked] = useState({});
    const [search, setSearch] = useState("");
    const [actionError, setActionError] = useState("");

    if (loading) return <p>Učitavanje...</p>;
    if (error) return <p className="error">{error}</p>;

    const users = data.users
        .map((user) => ({ ...user, isBlocked: blocked[user._id] ?? user.isBlocked }))
        .filter((user) => matchesSearch(search, user.name, user.email, user.city));

    const toggleBlock = async (user) => {
        const question = user.isBlocked
            ? `Odblokirati korisnika ${user.name}?`
            : `Blokirati korisnika ${user.name}? Njegovi oglasi će biti sakriveni, a narudžbine na čekanju otkazane.`;

        if (!window.confirm(question)) return;

        setActionError("");

        try {
            const result = await apiRequest(`/api/admin/users/${user._id}/block`, {
                method: "PUT",
                body: JSON.stringify({ blocked: !user.isBlocked })
            });
            setBlocked((current) => ({ ...current, [user._id]: result.user.isBlocked }));
        } catch (err) {
            setActionError(err.message);
        }
    };

    return (
        <>
            <input
                type="search"
                placeholder="Pretraga po imenu, emailu ili mestu"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />
            {actionError && <p className="error">{actionError}</p>}

            <div className="table-wrap">
                <table className="table">
                    <thead>
                        <tr>
                            <th>Ime</th>
                            <th>Email</th>
                            <th>Telefon</th>
                            <th>Mesto</th>
                            <th>Oglasi</th>
                            <th>Status</th>
                            <th></th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map((user) => (
                            <tr key={user._id} className={user.isBlocked ? "blocked" : ""}>
                                <td>{user.name}</td>
                                <td>{user.email}</td>
                                <td>{user.phone || "-"}</td>
                                <td>{user.city || "-"}</td>
                                <td>{user.productCount}</td>
                                <td>{user.role === "admin" ? "Administrator" : user.isBlocked ? "Blokiran" : "Aktivan"}</td>
                                <td>
                                    {user.role !== "admin" && (
                                        <button type="button" className="secondary" onClick={() => toggleBlock(user)}>
                                            {user.isBlocked ? "Odblokiraj" : "Blokiraj"}
                                        </button>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            {users.length === 0 && <p>Nema korisnika za zadatu pretragu.</p>}
        </>
    );
};

export default AdminUsers;
