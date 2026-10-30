"use client"

import { useState } from "react";
import { Calendar, MapPin, } from "lucide-react";
import { cn, getAssetUrl, formatEventType } from "@/src/lib/utils";
import { EventCard } from "@/src/features/events/dal";
import { Title3, BodyP, BodyDescription } from "@/components/ui/typography";
import { dateFormat } from "@/src/lib/utils";
import CustomLink from "@/components/ui/customlink";

export default function EventListVisitor({ events }: { events: EventCard[] }) {

    const [filter, setFilter] = useState<"future" | "past">("future");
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
            {/* FILTRE */}
            <div className="flex">
                <div className="inline-flex">
                    <button
                        onClick={() => setFilter("future")}
                        className={cn(
                            "px-3 py-2.5 text-sm sm:text-lg transition-all duration-300 font-bold hover:cursor-pointer",
                            filter === "future"
                                ? "bg-primary text-primary-foreground rounded-sm"
                                : "text-muted-foreground hover:text-primary"
                        )}
                    >

                        À venir ({futureEventsCount.length})
                    </button>
                    <button
                        onClick={() => setFilter("past")}
                        className={cn(
                            "px-3 py-2.5 text-sm sm:text-lg transition-all duration-300 font-bold hover:cursor-pointer",
                            filter === "past"
                                ? "bg-primary text-primary-foreground rounded-sm"
                                : "text-muted-foreground hover:text-primary"
                        )}
                    >
                        Passés
                    </button>
                </div>
            </div>

            {/* GRILLE DE RÉSULTATS */}
            <section>
                <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">

                    {filteredEvents.map((event) => (
                        <PublicEventCard key={event.id} eventData={event} />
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

function PublicEventCard({ eventData }: { eventData: EventCard }) {
    const { id, imgUrl, title, type, dateStart, location, description } = eventData
    return (
        <li className="group flex flex-col h-full overflow-hidden">
            <div className="relative h-60 w-full overflow-hidden rounded-sm">
                <img
                    src={getAssetUrl(imgUrl)}
                    alt={title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/10 to-transparent"></div>
                <div className="absolute bottom-3 left-3">
                    <BodyP className="text-muted font-semibold">{formatEventType(type)}</BodyP>
                    <Title3 className="text-muted">
                        {title}
                    </Title3>
                </div>
            </div>
            <div className="py-2 flex flex-col grow space-y-3">
                <ul>
                    <li className="flex items-center gap-3">
                        <Calendar size={20} className="text-primary shrink-0" />
                        {dateStart ? <time dateTime={dateStart.toString()}>
                            <BodyP>
                                {dateFormat(dateStart)}
                            </BodyP>
                        </time>
                            : <BodyP>Date à venir"</BodyP>}
                    </li>
                    <li className="flex items-center gap-3">
                        <MapPin size={20} className="text-primary shrink-0" />
                        <BodyP>
                            {location}
                        </BodyP>
                    </li>
                </ul>
                <BodyDescription className="line-clamp-4">
                    {description || "Aucune description disponible."}
                </BodyDescription>
                <div className="mt-auto flex justify-end">
                    <CustomLink href={`/evenements/${id}`} text="En savoir plus" className="text-primary" />
                </div>
            </div>
        </li>
    )
}