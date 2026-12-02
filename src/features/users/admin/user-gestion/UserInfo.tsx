import { AdminUserDetails } from "@/src/lib/dto";
import { Badge } from "@/components/ui/badge";
import { ReactNode } from "react";
import { UserStatusControl } from "./UserStatusCOntrol";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { dateFormat, formatGender, formatRole, formatStatus, getAssetUrl } from "@/src/lib/utils";
import { BodyDescription, Title3, Title4 } from "@/components/ui/typography";



interface UserInfoProps {
    user: AdminUserDetails;
}

export default function UserInfo({ user }: UserInfoProps) {
    return (
        <div className="grid grid-cols-1 md:grid-cols-1 gap-4">
            <article className="flex items-center gap-6 mb-4">
                <Avatar className="w-24 h-24 border-2 border-primary/10">
                    <AvatarImage src={user.profileImageUrl ? getAssetUrl(user.profileImageUrl) : undefined} className="object-cover" />
                    <AvatarFallback className="text-2xl bg-primary/5 text-primary">
                        {user.name[0]}{user.lastname[0]}
                    </AvatarFallback>
                </Avatar>
                <div>
                    <Title3 className='text-md sm:text-lg lg:lg'>{user.name} {user.lastname}</Title3>
                    <BodyDescription className="text-muted-foreground">{user.email}</BodyDescription>
                </div>
            </article>

            <article >
                <Title4 className='text-muted-foreground mb-1'>Informations Personnelles</Title4>
                <div className="flex flex-col space-y-1">
                    <InfoRow label="Prénom" value={user.name} />
                    <InfoRow label="Nom" value={user.lastname} />
                    <InfoRow label="Genre" value={formatGender(user.genre)} />
                    <InfoRow
                        label="Date de naissance"
                        value={user.birthdate ? dateFormat(user.birthdate) : "Non renseignée"}
                    />
                </div>
            </article>

            <article >
                <Title4 className='text-muted-foreground mb-1'>Contact et Adresse</Title4>
                <div className="flex flex-col space-y-1">
                    <InfoRow label="Email" value={user.email || "Non renseigné"} />
                    <InfoRow label="Téléphone" value={user.phone || "Non renseigné"} />
                    <InfoRow label="Adresse" value={user.address || "Non renseignée"} />
                    <InfoRow label="Code Postal" value={user.zipCode || "Non renseigné"} />
                    <InfoRow label="Ville" value={user.city || "Non renseignée"} />
                </div>
            </article>

            <article >
                <Title4 className='text-muted-foreground mb-1'>Compte & Permissions</Title4>
                <div className="flex flex-col space-y-1">
                    <InfoRow
                        label="Statut"
                        value={formatStatus(user.status)}
                    />
                    <InfoRow label="Rôle" value={formatRole(user.role)} />
                    <InfoRow
                        label="Enregistré le"
                        value={user.createdAt ? user.createdAt : "Inconnue"}
                    />
                </div>
            </article>

            <article >
                <Title4 className='text-muted-foreground mb-1'>Contact d'Urgence</Title4>
                <div className="flex flex-col space-y-1">
                    <InfoRow label="Prénom" value={user.emergencyName || "Non renseigné"} />
                    <InfoRow label="Nom" value={user.emergencyLastName || "Non renseigné"} />
                    <InfoRow label="Téléphone" value={user.emergencyPhone || "Non renseigné"} />
                </div>
            </article>

            <article>
                <Title4 className='text-muted-foreground mb-1'>Préférences Annuaire</Title4>
                <div className="flex flex-col space-y-1">
                    <InfoRow label="Afficher l'email" value={user.showEmailDirectory ? "Oui" : "Non"} />
                    <InfoRow label="Afficher le téléphone" value={user.showPhoneDirectory ? "Oui" : "Non"} />
                </div>
            </article>
            <UserStatusControl
                userId={user.id}
                isActive={user.status}
            />
        </div>
    );
}

interface InfoRowProps {
    label: string;
    value: ReactNode;
}

export function InfoRow({ label, value }: InfoRowProps) {
    return (
        <div className="grid grid-cols-4 items-center py-1.5">
            <span className="text-muted-foreground font-semibold col-span-2 sm:col-span-1 text-sm">{label}</span>
            <span className="font-semibold col-span-2 sm:col-span-1  text-sm">{value}</span>
        </div>
    );
}