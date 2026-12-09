import { ImageUploadError, saveImage } from '@/lib/upload';

export type ImageFieldResult =
    | { values: string[] }
    | { error: string };

function isAllowedImageSource(value: string) {
    if (value.startsWith('/') && !value.startsWith('//')) return true;

    try {
        return ['http:', 'https:'].includes(new URL(value).protocol);
    } catch {
        return false;
    }
}

export async function parseImageField(
    formData: FormData,
    name: string,
    multiple = false,
): Promise<ImageFieldResult> {
    const existingValues = formData.getAll(name);
    if (existingValues.some((value) => typeof value !== 'string')) {
        return { error: `Invalid existing image value for ${name}.` };
    }

    const existingImages = existingValues
        .map((value) => String(value).trim())
        .filter(Boolean);
    if (existingImages.some((value) => !isAllowedImageSource(value))) {
        return { error: `Use a valid local image path or HTTP(S) URL for ${name}.` };
    }
    if (!multiple && existingImages.length > 1) {
        return { error: `Only one existing image is allowed for ${name}.` };
    }

    const uploadValues = formData.getAll(`${name}Upload`);
    if (uploadValues.some((value) => typeof value === 'string' && value.trim())) {
        return { error: `Invalid uploaded image value for ${name}.` };
    }
    const files = uploadValues.filter((value): value is File => typeof value !== 'string' && value.size > 0);
    if (!multiple && files.length > 1) {
        return { error: `Only one image can be uploaded for ${name}.` };
    }

    const uploadedImages: string[] = [];
    for (const file of files) {
        try {
            uploadedImages.push(await saveImage(file));
        } catch (error) {
            if (error instanceof ImageUploadError) return { error: error.message };
            throw error;
        }
    }

    return { values: multiple ? [...existingImages, ...uploadedImages] : uploadedImages.length ? uploadedImages : existingImages.slice(0, 1) };
}
