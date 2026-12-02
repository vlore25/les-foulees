
"use client";
import { useState } from "react";
import { CalendarX } from "lucide-react";
import EmptyCategory from "@/components/common/feedback/EmptyCategory";
import EventFilter from "@/components/common/EventFilter";
import { EventItem } from "../dal";
import EventCard from "@/components/ui/event-card";

interface EventsProps {
    events: EventItem[];
}

export default function EventsListMembers({ events }: EventsProps) {

    const [filter, setFilter] = useState<"future" | "past">("future");

    const now = new Date();
    const futureEventsCount = events.filter(event => {
        const eventDate = event.dateStart ? new Date(event.dateStart) : new Date();
        return eventDate >= now;
    });

    const filteredEvents = events.filter(event => {
        const eventDate = event.dateStart ? new Date(event.dateStart) : new Date();
        return filter === "future" ? eventDate >= now : eventDate < now;
    });

    return (
        <div className="space-y-8">
            <EventFilter filter={filter} onFilterChange={setFilter} futureCount={futureEventsCount.length} />
            {filteredEvents.length === 0 ? (
                <EmptyCategory emptyIcon={CalendarX} text="Aucun événement prévu pour le moment" />
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-12">
                    {filteredEvents.map((event) => {
                        return (
                            <EventCard key={event.id} eventData={event} detailsHref={`/espace-membre/evenements/${event.id}`} />
                        )
                    })}
                </div>
            )
            }
        </div >
    );
}
