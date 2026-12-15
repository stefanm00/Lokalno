import { useEffect, useState } from "react";
import { apiRequest } from "../api.js";

const START = { data: null, error: "", loading: true };

// GET zahtev, ponavlja se kad se promeni putanja
const useFetch = (path) => {
    const [state, setState] = useState(START);

    useEffect(() => {
        setState(START);

        // Bez putanje se ništa ne učitava
        if (!path) return;

        const controller = new AbortController();

        apiRequest(path, { signal: controller.signal })
            .then((data) => {
                if (!controller.signal.aborted) {
                    setState({ data, error: "", loading: false });
                }
            })
            .catch((error) => {
                if (!controller.signal.aborted) {
                    setState({ data: null, error: error.message, loading: false });
                }
            });

        // Prekid starog zahteva, da ne pregazi novi odgovor
        return () => controller.abort();
    }, [path]);

    return state;
};

export default useFetch;
