'use client'

import { Button } from "@/components/ui/button";
import { AlertCircle, CheckCircle, Clock } from "lucide-react";
import ErrorCard from "@/components/common/feedback/ErrorCard";
import { MembershipForm } from "./MembershipForm";
import { UpdatePPSForm } from "./UpdatePPSForm";
import { MembershipStatus } from "@/prisma/generated/enums";
import { memberCardPdf } from "../memberCardPdf";
import { BodyDescription, BodyP, Title3, Title4 } from "@/components/ui/typography";
import DownloadLink from "@/components/ui/DownloadLink";
import ErrorText from "@/components/common/feedback/ErrorText";

const STATUS_INFO = {
    [MembershipStatus.PENDING]: {
        label: "En attente",
        color: "bg-yellow-500/10 text-yellow-700 border-yellow-200",
        icon: Clock
    },
    [MembershipStatus.VALIDATED]: {
        label: "Validée",
        color: "bg-green-500/10 text-green-700 border-green-200",
        icon: CheckCircle
    },
    [MembershipStatus.REJECTED]: {
        label: "Refusée",
        color: "bg-red-500/10 text-red-700 border-red-200",
        icon: AlertCircle
    },
};

const TYPE_LABELS: Record<string, string> = {
    INDIVIDUAL: "Individuel",
    YOUNG: "Jeune (-18)",
    LICENSE_RUNNING: "Licence Running (FFA)",
    COUPLE: "Couple"
};

interface UserMembershipDashboardProps {
    user: any;
    season: any;
    membership: any;
}

export default function UserMembershipDashboard({ user, season, membership }: UserMembershipDashboardProps) {

    if (!season) {
        return (
            <ErrorCard
                title="Inscriptions fermées"
                message="Aucune saison n'est ouverte aux inscriptions pour le moment."
            />
        );
    }

    const isIncompletePartner = membership &&
        membership.type === 'COUPLE' &&
        !membership.ffaLicenseNumber &&
        !membership.certificateUrl &&
        membership.status === 'PENDING';

    if (membership && membership.status !== 'REJECTED' && !isIncompletePartner) {
        const status = membership.status as MembershipStatus;
        const info = STATUS_INFO[status] || STATUS_INFO.PENDING;
        const Icon = info.icon;

        return (
            <div>
                <div className="flex gap-3">
                    <Title3 className="text-muted-foreground">
                        Saison {season.name}
                    </Title3>
                    <div className="flex gap-1 items-center ">
                        <Icon className="text-primary" size={20} />
                        <BodyDescription className="text-primary">{info.label}</BodyDescription>
                    </div>
                </div>
                <div className="flex-col space-y-6">
                    <div className="grid grid-cols-1 my-2 space-y-2">
                        <div>
                            <BodyDescription>Type d'offre</BodyDescription>
                            <BodyP className="font-semibold">
                                {TYPE_LABELS[membership.type] || membership.type}
                            </BodyP>
                        </div>
                        <div>
                            <div>
                                <BodyDescription>Date de demande</BodyDescription>
                                <BodyP className="font-semibold">
                                    {new Date(membership.createdAt).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}
                                </BodyP>
                            </div>
                        </div>

                        <div>
                            <div>
                                <BodyDescription>Paiement</BodyDescription>
                                <BodyP className="font-semibold">
                                    {membership.paymentMethod || "Virement"}
                                </BodyP>
                            </div>
                        </div>
                    </div>

                    {status === 'VALIDATED' ? (
                        <div
                            onClickCapture={(e) => {
                                e.preventDefault();
                                memberCardPdf({
                                    userData: user,
                                    memberShipData: membership,
                                    season: season
                                });
                            }}
                        >
                            <DownloadLink
                                url="#"
                                text="Télécharger ma carte"
                            />
                        </div>
                    ) : (
                        <div className="flex-col">
                            <Button disabled>
                                Télécharger ma carte
                            </Button>
                            <ErrorText>Votre demande est en cours de validation par le bureau. Un email de confirmation vous sera envoyé prochainement.</ErrorText>
                        </div>
                    )}
                    {!membership.ffaLicenseNumber && (
                        <div className="animate-in fade-in flex-col space-y-3">
                            <div className="space-y-1">
                                <Title4 className='text-muted-foreground mb-1'>Mettre à jour mon attestation PPS</Title4>
                                <BodyDescription>
                                    Votre attestation PPS a expiré ou va bientôt expirer ? Vous pouvez charger la nouvelle version ci-dessous. Votre dossier repassera temporairement en attente de validation par l'administration.
                                </BodyDescription>
                            </div>
                            <UpdatePPSForm currentCertificateUrl={membership.certificateUrl} />
                        </div>
                    )}

                </div>
            </div>
        );
    }

    const formTitle = !membership
        ? "Nouvelle adhésion"
        : isIncompletePartner
            ? "Compléter mon dossier"
            : "Corriger ma demande";

    return (
        <div className="space-y-10 ">
            {membership && membership.status === 'REJECTED' && (
                <div className="animate-in fade-in slide-in-from-top-4 duration-500">
                    <ErrorCard
                        title="Dossier incomplet ou refusé"
                        message="Votre précédente demande n'a pas pu être validée. Veuillez corriger les points indiqués et soumettre à nouveau le formulaire."
                    />
                </div>
            )}
            <div className="space-y-3 text-center md:text-left">
                <Title3 className="text-muted-foreground">
                    Saison {season.name}
                </Title3>
                <Title4 className='text-primary mb-1'>{formTitle}</Title4>
                <BodyDescription>
                    Rejoignez les Foulées Avrillaises pour une nouvelle saison de course et de convivialité.
                </BodyDescription>
            </div>
            <MembershipForm
                userProfile={user}
                season={season}
                initialData={membership}
            />
        </div>
    );
}
