import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

// Folder server/uploads, bez obzira odakle je server pokrenut
export const uploadsDir = fileURLToPath(new URL("../../uploads", import.meta.url));

fs.mkdirSync(uploadsDir, { recursive: true });

// Briše sliku sa diska
export const deleteImage = async (image) => {
    try {
        await fs.promises.unlink(path.join(uploadsDir, path.basename(image)));
    } catch (error) {
        console.error("Slika nije obrisana:", error.message);
    }
};
