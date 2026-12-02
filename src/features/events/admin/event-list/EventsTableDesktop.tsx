// src/features/events/admin/EventsTableDesktop.tsx

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Star } from "lucide-react";
import { EventRowActions } from "./EventRowAction";
import type { EventItem } from "../../dal";
import EventParticipantsModal from "@/components/ui/EventParticipantsModal";

interface EventsProps {
    events: EventItem[];
}

export default function EventsTableDesktop({ events }: EventsProps) {
    return (
        <div className='overflow-hidden rounded-md border bg-background'>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Nom</TableHead>
                        <TableHead>Date de début</TableHead>
                        <TableHead>Jusqu'à</TableHead>
                        <TableHead>Location</TableHead>
                        <TableHead>Type</TableHead>
                        <TableHead className="text-center">Participants</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {events?.map((event) => {
                        return (
                            <TableRow key={event.id}>
                                <TableCell className="font-medium">
                                    <div className="flex items-center gap-2">
                                        <span>{event.title}</span>
                                        {event.isFeatured && (
                                            <Badge variant="default" size="sm">
                                                <Star className="fill-current" />
                                                À la une
                                            </Badge>
                                        )}
                                    </div>
                                </TableCell>
                                <TableCell>
                                    {event.dateStart
                                        ? new Date(event.dateStart).toLocaleDateString("fr-FR", {
                                            day: "numeric",
                                            month: "short",
                                            year: "numeric",
                                            timeZone: "Europe/Paris"
                                        })
                                        : "Pas de date"
                                    }
                                </TableCell>
                                <TableCell>
                                    {event.dateEnd
                                        ? new Date(event.dateEnd).toLocaleDateString("fr-FR", {
                                            day: "numeric",
                                            month: "short",
                                            year: "numeric",
                                            timeZone: "Europe/Paris"
                                        })
                                        : "-"
                                    }
                                </TableCell>
                                <TableCell>{event.location}</TableCell>
                                <TableCell>
                                    <span className="capitalize">{event.type.replace('_', ' ').toLowerCase()}</span>
                                </TableCell>

                                <TableCell>
                                    <div className="flex items-center justify-center">
                                        <EventParticipantsModal
                                            eventId={event.id}
                                            eventTitle={event.title}
                                            participantCount={event.participantCount}
                                            isAdmin={true}
                                        />
                                    </div>
                                </TableCell>

                                <TableCell className="text-right">
                                    <EventRowActions eventId={event.id} isFeatured={event.isFeatured} />
                                </TableCell>
                            </TableRow>
                        )
                    })}
                </TableBody>
            </Table>
        </div>
    );
}