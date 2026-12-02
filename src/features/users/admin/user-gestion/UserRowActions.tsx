"use client";

import { useState } from "react";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Trash2, MoreVertical, UserStar, User, UserX } from "lucide-react";
import { statusUserAction, toggleRoleUserAction } from "../../user.action";
import { toast } from "sonner";
import { ShieldAlert, ShieldCheck } from "lucide-react";

export function UserRowActions({ userId, role }: { userId: string, role: string }) {
    const [showDeleteDialog, setShowDeleteDialog] = useState(false);
    const [showRoleDialog, setShowRoleDialog] = useState(false);

    const handleDeactivate = async () => {
        try {
            await statusUserAction(userId);
            toast.success("Le statut de l'utilisateur a été mis à jour.");
        } catch (error) {
            toast.error("Une erreur est survenue lors de la désactivation.");
        }
    };

    const handleToggleRole = async () => {
        try {
            await toggleRoleUserAction(userId);
            toast.success(role === "ADMIN" ? "L'utilisateur n'est plus administrateur." : "L'utilisateur est maintenant administrateur.");
        } catch (error) {
            toast.error("Une erreur est survenue lors du changement de rôle.");
        }
    };

    return (
        <>
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="h-8 w-8 p-0">
                        <span className="sr-only">Ouvrir menu</span>
                        <MoreVertical size={25} />
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                    <DropdownMenuLabel>Options</DropdownMenuLabel>
                    <DropdownMenuSeparator />

                    <DropdownMenuItem asChild>

                    </DropdownMenuItem>

                    <DropdownMenuItem
                        onSelect={(e) => {
                            e.preventDefault();
                            setShowRoleDialog(true);
                        }}
                        className="cursor-pointer"
                    >
                        {role === "ADMIN" ? (
                            <><User className="mr-2 h-4 w-4" /> <span>Retirer les droits d'admin</span></>
                        ) : (
                            <><UserStar className="mr-2 h-4 w-4" /> <span>Promouvoir administrateur</span></>
                        )}
                    </DropdownMenuItem>

                    <DropdownMenuItem
                        onSelect={(e) => {
                            e.preventDefault();
                            setShowDeleteDialog(true);
                        }}
                        className="text-red-600 focus:text-red-600 focus:bg-red-50 cursor-pointer"
                    >
                        <UserX className="mr-2 h-4 w-4" />
                        <span>Désactiver compte</span>
                    </DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>

            <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Êtes-vous sûr ?</AlertDialogTitle>
                        <AlertDialogDescription>
                            L'utilisateur ne pourra plus se connecter. Pour effacer définitivement le compte, veuillez vous diriger vers la section des comptes désactivés.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel>Annuler</AlertDialogCancel>
                        <AlertDialogAction
                            onClick={handleDeactivate}
                            className="bg-red-600 hover:bg-red-700"
                        >
                            Continuer
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>

            <AlertDialog open={showRoleDialog} onOpenChange={setShowRoleDialog}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Êtes-vous sûr ?</AlertDialogTitle>
                        <AlertDialogDescription>
                            {role === "ADMIN"
                                ? "L'utilisateur perdra ses droits d'administrateur et n'aura plus accès au tableau de bord."
                                : "L'utilisateur sera promu administrateur et aura accès à toutes les données du tableau de bord."}
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel>Annuler</AlertDialogCancel>
                        <AlertDialogAction
                            onClick={handleToggleRole}
                            className="bg-primary hover:bg-primary/90"
                        >
                            Confirmer
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </>
    );
}