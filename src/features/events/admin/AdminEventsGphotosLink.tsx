"use client";

import { useState, useTransition } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/Label";
import { Button } from "@/components/ui/button";
import CustomLink from "@/components/ui/Customlink";
import { EventGallery } from "../dal";
import { updateEventGooglePhotosLinkAction } from "../events.actions";
import { SiGoogle } from "@icons-pack/react-simple-icons";
import { Check, Loader2, PenLine, X } from "lucide-react";
import { toast } from "sonner";

interface AdminEventsGphotosLinkProps {
    data: EventGallery;
}

export function AdminEventsGphotosLink({ data }: AdminEventsGphotosLinkProps) {
    const [isEditing, setIsEditing] = useState(!data?.googlePhotosLink);
    const [link, setLink] = useState(data?.googlePhotosLink || "");
    const [isPending, startTransition] = useTransition();

    const handleSave = () => {
        if (!data?.id) return;

        startTransition(async () => {
            const trimmedLink = link.trim() || null;
            const res = await updateEventGooglePhotosLinkAction(data.id, trimmedLink);

            if (res?.success) {
                toast.success("Lien Google Photos mis à jour");
                setIsEditing(false);
            } else {
                toast.error(res?.message || "Erreur lors de la sauvegarde");
            }
        });
    };

    const handleCancel = () => {
        setLink(data?.googlePhotosLink || "");
        setIsEditing(false);
    };

    return (
        <div>
            <div className="space-y-2 flex flex-col">
                <Label htmlFor="gphotos-link">
                    Lien vers l'album Google Photos
                </Label>
                <div className="flex flex-row items-center gap-2">
                    {isEditing ? (
                        <>
                            <Input
                                id="gphotos-link"
                                name="gphotos-link"
                                value={link}
                                onChange={(e) => setLink(e.target.value)}
                                placeholder="https://photos.app.goo.gl/..."
                                className="max-w-md"
                                disabled={isPending}
                                autoFocus
                                onKeyDown={(e) => {
                                    if (e.key === "Enter") {
                                        e.preventDefault();
                                        handleSave();
                                    } else if (e.key === "Escape" && data?.googlePhotosLink) {
                                        handleCancel();
                                    }
                                }}
                            />
                            <Button
                                type="button"
                                variant="ghost"
                                size="icon"
                                onClick={handleSave}
                                disabled={isPending}
                                title="Enregistrer"
                                className="h-8 w-8 text-green-600 hover:text-green-700"
                            >
                                {isPending ? (
                                    <Loader2 className="size-4 animate-spin" />
                                ) : (
                                    <Check className="size-4" />
                                )}
                            </Button>
                            {data?.googlePhotosLink && (
                                <Button
                                    type="button"
                                    variant="ghost"
                                    size="icon"
                                    onClick={handleCancel}
                                    disabled={isPending}
                                    title="Annuler"
                                    className="h-8 w-8 text-muted-foreground hover:text-foreground"
                                >
                                    <X className="size-4" />
                                </Button>
                            )}
                        </>
                    ) : (
                        <>
                            <CustomLink
                                href={data?.googlePhotosLink || "#"}
                                text="Lien Google Photos"
                                linkIcon={SiGoogle}
                                className="pt-0 mt-0"
                            />
                            <Button
                                type="button"
                                variant="ghost"
                                size="icon"
                                onClick={() => setIsEditing(true)}
                                title="Modifier le lien"
                                className="h-8 w-8"
                            >
                                <PenLine className="size-4" />
                            </Button>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}
