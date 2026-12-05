import { randomUUID } from "node:crypto";
import multer from "multer";
import { uploadsDir, deleteImage } from "../utils/images.js";

const EXTENSIONS = {
    "image/jpeg": ".jpg",
    "image/png": ".png",
    "image/webp": ".webp"
};

// Slika se čuva pod nasumičnim imenom, da se fajlovi ne bi međusobno prepisali
const storage = multer.diskStorage({
    destination: uploadsDir,
    filename: (req, file, cb) => cb(null, randomUUID() + EXTENSIONS[file.mimetype])
});

const fileFilter = (req, file, cb) => {
    if (!EXTENSIONS[file.mimetype]) {
        const error = new Error("Dozvoljene su samo JPG, PNG i WEBP slike.");
        error.statusCode = 400;
        cb(error);
        return;
    }

    cb(null, true);
};

const upload = multer({
    storage,
    fileFilter,
    limits: { fileSize: 5 * 1024 * 1024 } // 5 MB
}).single("image");

export const uploadImage = (req, res, next) => {
    // Ako se zahtev završi greškom, sačuvana slika se briše
    res.on("finish", () => {
        if (req.file && res.statusCode >= 400) {
            deleteImage(req.file.filename);
        }
    });

    upload(req, res, next);
};
