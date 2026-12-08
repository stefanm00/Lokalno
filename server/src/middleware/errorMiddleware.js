// Hvata zahteve koji ne odgovaraju ni jednoj ruti
export const notFound = (req, res, next) => {
    const error = new Error(`Ruta nije pronađena: ${req.method} ${req.originalUrl}`);
    error.statusCode = 404;
    next(error);
};

// Centralna obrada svih grešaka (4 parametra označavaju Express-u da je ovo error handler)
export const errorHandler = (err, req, res, next) => {
    let statusCode = err.statusCode || err.status || 500;
    let message = err.message;

    // Ove greške iz Mongoose-a i multer-a su greška korisnika, ne servera
    if (err.name === "ValidationError") {
        statusCode = 400;
        message = Object.values(err.errors).map((e) => e.message).join(" ");
    } else if (err.name === "CastError") {
        statusCode = 400;
        message = "Neispravan identifikator.";
    } else if (err.code === 11000) {
        statusCode = 400;
        message = "Zapis sa ovim podacima već postoji.";
    } else if (err.type === "entity.parse.failed") {
        statusCode = 400;
        message = "Podaci nisu ispravno poslati.";
    } else if (err.name === "VersionError") {
        // Dva zahteva su istovremeno menjala isti zapis
        statusCode = 409;
        message = "Podaci su u međuvremenu promenjeni. Osvežite stranicu.";
    } else if (err.name === "MulterError") {
        statusCode = 400;
        message = err.code === "LIMIT_FILE_SIZE"
            ? "Slika može imati najviše 5 MB."
            : "Slika nije ispravno poslata.";
    }

    // Neočekivane greške ispisujemo u terminal, a korisniku ne otkrivamo detalje
    if (statusCode >= 500) {
        console.error(err);
    }

    res.status(statusCode).json({
        message: statusCode >= 500 ? "Došlo je do greške na serveru." : message
    });
};
