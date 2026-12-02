'use client'

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { CreditCard } from "lucide-react";
import EmptyCategory from "@/components/common/feedback/EmptyCategory";
import PaymentRowActions from "./PaymentRowActions";
import { getAssetUrl } from "@/src/lib/utils";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { PaymentStatus, PaymentMethod } from "@/prisma/generated/enums";
import { UserName } from "@/components/ui/user-name";

interface AdminPaymentsListProps {
  payments: any[];
}

const getStatusInfo = (status: PaymentStatus) => {
  switch (status) {
    case PaymentStatus.PAID:
      return { label: 'Payé', color: 'text-primary' };
    case PaymentStatus.FAILED:
      return { label: 'Échoué', color: 'text-destructive' };
    case PaymentStatus.PENDING:
    default:
      return { label: 'En attente', color: 'text-yellow-600' };
  }
};

const getMethodLabel = (method: PaymentMethod) => {
  switch (method) {
    case PaymentMethod.CHECK: return 'Chèque';
    case PaymentMethod.TRANSFER: return 'Virement';
    case PaymentMethod.CASH: return 'Espèces';
    default: return method;
  }
};

export default function AdminPaymentsList({ payments }: AdminPaymentsListProps) {
  if (!payments || payments.length === 0) {
    return (
      <EmptyCategory emptyIcon={CreditCard} text="Aucun paiement trouvé" />
    );
  }

  return (
    <div className="overflow-hidden rounded-sm border bg-background shadow-sm">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Membre</TableHead>
            <TableHead>Montant</TableHead>
            <TableHead>Méthode</TableHead>
            <TableHead>Date</TableHead>
            <TableHead>Statut</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {payments.map((p) => {
            const statusInfo = getStatusInfo(p.status);
            return (
              <TableRow key={p.id} className="hover:bg-muted/50 transition-colors">
                <TableCell className="font-medium whitespace-nowrap">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-8 w-8 border shrink-0">
                      <AvatarImage
                        src={p.user.profileImageUrl ? getAssetUrl(p.user.profileImageUrl) : undefined}
                        className="object-cover"
                      />
                      <AvatarFallback className="bg-muted text-muted-foreground font-bold uppercase text-xs">
                        {p.user.name?.[0]}{p.user.lastname?.[0]}
                      </AvatarFallback>
                    </Avatar>
                    <div className="whitespace-nowrap text-sm">
                      <UserName name={p.user.name} lastname={p.user.lastname} />
                    </div>
                  </div>
                </TableCell>
                <TableCell className="text-sm font-semibold whitespace-nowrap">
                  {p.amount.toFixed(2)} €
                </TableCell>
                <TableCell className="text-sm text-muted-foreground whitespace-nowrap">
                  {getMethodLabel(p.method)}
                </TableCell>
                <TableCell className="text-sm text-muted-foreground whitespace-nowrap">
                  {new Date(p.createdAt).toLocaleDateString('fr-FR')}
                </TableCell>
                <TableCell className="whitespace-nowrap">
                  <span className={`text-xs font-semibold ${statusInfo.color}`}>
                    {statusInfo.label}
                  </span>
                </TableCell>
                <TableCell className="text-right">
                  <PaymentRowActions id={p.id} status={p.status} />
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
}