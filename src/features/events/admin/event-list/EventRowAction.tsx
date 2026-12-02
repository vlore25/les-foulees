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
import { Pencil, Trash2, MoreVertical, Camera } from "lucide-react";
import { useUser } from "@/components/providers/UserProvider";
import { deleteEventAction } from "../../events.actions";

export function EventRowActions({ eventId }: { eventId: string }) {
    const user = useUser();
    const isAdmin = user?.role === "ADMIN";
    const [isPending, startTransition] = useTransition();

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