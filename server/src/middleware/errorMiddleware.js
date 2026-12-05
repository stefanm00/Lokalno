// Hvata zahteve koji ne odgovaraju nijednoj ruti
export const notFound = (req, res, next) => {
    const error = new Error(`Ruta nije pronađena: ${req.method} ${req.originalUrl}`);
    error.statusCode = 404;
    next(error);
};

// Centralna obrada svih grešaka (4 parametra označavaju Express-u da je ovo error handler)
export const errorHandler = (err, req, res, next) => {
    // Greške validacije iz Mongoose modela su greška korisnika, ne servera
    const statusCode = err.name === "ValidationError" ? 400 : err.statusCode || err.status || 500;

    // Neočekivane greške ispisujemo u terminal, a korisniku ne otkrivamo detalje
    if (statusCode >= 500) {
        console.error(err);
    }

    res.status(statusCode).json({
        message: statusCode >= 500 ? "Došlo je do greške na serveru." : err.message
    });
};
