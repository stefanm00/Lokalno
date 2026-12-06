import { useEffect, useState } from "react";
import { apiRequest } from "../api.js";

const START = { data: null, error: "", loading: true };

// Učitava podatke sa zadate putanje i ponovo ih učitava kada se putanja promeni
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

        // Prekida prethodni zahtev da stari odgovor ne bi pregazio novi
        return () => controller.abort();
    }, [path]);

    return state;
};

export default useFetch;
