'use client';

import { File, Loader2, Trash } from 'lucide-react';
import React, { useState, useTransition } from 'react';
import { useDropzone } from 'react-dropzone';
import { toast } from 'sonner';

import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { cn } from '@/src/lib/utils';
import { BodyDescription, BodyDetail } from '@/components/ui/typography';
import { Item, ItemActions, ItemContent, ItemDescription, ItemMedia, ItemTitle } from '@/components/ui/item';
import { deleteEventPublicPhotoAction, uploadEventPublicPhotosAction } from '../events.actions';

type FileWithPreview = File & { preview: string };

interface AdminEventGalleryProps {
    eventId: string;
    existingPhotos?: { id: string; imgUrl: string }[];
}

const MAX_IMAGES_LIMIT = 5;

export default function AdminEventGallery({ eventId, existingPhotos = [] }: AdminEventGalleryProps) {
    const [files, setFiles] = useState<FileWithPreview[]>([]);
    const [isUploading, startUploadTransition] = useTransition();
    const [deletingId, setDeletingId] = useState<string | null>(null);

    const totalAllowed = MAX_IMAGES_LIMIT - existingPhotos.length;
    const remainingSlots = totalAllowed - files.length;
    const isLimitReached = remainingSlots <= 0;

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        accept: {
            'image/*': [],
        },
        maxSize: 10 * 1024 * 1024,
        disabled: isLimitReached || isUploading,
        onDrop: (acceptedFiles) => {
            if (isLimitReached) {
                toast.error(`La limite maximale est de ${MAX_IMAGES_LIMIT} photos.`);
                return;
            }

            if (acceptedFiles.length > remainingSlots) {
                toast.warning(`Seules ${remainingSlots} photo(s) ont été ajoutées pour respecter la limite de ${MAX_IMAGES_LIMIT}.`);
            }

            const allowedFiles = acceptedFiles.slice(0, remainingSlots);
            const filesWithPreview = allowedFiles.map((file) =>
                Object.assign(file, {
                    preview: URL.createObjectURL(file),
                })
            );
            // Cumule les images sans dépasser la limite de 5
            setFiles((prev) => [...prev, ...filesWithPreview]);
        },
    });

    const removePendingFile = (fileToRemove: FileWithPreview) => {
        URL.revokeObjectURL(fileToRemove.preview);
        setFiles((prevFiles) => prevFiles.filter((prev) => prev !== fileToRemove));
    };

    const clearPendingFiles = () => {
        files.forEach((file) => URL.revokeObjectURL(file.preview));
        setFiles([]);
    };

    const handleDeleteExisting = async (photoId: string) => {
        setDeletingId(photoId);
        try {
            const res = await deleteEventPublicPhotoAction(photoId, eventId);
            if (res.success) {
                toast.success('Photo supprimée');
            } else {
                toast.error(res.message || 'Erreur lors de la suppression');
            }
        } finally {
            setDeletingId(null);
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (files.length === 0) return;

        startUploadTransition(async () => {
            const formData = new FormData();
            files.forEach((file) => {
                formData.append('photos', file);
            });

            const res = await uploadEventPublicPhotosAction(eventId, formData);
            if (res.success) {
                toast.success(`${res.count ?? files.length} photo(s) téléversée(s) avec succès !`);
                clearPendingFiles();
            } else {
                toast.error(res.message || 'Erreur lors du téléversement.');
            }
        });
    };

    const formatFileSize = (bytes: number) => {
        if (bytes < 1024 * 1024) {
            return `${(bytes / 1024).toFixed(1)} Ko`;
        }
        return `${(bytes / (1024 * 1024)).toFixed(2)} Mo`;
    };

    return (
        <Card className="max-w-auto sm:max-w-md">
            <CardHeader className="p-0">
                <CardTitle>Galerie de photos publique.</CardTitle>
                <CardDescription>
                    Sélection de photos qui seront visibles par les visiteurs.
                </CardDescription>
            </CardHeader>
            <CardContent className="p-0">
                <form onSubmit={handleSubmit} className="flex flex-col space-y-4">
                    <div
                        {...getRootProps()}
                        className={cn(
                            isLimitReached
                                ? 'border-muted bg-muted/40 cursor-not-allowed opacity-60'
                                : isDragActive
                                ? 'border-primary bg-primary/10 ring-2 ring-primary/20 cursor-pointer'
                                : 'border-border cursor-pointer',
                            'mt-1 flex justify-center rounded-sm border border-dashed p-6 transition-colors duration-200'
                        )}
                    >
                        <div className={cn(isLimitReached ? 'cursor-not-allowed text-center' : 'cursor-pointer text-center')}>
                            <File
                                aria-hidden={true}
                                className="mx-auto h-12 w-12 text-muted-foreground/80"
                            />
                            <div className="mt-4 flex flex-col items-center sm:flex-row sm:justify-center text-muted-foreground text-center sm:text-left">
                                {isLimitReached ? (
                                    <p className="font-medium text-destructive">
                                        Limite atteinte ({MAX_IMAGES_LIMIT}/{MAX_IMAGES_LIMIT} photos). Supprimez-en une pour en ajouter d'autres.
                                    </p>
                                ) : (
                                    <>
                                        <p className="whitespace-nowrap">Glissez-déposez ou</p>
                                        <label
                                            htmlFor="file-upload-2"
                                            className="cursor-pointer sm:pl-1 font-medium text-primary hover:text-primary/80 hover:underline hover:underline-offset-4"
                                        >
                                            <span>choisissez des fichiers</span>
                                            <input
                                                {...getInputProps()}
                                                className="sr-only"
                                                id="file-upload-2"
                                                name="file-upload-2"
                                                type="file"
                                                multiple
                                                disabled={isLimitReached || isUploading}
                                            />
                                        </label>
                                        <p className="text-pretty sm:pl-1">à téléverser</p>
                                    </>
                                )}
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-col mt-2 text-muted-foreground">
                        <BodyDetail>Seuls les fichiers d'images sont autorisés.</BodyDetail>
                        <BodyDetail>Taille max. par image : 10 Mo • Maximum {MAX_IMAGES_LIMIT} photos au total ({existingPhotos.length + files.length}/{MAX_IMAGES_LIMIT})</BodyDetail>
                    </div>

                    {files.length > 0 && (
                        <>
                            <BodyDescription>
                                Fichier(s) à téléverser ({files.length})
                            </BodyDescription>
                            <ul className="space-y-2" role="list">
                                {files.map((file, index) => (
                                    <li key={`${file.name}-${index}`}>
                                        <Item>
                                            <ItemMedia variant="image">
                                                <img
                                                    src={file.preview}
                                                    alt={file.name}
                                                    className="size-full object-cover"
                                                />
                                            </ItemMedia>
                                            <ItemContent className="min-w-0">
                                                <ItemTitle className="block w-full max-w-full truncate">
                                                    {file.name}
                                                </ItemTitle>
                                                <ItemDescription>
                                                    {formatFileSize(file.size)}
                                                </ItemDescription>
                                            </ItemContent>
                                            <ItemActions>
                                                <Button
                                                    aria-label="Remove file"
                                                    onClick={() => removePendingFile(file)}
                                                    size="icon"
                                                    type="button"
                                                    variant="ghost"
                                                    disabled={isUploading}
                                                >
                                                    <Trash aria-hidden={true} className="h-5 w-5" />
                                                </Button>
                                            </ItemActions>
                                        </Item>
                                    </li>
                                ))}
                            </ul>

                            <div className="flex items-center justify-end space-x-3">
                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={clearPendingFiles}
                                    disabled={isUploading}
                                >
                                    Annuler
                                </Button>
                                <Button type="submit" disabled={isUploading}>
                                    {isUploading ? (
                                        <>
                                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                            Téléversement...
                                        </>
                                    ) : (
                                        'Téléverser'
                                    )}
                                </Button>
                            </div>
                        </>
                    )}

                    {existingPhotos.length > 0 && (
                        <div className="mt-6 space-y-3">
                            <BodyDescription>
                                Photos enregistrées ({existingPhotos.length})
                            </BodyDescription>
                            <ul className="space-y-2" role="list">
                                {existingPhotos.map((photo) => {
                                    const filename = photo.imgUrl.split('/').pop() || 'photo.jpg';
                                    const isDeletingThis = deletingId === photo.id;
                                    return (
                                        <li key={photo.id}>
                                            <Item variant="outline">
                                                <ItemMedia variant="image">
                                                    <img
                                                        src={photo.imgUrl}
                                                        alt={filename}
                                                        className="size-full object-cover"
                                                    />
                                                </ItemMedia>
                                                <ItemContent className="min-w-0">
                                                    <ItemTitle className="block w-full max-w-full truncate">
                                                        {filename}
                                                    </ItemTitle>
                                                    <ItemDescription>En ligne</ItemDescription>
                                                </ItemContent>
                                                <ItemActions>
                                                    <Button
                                                        aria-label="Supprimer la photo"
                                                        onClick={() => handleDeleteExisting(photo.id)}
                                                        size="icon"
                                                        type="button"
                                                        variant="ghost"
                                                        disabled={isDeletingThis}
                                                    >
                                                        {isDeletingThis ? (
                                                            <Loader2 className="h-4 w-4 animate-spin" />
                                                        ) : (
                                                            <Trash className="h-5 w-5 text-destructive" />
                                                        )}
                                                    </Button>
                                                </ItemActions>
                                            </Item>
                                        </li>
                                    );
                                })}
                            </ul>
                        </div>
                    )}
                </form>
            </CardContent>
        </Card>
    );
}
