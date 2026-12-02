"use client"

import { useState } from "react";
import type { EventItem as EventCardType } from "@/src/features/events/dal";
import EventFilter, { EventFilterType } from "@/components/common/EventFilter";
import { EventCard } from "@/components/ui/event-card";

export default function EventListVisitor({ events }: { events: EventCardType[] }) {

    const [filter, setFilter] = useState<EventFilterType>("future");
    const now = new Date();

    const futureEventsCount = events.filter(event => {
        const eventDate = event.dateStart ? new Date(event.dateStart) : new Date();
        return eventDate >= now;
    })

    const filteredEvents = events.filter(event => {
        const eventDate = event.dateStart ? new Date(event.dateStart) : new Date();
        return filter === "future" ? eventDate >= now : eventDate < now;
    });

    return (
        <div className="space-y-12">
            <EventFilter filter={filter} onFilterChange={setFilter} futureCount={futureEventsCount.length} />
            <section>
                <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">

                    {filteredEvents.map((event) => (
                        <EventCard key={event.id} eventData={event} />
                    ))}
                </ul>
            </section>
            {filteredEvents.length === 0 && (
                <div className="text-center py-24 bg-muted/20 rounded-[3rem] border-2 border-dashed border-muted/50">
                    <p className="text-muted-foreground font-black uppercase tracking-widest italic opacity-60">
                        Aucun événement {filter === "future" ? "prévu pour le moment" : "enregistré"}
                    </p>
                </div>
            )}
        </div>
    );
}