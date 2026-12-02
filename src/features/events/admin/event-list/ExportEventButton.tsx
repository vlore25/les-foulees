// src/features/events/admin/event-list/ExportEventButton.tsx
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Download, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { exportEventParticipantsAction } from "../../events.actions";
import { cn } from "@/src/lib/utils";

interface ExportBtnProps {
    eventId: string;
    participantCount: number;
    participation?: string;
    showText?: boolean;
    variant?: "ghost" | "outline" | "default" | "secondary";
    className?: string;
}

export default function ExportEventButton({
    eventId,
    participantCount,
    participation,
    showText = false,
    variant = "ghost",
    className,
}: ExportBtnProps) {
    const [isLoading, setIsLoading] = useState(false);

    const handleExport = async () => {
        if (participantCount === 0) {
            toast.info("Aucun participant à exporter.");
            return;
        }

        setIsLoading(true);
        try {
            const result = await exportEventParticipantsAction(eventId, participation);

            if (!result.success || !result.csv) {
                toast.error(result.message || "Erreur lors de l'export.");
                return;
            }

            const blob = new Blob(["\uFEFF" + result.csv], { type: 'text/csv;charset=utf-8;' });
            const url = URL.createObjectURL(blob);

            const link = document.createElement('a');
            link.href = url;

            const cleanTitle = (result.title || "evenement").replace(/\s+/g, '_').toLowerCase();
            const cleanParticipation = participation ? `_${participation.replace(/\s+/g, '_').toLowerCase()}` : '';

            link.setAttribute('download', `inscrits_${cleanTitle}${cleanParticipation}.csv`);

            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);

            toast.success("Export réussi !");
        } catch (error) {
            toast.error("Erreur serveur lors de l'export.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <Button
            variant={variant}
            size={showText ? "sm" : "icon"}
            onClick={handleExport}
            disabled={isLoading || participantCount === 0}
            title={participation ? `Exporter les inscrits (${participation})` : "Exporter tous les inscrits (.csv)"}
            className={cn("cursor-pointer", showText ? "h-8 px-2.5 gap-1.5" : "h-7 w-7", className)}
        >
            {isLoading ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin text-primary" />
            ) : (
                <Download className="w-3.5 h-3.5 text-primary" />
            )}
            {showText && <span className="text-xs font-semibold">Exporter (.csv)</span>}
        </Button>
    );
}