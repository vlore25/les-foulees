"use client"

import { useState } from "react";
import { Calendar, CalendarX, MapPin, Star, Tag } from "lucide-react";
import { getAssetUrl, formatEventType, dateFormat } from "@/src/lib/utils";
import { EventRowActions } from "./EventRowAction";
import { BodyDescription, Title4 } from "@/components/ui/typography";
import { Badge } from "@/components/ui/badge";
import InputSearch from "@/components/ui/InputSearch";
import EmptyCategory from "@/components/common/feedback/EmptyCategory";
import EventParticipantsModal from "../../../../../components/ui/EventParticipantsModal";
import { EventItem } from "../../dal";

interface EventsProps {
    events: EventItem[];
}

export default function AdminEventCards({ events }: EventsProps) {
    const [search, setSearch] = useState("");

    const filteredEvents = events.filter(event =>
        event.title.toLowerCase().includes(search.toLowerCase()) ||
        event.location.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="space-y-6">
            <div className="max-w-md">
                <InputSearch
                    placeholder="Rechercher un événement"
                    value={search}
                    onChange={setSearch}
                />
            </div>

            <div className="flex-col space-y-4">
                {filteredEvents.map((event) => (
                    <div
                        key={event.id}
                        className="flex h-full transition-all duration-300 overflow-hidden"
                    >
                        <div className="relative h-40 w-[120px] shrink-0 overflow-hidden">
                            <img
                                src={getAssetUrl(event.imgUrl)}
                                alt={event.title}
                                className="w-full h-full object-cover"
                            />

                        </div>

                        <div className="pl-2 flex flex-col grow">
                            <div className="flex justify-between items-center gap-2">
                                <div className="flex items-center gap-2 flex-wrap">
                                    <Title4 className="text-primary">
                                        {event.title}
                                    </Title4>
                                    {event.isFeatured && (
                                        <Badge variant="default" size="sm">
                                            <Star className="fill-current" />
                                            À la une
                                        </Badge>
                                    )}
                                </div>
                                <EventRowActions eventId={event.id} isFeatured={event.isFeatured} />
                            </div>
                            <ul className="py-1">
                                <li className="flex items-center gap-2 ">
                                    <Calendar size={15} className="shrink-0 font-semibold text-primary" />
                                    {event.dateStart ? (
                                        <time dateTime={new Date(event.dateStart).toISOString()}>
                                            <BodyDescription className="font-semibold">{dateFormat(event.dateStart)}</BodyDescription>
                                        </time>
                                    ) : (
                                        <BodyDescription>Date à venir</BodyDescription>
                                    )}
                                </li>
                                {event.location && (
                                    <li className="flex items-center gap-2">
                                        <MapPin size={15} className="shrink-0 font-semibold text-primary" />
                                        <BodyDescription className="font-semibold leading-none">{event.location}</BodyDescription>
                                    </li>
                                )}
                                {event.type && (
                                    <li className="flex items-center gap-2">
                                        <Tag size={15} className="shrink-0 font-semibold text-primary" />
                                        <BodyDescription className="font-semibold">{formatEventType(event.type)}</BodyDescription>
                                    </li>
                                )}
                                <li>
                                    <EventParticipantsModal
                                        eventId={event.id}
                                        eventTitle={event.title}
                                        participantCount={event.participantCount}
                                        isAdmin={true}
                                    />
                                </li>
                            </ul>
                        </div>
                    </div>
                ))}
            </div>

            {filteredEvents.length === 0 && (
                <EmptyCategory emptyIcon={CalendarX} text="Aucun événement trouvé" />
            )}
        </div>
    );
}
