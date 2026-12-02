"use client";

import { useMemo, useState, useTransition } from "react";
import { Bed, Car, Users, Utensils } from "lucide-react";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { Title4, BodyP, BodyDetail, BodyDescription } from "@/components/ui/typography";
import { cn } from "@/src/lib/utils";
import { UserName } from "@/components/ui/user-name";
import { getEventParticipantsAction } from "../../src/features/events/events.actions";
import { ParticipantItem } from "../../src/features/events/dal";
import ExportEventButton from "@/src/features/events/admin/event-list/ExportEventButton";

type RegistrationItem = ParticipantItem;

interface EventParticipantsModalProps {
    eventId: string;
    eventTitle?: string;
    participantCount?: number;
    isAdmin?: boolean;
}

type FilterType = "all" | "meals" | "accommodations" | "carpooling";

export default function EventParticipantsModal({
    eventId,
    eventTitle,
    participantCount = 0,
    isAdmin = false,
}: EventParticipantsModalProps) {
    const [selectedFilter, setSelectedFilter] = useState<FilterType>("all");
    const [data, setData] = useState<RegistrationItem[] | null>(null);
    const [error, setError] = useState(false);
    const [isPending, startTransition] = useTransition();

    // Fetch only when the modal is opened, and only once
    function handleOpenChange(open: boolean) {
        if (!open || data !== null || isPending) return;

        setError(false);
        startTransition(async () => {
            const res = await getEventParticipantsAction(eventId);
            if (res.success) {
                setData(res.data);
            } else {
                setError(true);
            }
        });
    }

    const registrations = useMemo(() => data ?? [], [data]);

    // Compteurs pour chaque chip
    const counts = useMemo(() => {
        const total = registrations.length;
        const mealsCount = registrations.filter(r => (r.meals?.length ?? 0) > 0).length;
        const accCount = registrations.filter(r => (r.accommodations?.length ?? 0) > 0).length;
        const carpoolCount = registrations.filter(r => Boolean(r.carpooling)).length;

        return {
            all: total,
            meals: mealsCount,
            accommodations: accCount,
            carpooling: carpoolCount,
        };
    }, [registrations]);

    // Filtrage des participants selon le chip
    const filteredRegistrations = useMemo(() => {
        if (selectedFilter === "meals") {
            return registrations.filter(r => (r.meals?.length ?? 0) > 0);
        }
        if (selectedFilter === "accommodations") {
            return registrations.filter(r => (r.accommodations?.length ?? 0) > 0);
        }
        if (selectedFilter === "carpooling") {
            return registrations.filter(r => Boolean(r.carpooling));
        }
        return registrations;
    }, [registrations, selectedFilter]);

    // Groupement par distance
    const groupedByDistance = useMemo(() => {
        const groups: Record<string, RegistrationItem[]> = {};

        filteredRegistrations.forEach((reg) => {
            const distanceKey = reg.distance?.trim() || "Général";
            if (!groups[distanceKey]) {
                groups[distanceKey] = [];
            }
            groups[distanceKey].push(reg);
        });

        return groups;
    }, [filteredRegistrations]);

    if (!participantCount || participantCount === 0) {
        return (
            <div className="flex items-center gap-2 text-muted-foreground">
                <Users size={15} className="text-primary shrink-0" />
                <BodyDescription className="text-muted-foreground font-semibold ">Aucun inscrit pour le moment</BodyDescription>
            </div>
        );
    }

    const filterChips: { id: FilterType; label: string; count: number }[] = [
        { id: "all", label: "Tous", count: counts.all },
        { id: "meals", label: "Repas", count: counts.meals },
        { id: "accommodations", label: "Hébergement", count: counts.accommodations },
        { id: "carpooling", label: "Covoiturage", count: counts.carpooling },
    ];

    const isLoading = isPending || (data === null && !error);

    return (
        <Dialog onOpenChange={handleOpenChange}>
            <DialogTrigger asChild>
                <button
                    type="button"
                    className="flex items-center gap-2 text-left group cursor-pointer transition-colors focus:outline-none"
                >
                    <Users size={15} className="text-primary shrink-0 transition-transform group-hover:scale-110" />
                    <BodyDescription className="text-primary hover:text-primary/80 underline-offset-4 group-hover:underline font-semibold">
                        ({participantCount}) Participants
                    </BodyDescription>
                </button>
            </DialogTrigger>

            <DialogContent>
                <DialogHeader className="pr-8">
                    <div className="flex items-center justify-between gap-2">
                        <DialogTitle>
                            {eventTitle ? `${eventTitle} - ` : ""}({participantCount}) Participants
                        </DialogTitle>
                        {isAdmin && participantCount > 0 && (
                            <ExportEventButton
                                eventId={eventId}
                                participantCount={participantCount}
                                showText
                            />
                        )}
                    </div>
                </DialogHeader>

                {error ? (
                    <div className="text-center py-10 text-muted-foreground space-y-3">
                        <BodyDetail>Impossible de charger les participants.</BodyDetail>
                        <button
                            type="button"
                            className="text-primary underline underline-offset-4 text-sm cursor-pointer"
                            onClick={() => handleOpenChange(true)}
                        >
                            Réessayer
                        </button>
                    </div>
                ) : isLoading ? (
                    <div className="text-center py-10 text-muted-foreground">
                        <BodyDetail>Chargement…</BodyDetail>
                    </div>
                ) : (
                    <>
                        {/* Filtres Chips */}
                        <div className="flex flex-wrap items-center gap-2 ">
                            {filterChips.map((chip) => {
                                const isSelected = selectedFilter === chip.id;
                                return (
                                    <button
                                        key={chip.id}
                                        type="button"
                                        onClick={() => setSelectedFilter(chip.id)}
                                        className={cn(
                                            "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-colors border cursor-pointer",
                                            isSelected
                                                ? "bg-primary text-primary-foreground border-primary shadow-sm"
                                                : "bg-background text-muted-foreground border-border/60 hover:text-foreground hover:bg-muted/50"
                                        )}
                                    >
                                        <span>{chip.label}</span>
                                        <span
                                            className={cn(
                                                "text-[10px] font-semibold px-1.5 py-0.2 rounded-full",
                                                isSelected
                                                    ? "text-primary-foreground"
                                                    : "text-muted-foreground"
                                            )}
                                        >
                                            ({chip.count})
                                        </span>
                                    </button>
                                );
                            })}
                        </div>

                        <div className="min-h-0 flex-1 overflow-y-auto space-y-4 pt-2 pb-4">
                            {Object.keys(groupedByDistance).length === 0 ? (
                                <div className="text-center py-10 text-muted-foreground">
                                    <BodyDetail>Aucun participant ne correspond à ce filtre.</BodyDetail>
                                </div>
                            ) : (
                                Object.entries(groupedByDistance).map(([distance, members]) => (
                                    <section key={distance} className="space-y-3">
                                        <div className="flex items-center justify-between border-b pb-2">
                                            <Title4 className="text-muted-foreground">
                                                {distance} ({members.length})
                                            </Title4>
                                            {isAdmin && (
                                                <ExportEventButton
                                                    eventId={eventId}
                                                    participantCount={members.length}
                                                    participation={distance === "Général" ? undefined : distance}
                                                />
                                            )}
                                        </div>

                                        {/* Lignes des membres filtrés */}
                                        <div className="flex flex-col gap-3 divide-y divide-border/40">
                                            {members.map((reg) => (
                                                <ParticipantRow
                                                    key={reg.id}
                                                    registration={reg}
                                                    currentFilter={selectedFilter}
                                                />
                                            ))}
                                        </div>
                                    </section>
                                ))
                            )}
                        </div>
                    </>
                )}
            </DialogContent>
        </Dialog>
    );
}

function ParticipantRow({
    registration,
    currentFilter,
}: {
    registration: RegistrationItem;
    currentFilter: FilterType;
}) {
    const { user, meals, accommodations, carpooling } = registration;

    const showMeals = (currentFilter === "all" || currentFilter === "meals") && (meals?.length ?? 0) > 0;
    const showAccommodations = (currentFilter === "all" || currentFilter === "accommodations") && (accommodations?.length ?? 0) > 0;
    // Si filtre "carpooling", on montre le nom du participant sans badge supplémentaire (ou juste les options autorisées)
    const showCarpoolingBadge = currentFilter === "all" && Boolean(carpooling);

    const hasVisibleOptions = showMeals || showAccommodations || showCarpoolingBadge;

    return (
        <div className="flex flex-col gap-2">
            <div className="flex gap-2 items-center">
                <UserName className="text-sm" name={user.name} lastname={user.lastname} />
                {showCarpoolingBadge && (
                    <Car className="text-primary" size={20} />
                )}
            </div>
            {/* Badges contextuels selon le filtre actif */}
            {hasVisibleOptions && (
                <div className="flex flex-col gap-1 text-xs">
                    {showMeals && meals.map((meal, idx) => (
                        <div key={idx} className="flex items-center gap-1 text-primary">
                            <Utensils size={10} /> <BodyDescription>{meal}</BodyDescription>
                        </div>
                    ))}
                    {showAccommodations && accommodations.map((acc, idx) => (
                        <div key={idx} className="flex items-center gap-1 text-primary">
                            <Bed size={10} /> <BodyDescription>{acc}</BodyDescription>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}