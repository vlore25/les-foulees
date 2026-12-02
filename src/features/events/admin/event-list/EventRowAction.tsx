"use client";

import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import Link from "next/link";
import { useTransition } from "react";
import { Pencil, Trash2, MoreVertical, Camera, Star, StarOff } from "lucide-react";
import { useUser } from "@/components/providers/UserProvider";
import { deleteEventAction, toggleFeaturedEventAction } from "../../events.actions";
import { toast } from "sonner";

export function EventRowActions({ eventId, isFeatured = false }: { eventId: string; isFeatured?: boolean }) {
    const user = useUser();
    const isAdmin = user?.role === "ADMIN";
    const [isPending, startTransition] = useTransition();

    const handleToggleFeatured = () => {
        startTransition(async () => {
            const result = await toggleFeaturedEventAction(eventId);
            if (result.success) {
                toast.success(result.message);
            } else {
                toast.error(result.message || "Erreur lors de la mise à jour.");
            }
        });
    };

    const handleDelete = () => {
        if (confirm("Êtes-vous sûr de vouloir supprimer cet evenement?")) {
            startTransition(async () => {
                await deleteEventAction(eventId);
            });
        }
    };

    if (!isAdmin) return null;
    return (
        <DropdownMenu>
            <DropdownMenuTrigger>
                <span className="sr-only">Ouvrir menu</span>
                <MoreVertical className="h-4 w-4 text-slate-700 hover:text-primary-500 hover:cursor-pointer" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
                <DropdownMenuLabel>Actions</DropdownMenuLabel>
                <DropdownMenuSeparator />
                {/* FEATURE ON HOMEPAGE */}
                <DropdownMenuItem
                    onClick={handleToggleFeatured}
                    disabled={isPending}
                    className="cursor-pointer"
                >
                    {isFeatured ? (
                        <>
                            <StarOff className="mr-2 h-4 w-4" />
                            <span>Retirer de la page d&apos;accueil</span>
                        </>
                    ) : (
                        <>
                            <Star className="mr-2 h-4 w-4" />
                            <span>Afficher sur la page d&apos;accueil</span>
                        </>
                    )}
                </DropdownMenuItem>
                {/* PHOTOS */}
                <DropdownMenuItem asChild>
                    <Link href={`/admin/evenements/photos/${eventId}`} className="cursor-pointer w-full flex items-center">
                        <Camera className="mr-2 h-4 w-4" />
                        <span>Photos</span>
                    </Link>
                </DropdownMenuItem>
                {/* EDIT*/}
                <DropdownMenuItem asChild>
                    <Link href={`/admin/evenements/${eventId}`} className="cursor-pointer w-full flex items-center">
                        <Pencil className="mr-2 h-4 w-4" />
                        <span>Modifier</span>
                    </Link>
                </DropdownMenuItem>

                {/* DELETE */}
                <DropdownMenuItem
                    onClick={handleDelete}
                    disabled={isPending}
                    className="text-red-600 focus:text-red-600 focus:bg-red-50 cursor-pointer"
                >
                    <Trash2 className="mr-2 h-4 w-4" />
                    <span>Supprimer</span>
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    );
}