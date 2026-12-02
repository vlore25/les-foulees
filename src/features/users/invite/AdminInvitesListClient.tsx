"use client"

import { useState, useTransition } from "react";
import { Calendar, UserPlus, Send, Copy, User, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Invitation } from "@prisma/client";
import { resendInviteAction } from "../user.action";
import { toast } from "sonner";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import InputSearch from "@/components/ui/InputSearch";
import EmptyCategory from "@/components/common/feedback/EmptyCategory";
import { BodyDetail } from "@/components/ui/typography";

function CopyLinkButton({ token }: { token: string }) {
    const handleCopy = () => {
        const url = `${window.location.origin}/inscription?token=${token}`;
        navigator.clipboard.writeText(url);
        toast.success("Lien copié dans le presse-papiers");
    };

    return (
        <Button variant="ghost" size="icon" onClick={handleCopy} className="h-8 w-8 text-slate-500 hover:text-primary" title="Copier le lien d'invitation">
            <Copy size={14} />
        </Button>
    );
}

function ResendButton({ email }: { email: string }) {
    const [isPending, startTransition] = useTransition();

    const handleResend = () => {
        startTransition(async () => {
            const res = await resendInviteAction(email);
            if (res?.success) {
                toast.success(res.message);
            } else {
                toast.error(res?.message || "Erreur lors du renvoi");
            }
        });
    };

    return (
        <Button size="sm" onClick={handleResend} disabled={isPending}>
            <Send size={14} className="mr-2" />
            {isPending ? 'Envoi...' : 'Renvoyer'}
        </Button>
    );
}

export default function AdminInvitesListClient({ invitations }: { invitations: Invitation[] }) {
    const [search, setSearch] = useState("");

    const filteredInvites = invitations.filter(invite =>
        invite.email.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="space-y-6">
            <div className="flex flex-col gap-2 md:flex-row md:items-center">
                <div className="w-full lg:max-w-md">
                    <InputSearch
                        placeholder="Rechercher une invitation"
                        value={search}
                        onChange={setSearch}
                    />
                </div>

                <Button asChild className="w-full md:w-auto">
                    <Link href="/admin/utilisateurs/inviter">
                        <UserPlus size={16} className="mr-2" />
                        Nouveau membre
                    </Link>
                </Button>
            </div>

            {filteredInvites.map((invite) => (
                <div
                    key={invite.id}
                    className="flex justify-between hover:bg-accent transition-colors text-left group w-full lg:max-w-md"
                >
                    <div className="flex items-center gap-2 min-w-0">
                        <div className="flex flex-col min-w-0">
                            <div className="text-slate-900 text-sm tracking-tight truncate">
                                {invite.email}
                            </div>
                            <div className="flex items-center gap-2">
                                <Calendar size={15} className="text-primary" />
                                <BodyDetail>
                                    Créée le {new Date(invite.createdAt).toLocaleDateString('fr-FR')}
                                </BodyDetail>
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                        <CopyLinkButton token={invite.token} />
                        <ResendButton email={invite.email} />
                    </div>
                </div>
            ))}

            {filteredInvites.length === 0 && (
                <EmptyCategory emptyIcon={User} text="Aucune invitation trouvée" />
            )}
        </div>
    );
}