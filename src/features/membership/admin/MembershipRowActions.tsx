'use client'

import { Suspense, useState, useTransition } from "react"
import { Button } from "@/components/ui/button";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { MoreHorizontal, CheckCircle, XCircle, Loader2, Banknote, Trash2, Eye, User, FileText, StickyNote } from "lucide-react";
import { validateMembershipAction, refuseMembershipAction, deleteMembershipAction, getMembershipDetailsAction } from "../memberships.actions";
import { toast } from "sonner";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { UserName } from "@/components/ui/user-name";
import { Badge } from "@/components/ui/badge";
import { BodyDescription, BodyDetail, BodyP, Title3, Title4 } from "@/components/ui/typography";
import ErrorCard from "@/components/common/feedback/ErrorCard";
import ErrorText from "@/components/common/feedback/ErrorText";
import DownloadLink from "@/components/ui/DownloadLink";
import { cn } from "@/src/lib/utils";

interface MembershipRowActionsProps {
    id: string;
    status: string;
    paymentStatus?: string;
}

export default function MembershipRowActions({ id, status, paymentStatus }: MembershipRowActionsProps) {
    const [isRefuseDialogOpen, setIsRefuseDialogOpen] = useState(false);
    const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
    const [isDetailsOpen, setIsDetailsOpen] = useState(false);
    const [details, setDetails] = useState<any>(null);
    const [isLoadingDetails, setIsLoadingDetails] = useState(false);
    const [isPending, startTransition] = useTransition();

    const isPaid = paymentStatus === 'PAID';

    const canValidate = status !== 'VALIDATED' && status !== 'REJECTED' && isPaid;

    const handleValidate = async () => {
        startTransition(async () => {
            const result = await validateMembershipAction(id);
            if (result.success) {
                toast.success("Le dossier a été validé avec succès.");
            } else {
                toast.error(result.message || "Erreur lors de la validation du dossier.");
            }
        });
    };

    const handleRefuse = async () => {
        startTransition(async () => {
            const result = await refuseMembershipAction(id);
            if (result.success) {
                setIsRefuseDialogOpen(false);
                toast.success("Le dossier a été refusé.");
            } else {
                toast.error(result.message || "Erreur lors du refus du dossier.");
            }
        });
    };

    const handleDelete = async () => {
        startTransition(async () => {
            const result = await deleteMembershipAction(id);
            if (result.success) {
                setIsDeleteDialogOpen(false);
                toast.success("Le dossier a été supprimé.");
            } else {
                toast.error(result.message || "Erreur lors de la suppression du dossier.");
            }
        });
    };

    return (
        <>
            <DropdownMenu>
                <DropdownMenuTrigger asChild className="my-5">
                    <Button aria-label="Actions sur l'adhésion">
                        Traiter le dossier
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                    <DropdownMenuItem
                        onSelect={async (e) => {
                            e.preventDefault();
                            setIsDetailsOpen(true);
                            if (!details) {
                                setIsLoadingDetails(true);
                                const result = await getMembershipDetailsAction(id);
                                if (result.success) {
                                    setDetails(result.data);
                                }
                                setIsLoadingDetails(false);
                            }
                        }}
                    >
                        <Eye className="mr-2 h-4 w-4" />
                        Voir les détails
                    </DropdownMenuItem>

                    {/* Action de validation */}
                    {canValidate && (
                        <DropdownMenuItem onClick={handleValidate} className="text-green-600 focus:text-green-700 focus:bg-green-50 cursor-pointer">
                            {isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <CheckCircle className="mr-2 h-4 w-4" />}
                            Valider le dossier
                        </DropdownMenuItem>
                    )}

                    {!isPaid && status === 'PENDING' && (
                        <DropdownMenuItem disabled className="opacity-50 cursor-not-allowed italic">
                            <Banknote className="mr-2 h-4 w-4" />
                            Attente paiement
                        </DropdownMenuItem>
                    )}


                    {/* Le bouton Refuser */}
                    {status !== 'REJECTED' && status !== 'VALIDATED' && (
                        <DropdownMenuItem
                            onSelect={(e) => {
                                e.preventDefault();
                                setIsRefuseDialogOpen(true);
                            }}
                            className="text-red-600 focus:text-red-700 focus:bg-red-50 cursor-pointer"
                        >
                            <XCircle className="mr-2 h-4 w-4" />
                            Refuser le dossier
                        </DropdownMenuItem>
                    )}

                    {/* Le bouton Supprimer */}
                    {status !== 'VALIDATED' && (
                        <DropdownMenuItem
                            onSelect={(e) => {
                                e.preventDefault();
                                setIsDeleteDialogOpen(true);
                            }}
                            className="text-slate-600 focus:text-slate-700 focus:bg-slate-50 cursor-pointer"
                        >
                            <Trash2 className="mr-2 h-4 w-4" />
                            Supprimer la demande
                        </DropdownMenuItem>
                    )}

                    {status === 'REJECTED' && (
                        <DropdownMenuItem disabled className="opacity-50 cursor-not-allowed italic">
                            En attente de correction...
                        </DropdownMenuItem>
                    )}
                </DropdownMenuContent>
            </DropdownMenu>

            {/* Dialog Refus */}
            <AlertDialog open={isRefuseDialogOpen} onOpenChange={setIsRefuseDialogOpen}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Refuser ce dossier ?</AlertDialogTitle>
                        <AlertDialogDescription>
                            Le statut passera à <strong>REFUSÉ</strong>.<br />
                            L'adhérent devra corriger ses informations.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel disabled={isPending}>Annuler</AlertDialogCancel>
                        <AlertDialogAction
                            onClick={(e) => {
                                e.preventDefault();
                                handleRefuse();
                            }}
                            disabled={isPending}
                            className="bg-red-600 hover:bg-red-700"
                        >
                            {isPending ? "Traitement..." : "Confirmer le refus"}
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>

            {/* Dialog Suppression */}
            <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Supprimer cette demande ?</AlertDialogTitle>
                        <AlertDialogDescription>
                            Cette action est irréversible. L'adhésion et son paiement associé seront définitivement supprimés.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel disabled={isPending}>Annuler</AlertDialogCancel>
                        <AlertDialogAction
                            onClick={(e) => {
                                e.preventDefault();
                                handleDelete();
                            }}
                            disabled={isPending}
                            className="bg-slate-900 text-white hover:bg-slate-800"
                        >
                            {isPending ? "Suppression..." : "Confirmer la suppression"}
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>

            <Dialog open={isDetailsOpen} onOpenChange={setIsDetailsOpen}>
                <DialogContent className=" max-h-[90vh] overflow-y-auto">
                    <DialogHeader>
                        <DialogTitle>Détails de la demande</DialogTitle>
                    </DialogHeader>
                    {isLoadingDetails ? (
                        <div className="flex justify-center items-center py-12">
                            <Loader2 className="w-8 h-8 animate-spin text-primary" />
                        </div>
                    ) : details ? (
                        <div className="space-y-6">
                            <div className="flex flex-col">
                                <div className="flex justify-between">
                                    <span className="font-semibold">{details.user.name} {details.user.lastname}</span>
                                    <span
                                        className={
                                            cn(
                                                details.status === 'VALIDATED'
                                                    ? 'text-green-600'
                                                    : details.status === 'REJECTED'
                                                        ? 'text-red-600'
                                                        : 'text-yellow-600', "font-bold")
                                        }
                                    >
                                        {details.status === 'VALIDATED' ? 'Validé' : details.status === 'REJECTED' ? 'Refusé' : 'À vérifier'}
                                    </span>
                                </div>
                                <div className="flex flex-col space-y-1">
                                    <BodyDetail >
                                        Demande créée le {new Date(details.createdAt).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' })}
                                    </BodyDetail>
                                    <BodyDetail>
                                        Dernière modification le {new Date(details.updatedAt).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' })}
                                    </BodyDetail>
                                </div>
                            </div>

                            <div className="flex flex-col space-y-4">
                                <div className="space-y-2">
                                    <Title4 className="text-muted-foreground">Contact</Title4>
                                    <div className="space-y-1">
                                        <BodyDescription className="text-sm font-medium">{details.user.email}</BodyDescription>
                                        <BodyDescription className="text-sm font-medium">{details.user.phone || "Pas de téléphone"}</BodyDescription>
                                        <BodyDescription className="text-sm font-medium">{details.user.address}, {details.user.zipCode} {details.user.city}</BodyDescription>
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <Title4 className="text-muted-foreground">Type d'adhésion</Title4>
                                    <div className="space-y-1">
                                        <BodyDescription >{formatMembershipType(details.type)}</BodyDescription>
                                        {details.ffaLicenseNumber && (
                                            <BodyDescription >N° Licence : {details.ffaLicenseNumber}</BodyDescription>
                                        )}
                                        {details.partner && (
                                            <BodyDescription>Partenaire : {details.partner.user.name} {details.partner.user.lastname}</BodyDescription>
                                        )}
                                        {details.previousClub && (
                                            <BodyDescription>Ancien club : {details.previousClub}</BodyDescription>
                                        )}
                                    </div>
                                </div>
                                {details.certificateUrl ? (
                                    <div className="space-y-2">
                                        <Title4 className="text-muted-foreground">Justificatif</Title4>
                                        <DownloadLink url={details.certificateUrl} text="Consulter l'attestation PPS" />
                                    </div>
                                ) : (
                                    <ErrorText>Document manquant</ErrorText>
                                )}
                            </div>
                        </div>
                    ) : (
                        <div className="py-12 text-center text-slate-500">
                            Données indisponibles.
                        </div>
                    )}
                </DialogContent>
            </Dialog>
        </>
    );
}

function formatMembershipType(type: string) {
    const map: Record<string, string> = {
        'INDIVIDUAL': 'Individuel',
        'YOUNG': 'Jeune',
        'LICENSE_RUNNING': 'Licence FFA',
        'COUPLE': 'Couple'
    };
    return map[type] || type;
}