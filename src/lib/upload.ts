import { randomUUID } from 'node:crypto';
import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const MAX_IMAGE_SIZE_BYTES = 5 * 1024 * 1024;

export class ImageUploadError extends Error {}

function detectImageExtension(bytes: Uint8Array) {
    if (bytes.length >= 8
        && bytes[0] === 0x89
        && bytes[1] === 0x50
        && bytes[2] === 0x4e
        && bytes[3] === 0x47
        && bytes[4] === 0x0d
        && bytes[5] === 0x0a
        && bytes[6] === 0x1a
        && bytes[7] === 0x0a) return { mime: 'image/png', extension: 'png' };

    if (bytes.length >= 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) {
        return { mime: 'image/jpeg', extension: 'jpg' };
    }

    if (bytes.length >= 6) {
        const gifSignature = String.fromCharCode(...bytes.slice(0, 6));
        if (gifSignature === 'GIF87a' || gifSignature === 'GIF89a') {
            return { mime: 'image/gif', extension: 'gif' };
        }
    }

    if (bytes.length >= 12
        && String.fromCharCode(...bytes.slice(0, 4)) === 'RIFF'
        && String.fromCharCode(...bytes.slice(8, 12)) === 'WEBP') {
        return { mime: 'image/webp', extension: 'webp' };
    }

    return null;
}

export async function saveImage(file: File): Promise<string> {
    if (file.size === 0) throw new ImageUploadError('Choose an image to upload.');
    if (file.size > MAX_IMAGE_SIZE_BYTES) {
        throw new ImageUploadError('Image files must be 5 MB or smaller.');
    }

    const bytes = new Uint8Array(await file.arrayBuffer());
    const imageFormat = detectImageExtension(bytes);
    if (!imageFormat || (file.type && file.type !== imageFormat.mime)) {
        throw new ImageUploadError('Upload a valid PNG, JPEG, GIF, or WebP image.');
    }

    const filename = `${randomUUID()}.${imageFormat.extension}`;
    const uploadDir = join(process.cwd(), 'public', 'uploads');
    await mkdir(uploadDir, { recursive: true });
    const filepath = join(uploadDir, filename);
    await writeFile(filepath, bytes, { flag: 'wx' });

    return `/uploads/${filename}`;
}
