'use client'

import { Badge } from "@/components/ui/badge";
import { ExternalLink, BookUser, CreditCard, Banknote } from "lucide-react";
import EmptyCategory from "@/components/common/feedback/EmptyCategory";
import MembershipRowActions from "./MembershipRowActions";
import { cn } from "@/src/lib/utils";
import { UserName } from "@/components/ui/user-name";
import { BodyDescription, BodyDetail } from "@/components/ui/typography";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

interface MembershipWithRelations {
    id: string;
    type: string;
    status: string;
    certificateUrl?: string | null;
    ffaLicenseNumber?: string | null;
    user: {
        name: string;
        lastname: string;
        email: string;
        phone: string | null;
    };
    payment?: {
        status: string;
        amount: number;
    } | null;
    partner?: {
        payment?: {
            status: string;
        } | null;
    } | null;
}

interface MembershipListProps {
    memberships: MembershipWithRelations[];
}

export default function MembershipList({ memberships }: MembershipListProps) {
    if (!memberships || memberships.length === 0) {
        return (
            <EmptyCategory emptyIcon={BookUser} text="Aucune adhésion trouvée" />
        );
    }
    return (
        <RowItemAccordeon memberships={memberships} />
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



function RowItemAccordeon({ memberships }: MembershipListProps) {
    return (
        <Accordion type="multiple">
            {memberships.map((m) => {
                const finalPaymentStatus = m.payment?.status || m.partner?.payment?.status;
                const isPaid = finalPaymentStatus === 'PAID';

                return (
                    <AccordionItem key={m.id} value={String(m.id)}>
                        <AccordionTrigger className="data-[state=open]:underline">
                            <span className="font-semibold">{m.user.name} {m.user.lastname}</span>
                        </AccordionTrigger>
                        <AccordionContent>
                            <div className="flex flex-col gap-1">
                                <BodyDescription>
                                    Type : <span className="font-bold">{formatMembershipType(m.type)}</span>
                                </BodyDescription>
                                <BodyDescription>
                                    État du paiement : <span className="font-bold">{isPaid ? 'Payé' : 'En attente'}</span>
                                </BodyDescription>
                            </div>
                            <MembershipRowActions
                                id={m.id}
                                status={m.status}
                                paymentStatus={finalPaymentStatus}
                            />
                        </AccordionContent>
                    </AccordionItem>
                );
            })}
        </Accordion>
    );
}