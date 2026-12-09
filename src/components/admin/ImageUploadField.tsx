'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

export function ImageUploadField({
    name,
    label,
    value,
    multiple = false,
}: {
    name: string;
    label: string;
    value?: string | string[] | null;
    multiple?: boolean;
}) {
    const initialImages = Array.isArray(value) ? value.filter(Boolean) : value ? [value] : [];
    const [existingImages, setExistingImages] = useState(initialImages);
    const [selectedFiles, setSelectedFiles] = useState<Array<{ name: string; preview: string }>>([]);
    const fileInputRef = useRef<HTMLInputElement>(null);

    useEffect(() => () => {
        selectedFiles.forEach((file) => URL.revokeObjectURL(file.preview));
    }, [selectedFiles]);

    function clearSelectedFiles() {
        setSelectedFiles([]);
        if (fileInputRef.current) fileInputRef.current.value = '';
    }

    return (
        <div className="grid gap-2 text-sm font-medium text-slate-700 dark:text-zinc-300">
            <span>{label}</span>
            {existingImages.length > 0 && (
                <div className="flex flex-wrap gap-3">
                    {existingImages.map((image, index) => (
                        <div key={`${image}-${index}`} className="flex max-w-full items-center gap-2 rounded-md border border-slate-200 p-2 dark:border-zinc-700">
                            <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded bg-slate-100 dark:bg-zinc-800">
                                <Image src={image} alt={`${label} preview ${index + 1}`} fill sizes="64px" unoptimized className="object-contain" />
                            </div>
                            <span className="max-w-48 break-all text-xs font-normal text-slate-500 dark:text-zinc-400">{image}</span>
                            <input type="hidden" name={name} value={image} />
                            <button
                                type="button"
                                onClick={() => setExistingImages((images) => images.filter((_, imageIndex) => imageIndex !== index))}
                                aria-label={`Remove ${label} ${index + 1}`}
                                className="rounded px-2 py-1 text-xs text-red-700 hover:bg-red-50 dark:text-red-300 dark:hover:bg-red-950"
                            >
                                Remove
                            </button>
                        </div>
                    ))}
                </div>
            )}
            <input
                ref={fileInputRef}
                type="file"
                name={`${name}Upload`}
                accept="image/png,image/jpeg,image/gif,image/webp"
                multiple={multiple}
                onChange={(event) => setSelectedFiles(Array.from(event.currentTarget.files ?? []).map((file) => ({
                    name: file.name,
                    preview: URL.createObjectURL(file),
                })))}
                className="block w-full text-sm file:mr-3 file:rounded-md file:border-0 file:bg-slate-100 file:px-3 file:py-2 file:font-medium file:text-slate-700 hover:file:bg-slate-200 dark:file:bg-zinc-800 dark:file:text-zinc-200 dark:hover:file:bg-zinc-700"
            />
            {selectedFiles.length > 0 && (
                <div aria-live="polite" className="flex flex-wrap gap-3">
                    {selectedFiles.map((file) => (
                        <div key={`${file.name}-${file.preview}`} className="flex items-center gap-2 rounded-md border border-blue-200 p-2 dark:border-blue-900">
                            <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded bg-slate-100 dark:bg-zinc-800">
                                <Image src={file.preview} alt={`${label} preview: ${file.name}`} fill sizes="64px" unoptimized className="object-contain" />
                            </div>
                            <span className="max-w-48 break-all text-xs font-normal text-slate-500 dark:text-zinc-400">{file.name}</span>
                        </div>
                    ))}
                    <button type="button" onClick={clearSelectedFiles} className="self-center text-xs font-medium text-blue-700 hover:underline dark:text-blue-300">
                        Clear selection
                    </button>
                </div>
            )}
            <span className="text-xs font-normal text-slate-500 dark:text-zinc-400">
                PNG, JPEG, GIF, or WebP; maximum 5 MB per image.
                {multiple ? ' New images are added to the gallery.' : ' A new upload replaces the current image.'}
            </span>
        </div>
    );
}
